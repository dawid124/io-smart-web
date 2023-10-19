import {EDeviceStateType} from "../redux/zone/StateStructure";

export interface EventLogResponse {
    logs: EventLog[];
}

export interface EventLog {
    id: string;
    time: number;
    ioType: EDeviceStateType;
    msg: Object;
}

export interface LogSearch {
    ioId?: string;
    dateFrom?: number;
    dateTo?: number;
    ioType?: EDeviceStateType;
}