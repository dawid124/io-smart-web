import {useEffect, useState} from 'react';
import {API} from '../constants/Api';

/**
 * Log in once, then forget: the password is only sent to /login. The server returns a long-lived deviceToken
 * (kept in localStorage) which is exchanged for a short-lived accessToken sent as "Authorization: Bearer".
 * Other clients (e.g. the Android panelapp WebView) can pre-seed localStorage['io.deviceToken'].
 */

/** While false the app works without logging in (backend endpoints are still open). Flip when auth is enforced. */
export const REQUIRE_LOGIN = false;

const KEY_DEVICE = 'io.deviceToken';
const KEY_ACCESS = 'io.accessToken';
const KEY_EXPIRES = 'io.accessExpiresAt';
const EXPIRY_MARGIN_MS = 30_000;

export type AuthState = 'loggedIn' | 'loggedOut';

const listeners = new Set<(s: AuthState) => void>();
let refreshing: Promise<boolean> | null = null;
let installed = false;

const store = {
    get: (k: string): string | null => {
        try { return window.localStorage.getItem(k); } catch { return null; }
    },
    set: (k: string, v: string) => {
        try { window.localStorage.setItem(k, v); } catch { /* storage unavailable */ }
    },
    remove: (k: string) => {
        try { window.localStorage.removeItem(k); } catch { /* storage unavailable */ }
    },
};

const authUrl = (path: string) => `${API.baseUrl()}/api/io-engine/${path}`;

export const getAuthState = (): AuthState => (store.get(KEY_DEVICE) ? 'loggedIn' : 'loggedOut');

function emit() {
    const s = getAuthState();
    listeners.forEach(l => l(s));
}

function saveAccess(data: { accessToken?: string; expiresIn?: number }) {
    if (!data.accessToken) return;
    store.set(KEY_ACCESS, data.accessToken);
    store.set(KEY_EXPIRES, String(Date.now() + (data.expiresIn ?? 3600) * 1000));
}

function clearAll() {
    store.remove(KEY_DEVICE);
    store.remove(KEY_ACCESS);
    store.remove(KEY_EXPIRES);
}

const accessValid = () => {
    const exp = Number(store.get(KEY_EXPIRES) || 0);
    return !!store.get(KEY_ACCESS) && exp - EXPIRY_MARGIN_MS > Date.now();
};

/** Exchanges the deviceToken for a fresh accessToken. A rejected deviceToken logs the user out. */
function refreshAccess(rawFetch: typeof fetch): Promise<boolean> {
    const deviceToken = store.get(KEY_DEVICE);
    if (!deviceToken) return Promise.resolve(false);
    if (!refreshing) {
        refreshing = rawFetch(authUrl('authenticate'), {
            method: 'post',
            headers: API.baseHeaders,
            body: JSON.stringify({deviceToken}),
        }).then(async res => {
            if (res.ok) {
                saveAccess(await res.json());
                return true;
            }
            if (res.status === 401) {
                clearAll();
                emit();
            }
            return false;
        }).catch(() => false) // network error: keep the deviceToken, try again later
            .finally(() => { refreshing = null; });
    }
    return refreshing;
}

/** Logs in with a password and stores the deviceToken. Returns an error message or null on success. */
export async function login(username: string, password: string): Promise<string | null> {
    try {
        const res = await window.fetch(authUrl('login'), {
            method: 'post',
            headers: API.baseHeaders,
            body: JSON.stringify({username, password, deviceName: deviceName()}),
        });
        const data = await res.json().catch(() => ({}));
        if (!res.ok || !data.deviceToken) return data.error || 'Logowanie nie powiodło się';
        store.set(KEY_DEVICE, data.deviceToken);
        saveAccess(data);
        emit();
        return null;
    } catch {
        return 'Brak połączenia z serwerem';
    }
}

export async function logout(): Promise<void> {
    const deviceToken = store.get(KEY_DEVICE);
    clearAll();
    emit();
    try {
        await window.fetch(authUrl('logout'), {
            method: 'post',
            headers: API.baseHeaders,
            body: JSON.stringify({deviceToken}),
        });
    } catch { /* already logged out locally */ }
}

const deviceName = () => `Web – ${navigator.userAgent.slice(0, 60)}`;

/** Wraps window.fetch: adds the Bearer token to io-engine calls and retries once after a 401. Idempotent. */
export function installAuthFetch() {
    if (installed) return;
    installed = true;
    const rawFetch = window.fetch.bind(window);

    window.fetch = async (input: RequestInfo | URL, init?: RequestInit) => {
        const url = typeof input === 'string' ? input : input instanceof URL ? input.href : (input as Request).url;
        const isApi = url.startsWith(API.baseUrl()) && !url.startsWith(authUrl(''));
        if (!isApi || !store.get(KEY_DEVICE)) return rawFetch(input, init);

        if (!accessValid()) await refreshAccess(rawFetch);
        const send = () => {
            const headers = new Headers(init?.headers);
            const token = store.get(KEY_ACCESS);
            if (token) headers.set('Authorization', `Bearer ${token}`);
            return rawFetch(input, {...init, headers});
        };

        const res = await send();
        if (res.status === 401 && (await refreshAccess(rawFetch))) return send();
        return res;
    };
}

export function useAuthState(): AuthState {
    const [state, setState] = useState<AuthState>(getAuthState());
    useEffect(() => {
        listeners.add(setState);
        return () => { listeners.delete(setState); };
    }, []);
    return state;
}
