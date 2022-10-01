import {GroupStateMap} from "../structure/HomeStructure";

export interface SceneStateResponse extends ZoneState {
    zoneId: string;
}

export interface ZoneMap {
    [key: string]: ZoneState;
}

export interface VariableMap {
    [key: string]: IVariable;
}

export interface HomeState {
    loaded: boolean;
    zones: ZoneMap;
    variables: VariableMap;
    expandedGroups: ExpandedGroupsMap;
}

export interface ExpandedGroupsMap {
    [key: string]: boolean;
}

export interface ZoneState {
    id: string;
    activeScene: string;
    groupState: GroupStateMap;
    variables: VariableMap;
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