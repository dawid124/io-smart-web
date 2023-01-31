import styled from "styled-components";
import * as React from 'react';
import {MainButton} from "../button/MainButton";
import {useNavigation} from "@react-navigation/native";
import AsyncStorage from "@react-native-async-storage/async-storage";

const ManuContainer = styled.div`
    min-width: 150px;
  background: #252525;
  height: 100%;
`;

interface IQuickLeftMenuProps {
    navigate: Function;
    close: Function;
}

export const QuickLeftMenu = ({ navigate, close } : IQuickLeftMenuProps) => {
    const navigation = useNavigation();

    const changeMode = (mode: string) => {
        AsyncStorage.setItem('mode', mode).then(() => {
            navigation.navigate("Root");
            close();
        });
    };
    return (
        <ManuContainer>
            <MainButton checked={true}
                        label="Sound Config"
                        onPress={() => {
                            close();
                            navigate('Sound', {});
                        }}/>
            <MainButton checked={true}
                        label="Mini mode"
                        onLongPress={() => changeMode('MINI')}/>
            <MainButton checked={true}
                        label="Standard mode"
                        onLongPress={() => changeMode('STANDARD')}/>
        </ManuContainer>
    )
};