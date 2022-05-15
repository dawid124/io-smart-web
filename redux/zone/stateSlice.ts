import {createAsyncThunk, createSlice, PayloadAction} from "@reduxjs/toolkit";
import {IChangeScene} from "../../model/State";
import {ActionRequest, IoActionType, ZoneActionUpdate} from "../../model/Action";
import {API, get, post} from "../../constants/Api";
import {HomeState, SceneStateResponse, ZoneState} from "./StateStructure";
import {BrightnessUpdate} from "../../model/LightAction";
import {LightState} from "../../model/Light";
import {BlindCheckedUpdate} from "../../model/Blind";



const initialState: HomeState = {
    loaded: false,
    zones: {}
}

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
        updateBrightness: (state, a: PayloadAction<BrightnessUpdate>) => {
            const {zoneId, ioId, brightness} = a.payload;
            const zone = state.zones[zoneId];

            let existingState = zone.deviceState[ioId];
            if (!existingState) existingState = zone.groupState[ioId];

            if (existingState) existingState.brightness = brightness;
        },
        updateState: (state, a: PayloadAction<ZoneActionUpdate>) => {
            const {zoneId, action} = a.payload;
            const zone = state.zones[zoneId];

            let existingState = zone.deviceState[action.ioId];
            if (!existingState) existingState = zone.groupState[action.ioId];

            if (existingState) {
                updateActionState(existingState, action);
            }
        }
    }, extraReducers(builder) {
        builder
            .addCase(fetchZonesState.fulfilled, (state, action) => {
               const resp = action.payload;
               state.zones = resp.zones;
               state.loaded = true;
            })
            .addCase(pushScene.fulfilled, (state, action) => {
                const resp: SceneStateResponse = action.payload;
                const zone = state.zones[resp.zoneId];
                if (zone) {
                    zone.activeScene = resp.id;
                    zone.deviceState = resp.deviceState;
                    zone.groupState = resp.groupState;
                }
            })
            .addCase(pushLightActions.fulfilled, (state, action) => {
                const resp: SceneStateResponse = action.payload;
                const zone = state.zones[resp.zoneId];
                debugger
                if (zone) {
                    zone.activeScene = resp.id;
                    zone.deviceState = resp.deviceState;
                    zone.groupState = resp.groupState;
                }
            })
    }
})

export const fetchZonesState = createAsyncThunk('action/fetchZonesState',
    async () => {

        const {baseUrl, apiPath, zones} = API;
        const URL = `${baseUrl}/${apiPath}/${zones}`;
        const response = await fetch(URL, get())
        return response.json();
    });

export const pushScene = createAsyncThunk('action/pushScene',
    async (action: IChangeScene) => {

        const {baseUrl, apiPath, zone} = API;
        const URL = `${baseUrl}/${apiPath}/${zone}/${action.zoneId}/${action.sceneId}`;
        const response = await fetch(URL, post({}))
        return response.json();
    });

export const pushLightActions = createAsyncThunk('action/pushLightActions2',
    async (actionRequest: ActionRequest | undefined) => {

        console.log("action/pushActions");
        const {baseUrl, apiPath, ioActions} = API;
        const URL = `${baseUrl}/${apiPath}/${ioActions}`;
        const response = await fetch(URL, post(actionRequest));
        return response.json();
    });

export const {
    updateScene,
    updateState,
    updateBrightness,
} = stateSlice.actions;

export default stateSlice.reducer