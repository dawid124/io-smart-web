import {createAsyncThunk, createSlice, PayloadAction} from "@reduxjs/toolkit";
import {ActionRequest, IoActionType, SensorLockRequest, VarChangeRequest, ZoneActionUpdate} from "../../model/Action";
import {API, get, post} from "../../constants/Api";
import {
    HomeState,
    IUiTemperatureChangeRequest,
    IUiTemperatureSceneChangeRequest,
    SceneStateResponse
} from "./StateStructure";
import {BrightnessUpdate} from "../../model/LightAction";
import {LightState} from "../../model/Light";
import {GroupState, GroupStateMap} from "../structure/HomeStructure";
import {RootState} from "../store";
import {changeSensorLock} from "../structure/structureSlice";


export interface IChangeScene {
    zoneId: string;
    sceneId: string;
}

export interface IExpandGroupChange {
    zoneId: string;
    groupId: string;
}

const initialState: HomeState = {
    loaded: false,
    zones: {},
    variables: {},
    sensors: {},
    expandedGroups: {},
};

function updateActionState(existingState: LightState, action: IoActionType) {
    // @ts-ignore
    const {brightness, color, animationId, speed, time, stepTime} = action;

    existingState.brightness = brightness;
    existingState.animationId = animationId;
    existingState.color = color;
    existingState.speed = speed;
    existingState.time = time;
    existingState.stepTime = stepTime;
}

const findStateById = (parent: GroupState, ioId: string): GroupState | undefined => {
    if (parent.state.ioId === ioId) {
        return parent;
    }

    if (!parent.children) return undefined;

    for (let child of parent.children) {
        const foundState: GroupState | undefined = findStateById(child, ioId);
        if (foundState != null) {
            return foundState;
        }
    }
};

export const selectLightById = (state: RootState, zoneId: string, ioId: string) => {
    let zone = state.zone.zones[zoneId];
    const groupState: GroupStateMap = zone.groupState;
    for (let id of Object.keys(groupState)) {
        const group = zone.groupState[id];
        if (id === ioId) {
            return group;
        }
        let existingState = findStateById(group, ioId);
        if (existingState) {
            return existingState;
        }
    }
    return undefined;
}

export const stateSlice = createSlice({
    name: 'zoneStates',
    initialState,
    reducers: {
        updateScene: (state, action: PayloadAction<IChangeScene>) => {
            const {zoneId, sceneId} = action.payload;
            const zone = state.zones[zoneId];

            if (zone) {
                zone.activeScene = sceneId;
            }
        },
        updateSensorLock: (state, action) => {
            const resp: SensorLockRequest = action.payload;

            debugger;
            const sensor = state.sensors[resp.sensorId];
            if (sensor) {
                sensor.lock = !resp.lock;
            }
        },
        toggleExpandGroup(state,  action: PayloadAction<IExpandGroupChange>) {
            const {zoneId, groupId} = action.payload;
            state.expandedGroups[groupId] = !state.expandedGroups[groupId];
        },
        updateBrightness: (state, a: PayloadAction<BrightnessUpdate>) => {
            const {zoneId, ioId, brightness} = a.payload;
            const zone = state.zones[zoneId];

            Object.keys(zone.groupState).forEach(id => {
                const group = zone.groupState[id];
                let existingState = findStateById(group, ioId);
                if (existingState) {
                    existingState.state.brightness = brightness;
                    return;
                }
            })
        },
        updateState: (state, a: PayloadAction<ZoneActionUpdate>) => {
            const {zoneId, action} = a.payload;
            const zone = state.zones[zoneId];

            Object.keys(zone.groupState).forEach(id => {
                const group = zone.groupState[id];
                let existingState = findStateById(group, action.ioId);
                if (existingState) {
                    updateActionState(existingState.state, action);
                    return;
                }
            });
        },
        updateTemperature: (state, a: PayloadAction<IUiTemperatureChangeRequest>) => {
            const {zoneId, sceneId, rangeId, temperature} = a.payload;
            const ranges = state.zones[zoneId].temperatureState[sceneId].ranges;
            let range = ranges.find(r => r.id === rangeId);
            if (range) range.temperature = temperature;
        }
    }, extraReducers(builder) {
        builder
            .addCase(fetchZonesState.fulfilled, (state, action) => {
               const resp = action.payload;
               state.zones = resp.zones;
               state.variables = resp.variables;
               state.sensors = resp.sensors;
               state.loaded = true;
            })
            .addCase(pushScene.fulfilled, (state, action) => {
                const resp: SceneStateResponse = action.payload;
                const zone = state.zones[resp.zoneId];
                if (zone) {
                    zone.activeScene = resp.id;
                    zone.groupState = resp.groupState;
                }
            })
            .addCase(resetScene.fulfilled, (state, action) => {
                const resp: SceneStateResponse = action.payload;
                const zone = state.zones[resp.zoneId];
                if (zone) {
                    zone.activeScene = resp.id;
                    zone.groupState = resp.groupState;
                }
            })
            .addCase(pushLightActions.fulfilled, (state, action) => {
                const resp: SceneStateResponse = action.payload;
                const zone = state.zones[resp.zoneId];
                if (zone) {
                    zone.activeScene = resp.id;
                    zone.groupState = resp.groupState;
                }
            })
            .addCase(pushVariable.fulfilled, (state, action) => {
                const resp: VarChangeRequest = action.payload;
                if (resp.zoneId) {
                    const zone = state.zones[resp.zoneId];
                    zone.variables[resp.name] = resp.value;
                } else {
                    state.variables[resp.name] = resp.value;
                }
            })
            .addCase(pushTemperatureScene.fulfilled, (state, action) => {
                const resp: IUiTemperatureSceneChangeRequest = action.payload;
                if (resp.zoneId) {
                    const zone = state.zones[resp.zoneId];
                    zone.activeTemperatureScene = resp.sceneId;
                }
            })

    }
});

