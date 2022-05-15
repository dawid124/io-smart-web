import {LightState} from "../../model/Light";
import styled from "styled-components";
import {Image, StyleSheet, TouchableOpacity} from "react-native";
import React, {useRef, useState} from 'react';
import {ColorModal} from "./ColorModal";
import {useAppDispatch} from "../../redux/hooks";
import {IoActionType} from "../../model/Action";
import {UiSlider} from "../ui/BaseUi";
import {EIoLightAction} from "../../model/LightAction";
import {Scene} from "../../redux/structure/HomeStructure";
import {pushLightActions} from "../../redux/zone/stateSlice";
import { updateState, updateBrightness } from "../../redux/zone/stateSlice";

export enum ELightType {
    LED, CCT, RGB, RGBW, RGBWW, NEO
}

interface ILightSlider {
    zoneId: string,
    sceneId: string,
    initialState: LightState,
    isGroup: boolean,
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

export const LightSlider = ({initialState, sceneId, zoneId, isGroup}: ILightSlider) => {
    const [modalVisible, setModalVisible] = useState(false);
    const pushActionTimeOut = useRef<NodeJS.Timeout>();
    const dispatch = useAppDispatch();

    const delaySend = (fn: Function) => {
        if (pushActionTimeOut.current) clearTimeout(pushActionTimeOut?.current);

        pushActionTimeOut.current = setTimeout(() => {
            fn();
            pushActionTimeOut.current = undefined;
        },500)
    };

    const sendOnlyBrightness = (brightness: number) => {
        dispatch(updateBrightness({zoneId, ioId: initialState.ioId, brightness}));

        delaySend(() => {
            const actionRequest = {
                zoneId,
                sceneId,
                actions: [{
                    ...initialState,
                    brightness: brightness,
                    action: EIoLightAction.CHANGE,
                    group: isGroup
                }]
            };
            dispatch(pushLightActions(actionRequest))
        })
    };

    const send = (state: LightState) => {
        const action: IoActionType = {
            ...state, action: EIoLightAction.CHANGE, group: isGroup
        };

        dispatch(updateState({zoneId, action}))

        delaySend(() => {
            const actionRequest = { zoneId, sceneId, actions: [action] };
            dispatch(pushLightActions(actionRequest));
        })
    };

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