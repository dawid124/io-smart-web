import styled from "styled-components";
import * as React from 'react';
import {MonoText} from "../Themed";
import { Text, View } from '../../components/Themed';
import {StyleSheet, TouchableOpacity} from "react-native";
import {VerticalSeparatorLine} from "../UI";
import {EIoBlindAction} from "../../model/Blind";
import {useAppDispatch, useAppSelector} from "../../redux/hooks";
import {MacroStructure} from "../../redux/structure/HomeStructure";
import {pushBlindActions, pushMacroActions} from "../../redux/structure/structureSlice";

const ManuContainer = styled.div`
  height: 100px;
  display: flex;
  align-items: center;
  padding: 10px;
  box-sizing: border-box;
  background: #252525;
`;

const ManuItemDiv = styled.div`
  width: 60px;
  height: 60px;
  display: flex;
  color: white;
  justify-content: center;
  align-items: center;
  border: 1px solid white;
  border-radius: 10px;
  margin-right: 10px;
`;

const styles = StyleSheet.create({
    title: {
        fontSize: 16,
        fontWeight: 'bold',
        textAlign: 'center',
    },
});

interface IMenuItemProps {
    macro: MacroStructure;
}
const MenuItem = ({ macro }: IMenuItemProps) => {
    const dispatch = useAppDispatch();

    const handleClick = () => {
        if (!macro.clickMacroId) return;
        dispatch(pushMacroActions({
            id: macro.clickMacroId,  variable: {}
        }));
    };
    const handleHoldClick = () => {
        if (!macro.holdClickMacroId) return;
        dispatch(pushMacroActions({
            id: macro.holdClickMacroId, variable: {}
        }));
    };
    return (
        <TouchableOpacity onPress={handleClick} onLongPress={handleHoldClick}>
            <ManuItemDiv>
                <Text style={styles.title}>{macro.label}</Text>
            </ManuItemDiv>
        </TouchableOpacity>
    )
}

export const QuickBottomMenu = () => {
    const structure = useAppSelector((state) => state.structure);

    return (
        <ManuContainer>
            {Object.values(structure.downBlindMacros).map((macro) =>  (
                <MenuItem macro={macro}/>
            ))};
        </ManuContainer>
    )
}