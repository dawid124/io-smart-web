import {GroupLightState, LightState} from "../../model/Light";
import styled from "styled-components";
import {Image, StyleSheet, TouchableOpacity} from "react-native";
import Slider from '@mui/material/Slider';
import React, {useRef, useState} from 'react';
import {ColorModal} from "./ColorModal";
import {useAppDispatch} from "../../redux/hooks";
import {
    pushLightActions,
    updateBrightness,
    updateGroupBrightness, updateState, updateStates
} from '../../redux/home/homeSlice'
import {EIoActionType, IoActionType} from "../../model/Action";
import {Scene} from "../../model/State";
import {UiSlider} from "../ui/BaseUi";
import {EIoLightAction, IoLedAction, IoNeoAction} from "../../model/LightAction";

export enum ELightType {
    LED, CCT, RGB, RGBW, RGBWW, NEO
}

interface ILightSlider {
    zoneId: string,
    scene: Scene,
    initialState: LightState | GroupLightState,
}

const SliderContainer = styled.div`
  display: flex;
  position: relative;
  //flex-direction: column;
  //justify-content: center;
  align-items: center;
  width: 100%;

  label {
    width: 100%;
    text-align: center;
    display: block;
    position: absolute;
    top: -5px;
  }
`

const styles = StyleSheet.create({
    tinyLogo: {
        width: 28,
        height: 28,
        marginRight: 10,
    },
});

export const LightSlider = ({initialState, scene, zoneId}: ILightSlider) => {
    const isGroup = (initialState as GroupLightState).lightIds;
    const [modalVisible, setModalVisible] = useState(false);
    const pushActionTimeOut = useRef<NodeJS.Timeout>();
    const dispatch = useAppDispatch();

    const delaySend = (fn: Function) => {
        if (pushActionTimeOut.current) clearTimeout(pushActionTimeOut?.current);

        pushActionTimeOut.current = setTimeout(() => {
            fn();
            pushActionTimeOut.current = undefined;
        },500)
    }

    const sendOnlyBrightnessStandard = (brightness: number) => {
        dispatch(updateBrightness({zoneId, ioId: initialState.ioId, brightness}))

        delaySend(() => {
            dispatch(pushLightActions([{...initialState, brightness: brightness, action: EIoLightAction.CHANGE}]))
        })
    }

    const sendOnlyBrightnessGroup = (brightness: number) => {

        const action: IoActionType = {
            ...initialState, brightness, action: EIoLightAction.CHANGE
        }

        const actions: IoActionType[] = [];
        (initialState as GroupLightState).lightIds.forEach(id => {
            const baseLight = scene.lights.find(bl => bl.ioId === id);
            if (baseLight) {
                actions.push({...baseLight, brightness, action: EIoLightAction.CHANGE})
            }
        })

        dispatch(updateStates({zoneId, actions, groupAction: action}))
        delaySend(() => dispatch(pushLightActions(actions)))
    }

    const sendOnlyBrightness = (brightness: number) => {
        console.log("sendOnlyBrightness");
        debugger
        if (isGroup) {
            sendOnlyBrightnessGroup(brightness);
        } else {
            sendOnlyBrightnessStandard(brightness);
        }
    }

    const send = (state: LightState) => {
        console.log("send");
        debugger
        if (isGroup) {
            sendGroup((state as GroupLightState));
        } else {
            sendStandard(state);
        }
    }

    const sendStandard = (state: LightState) => {
        console.log("sendStandard");
        const action: IoActionType = {
            ...state, action: EIoLightAction.CHANGE
        }

        dispatch(updateState({zoneId, action}))

        delaySend(() => dispatch(pushLightActions([action])))
    }

    const sendGroup = (state: GroupLightState) => {
        const action: IoActionType = {
            ...state, action: EIoLightAction.CHANGE
        }

        const actions: IoActionType[] = [];
        state.lightIds.forEach(id => {
            const baseLight = scene.lights.find(bl => bl.ioId === id);
            if (baseLight) {
                actions.push({...state, ioType: baseLight.ioType, ioId: id, action: EIoLightAction.CHANGE})
            }
        })

        dispatch(updateStates({zoneId, actions, groupAction: action}))

        delaySend(() => dispatch(pushLightActions(actions)))
    }

    console.log('rerender');

    return (

            <SliderContainer>
                <TouchableOpacity onPress={() => setModalVisible(true)}>
                    <Image
                        style={styles.tinyLogo}
                        source={require('../../assets/images/color-picker.png')}
                    />
                </TouchableOpacity>
                <div className='color-picker-icon'/>
                <label>{initialState.name}</label>
                {/*<Slider*/}
                {/*    valueLabelDisplay="auto"*/}
                {/*    min={0}*/}
                {/*    max={255}*/}
                {/*    onChange={(e, v: any) => { console.log('change: ' + v); sendOnlyBrightness(v) }}*/}
                {/*    value={initialState.brightness}*/}
                {/*    defaultValue={255}*/}
                {/*/>*/}
                <UiSlider type="range" name="volume" value={initialState.brightness}
                       onChange={(e: any) => { sendOnlyBrightness(Number(e.target.value)) }}
                       step={5}
                       min="0" max="255"/>

                <ColorModal hideModal={() => setModalVisible(false)}
                            initialState={initialState}
                            apply={(state) => { send(state) }}
                            visible={modalVisible}/>
            </SliderContainer>

    )
}