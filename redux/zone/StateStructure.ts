import {GroupStateMap} from "../structure/HomeStructure";

export interface SceneStateResponse extends ZoneState {
    zoneId: string;
}

export interface ZoneMap {
    [key: string]: ZoneState;
}

export interface HomeState {
    loaded: boolean;
    zones: ZoneMap;
    expandedGroups: ExpandedGroupsMap;
}

export interface ExpandedGroupsMap {
    [key: string]: boolean;
}

export interface ZoneState {
    id: string;
    activeScene: string;
    groupState: GroupStateMap;
}