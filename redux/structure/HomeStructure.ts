import {IoType} from "../../model/Action";
import {Blind} from "../../model/Blind";
import {LightState} from "../../model/Light";

export interface ZoneMapType {
    [key: string]: Zone;
}

export interface SceneMapType {
    [key: string]: Scene;
}

export interface HomeStructure {
    zones: ZoneMapType;
    loaded: boolean;
}

export interface Zone {
    id: string;
    name: string;
    order: number;

    scenes: SceneMapType;
    blinds: Blind[];
}

export interface Scene {
    id: string;
    name: string;
    order: number;

    groups: GroupState[];
}

export interface GroupState {
    hidden: boolean;
    state: LightState;
    children: GroupState[];
}

export interface GroupStateMap {
    [key: string]: GroupState;
}

