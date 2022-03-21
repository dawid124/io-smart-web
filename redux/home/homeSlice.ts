import {LightState} from "../../model/Light";
import {IoAction, IoState, IoType} from "../../model/Action";
import {createAsyncThunk, createSlice, PayloadAction} from "@reduxjs/toolkit";
import {API, post} from "../../constants/Api";

interface HomeState {
    lights: LightState[],
}

// const dispatch = useDispatch();

const initialState: HomeState = {
    lights: [{
        ioId: 'f0-kitchen-1',
        ioType: IoType.NEO,
        animationId: 0,
        name: 'Kuchnia główna',
        brightness: 255,
        color: {
            R: 0, G: 0, B: 0, W: 255
        }
    }, {
        ioId: 'f0-dinning-1',
        ioType: IoType.RGBW,
        name: 'Jadalnia',
        brightness: 100,
        color: {
            R: 0, G: 0, B: 0, W: 255
        }
    }]
}


export const homeSlice = createSlice({
    name: 'home',
    initialState,
    reducers: {
        updateState: (state, actions: PayloadAction<LightState[]>) => {
            return {
                ...state,
                lights: [
                    ...state.lights,
                    ...actions.payload
                ]
            }
        },
        // @ts-ignore
        sendAction: (state, action: PayloadAction<IoAction>) => {
            const {ioId, brightness, color, animationId} = action.payload;
            const existingState = state.lights.find(l => l.ioId === ioId);
            // @ts-ignore
            existingState.brightness = brightness;
            // @ts-ignore
            existingState.animationId = animationId;
            // @ts-ignore
            existingState.color = color;
            // return {
            //     lights: state.lights.map((light, i) => light.ioId === ioId ? {...light, brightness, color} : light)
            // }
        },
    }, extraReducers(builder) {
        builder
            .addCase(pushAction.pending, (state, action) => {

                // state.status = 'loading'
            })
            .addCase(pushAction.fulfilled, (state, action) => {

                // state.status = 'succeeded'
                // // Add any fetched posts to the array
                // state.posts = state.posts.concat(action.payload)
            })
            .addCase(pushAction.rejected, (state, action) => {
                // state.status = 'failed'
                // state.error = action.error.message
            })
    }
})

export const pushAction = createAsyncThunk('action/push', async (action: IoAction | undefined) => {
    const {baseUrl, apiPath, ioActions} = API;
    const URL = `${baseUrl}/${apiPath}/${ioActions}`;
    const response = await fetch(URL, post(action))
    return response.body;
})

export const { updateState, sendAction } = homeSlice.actions

export default homeSlice.reducer