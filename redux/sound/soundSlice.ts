import {SoundDefinition, SoundLightDefinition, SoundStructure} from "./soundStructure";
import {createAsyncThunk, createSlice, PayloadAction} from "@reduxjs/toolkit";
import {API, get, post} from "../../constants/Api";
import {ActionRequest} from "../../model/Action";
import {IExpandGroupChange, stateSlice} from "../zone/stateSlice";
import {LightColor} from "../../model/Light";
import {RootState} from "../store";

const initialState: SoundStructure = {
    presets: [],
    soundDefinition: undefined,
    expandedGroups: {},
    loaded: false
}

export const soundSlice = createSlice({
    name: 'sound',
    initialState,
    reducers: {
        toggleExpandSoundDef(state, action: PayloadAction<string>) {
            state.expandedGroups[action.payload] = !state.expandedGroups[action.payload];
        },
    }, extraReducers(builder) {
        builder
            .addCase(fetchSoundDefinitions.fulfilled, (state, action) => {
                const resp = action.payload;
                state.presets = resp.presets;
                state.soundDefinition = resp.soundDefinition;
                state.loaded = true;
            })
            .addCase(changePreset.fulfilled, (state, action) => {
                const resp = action.payload;
                state.presets = resp.presets;
                state.soundDefinition = resp.soundDefinition;
                state.loaded = true;
            })
            .addCase(pushNewAllColor.fulfilled, (state, action) => {
                const resp = action.payload;
                state.presets = resp.presets;
                state.soundDefinition = resp.soundDefinition;
                state.loaded = true;
            })
            .addCase(pushNewSoundDef.fulfilled, (state, action) => {
                const resp = action.payload;
                const currentDef = state.soundDefinition?.lightDefinitions.find(def => def.ioId === resp.ioId);
                if (currentDef) {
                    currentDef.active = resp.active;
                    currentDef.toneType = resp.toneType;
                    currentDef.effect = resp.effect;
                    currentDef.toneIndex = resp.toneIndex;
                    currentDef.scale = resp.scale;
                    currentDef.color = resp.color;
                    currentDef.threshold = resp.threshold;
                    currentDef.minBrightness = resp.minBrightness;
                    currentDef.initialBrightness = resp.initialBrightness;
                    currentDef.staticLeds = resp.staticLeds;
                    currentDef.animationId = resp.animationId;
                    currentDef.subAnimationId = resp.subAnimationId;
                }
            })
    }
});

export const fetchSoundDefinitions = createAsyncThunk('action/fetchSoundDefinitions',
    async () => {
        const {baseUrl, apiPath, sound} = API;
        const URL = `${baseUrl()}/${apiPath}/${sound}`;
        const response = await fetch(URL, get());
        return response.json();
    });
export const pushNewSoundDef = createAsyncThunk('action/pushBlindActions',
    async (definition: SoundLightDefinition | undefined) => {

    debugger;
        const {baseUrl, apiPath, soundDefinition} = API;
        const URL = `${baseUrl()}/${apiPath}/${soundDefinition}`;
        const response = await fetch(URL, post(definition));
        return response.json();
    });
export const pushNewAllColor = createAsyncThunk('action/pushNewAllColor',
    async (color: LightColor | undefined) => {

        const {baseUrl, apiPath, soundDefinitionAllColor} = API;
        const URL = `${baseUrl()}/${apiPath}/${soundDefinitionAllColor}`;
        const response = await fetch(URL, post(color));
        return response.json();
    });
export const changePreset = createAsyncThunk('action/changePreset',
    async (presetId: string) => {

        const {baseUrl, apiPath, soundPreset} = API;
        const URL = `${baseUrl()}/${apiPath}/${soundPreset}/${presetId}`;
        const response = await fetch(URL, get());
        return response.json();
    });

export const {
    toggleExpandSoundDef
} = soundSlice.actions;


export default soundSlice.reducer