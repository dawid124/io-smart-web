import {EIoState, IoInfo, IoType} from "../../model/Action";
import {LightColor, LightState} from "../../model/Light";

export interface SceneStateResponse extends ZoneState {
    zoneId: string;
}

export interface ZoneMap {
    [key: string]: ZoneState;
}

export interface LightStateMap {
    [key: string]: LightState;
}

export interface HomeState {
    loaded: boolean;
    zones: ZoneMap;
}

export interface ZoneState {
    id: string;
    activeScene: string;

    deviceState: LightStateMap;
    groupState: LightStateMap;
}