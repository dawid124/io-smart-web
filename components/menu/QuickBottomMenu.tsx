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
import Colors from "../../constants/Colors";

const ManuContainer = styled.div`
  height: 100px;
  display: flex;
  align-items: center;
  padding: 10px;
  box-sizing: border-box;
  background: ${Colors.dark.menuBackground};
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
  :hover {
    border: 1px solid ${Colors.dark.mainColor};
  }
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
    close: Function;
}
export const MenuItem = ({ macro, close }: IMenuItemProps) => {
    const dispatch = useAppDispatch();

    const handleClick = () => {
        if (!macro.clickMacroId) return;
        window.navigator.vibrate(200);
        dispatch(pushMacroActions({
            id: macro.clickMacroId,  variable: {}
        }));
        close();
    };
    const handleHoldClick = () => {
        if (!macro.holdClickMacroId) return;
        window.navigator.vibrate(700);
        dispatch(pushMacroActions({
            id: macro.holdClickMacroId, variable: {}
        }));
        close();
    };
    return (
        <TouchableOpacity onPress={handleClick} onLongPress={handleHoldClick}>
            <ManuItemDiv>
                <Text style={styles.title}>{macro.label}</Text>
            </ManuItemDiv>
        </TouchableOpacity>
    )
}

interface IQuickBottomMenuProps {
    close: Function;
}

export const QuickBottomMenu = ({close}: IQuickBottomMenuProps) => {
    const structure = useAppSelector((state) => state.structure);

    return (
        <ManuContainer>
            {Object.values(structure.downBlindMacros).map((macro) =>  (
                <MenuItem key={macro.label} macro={macro} close={close}/>
            ))};
        </ManuContainer>
    )
}