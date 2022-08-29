import {Blind} from "../../model/Blind";
import {LightState} from "../../model/Light";

export interface ZoneMapType {
    [key: string]: Zone;
}

export interface MacroMap {
    [key: string]: MacroStructure;
}

export interface MacroStructure {
    label: string;
    clickMacroId?: string;
    holdClickMacroId?: string;
}

export interface SceneMapType {
    [key: string]: Scene;
}

export interface HomeStructure {
    zones: ZoneMapType;
    downBlindMacros: MacroMap;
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

