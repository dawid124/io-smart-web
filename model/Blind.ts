import {IoAction} from "./Action";
import {LightColor} from "./Light";

export interface Blind {
    ioId: string;
    ioType: IoBlindType;
    checked: boolean;
}

export enum EIoBlindAction {
    UP = 'UP', DOWN = 'DOWN', DIM_UP = 'DIM_UP', DIM_DOWN = 'DIM_DOWN'
}

export enum IoBlindType {
    BLIND = 'BLIND'
}

export interface BlindCheckedUpdate {
    zoneId: string;
    ioId: string;
    checked: boolean;
}

export interface IoBlindAction extends IoAction  {
    percent?: number;
    time?: number;
}