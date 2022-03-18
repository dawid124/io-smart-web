import { configureStore } from '@reduxjs/toolkit'
import counter from './counter/counterSlice';
import home from './home/homeSlice';
import action from './action/actionSlice';

export const store = configureStore({
    reducer: {
        action: action,
        home: home,
        counter: counter,
    },
})

// Infer the `RootState` and `AppDispatch` types from the store itself
export type RootState = ReturnType<typeof store.getState>
// Inferred type: {posts: PostsState, comments: CommentsState, users: UsersState}
export type AppDispatch = typeof store.dispatch