import {createSlice, PayloadAction} from "@reduxjs/toolkit";
import {EMode, SettingsStructure} from "./settingsStructure";
import {RootState} from "../store";

const initialState: SettingsStructure = {
    mode: EMode.STANDARD,
}

export const settingsSlice = createSlice({
    name: 'settings',
    initialState,
    reducers: {
        changeMode(state, action: PayloadAction<EMode>) {
            state.mode = action.payload;
        },
    }
});


export const {
    changeMode
} = settingsSlice.actions;

export const settingsSelector = () => (state: RootState) => state.settings;

export default settingsSlice.reducer