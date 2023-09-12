import { configureStore } from '@reduxjs/toolkit'
import counter from './counter/counterSlice';
import sound from './sound/soundSlice';
import zone from './zone/stateSlice';
import settings from './settings/settingsSlice';
import structure from './structure/structureSlice';

export const store = configureStore({
    reducer: {
        settings: settings,
        zone: zone,
        structure: structure,
        sound: sound,
        counter: counter,
    },
    middleware: (getDefaultMiddleware) => {
       return  getDefaultMiddleware({
            serializableCheck: false
        })
    },
})

// Infer the `RootState` and `AppDispatch` types from the store itself
export type RootState = ReturnType<typeof store.getState>
// Inferred type: {posts: PostsState, comments: CommentsState, users: UsersState}
export type AppDispatch = typeof store.dispatch