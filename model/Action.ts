import {LightColor} from "./Light";
import {EIoLightAction, IoLedAction, IoLightActionType, IoLightType, IoNeoAction} from "./LightAction";
import {EIoBlindAction, IoBlindAction, IoBlindType} from "./Blind";
import {Scene} from "../redux/structure/HomeStructure";

export type EIoActionType = EIoLightAction | EIoBlindAction;

export enum EIoState {
    ON = 'ON', OFF = 'OFF', N_A = 'N_A'
}

export interface ActionRequest {
    zoneId: string;
    sceneId: string;
    actions: IoActionType[];
}

export interface VariablesMap {
    [key: string]: object;
}

export interface MacroRequest {
    id: string;
    variable: VariablesMap;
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
    group?: boolean;
}

// export const DefaultChangeParam = {
//     time: 1400,
//     stepTime: 30,
// }