import {GroupLightState, LightState} from "./Light";
import {Blind} from "./Blind";

// todo to remove

export interface ModelDetails {
    id: string,
    name: string
}

export interface SceneState extends ModelDetails {
    lights: LightState[],
    groups?: GroupLightState[]
}

export interface ZoneState extends ModelDetails {
    scenes: SceneState[],
    activeScene: SceneState;
    blinds?: Blind[],
}

export interface HomeState {
    zones: ZoneState[];
    lights: LightState[]
}

export interface IChangeScene {
    zoneId: string;
    sceneId: string;
}