export {};

declare global {
    interface Window {
        android: AndoirdApi;
    }
}

declare global {
    interface AndoirdApi {
        gotoSettings: Function;
        gotoLauncher: Function;
        saveWebAppUrlType: (urlType: string) => void;
        getWebAppUrlType: () => string;
        showToast: (value: string) => void;
    }
}

// window.android = window.android || {}