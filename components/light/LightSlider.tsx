import {hexToRgb, LightColor, LightState} from "../../model/Light";
import styled from "styled-components";
import {Animated, ImageBackground, Pressable, TouchableHighlight, TouchableOpacity} from "react-native";
import {styled as styledMui} from '@mui/material/styles';
import {Image, StyleSheet} from 'react-native';
import Slider from '@mui/material/Slider';
import {useState} from "react";
import {ColorModal} from "./ColorModal";
import {useAppDispatch} from "../../redux/hooks";
import {pushAction, sendAction} from '../../redux/home/homeSlice'
import {IoAction, IoActionType} from "../../model/Action";

export enum ELightType {
    LED, CCT, RGB, RGBW, RGBWW, NEO
}

const PrettoSlider = styledMui(Slider)({
    color: '#52af77',
    height: 8,
    '& .MuiSlider-track': {
        border: 'none',
    },
    '& .MuiSlider-thumb': {
        height: 24,
        width: 24,
        backgroundColor: '#fff',
        border: '2px solid currentColor',
        '&:focus, &:hover, &.Mui-active, &.Mui-focusVisible': {
            boxShadow: 'inherit',
        },
        '&:before': {
            display: 'none',
        },
    },
    '& .MuiSlider-valueLabel': {
        lineHeight: 1.2,
        fontSize: 12,
        background: 'unset',
        padding: 0,
        width: 32,
        height: 32,
        borderRadius: '50% 50% 50% 0',
        backgroundColor: '#52af77',
        transformOrigin: 'bottom left',
        transform: 'translate(50%, -100%) rotate(-45deg) scale(0)',
        '&:before': {display: 'none'},
        '&.MuiSlider-valueLabelOpen': {
            transform: 'translate(50%, -100%) rotate(-45deg) scale(1)',
        },
        '& > *': {
            transform: 'rotate(45deg)',
        },
    },
});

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
    const dispatch = useAppDispatch();

    const {ioId, ioType} = initialState;
    const send = (color: string) => {
        const action: IoAction = {
            ioId, ioType, type: IoActionType.CHANGE, brightness: initialState.brightness, color: hexToRgb(color)
        }

        dispatch(sendAction(action));
        dispatch(pushAction(action));
    }

    const sendB = (brightness: number) => {
        const action: IoAction = {
            ioId, ioType, type: IoActionType.CHANGE, brightness, color: initialState.color
        }
        dispatch(sendAction(action))
        dispatch(pushAction(action));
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
                <PrettoSlider
                    valueLabelDisplay="auto"
                    aria-label="pretto slider"
                    min={0}
                    max={255}
                    onChange={(e, v: any) => sendB(v)}
                    value={initialState.brightness}
                    defaultValue={255}
                />

                <ColorModal hideModal={() => setModalVisible(false)}
                            apply={(color) => {send(color)}}
                            visible={modalVisible}/>
            </SliderContainer>

    )
}