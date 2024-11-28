import {createAsyncThunk, createSlice, PayloadAction} from "@reduxjs/toolkit";
import {API, get, post} from "../../constants/Api";
import {HomeStructure} from "./HomeStructure";
import {BlindCheckedUpdate} from "../../model/Blind";
import {ActionRequest, MacroRequest, SensorLockRequest} from "../../model/Action";
import {RootState} from "../store";
import {useAppDispatch} from "../hooks";

const initialState: HomeStructure = {
    zones: {},
    downBlindMacros: {},
    rightSliderStructure: {},
    loaded: false
}

export const structureSlice = createSlice({
    name: 'structure',
    initialState,
    reducers: {
        updateBlindChecked: (state, a: PayloadAction<BlindCheckedUpdate>) => {
            const {zoneId, ioId, checked} = a.payload;
            const zone = state.zones[zoneId];
            if (!zone) {
                return;
            }
            const existingBlind = zone.blinds?.find(b => b.ioId === ioId);
            if (existingBlind) existingBlind.checked = checked;
        }
    }, extraReducers(builder) {
        builder
            .addCase(fetchStructure.fulfilled, (state, action) => {
                const resp = action.payload;
                state.zones = resp.zones;
                state.downBlindMacros = resp.downBlindMacros;
                Object.keys(state.zones).forEach(z => {
                    const blinds = state.zones[z].blinds;
                    if (blinds) blinds.forEach(b => b.checked = true);
                });
                state.loaded = true;
            })
            .addCase(fetchRightSliderStructure.fulfilled, (state, action) => {
                state.rightSliderStructure = action.payload;
            })

    }
});

export const fetchStructure = createAsyncThunk('action/fetchStructure',
    async () => {
        const {baseUrl, apiPath, structure} = API;
        const URL = `${baseUrl()}/${apiPath}/${structure}`;
        const response = await fetch(URL, get());
        return response.json();
    });

export const fetchRightSliderStructure = createAsyncThunk('action/fetchRightSliderStructure',
    async () => {
        const {baseUrl, apiPath, rightSliderStructure} = API;
        const URL = `${baseUrl()}/${apiPath}/${rightSliderStructure}`;
        const response = await fetch(URL, get());
        return response.json();
    });

export const pushBlindActions = createAsyncThunk('action/pushBlindActions',
    async (actionRequest: ActionRequest | undefined) => {

        const {baseUrl, apiPath, blinds} = API;
        const URL = `${baseUrl()}/${apiPath}/${blinds}`;
        const response = await fetch(URL, post(actionRequest))
        return response.body;
    });
export const pushMacroActions = createAsyncThunk('action/pushMacroActions',
    async (actionRequest: MacroRequest | undefined) => {

        const {baseUrl, apiPath, macros} = API;
        const URL = `${baseUrl()}/${apiPath}/${macros}`;
        const response = await fetch(URL, post(actionRequest))
        return response.body;
    });

export const changeSensorLock = createAsyncThunk('action/changeSensorLock',
    async (sensorLockRequest: SensorLockRequest) => {

        const {baseUrl, apiPath, sensorLock} = API;
        const URL = `${baseUrl()}/${apiPath}/${sensorLock}`;
        const response = await fetch(URL, post(sensorLockRequest));
        return response.json();
    });

export const {
    updateBlindChecked
} = structureSlice.actions;

export const rightSliderStructureSelector = () => (state: RootState) => state.structure.rightSliderStructure;
export const zonesStructureSelector = () => (state: RootState) => state.structure.zones;
export const temperatureStructureSelector = (zoneId: string) => (state: RootState) => state.structure.zones[zoneId].temperature;

export default structureSlice.reducer