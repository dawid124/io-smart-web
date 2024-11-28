import * as React from 'react';
import {MainButton} from "../button/MainButton";
import {useNavigation} from "@react-navigation/native";
import {useAppDispatch, useAppSelector} from "../../redux/hooks";
import AsyncStorage from "@react-native-async-storage/async-storage";
import {RightManuContainer} from "./QuickLeftMenu.styled";
// @ts-ignore
import SettingsIcon from '../../assets/images/settings-icon.svg';
import {ContainerSeparator, Content, WrappedContainer} from "../ui/Containers";
import {MiddleText} from "../UI";
import {EMode, EUrl} from "../../redux/settings/settingsStructure";
import {settingsSelector} from "../../redux/settings/settingsSlice";
import {TouchableOpacity} from "react-native";
import {useEffect} from "react";
import {
    fetchRightSliderStructure, fetchStructure, pushMacroActions,
    rightSliderStructureSelector,
    zonesStructureSelector
} from "../../redux/structure/structureSlice";

interface IQuickLeftMenuProps {
    navigate: Function;
    close: Function;

    active: boolean;
}

export const QuickRightMenu = ({navigate, close, active}: IQuickLeftMenuProps) => {
    const navigation = useNavigation();
    const dispatch = useAppDispatch();
    const settings = useAppSelector(settingsSelector());
    const rightSliderStructure = useAppSelector(rightSliderStructureSelector())

    useEffect(() => {
        if (active) dispatch(fetchRightSliderStructure());
    }, [active])


    const changeMode = (mode: EMode) => {
        AsyncStorage.setItem('mode', mode).then(() => {
            navigation.navigate("Root");
            close();
        });
    };

    const handleClick = (macroId?: string) => {
        if (!macroId) return;
        window.navigator.vibrate(200);
        dispatch(pushMacroActions({
            id: macroId, variable: {}
        }));
        setTimeout(() => dispatch(fetchRightSliderStructure()), 300);
    };
    const handleHoldClick = (macroId?: string) => {
        if (!macroId) return;
        window.navigator.vibrate(700);
        dispatch(pushMacroActions({
            id: macroId, variable: {}
        }));
        setTimeout(() => dispatch(fetchRightSliderStructure()), 300);
    };

    const urlType = window.android?.getWebAppUrlType?.() || EUrl.LOCAL;
    return (
        <RightManuContainer>
            <div className="header">
                <div className="logo">
                    SmartApp
                </div>
                {
                    settings.mode === EMode.MINI && (
                        <>
                            <div className="icon">
                                <TouchableOpacity onPress={() => {
                                    window.android.gotoSettings()
                                }}>
                                    <img src={SettingsIcon}/>
                                </TouchableOpacity>
                            </div>
                            <div className="icon">
                                <TouchableOpacity onPress={() => {
                                    window.android.gotoLauncher()
                                }}>
                                    <img src={SettingsIcon}/>
                                </TouchableOpacity>
                            </div>
                        </>
                    )
                }


            </div>
            <Content>
                <ContainerSeparator/>

                {
                    rightSliderStructure.rightBlindGroups && rightSliderStructure.rightBlindGroups.map(group => (
                        <div key={group.id}>
                            <MiddleText title={group.label}/>
                            <WrappedContainer>
                                {group.buttons.map(button => (
                                    <MainButton key={button.id}
                                                label={button.label}
                                                checked={button.active}
                                                onPress={() => {
                                                    if (button.active) {
                                                        handleClick(button.unClickMacroId);
                                                    } else {
                                                        handleClick(button.clickMacroId);
                                                    }
                                                }}
                                                onLongPress={() => handleHoldClick(button.holdClickMacroId)}
                                    />
                                ))}

                            </WrappedContainer>
                            <ContainerSeparator/>
                        </div>
                    ))
                }

                <MiddleText title="Features"/>
                <WrappedContainer>
                    <MainButton label="Sound Config"
                                onPress={() => {
                                    close();
                                    navigate('Sound', {});
                                }}/>
                </WrappedContainer>
                <ContainerSeparator/>

                <MiddleText title="Mode"/>
                <WrappedContainer>

                    <MainButton checked={settings.mode === EMode.MINI}
                                label="Mini mode"
                                onLongPress={() => changeMode(EMode.MINI)}/>
                    <MainButton checked={settings.mode === EMode.STANDARD}
                                label="Standard mode"
                                onLongPress={() => changeMode(EMode.STANDARD)}/>
                </WrappedContainer>
                <ContainerSeparator/>

                <MiddleText title="Route"/>
                <WrappedContainer>

                    <MainButton checked={urlType == EUrl.LOCAL}
                                label="Local"
                                onLongPress={() => window.android.saveWebAppUrlType(EUrl.LOCAL)}/>
                    <MainButton checked={urlType == EUrl.PUBLIC}
                                label="Public"
                                onLongPress={() => window.android.saveWebAppUrlType(EUrl.PUBLIC)}/>
                </WrappedContainer>
                <ContainerSeparator/>


            </Content>


        </RightManuContainer>
    )
};