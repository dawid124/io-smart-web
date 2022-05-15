import { configureStore } from '@reduxjs/toolkit'
import counter from './counter/counterSlice';
import home from './home/homeSlice';
import zone from './zone/stateSlice';
import structure from './structure/structureSlice';

export const store = configureStore({
    reducer: {
        zone: zone,
        home: home,
        structure: structure,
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