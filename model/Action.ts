import {LightColor} from "./Light";

export enum EIoActionType {
    ON = 'ON', OFF = 'OFF', CHANGE= 'CHANGE'
}

export enum EIoState {
    ON = 'ON', OFF = 'OFF', N_A = 'N_A'
}

export enum IoType {
    LED = 'LED', CCT = 'CCT', RGB = 'RGB', RGBW = 'RGBW', RGBWW = 'RGBWW', NEO = 'NEO', BLIND = 'BLIND'
}

export interface IoInfo {
    ioId: string;
    ioType: IoType;
    name: string,
}

export interface ZoneActionUpdate {
    zoneId: string;
    action: IoActionType;
}

export interface ZoneActionsUpdate {
    zoneId: string;
    groupAction: IoActionType;
    actions: IoActionType[];
}

export interface BrightnessUpdate {
    zoneId: string;
    ioId: string;
    brightness: number;
}

export interface BlindCheckedUpdate {
    zoneId: string;
    ioId: string;
    checked: boolean;
}

export type IoActionType =
    IoLedAction &
    IoNeoAction &
    IoAction;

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

export interface IoAction extends IoInfo {
    action: EIoActionType;
}

export interface IoState extends IoInfo {
    state: EIoState
    color?: LightColor;
    animationId?: number;
    speed?: number;
    brightness?: number;
    time?: number;
    stepTime?: number;
}

export const DefaultChangeParam = {
    time: 1400,
    stepTime: 30,
}