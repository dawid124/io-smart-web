import {LightColor} from "./Light";

export enum IoActionType {
    ON = 'ON', OFF = 'OFF', CHANGE= 'CHANGE'
}

export enum IoActionState {
    ON = 'ON', OFF = 'OFF'
}

export enum IoType {
    LED = 'LED', CCT = 'CCT', RGB = 'RGB', RGBW = 'RGBW', RGBWW = 'RGBWW', NEO = 'NEO', BLIND = 'BLIND'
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
    action: IoActionType;
    color?: LightColor;
    animationId?: number;
    speed?: number;
    brightness?: number;
    time?: number;
    stepTime?: number;
}
