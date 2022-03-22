import {IoType} from "./Action";
import {HomeState} from "./State";

export const initialState: HomeState = {
    zones: [
        {
            id: 'floor1',
            name: 'Salon',
            activeScene: {
                id: 'none',
                name: '',
                lights: [],
            },
            blinds: [{
                ioId: 'hs-1',
                checked: true,
            }, {
                ioId: 'hs-2',
                checked: true,
            }, {
                ioId: '360-1',
                checked: true,
            }, {
                ioId: '360-2',
                checked: true,
            }],
            scenes: [
                {
                    id: 'none',
                    name: 'None',
                    lights: [{
                        ioId: 'rgbw-tv',
                        ioType: IoType.RGBW,
                        name: 'TV',
                        brightness: 0,
                        color: {
                            r: 0, g: 0, b: 0, w: 255
                        }
                    }, {
                        ioId: 'rgbw-dinner',
                        ioType: IoType.RGBW,
                        name: 'Jadalnia',
                        brightness: 0,
                        color: {
                            r: 0, g: 0, b: 0, w: 255
                        }
                    }, {
                        ioId: 'rgbw-kitchen',
                        ioType: IoType.RGBW,
                        name: 'Jadalnia 2',
                        brightness: 0,
                        color: {
                            r: 0, g: 0, b: 0, w: 255
                        }
                    }, {
                        ioId: 'neo-kitchen',
                        ioType: IoType.NEO,
                        name: 'Kuchnia',
                        brightness: 0,
                        animationId: 0,
                        speed: 1,
                        color: {
                            r: 0, g: 0, b: 0, w: 255
                        }
                    }, {
                        ioId: 'neo-test',
                        ioType: IoType.NEO,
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
                        ioType: IoType.RGBW,
                        brightness: 255,
                        animationId: 0,
                        speed: 10000,
                        color: {
                            r: 0, g: 0, b: 0, w: 255
                        }
                    },{
                        ioId: 'floor1-standard-neo-group',
                        name: 'Led',
                        lightIds: ['neo-kitchen', 'neo-test'],
                        ioType: IoType.NEO,
                        brightness: 0,
                        animationId: 0,
                        speed: 10000,
                        color: {
                            r: 0, g: 0, b: 0, w: 255
                        }
                    }],
                    lights: [{
                        ioId: 'rgbw-tv',
                        ioType: IoType.RGBW,
                        name: 'TV',
                        brightness: 255,
                        color: {
                            r: 0, g: 0, b: 0, w: 255
                        }
                    }, {
                        ioId: 'rgbw-dinner',
                        ioType: IoType.RGBW,
                        name: 'Jadalnia',
                        brightness: 255,
                        color: {
                            r: 0, g: 0, b: 0, w: 255
                        }
                    }, {
                        ioId: 'rgbw-kitchen',
                        ioType: IoType.RGBW,
                        name: 'Jadalnia 2',
                        brightness: 255,
                        color: {
                            r: 0, g: 0, b: 0, w: 255
                        }
                    }, {
                        ioId: 'neo-kitchen',
                        ioType: IoType.NEO,
                        name: 'Kuchnia',
                        brightness: 0,
                        animationId: 0,
                        speed: 1,
                        color: {
                            r: 0, g: 0, b: 0, w: 255
                        }
                    }, {
                        ioId: 'neo-test',
                        ioType: IoType.NEO,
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
                        ioType: IoType.RGBW,
                        brightness: 100,
                        animationId: 0,
                        speed: 10000,
                        color: {
                            r: 0, g: 0, b: 0, w: 255
                        }
                    },{
                        ioId: 'floor1-standard-neo-group',
                        name: 'Led',
                        lightIds: ['neo-kitchen', 'neo-test'],
                        ioType: IoType.NEO,
                        brightness: 0,
                        animationId: 0,
                        speed: 10000,
                        color: {
                            r: 0, g: 0, b: 0, w: 255
                        }
                    }],
                    lights: [{
                        ioId: 'rgbw-tv',
                        ioType: IoType.RGBW,
                        name: 'TV',
                        brightness: 100,
                        color: {
                            r: 0, g: 0, b: 0, w: 255
                        }
                    }, {
                        ioId: 'rgbw-dinner',
                        ioType: IoType.RGBW,
                        name: 'Jadalnia',
                        brightness: 100,
                        color: {
                            r: 0, g: 0, b: 0, w: 255
                        }
                    }, {
                        ioId: 'rgbw-kitchen',
                        ioType: IoType.RGBW,
                        name: 'Jadalnia 2',
                        brightness: 100,
                        color: {
                            r: 0, g: 0, b: 0, w: 255
                        }
                    }, {
                        ioId: 'neo-kitchen',
                        ioType: IoType.NEO,
                        name: 'Kuchnia',
                        brightness: 50,
                        animationId: 0,
                        speed: 1,
                        color: {
                            r: 0, g: 0, b: 0, w: 255
                        }
                    }, {
                        ioId: 'neo-test',
                        ioType: IoType.NEO,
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
                id: 'none',
                name: '',
                lights: [],
            },
            scenes: [
                {
                    id: 'none',
                    name: 'None',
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
                id: 'none',
                name: '',
                lights: [],
            },
            blinds: [{
                ioId: 'office-1',
                checked: true,
            }, {
                ioId: 'office-2',
                checked: true,
            }],
            scenes: [{
                id: 'none',
                name: 'None',
                lights: [{
                    ioId: 'rgbw-office',
                    ioType: IoType.RGBW,
                    name: 'Biuro',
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
                    ioType: IoType.RGBW,
                    brightness: 255,
                    animationId: 0,
                    speed: 10000,
                    color: {
                        r: 0, g: 0, b: 0, w: 255
                    }
                }],
                lights: [{
                    ioId: 'rgbw-office',
                    ioType: IoType.RGBW,
                    name: 'Biuro',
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
        ioType: IoType.RGBW,
        name: 'TV',
        brightness: 0,
        color: {
            r: 0, g: 0, b: 0, w: 255
        }
    }, {
        ioId: 'rgbw-dinner',
        ioType: IoType.RGBW,
        name: 'Jadalnia',
        brightness: 0,
        color: {
            r: 0, g: 0, b: 0, w: 255
        }
    }, {
        ioId: 'rgbw-kitchen',
        ioType: IoType.RGBW,
        name: 'Jadalnia 2',
        brightness: 0,
        color: {
            r: 0, g: 0, b: 0, w: 255
        }
    }, {
        ioId: 'neo-kitchen',
        ioType: IoType.NEO,
        name: 'Kuchnia',
        brightness: 0,
        animationId: 0,
        speed: 1,
        color: {
            r: 0, g: 0, b: 0, w: 255
        }
    }, {
        ioId: 'neo-test',
        ioType: IoType.NEO,
        name: 'Test',
        brightness: 0,
        animationId: 0,
        speed: 1,
        color: {
            r: 0, g: 0, b: 0, w: 255
        }
    }, {
        ioId: 'rgbw-office',
        ioType: IoType.RGBW,
        name: 'Biuro',
        brightness: 0,
        color: {
            r: 0, g: 0, b: 0, w: 255
        }
    }]
};