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
    }
}

// window.android = window.android || {}