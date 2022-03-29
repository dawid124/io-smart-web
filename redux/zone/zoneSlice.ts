import {createAsyncThunk, createSlice, PayloadAction} from "@reduxjs/toolkit";
import {homeSlice, pushActiveLightScene, pushLightActions} from "../home/homeSlice";
import {IChangeScene} from "../../model/State";
import {DefaultChangeParam, IoActionType} from "../../model/Action";
import {API, get, post} from "../../constants/Api";

export interface Zone {
    id: string;
    activeScene: string;
}

interface ZoneMapType {
    [key: string]: Zone;
}

export interface ZoneState {
    loaded: boolean;
    zones: ZoneMapType;
}

const initialState: ZoneState = {
    loaded: false,
    zones: {}
}

export const zoneSlice = createSlice({
    name: 'zone',
    initialState,
    reducers: {
        setZones: (state, action: PayloadAction<IChangeScene>) => {

        },
        updateScene: (state, action: PayloadAction<IChangeScene>) => {
            const {zoneId, sceneId} = action.payload;
            const zone = state.zones[zoneId];

            if (zone) {
                zone.activeScene = sceneId;
            }
        },
    }, extraReducers(builder) {
        builder
            .addCase(fetchZonesState.fulfilled, (state, action) => {
               const resp = action.payload;
               state.zones = resp.zones;
               state.loaded = true;
            })
            .addCase(pushScene.fulfilled, (state, action) => {
                const resp = action.payload;
                debugger
                const zone = state.zones[resp.zoneId];
                if (zone) {
                    zone.activeScene = resp.sceneId;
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
    })

export const pushScene = createAsyncThunk('action/pushScene',
    async (action: IChangeScene) => {

        const {baseUrl, apiPath, zone} = API;
        const URL = `${baseUrl}/${apiPath}/${zone}/${action.zoneId}/${action.sceneId}`;
        const response = await fetch(URL, post({}))
        return response.json();
    })

export const {
    updateScene,
} = zoneSlice.actions

export default zoneSlice.reducer