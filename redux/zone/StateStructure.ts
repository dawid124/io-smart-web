import {GroupStateMap, TemperatureScene} from "../structure/HomeStructure";
import {IoType} from "../../model/Action";

export interface SceneStateResponse extends ZoneState {
    zoneId: string;
}

export interface ZoneMap {
    [key: string]: ZoneState;
}

export interface VariableMap {
    [key: string]: StateVariable;
}

export enum EDeviceStateType {
    MOTION_SENSOR = 'MOTION_SENSOR',
    MQTT_TEMPERATURE_SENSOR = 'MQTT_TEMPERATURE_SENSOR',
}

export interface IDeviceState {
    ioId: string;
    name: string;
    ioType: EDeviceStateType;
}

export interface IMqttTemperatureSensorState extends IDeviceState {
    battery: number;
    humidity: number;
    temperature: number;
}

export interface MotionSensorState extends IDeviceState {
    lock: boolean;
    state: boolean;
}

export interface DeviceStateMap {
    [key: string]: IDeviceState;
}

export interface HomeState {
    loaded: boolean;
    zones: ZoneMap;
    variables: VariableMap;
    sensors: DeviceStateMap;
    expandedGroups: ExpandedGroupsMap;
}

export interface ExpandedGroupsMap {
    [key: string]: boolean;
}

export interface TemperatureSceneMap {
    [key: string]: TemperatureScene;
}
export interface ZoneState {
    id: string;
    activeScene: string;
    activeTemperatureScene: string;
    groupState: GroupStateMap;
    temperatureState: TemperatureSceneMap;
    variables: VariableMap;
}

export interface StateVariable {
    id: string;
    var: IVariable;
}

export interface IVariable {
    type: EVariableType;
    value: any;
}

export enum EVariableType {
    STRING = 'STRING',
    BOOLEAN = 'BOOLEAN',
    NUMBER = 'NUMBER',
    LIST = 'LIST'
}

export interface IUiTemperatureChangeRequest {
    zoneId: string;
    sceneId: string;
    rangeId?: string;
    temperature: number;
}

export interface IUiTemperatureSceneChangeRequest {
    zoneId: string;
    sceneId: string;
}