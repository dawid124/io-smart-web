import * as React from 'react';
import {useRef, useState} from 'react';
import {useAppDispatch, useAppSelector} from "../redux/hooks";
import styled from "styled-components";
import {TwitterPicker} from "react-color";
import {LightState, RGBToHex} from "../model/Light";
import {pushLightActions, selectLightById, updateState} from "../redux/zone/stateSlice";
import {IoActionType} from "../model/Action";
import {EIoLightAction, IoLightType} from "../model/LightAction";
import {GroupState} from "../redux/structure/HomeStructure";
import Colors from "../constants/Colors";
import {MiddleText} from "../components/UI";
import {BrightnessSlider} from "../components/light/BrightnessSlider";
import {ValueSlider} from "../components/light/ValueSlider";
import {AnimationList} from "../model/Neo";
import {DropDown} from "../components/light/SelectDropdown";
import {Button, TouchableOpacity} from "react-native";
import {ColorModal} from "../components/light/ColorModal";
import {EIoBlindAction} from "../model/Blind";
import {MainButton} from "../components/button/MainButton";

export const COLORS = ['#000000', '#FFFFFF', '#fff1e0', '#ffd6aa', '#ffc58f',
    '#ffb74c', '#FF9329', '#FF6900',
    '#c9e2ff', '#409cff', '#d4ebff',
    '#ff4cb7', '#a700ff', '#FF00FF', '#8B4513',
    '#FF0000', '#00FF00', '#0000FF', '#FFFF00', '#808000',
    '#ADFF2F',  '#FF002F', '#AD002F'

];

export const LightSettingsStyled = styled.div`
  display: flex;
  flex-direction: column;
  height: 100%;

  .content {
    flex: 1 0 auto;
    overflow-y: auto;
    padding: 20px;
    box-sizing: border-box;
  }

  .twitter-picker {
    width: 100% !important;
    margin-top: 10px;
    box-sizing: border-box;
    background: ${Colors.dark.lightBackground} !important;
  }

  .section {
    margin-bottom: 20px;

    .section-label {
      margin-bottom: 5px;
    }
  }


  .footer {
    padding: 10px 20px;
    box-sizing: border-box;
    height: 60px;
    flex: 0;
  }
  .footer-btns {
    
  }
`;

export interface ILightSettingsScreenContentProps {
    route?: any;
    navigation: any;
    footerContent: React.ReactNode;
}

export const LightSettingsScreen = (param: any) => {
    const zonesState = useAppSelector((state) => state.zone);

    if (!zonesState.loaded) {
        return <></>
    }

    return <LightSettingsScreenContent {...param} />
}

