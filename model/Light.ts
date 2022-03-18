import {IoType} from "./Action";


export interface LightColor {
    R?: number;
    G?: number;
    B?: number;
    W?: number;
    WW?: number;
}

export interface LightState {
    ioId: string;
    ioType: IoType;
    name: string,
    brightness: number;
    color: LightColor;
    animationId?: number;
    speed?: number;
    time?: number;
    stepTime?: number;
}

export function hexToRgb(hex: string) : LightColor {
    var result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
    return {
        // @ts-ignore
        R: parseInt(result[1], 16),
        // @ts-ignore
        G: parseInt(result[2], 16),
        // @ts-ignore
        B: parseInt(result[3], 16)
    }
}