import {GroupLightState, LightState} from "../../model/Light";
import {
    DefaultChangeParam, EIoActionType,
    IoAction,
    IoActionType,
    ZoneActionsUpdate,
    ZoneActionUpdate
} from "../../model/Action";
import {createAsyncThunk, createSlice, PayloadAction} from "@reduxjs/toolkit";
import {API, post} from "../../constants/Api";
import {initialState} from "../../model/InitialState";
import {HomeState, IChangeScene} from "../../model/State";
import {BrightnessUpdate, EIoLightAction, IoLightActionType} from "../../model/LightAction";
import {BlindCheckedUpdate} from "../../model/Blind";


function updateActionState(existingState: LightState | GroupLightState, action: IoActionType) {
    // @ts-ignore
    const {brightness, color, animationId, speed, time, stepTime} = action;

    existingState.brightness = brightness;
    existingState.animationId = animationId;
    existingState.color = color;
    existingState.speed = speed;
    existingState.time = time;
    existingState.stepTime = stepTime;
}

export const homeSlice = createSlice({
    name: 'home',
    initialState,
    reducers: {
        updateScene: (state, action: PayloadAction<IChangeScene>) => {
            const { zoneId, sceneId } = action.payload;
            const zone = state.zones.find(z => z.id === zoneId);

            if (zone) {
                const scene = zone.scenes.find(s => s.id === sceneId);
                if (scene) zone.activeScene = { ...scene };
            }
        },
        updateState: (state, a: PayloadAction<ZoneActionUpdate>) => {
            const {zoneId, action} = a.payload;
            const zone = state.zones.find(z => z.id === zoneId);
            if (!zone) {
                return;
            }

            const existingState = zone.activeScene.lights.find(l => l.ioId === action.ioId);
            if (existingState) {
                updateActionState(existingState, action);
            }
        },
        updateStates: (state, a: PayloadAction<ZoneActionsUpdate>) => {
            const {zoneId, actions, groupAction} = a.payload;
            const zone = state.zones.find(z => z.id === zoneId);
            if (!zone) {
                return;
            }

            const existingGroup = zone.activeScene.groups && zone.activeScene.groups.find(l => l.ioId === groupAction.ioId);
            if (existingGroup) {
                updateActionState(existingGroup, groupAction);
            }


            actions.forEach(action => {
                const existingState = zone.activeScene.lights.find(l => l.ioId === action.ioId);
                if (existingState) {
                    updateActionState(existingState, action);
                }
            })
        },
        updateBrightness: (state, a: PayloadAction<BrightnessUpdate>) => {
            const {zoneId, ioId, brightness} = a.payload;
            const zone = state.zones.find(z => z.id === zoneId);
            if (!zone) {
                return;
            }

            const existingState = zone.activeScene.lights.find(l => l.ioId === ioId);
            if (existingState) {
                existingState.brightness = brightness;
            }
        },
        updateGroupBrightness: (state, a: PayloadAction<BrightnessUpdate>) => {
            const {zoneId, ioId, brightness} = a.payload;
            const zone = state.zones.find(z => z.id === zoneId);
            if (!zone) {
                return;
            }

            const existingGroup = zone.activeScene.groups && zone.activeScene.groups.find(l => l.ioId === ioId);
            if (existingGroup) {
                existingGroup.brightness = brightness;

                existingGroup.lightIds.forEach(lightId => {
                    const existingState = zone.activeScene.lights.find(l => l.ioId === lightId);
                    if (existingState) {
                        existingState.brightness = brightness;
                    }
                })
            }
        },
        updateBlindChecked: (state, a: PayloadAction<BlindCheckedUpdate>) => {
            const {zoneId, ioId, checked} = a.payload;
            const zone = state.zones.find(z => z.id === zoneId);
            if (!zone) {
                return;
            }
            const existingBlind = zone.blinds?.find(b => b.ioId === ioId);
            if (existingBlind) existingBlind.checked = checked;
        }
    }, extraReducers(builder) {
        builder
            .addCase(pushLightActions.pending, (state, action) => {})
            .addCase(pushLightActions.fulfilled, (state, action) => {})
            .addCase(pushLightActions.rejected, (state, action) => {})
    }
})

export const pushLightActions = createAsyncThunk('action/pushLightActions',
    async (actions: IoActionType[] | undefined) => {

    console.log("action/pushActions");
    const {baseUrl, apiPath, ioActions} = API;
    const URL = `${baseUrl}/${apiPath}/${ioActions}`;
    const req = {
        actions: actions?.map(a => { return {...a, ...DefaultChangeParam}})
    };
    const response = await fetch(URL, post(req))
    return response.body;
})

export const pushActiveLightScene = createAsyncThunk('action/pushActiveLightScene',
    async (zoneId: string, {getState}) => {

    const {baseUrl, apiPath, ioActions} = API;
    const URL = `${baseUrl}/${apiPath}/${ioActions}`;

    // @ts-ignore
    const state: HomeState =  getState().home;
    const zone = state.zones.find(z => z.id === zoneId);
    if (!zone) {
        return;
    }

    const req = {
        zoneId,
        sceneId: zone.activeScene.id,
        actions: zone.activeScene.lights.map(l => { return { ...l, ...DefaultChangeParam, action: EIoLightAction.CHANGE }})
    };

    const response = await fetch(URL, post(req));
    return response.body;
})

export const pushBlindActions = createAsyncThunk('action/pushBlindActions',
    async (actions: IoActionType[] | undefined, {getState}) => {

    const {baseUrl, apiPath, ioBlinds} = API;
    const URL = `${baseUrl}/${apiPath}/${ioBlinds}`;
    const req = {
        actions: actions
    };
    const response = await fetch(URL, post(req))
    return response.body;
})

export const {
    updateScene,
    updateState,
    updateBlindChecked,
    updateStates,
    updateBrightness,
    updateGroupBrightness
} = homeSlice.actions

export default homeSlice.reducer