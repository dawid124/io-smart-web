import * as React from 'react';
import {MainButton} from "../button/MainButton";
import {useNavigation} from "@react-navigation/native";
import {useAppSelector} from "../../redux/hooks";
import AsyncStorage from "@react-native-async-storage/async-storage";
import {LeftManuContainer} from "./QuickLeftMenu.styled";
// @ts-ignore
import SettingsIcon from '../../assets/images/settings-icon.svg';
import {ContainerSeparator, Content, WrappedContainer} from "../ui/Containers";
import {MiddleText} from "../UI";
import {EMode, EUrl} from "../../redux/settings/settingsStructure";
import {settingsSelector} from "../../redux/settings/settingsSlice";
import {TouchableOpacity} from "react-native";

interface IQuickLeftMenuProps {
    navigate: Function;
    close: Function;
}

export const QuickLeftMenu = ({navigate, close}: IQuickLeftMenuProps) => {
    const navigation = useNavigation();
    const settings = useAppSelector(settingsSelector());


    const changeMode = (mode: EMode) => {
        AsyncStorage.setItem('mode', mode).then(() => {
            navigation.navigate("Root");
            close();
        });
    };

    const urlType = window.android?.getWebAppUrlType?.() || EUrl.LOCAL;
    return (
        <LeftManuContainer>
            <div className="header">
                <div className="logo">
                    SmartApp
                </div>
                <div className="icon">
                    <TouchableOpacity onPress={() => {window.android.gotoSettings()}}>
                        <img src={SettingsIcon}/>
                    </TouchableOpacity>
                </div>
                <div className="icon">
                    <TouchableOpacity onPress={() => {window.android.gotoLauncher()}}>
                        <img src={SettingsIcon}/>
                    </TouchableOpacity>
                </div>

            </div>
            <Content>
                <ContainerSeparator/>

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


        </LeftManuContainer>
    )
};