import {LightColor} from "./Light";
import {IoAction} from "./Action";
import {IoBlindAction} from "./Blind";

export enum IoLightType {
    LED = 'LED', CCT = 'CCT', RGB = 'RGB', RGBW = 'RGBW', RGBWW = 'RGBWW', NEO = 'NEO'
}

export enum EIoLightAction {
    ON = 'ON', OFF = 'OFF', CHANGE= 'CHANGE'
}

export type IoLightActionType =
    IoLedAction &
    IoNeoAction;

export interface IoLedAction extends IoAction  {
    color: LightColor;
    brightness: number;
    time?: number;
    stepTime?: number;
}

export interface IoNeoAction extends IoAction {
    color: LightColor;
    brightness: number;
    animationId?: number;
    speed?: number;
}

export interface BrightnessUpdate {
    zoneId: string;
    ioId: string;
    brightness: number;
}