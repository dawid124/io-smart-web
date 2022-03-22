import {IoType} from "./Action";


export interface LightColor {
    r?: number;
    g?: number;
    b?: number;
    w?: number;
    ww?: number;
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

export interface GroupLightState extends LightState {
    lightIds: string[];
}

export function hexToRgb(hex: string) : LightColor {
    var result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
    return {
        // @ts-ignore
        r: parseInt(result[1], 16),
        // @ts-ignore
        g: parseInt(result[2], 16),
        // @ts-ignore
        b: parseInt(result[3], 16)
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