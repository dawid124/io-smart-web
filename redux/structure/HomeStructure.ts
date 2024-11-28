import {Blind} from "../../model/Blind";
import {LightState} from "../../model/Light";
import {IDeviceState} from "../zone/StateStructure";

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

export interface temperatureSceneMapType {
    [key: string]: TemperatureScene;
}

export interface UiMacroButton {
    id: string;
    label: string;
    clickMacroId?: string;
    holdClickMacroId?: string;
    unClickMacroId?: string;
    active: boolean;
}

export interface UiButtonGroup {
    id: string;
    label: string;
    buttons: UiMacroButton[];
}

export interface RightSliderStructure {
    rightBlindGroups?: UiButtonGroup[];
}

export interface HomeStructure {
    zones: ZoneMapType;
    downBlindMacros: MacroMap;

    rightSliderStructure: RightSliderStructure;
    loaded: boolean;
}

export interface Zone {
    id: string;
    name: string;
    order: number;
    scenes: SceneMapType;

    blinds: Blind[];
    sensors: SensorStateMap;
    temperature: ITemperature;
}

export interface ITemperature {
    scenes: temperatureSceneMapType;
}

export interface TemperatureScene {
    id: string;
    name: string;
    lock: boolean
    ranges: ITemperatureRange[];
}

export interface ITemperatureRange {
    id: string;
    name: string;
    allTime: boolean;
    hourFrom: number[];
    hourTo: number[];
    temperature: number;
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

export interface SensorStateMap {
    [key: string]: IDeviceState;
}

