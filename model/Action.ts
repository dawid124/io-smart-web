import {LightColor} from "./Light";
import {EIoLightAction, IoLedAction, IoLightActionType, IoLightType, IoNeoAction} from "./LightAction";
import {EIoBlindAction, IoBlindAction, IoBlindType} from "./Blind";

export type EIoActionType = EIoLightAction | EIoBlindAction;

export enum EIoState {
    ON = 'ON', OFF = 'OFF', N_A = 'N_A'
}

export type IoType =
    IoLightType |
    IoBlindType;

export type IoActionType =
    IoLightActionType |
    IoBlindAction;

export interface IoInfo {
    ioId: string;
    ioType: IoType;
    name?: string,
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