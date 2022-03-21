import {LightState} from "../../model/Light";
import {IoAction, IoState, IoType} from "../../model/Action";
import {createAsyncThunk, createSlice, PayloadAction} from "@reduxjs/toolkit";
import {API, post} from "../../constants/Api";

interface HomeState {
    lights: LightState[]
}

// const dispatch = useDispatch();

const initialState: HomeState = {
    lights: [{
        ioId: 'rgbw-tv',
        ioType: IoType.RGBW,
        name: 'TV',
        brightness: 0,
        color: {
            r: 0, g: 0, b: 0, w: 255
        }
    }, {
        ioId: 'rgbw-dinner',
        ioType: IoType.RGBW,
        name: 'Jadalnia',
        brightness: 0,
        color: {
            r: 0, g: 0, b: 0, w: 255
        }
    }, {
        ioId: 'rgbw-kitchen',
        ioType: IoType.RGBW,
        name: 'Jadalnia 2',
        brightness: 0,
        color: {
            r: 0, g: 0, b: 0, w: 255
        }
    }, {
        ioId: 'neo-kitchen',
        ioType: IoType.NEO,
        name: 'Kuchnia',
        brightness: 0,
        animationId: 0,
        speed: 1,
        color: {
            r: 0, g: 0, b: 0, w: 255
        }
    }, {
        ioId: 'neo-test',
        ioType: IoType.NEO,
        name: 'Test',
        brightness: 0,
        animationId: 0,
        speed: 1,
        color: {
            r: 0, g: 0, b: 0, w: 255
        }
    }, {
        ioId: 'rgbw-office',
        ioType: IoType.RGBW,
        name: 'Biuro',
        brightness: 0,
        color: {
            r: 0, g: 0, b: 0, w: 255
        }
    }

    ]
};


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
                // debugger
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
    const req = {
        actions: [action]
    };
    const response = await fetch(URL, post(req))
    return response.body;
})

export const { updateState, sendAction } = homeSlice.actions

export default homeSlice.reducer