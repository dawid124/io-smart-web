import {GroupLightState, LightState} from "./Light";
import {Blind} from "./Blind";

export interface ModelDetails {
    id: string,
    name: string
}

export interface Scene extends ModelDetails {
    lights: LightState[],
    groups?: GroupLightState[]
}

export interface Zone extends ModelDetails {
    scenes: Scene[],
    activeScene: Scene;
    blinds?: Blind[],
}

export interface HomeState {
    zones: Zone[];
    lights: LightState[]
}

export interface IChangeScene {
    zoneId: string;
    sceneId: string;
}