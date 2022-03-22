import {GroupLightState, LightState} from "../../model/Light";
import styled from "styled-components";
import {Image, StyleSheet, TouchableOpacity} from "react-native";
import Slider from '@mui/material/Slider';
import React, {useRef, useState} from 'react';
import {ColorModal} from "./ColorModal";
import {useAppDispatch} from "../../redux/hooks";
import {
    pushActions,
    pushActiveScene,
    updateBrightness,
    updateGroupBrightness, updateState, updateStates
} from '../../redux/home/homeSlice'
import {EIoActionType, IoActionType, IoLedAction, IoNeoAction} from "../../model/Action";
import {Scene} from "../../model/State";
import {UiSlider} from "../ui/BaseUi";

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

    const sendOnlyBrightnessStandard = (brightness: number) => {
        dispatch(updateBrightness({zoneId, ioId: initialState.ioId, brightness}))

        dispatch(pushActions([{...initialState, brightness: brightness, action: EIoActionType.CHANGE}]));
    }

    const sendOnlyBrightnessGroup = (brightness: number) => {
        dispatch(updateGroupBrightness({zoneId, ioId: initialState.ioId, brightness}))

        dispatch(pushActiveScene(zoneId))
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
        const action: IoNeoAction & IoLedAction = {
            ...state, action: EIoActionType.CHANGE
        }

        dispatch(updateState({zoneId, action}))

        if (pushActionTimeOut.current) clearTimeout(pushActionTimeOut?.current);

        pushActionTimeOut.current = setTimeout(() => {
            dispatch(pushActions([action]));
            pushActionTimeOut.current = undefined;
        },500)
    }

    const sendGroup = (state: GroupLightState) => {
        const action: IoNeoAction & IoLedAction = {
            ...state, action: EIoActionType.CHANGE
        }

        const actions: IoActionType[] = [];
        state.lightIds.forEach(id => {
            const baseLight = scene.lights.find(bl => bl.ioId === id);
            if (baseLight) {
                actions.push({...state, ioType: baseLight.ioType, ioId: id, action: EIoActionType.CHANGE})
            }
        })

        dispatch(updateStates({zoneId, actions, groupAction: action}))

        if (pushActionTimeOut.current) clearTimeout(pushActionTimeOut?.current);

        pushActionTimeOut.current = setTimeout(() => {
            dispatch(pushActiveScene(zoneId));
            pushActionTimeOut.current = undefined;
        },500)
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