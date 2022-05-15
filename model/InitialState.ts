import {HomeState} from "./State";
import {IoLightType} from "./LightAction";
import {IoBlindType} from "./Blind";

export const initialState: HomeState = {
    zones: [
        {
            id: 'floor1',
            name: 'Salon',
            activeScene: {
                id: 'auto',
                name: '',
                lights: [],
            },
            blinds: [{
                ioId: 'f1-fix-360',
                ioType: IoBlindType.BLIND,
                checked: true,
            }, {
                ioId: 'f1-fix-360-corner',
                ioType: IoBlindType.BLIND,
                checked: true,
            }, {
                ioId: 'f1-hs-corner',
                ioType: IoBlindType.BLIND,
                checked: true,
            }, {
                ioId: 'f1-hs',
                ioType: IoBlindType.BLIND,
                checked: true,
            }],
            scenes: [
                {
                    id: 'auto',
                    name: 'Auto',
                    lights: [{
                        ioId: 'rgbw-tv',
                        ioType: IoLightType.RGBW,
                        name: 'TV',
                        brightness: 0,
                        color: {
                            r: 0, g: 0, b: 0, w: 255
                        }
                    }, {
                        ioId: 'rgbw-dinner',
                        ioType: IoLightType.RGBW,
                        name: 'Jadalnia',
                        brightness: 0,
                        color: {
                            r: 0, g: 0, b: 0, w: 255
                        }
                    }, {
                        ioId: 'rgbw-kitchen',
                        ioType: IoLightType.RGBW,
                        name: 'Jadalnia 2',
                        brightness: 0,
                        color: {
                            r: 0, g: 0, b: 0, w: 255
                        }
                    }, {
                        ioId: 'neo-kitchen',
                        ioType: IoLightType.NEO,
                        name: 'Kuchnia',
                        brightness: 0,
                        animationId: 0,
                        speed: 1,
                        color: {
                            r: 0, g: 0, b: 0, w: 255
                        }
                    }, {
                        ioId: 'neo-celling',
                        ioType: IoLightType.NEO,
                        name: 'Test',
                        brightness: 0,
                        animationId: 0,
                        speed: 1,
                        color: {
                            r: 0, g: 0, b: 0, w: 255
                        }
                    }]
                },
                {
                    id: 'standard',
                    name: 'Standard',
                    groups: [{
                        ioId: 'floor1-standard-led-group',
                        name: 'Led',
                        lightIds: ['rgbw-tv', 'rgbw-dinner', 'rgbw-kitchen'],
                        ioType: IoLightType.RGBW,
                        brightness: 255,
                        animationId: 0,
                        speed: 10000,
                        color: {
                            r: 0, g: 0, b: 0, w: 255
                        }
                    },{
                        ioId: 'floor1-standard-neo-group',
                        name: 'Led',
                        lightIds: ['neo-kitchen', 'neo-celling'],
                        ioType: IoLightType.NEO,
                        brightness: 0,
                        animationId: 0,
                        speed: 10000,
                        color: {
                            r: 0, g: 0, b: 0, w: 255
                        }
                    }],
                    lights: [{
                        ioId: 'rgbw-tv',
                        ioType: IoLightType.RGBW,
                        name: 'TV',
                        brightness: 255,
                        color: {
                            r: 0, g: 0, b: 0, w: 255
                        }
                    }, {
                        ioId: 'rgbw-dinner',
                        ioType: IoLightType.RGBW,
                        name: 'Jadalnia',
                        brightness: 255,
                        color: {
                            r: 0, g: 0, b: 0, w: 255
                        }
                    }, {
                        ioId: 'rgbw-kitchen',
                        ioType: IoLightType.RGBW,
                        name: 'Jadalnia 2',
                        brightness: 255,
                        color: {
                            r: 0, g: 0, b: 0, w: 255
                        }
                    }, {
                        ioId: 'neo-kitchen',
                        ioType: IoLightType.NEO,
                        name: 'Kuchnia',
                        brightness: 0,
                        animationId: 0,
                        speed: 1,
                        color: {
                            r: 0, g: 0, b: 0, w: 255
                        }
                    }, {
                        ioId: 'neo-celling',
                        ioType: IoLightType.NEO,
                        name: 'Test',
                        brightness: 0,
                        animationId: 0,
                        speed: 1,
                        color: {
                            r: 0, g: 0, b: 0, w: 255
                        }
                    }]
                },
                {
                    id: 'night',
                    name: 'Noc',
                    groups: [{
                        ioId: 'floor1-standard-led-group',
                        name: 'Led',
                        lightIds: ['rgbw-tv', 'rgbw-dinner', 'rgbw-kitchen'],
                        ioType: IoLightType.RGBW,
                        brightness: 100,
                        animationId: 0,
                        speed: 10000,
                        color: {
                            r: 0, g: 0, b: 0, w: 255
                        }
                    },{
                        ioId: 'floor1-standard-neo-group',
                        name: 'Led',
                        lightIds: ['neo-kitchen', 'neo-celling'],
                        ioType: IoLightType.NEO,
                        brightness: 0,
                        animationId: 0,
                        speed: 10000,
                        color: {
                            r: 0, g: 0, b: 0, w: 255
                        }
                    }],
                    lights: [{
                        ioId: 'rgbw-tv',
                        ioType: IoLightType.RGBW,
                        name: 'TV',
                        brightness: 100,
                        color: {
                            r: 0, g: 0, b: 0, w: 255
                        }
                    }, {
                        ioId: 'rgbw-dinner',
                        ioType: IoLightType.RGBW,
                        name: 'Jadalnia',
                        brightness: 100,
                        color: {
                            r: 0, g: 0, b: 0, w: 255
                        }
                    }, {
                        ioId: 'rgbw-kitchen',
                        ioType: IoLightType.RGBW,
                        name: 'Jadalnia 2',
                        brightness: 100,
                        color: {
                            r: 0, g: 0, b: 0, w: 255
                        }
                    }, {
                        ioId: 'neo-kitchen',
                        ioType: IoLightType.NEO,
                        name: 'Kuchnia',
                        brightness: 50,
                        animationId: 0,
                        speed: 1,
                        color: {
                            r: 0, g: 0, b: 0, w: 255
                        }
                    }, {
                        ioId: 'neo-celling',
                        ioType: IoLightType.NEO,
                        name: 'Test',
                        brightness: 50,
                        animationId: 0,
                        speed: 1,
                        color: {
                            r: 0, g: 0, b: 0, w: 255
                        }
                    }]
                }]
        },
        {
            id: 'floor2',
            name: 'Góra',
            activeScene: {
                id: 'auto',
                name: '',
                lights: [],
            },
            scenes: [
                {
                    id: 'auto',
                    name: 'Auto',
                    lights: []
                }, {
                    id: 'standard',
                    name: 'Standard',
                    lights: [],
                }]
        },
        {
            id: 'office',
            name: 'Biuro',
            activeScene: {
                id: 'auto',
                name: '',
                lights: [],
            },
            blinds: [{
                ioId: 'office-left',
                ioType: IoBlindType.BLIND,
                checked: true,
            }, {
                ioId: 'office-right',
                ioType: IoBlindType.BLIND,
                checked: true,
            }],
            scenes: [{
                id: 'auto',
                name: 'Auto',
                lights: [{
                    ioId: 'rgbw-office',
                    ioType: IoLightType.RGBW,
                    name: 'Biuro',
                    brightness: 0,
                    color: {
                        r: 0, g: 0, b: 0, w: 255
                    }
                },{
                    ioId: 'rgbw-lobby',
                    ioType: IoLightType.RGBW,
                    name: 'Korytarz',
                    brightness: 0,
                    color: {
                        r: 0, g: 0, b: 0, w: 255
                    }
                }],
            }, {
                id: 'standard',
                name: 'Standard',
                groups: [{
                    ioId: 'office-standard-group',
                    name: 'Biuro',
                    lightIds: ['rgbw-office'],
                    ioType: IoLightType.RGBW,
                    brightness: 255,
                    animationId: 0,
                    speed: 10000,
                    color: {
                        r: 0, g: 0, b: 0, w: 255
                    }
                }],
                lights: [{
                    ioId: 'rgbw-office',
                    ioType: IoLightType.RGBW,
                    name: 'Biuro',
                    brightness: 255,
                    color: {
                        r: 0, g: 0, b: 0, w: 255
                    }
                },{
                    ioId: 'rgbw-lobby',
                    ioType: IoLightType.RGBW,
                    name: 'Korytarz',
                    brightness: 255,
                    color: {
                        r: 0, g: 0, b: 0, w: 255
                    }
                }],
            }]
        }
    ],
    lights: [{
        ioId: 'rgbw-tv',
        ioType: IoLightType.RGBW,
        name: 'TV',
        brightness: 0,
        color: {
            r: 0, g: 0, b: 0, w: 255
        }
    }, {
        ioId: 'rgbw-dinner',
        ioType: IoLightType.RGBW,
        name: 'Jadalnia',
        brightness: 0,
        color: {
            r: 0, g: 0, b: 0, w: 255
        }
    }, {
        ioId: 'rgbw-kitchen',
        ioType: IoLightType.RGBW,
        name: 'Jadalnia 2',
        brightness: 0,
        color: {
            r: 0, g: 0, b: 0, w: 255
        }
    }, {
        ioId: 'neo-kitchen',
        ioType: IoLightType.NEO,
        name: 'Kuchnia',
        brightness: 0,
        animationId: 0,
        speed: 1,
        color: {
            r: 0, g: 0, b: 0, w: 255
        }
    }, {
        ioId: 'neo-celling',
        ioType: IoLightType.NEO,
        name: 'Test',
        brightness: 0,
        animationId: 0,
        speed: 1,
        color: {
            r: 0, g: 0, b: 0, w: 255
        }
    }, {
        ioId: 'rgbw-office',
        ioType: IoLightType.RGBW,
        name: 'Biuro',
        brightness: 0,
        color: {
            r: 0, g: 0, b: 0, w: 255
        }
    }]
};