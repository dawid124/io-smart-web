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

export function RGBToHex(r: number | undefined, g: number | undefined, b: number | undefined): string {
    let R: string | undefined = r?.toString(16);
    let G: string | undefined = g?.toString(16);
    let B: string | undefined = b?.toString(16);

    if (!R) {
        R = "00";
    } else if (R.length == 1) {
        R = "0" + R;
    }

    if (!G) {
        G = "00";
    } else if (G.length == 1) {
        G = "0" + G;
    }

    if (!B) {
        B = "00";
    } else if (B.length == 1) {
        B = "0" + B;
    }
    return "#" + R + G + B;
}