export const fetchZonesState = createAsyncThunk('action/fetchZonesState',
    async () => {

        const {baseUrl, apiPath, zones} = API;
        const URL = `${baseUrl()}/${apiPath}/${zones}`;
        const response = await fetch(URL, get())
        return response.json();
    });

export const pushScene = createAsyncThunk('action/pushScene',
    async (action: IChangeScene) => {

        const {baseUrl, apiPath, zone} = API;
        const URL = `${baseUrl()}/${apiPath}/${zone}/${action.zoneId}/${action.sceneId}`;
        const response = await fetch(URL, post({}))
        return response.json();
    });

export const pushSceneDelay = createAsyncThunk('action/pushSceneDelay',
    async (action: IChangeScene) => {

        const {baseUrl, apiPath, zone} = API;
        const URL = `${baseUrl()}/${apiPath}/${zone}/${action.zoneId}/${action.sceneId}/delay`;
        const response = await fetch(URL, post({}));
        return response.json();
    });

export const resetScene = createAsyncThunk('action/resetScene',
    async (action: IChangeScene) => {

        const {baseUrl, apiPath, zone} = API;
        const URL = `${baseUrl()}/${apiPath}/${zone}/${action.zoneId}/${action.sceneId}/reset`;
        const response = await fetch(URL, post({}))
        return response.json();
    });

export const pushLightActions = createAsyncThunk('action/pushLightActions2',
    async (actionRequest: ActionRequest | undefined) => {

        const {baseUrl, apiPath, ioActions} = API;
        const URL = `${baseUrl()}/${apiPath}/${ioActions}`;
        const response = await fetch(URL, post(actionRequest));
        return response.json();
    });

export const pushVariable = createAsyncThunk('action/pushVariable',
    async (actionRequest: VarChangeRequest) => {

        const {baseUrl, apiPath, variable} = API;
        const URL = `${baseUrl()}/${apiPath}/${variable}`;
        const response = await fetch(URL, post(actionRequest));
        return response.json();
    });

export const pushTemperature = createAsyncThunk('action/pushTemperature',
    async (actionRequest: IUiTemperatureChangeRequest) => {

        const {baseUrl, apiPath, temperature} = API;
        const URL = `${baseUrl()}/${apiPath}/${temperature}`;
        const response = await fetch(URL, post(actionRequest));
        return response.json();
    });

export const pushTemperatureScene = createAsyncThunk('action/pushTemperatureScene',
    async (actionRequest: IUiTemperatureSceneChangeRequest) => {

        const {baseUrl, apiPath, temperatureScene} = API;
        const URL = `${baseUrl()}/${apiPath}/${temperatureScene}`;
        const response = await fetch(URL, post(actionRequest));
        return response.json();
    });


export const {
    updateScene,
    updateState,
    updateBrightness,
    toggleExpandGroup,
    updateSensorLock,
    updateTemperature,
} = stateSlice.actions;

export const zonesStateSelector = () => (state: RootState) => state.zone.zones;
export const sensorsStateSelector = () => (state: RootState) => state.zone.sensors;
export const temperatureStateSelector = (zoneId: string) => (state: RootState) => state.zone.zones[zoneId].temperatureState;

export default stateSlice.reducer