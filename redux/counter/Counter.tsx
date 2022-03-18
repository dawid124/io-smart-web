import React, {useState} from 'react'

import {useAppSelector, useAppDispatch} from '../hooks'

import {decrement, increment} from './counterSlice'

export function Counter() {
    // The `state` arg is correctly typed as `RootState` already
    const count = useAppSelector((state) => state.counter.value)
    const dispatch = useAppDispatch()

    return (
        <div>
            <div>{count}</div>
            <button onClick={() => dispatch(increment())}>click</button>
        </div>
    )
    // omit rendering logic
}