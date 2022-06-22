import {LightState} from "../../model/Light";
import styled from "styled-components";
import {Image, StyleSheet, TouchableOpacity} from "react-native";
import React, {useRef, useState} from 'react';
import {ColorModal} from "./ColorModal";
import {useAppDispatch} from "../../redux/hooks";
import {IoActionType} from "../../model/Action";
import {UiSlider} from "../ui/BaseUi";
import {EIoLightAction} from "../../model/LightAction";
import {pushLightActions, toggleExpandGroup, updateBrightness, updateState} from "../../redux/zone/stateSlice";
import {BrightnessSlider} from "./BrightnessSlider";
import {MiddleText} from "../UI";

export enum ELightType {
    LED, CCT, RGB, RGBW, RGBWW, NEO
}

interface ILightSlider {
    zoneId: string,
    sceneId: string,
    initialState: LightState,
    isGroup: boolean,
    expanded?: boolean,
}

const SliderContainer = styled.div`
  display: flex;
  font-family: "Roboto","Helvetica","Arial",sans-serif;
  flex-direction: column;
  position: relative;
  align-items: center;
  width: 100%;

  .name-box {
    display: flex;
    flex-direction: row;
    width: 100%;
    text-align: left;
    font-size: 18px;
    margin: 10px 0 5px;
    //font-weight: 400;
    color: white;
    .action-box {
      width: 30%;
      filter: brightness(0) invert(1);
      display: flex;
      justify-content: end;
      margin-right: 15px;
    }
    .name-label {
        width: 70%;
    }
  }
  .slider-box {
    display: flex;
    flex-direction: row;
    width: 100%;
    align-items: center;
  }
`;

const styles = StyleSheet.create({
    tinyLogo: {
        width: 28,
        height: 28,
        marginRight: 10,
    },
    expandedIcon: {
        width: 12,
        height: 16,
        transform: [{ rotate: '180deg' }]
    },
    collapsedIcon: {
        width: 12,
        height: 16,
    },
});


export const LightSlider = ({initialState, sceneId, zoneId, isGroup, expanded}: ILightSlider) => {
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

    const toggleExpand = (groupId: string) => {
        dispatch(toggleExpandGroup({zoneId, groupId}))
    };

    return (

            <SliderContainer>

                <div className="name-box">
                    <div className="name-label">
                        <TouchableOpacity onPress={() => setModalVisible(true)}>
                            <MiddleText title={initialState.name}/>
                        </TouchableOpacity>
                    </div>
                    <div className="action-box">
                        {isGroup &&
                            <TouchableOpacity key={initialState.ioId} onPress={() => toggleExpand(initialState.ioId)}>
                                <div></div>
                                <Image
                                    style={expanded ? styles.expandedIcon: styles.collapsedIcon}
                                    source={require('../../assets/images/expand.png')}
                                />
                            </TouchableOpacity>
                        }
                    </div>
                </div>
                <div className="slider-box">
                    <BrightnessSlider value={initialState.brightness}
                                      onChange={(v: number) => { sendOnlyBrightness(v) }}/>
                </div>


                <ColorModal hideModal={() => setModalVisible(false)}
                            initialState={initialState}
                            apply={(state) => { send(state) }}
                            visible={modalVisible}/>
            </SliderContainer>

    )
}