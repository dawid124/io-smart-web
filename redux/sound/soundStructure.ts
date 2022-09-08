import {Color} from "react-color";
import {ExpandedGroupsMap} from "../zone/StateStructure";
import {LightColor} from "../../model/Light";

export interface SoundStructure {
    soundDefinition?: SoundDefinition;
    expandedGroups: ExpandedGroupsMap;
    presets: string[];
    loaded: boolean;
}

export interface SoundDefinition {
    id: string;
    lightDefinitions: SoundLightDefinition[];
}

export interface SoundLightDefinition {
    active: boolean;
    ioId: string;
    name: string;

    toneType: EToneType;
    effect: EEffectType;
    toneIndex: number;
    scale: number;

    color: LightColor;

    threshold: number;
    minBrightness: number;
    initialBrightness: number;
    staticLeds: number;
    animationId: number;
    subAnimationId: number;
}

export enum EToneType {
    TYPE_A = 'TYPE_A',
    TYPE_B1 = 'TYPE_B1',
    TYPE_B2 = 'TYPE_B2',
    TYPE_B3 = 'TYPE_B3',
    TYPE_B4 = 'TYPE_B4',
    TYPE_B5 = 'TYPE_B5',
    TYPE_B10 = 'TYPE_B10',
    TYPE_B15 = 'TYPE_B15',
}

export enum EEffectType {
    BRIGHTNESS = 'BRIGHTNESS',
    ANIMATION_VALUE = 'ANIMATION_VALUE'
}