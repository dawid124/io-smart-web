import styled from "styled-components";
import * as React from 'react';
import {MonoText} from "../StyledText";
import { Text, View } from '../../components/Themed';
import {StyleSheet, TouchableOpacity} from "react-native";
import {VerticalSeparatorLine} from "../UI";
import {EIoBlindAction} from "../../model/Blind";

const ManuContainer = styled.div`
  height: 100px;
  display: flex;
  align-items: center;
  padding: 10px;
  box-sizing: border-box;
`;

const ManuItemDiv = styled.div`
  width: 60px;
  height: 60px;
  display: flex;
  justify-content: center;
  align-items: center;
`;

const styles = StyleSheet.create({
    title: {
        fontSize: 16,
        fontWeight: 'bold',
        textAlign: 'center',
    },
});

interface IMenuItemProps {
    label: string;
}
const MenuItem = ({ label }: IMenuItemProps) => {
    return (
        <TouchableOpacity onPress={() => console.log('press') }>
            <ManuItemDiv>
                <Text style={styles.title}>{label}</Text>
            </ManuItemDiv>
        </TouchableOpacity>
    )
}

export const QuickBottomMenu = () => {
    return (
        <ManuContainer>
            <MenuItem label="Light OFF"/>
            <VerticalSeparatorLine/>
            <MenuItem label="Brama"/>
            <VerticalSeparatorLine/>
            <MenuItem label="Furtka"/>
            <VerticalSeparatorLine/>
        </ManuContainer>
    )
}