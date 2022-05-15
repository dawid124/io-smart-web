import {IoType} from "../../model/Action";
import {Blind} from "../../model/Blind";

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

    groups: LightGroup[];
}

export interface LightGroup {
    ioId: string;
    name: string;
    deviceIds: string[];
    type: IoType,
}

