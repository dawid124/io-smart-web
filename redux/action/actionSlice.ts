import {createSlice, PayloadAction} from "@reduxjs/toolkit";
import {IoAction} from "../../model/Action";
import ActionService from "../../services/ActionService";
import {counterSlice} from "../counter/counterSlice";

interface ActionState {
    floors: string[]
}

const initialState: ActionState = {
    floors: []
}
export const actionSlice = createSlice({
    name: 'home',
    initialState,
    reducers: {

    },
})

// export const { sendAction } = actionSlice.actions

export default actionSlice.reducer