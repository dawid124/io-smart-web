export enum ELightType {
    LED, CCT, RGB, RGBW, RGBWW, NEO
}

export interface LightColor {
    R?: number;
    G?: number;
    B?: number;
    W?: number;
    WW?: number;
}

export interface LightState {
    id: string,
    name: string,
    brightness: number,
    color: LightColor,
    animation?: string,
}