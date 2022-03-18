import {LightColor} from "./Light";

export enum IoActionType {
    ON, OFF, CHANGE
}

export enum IoActionState {
    ON, OFF
}

export enum IoType {
    LED, CCT, RGB, RGBW, RGBWW, NEO, BLIND
}

export interface IoState {
    ioId: string;
    ioType: IoType;
    name: string,
    state: IoActionState
    color: LightColor;
    animationId?: number;
    speed?: number;
    brightness?: number;
    time?: number;
    stepTime?: number;
}


export interface IoAction {
    ioId: string;
    ioType: IoType;
    type: IoActionType;
    color?: LightColor;
    animationId?: number;
    speed?: number;
    brightness?: number;
    time?: number;
    stepTime?: number;
}