export const LightSettingsScreenContent = ({route, navigation, footerContent}: ILightSettingsScreenContentProps) => {

    const [modalVisible, setModalVisible] = useState(false);

    const zonesState = useAppSelector((state) => state.zone)
    const {zoneId, ioId, miniPanel} = route.params;
    const pushActionTimeOut = useRef<NodeJS.Timeout>();
    const dispatch = useAppDispatch();

    const redirectToHome = () => navigation.navigate('Root')

    const zoneState = zonesState.zones[zoneId];
    if (!zoneState) {
        redirectToHome();
        return <></>;
    }

    const sceneId = zoneState.activeScene;

    // @ts-ignore
    const groupState: GroupState
        = useAppSelector((state) => selectLightById(state, zoneId, ioId));
    const initialState = groupState.state;

    if (!initialState) {
        redirectToHome();
        return <></>;
    }

    const send = (state: LightState) => {
        const action: IoActionType = {
            ...state, action: EIoLightAction.CHANGE
        };

        dispatch(updateState({zoneId, action}))

        delaySend(() => {
            const actionRequest = {zoneId, sceneId, actions: [action]};
            dispatch(pushLightActions(actionRequest));
        })
    };

    const delaySend = (fn: Function) => {
        if (pushActionTimeOut.current) clearTimeout(pushActionTimeOut?.current);

        pushActionTimeOut.current = setTimeout(() => {
            fn();
            pushActionTimeOut.current = undefined;
        }, 500)
    };

    const handleBack = () => {
        if (navigation.canGoBack()) {
            navigation.goBack()
        } else {
            navigation.navigate('Root')
        }
    }

    return (
        <LightSettingsStyled>
            <div className="content">
                <div className="section">
                    <TouchableOpacity onPress={() => setModalVisible(true)}>
                        <MiddleText title="RGB Color"/>
                    </TouchableOpacity>

                    <TwitterPicker color={RGBToHex(initialState.color.r, initialState.color.g, initialState.color.b)}
                                   colors={COLORS}
                                   triangle='hide'
                                   onChangeComplete={(value) => {
                                       send({...initialState, color: {...initialState.color, ...value.rgb}})
                                   }}/>
                </div>
                <div className="section">
                    <div className="section-label">
                        <MiddleText title="Cold White"/>
                    </div>

                    <BrightnessSlider value={initialState.color.w}
                                      onChange={(v: number) => {
                                          send({...initialState, color: {...initialState.color, w: Number(v)}})
                                      }}/>
                </div>
                <div className="section">
                    <div className="section-label">
                        <MiddleText title="Warm White"/>
                    </div>
                    <BrightnessSlider value={initialState.color.ww}
                                      onChange={(v: number) => {
                                          send({...initialState, color: {...initialState.color, ww: Number(v)}})
                                      }}/>
                </div>

                {initialState.ioType === IoLightType.NEO &&
                    <>
                        <div className="section">
                            <TouchableOpacity onPress={() => setModalVisible(true)}>
                                <MiddleText title="RGB Color"/>
                            </TouchableOpacity>

                            <TwitterPicker color={RGBToHex(initialState.color2.r, initialState.color2.g, initialState.color2.b)}
                                           colors={COLORS}
                                           triangle='hide'
                                           onChangeComplete={(value) => {
                                               send({...initialState, color2: {...initialState.color2, ...value.rgb}})
                                           }}/>
                        </div>
                        <div className="section">
                            <div className="section-label">
                                <MiddleText title="Cold White"/>
                            </div>

                            <BrightnessSlider value={initialState.color2.w}
                                              onChange={(v: number) => {
                                                  send({...initialState, color2: {...initialState.color2, w: Number(v)}})
                                              }}/>
                        </div>

                        <div className="section">
                            <div className="section-label">
                                <MiddleText title="Neo Delay"/>
                            </div>
                            <ValueSlider value={initialState.speed}
                                         max={1000}
                                         onChange={(v: number) => send({...initialState, speed: v})}/>
                        </div>

                        <div className="section">
                            <div className="section-label">
                                <MiddleText title="Neo Animation"/>
                            </div>
                            <DropDown value={initialState.animationId} onChange={(e) => {
                                send({...initialState, animationId: Number(e.target.value)})
                            }}>
                                {AnimationList.map((a) => <option key={a.id} label={a.label} value={a.id}/>)}
                            </DropDown>
                            {/*<Picker*/}
                            {/*    selectedValue={initialState.animationId + ''}*/}
                            {/*    style={{ height: 50, width: '100%' }}*/}
                            {/*    onValueChange={(itemValue, itemIndex) => {*/}
                            {/*        send({...initialState, animationId: Number(itemValue) })*/}
                            {/*    }}*/}
                            {/*>*/}
                            {/*    {AnimationList.map((a) => <Picker.Item key={a.id} label={a.label} value={a.id} />)}*/}
                            {/*</Picker>*/}
                        </div>
                    </>
                }

                <ColorModal hideModal={() => setModalVisible(false)}
                            color={initialState.color}
                            apply={(state) => { send({...initialState, color: state}) }}
                            visible={modalVisible}/>

            </div>
            <div className="footer">
                {footerContent && footerContent}
                <MainButton onPress={() => handleBack()}
                            label="Hide"
                            checked={false}/>
            </div>
        </LightSettingsStyled>
    );
};