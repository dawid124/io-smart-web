import {ExpandedGroupsMap} from "../zone/StateStructure";

export enum EMode {
    MINI = 'MINI',
    STANDARD = 'STANDARD'
}

export enum EUrl {
    PUBLIC = 'PUBLIC',
    LOCAL = 'LOCAL'
}

export interface SettingsStructure {
    mode: EMode
}
