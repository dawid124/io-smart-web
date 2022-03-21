import {hexToRgb, LightState} from "../../model/Light";
import styled from "styled-components";
import {Image, StyleSheet, TouchableOpacity} from "react-native";
import Slider from '@mui/material/Slider';
import React, {useCallback, useEffect, useRef, useState} from 'react';
import {ColorModal} from "./ColorModal";
import {useAppDispatch} from "../../redux/hooks";
import {pushAction, sendAction} from '../../redux/home/homeSlice'
import {IoAction, IoActionType} from "../../model/Action";

export enum ELightType {
    LED, CCT, RGB, RGBW, RGBWW, NEO
}

interface ILightSlider {
    initialState: LightState,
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

export const LightSlider = ({initialState}: ILightSlider) => {
    const [modalVisible, setModalVisible] = useState(false);
    // @ts-ignore
    const pushActionTimeOut = useRef<NodeJS.Timeout>(undefined);
    const dispatch = useAppDispatch();


    const send = (state: LightState) => {
        const action: IoAction = {
            ...state, action: IoActionType.CHANGE
        }

        dispatch(sendAction(action))

        if (pushActionTimeOut.current) {
            clearTimeout(pushActionTimeOut?.current);
        }

        pushActionTimeOut.current = setTimeout(() => {
            dispatch(pushAction(action));
            console.log("push action");
            // @ts-ignore
            pushActionTimeOut.current = undefined;
        },10)
    }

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
                <Slider
                    valueLabelDisplay="auto"
                    min={0}
                    max={255}
                    onChange={(e, v: any) => {
                        send({...initialState, brightness: v});
                    }}
                    value={initialState.brightness}
                    defaultValue={255}
                />

                <ColorModal hideModal={() => setModalVisible(false)}
                            initialState={initialState}
                            apply={(state) => {send(state)}}
                            visible={modalVisible}/>
            </SliderContainer>

    )
}