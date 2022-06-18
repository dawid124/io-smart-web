import {Blind, EIoBlindAction, IoBlindAction, IoBlindType} from "../../model/Blind";
import {Box, ButtonGroup, Checkbox} from "@mui/material";
import {TouchableOpacity, TouchableWithoutFeedback} from "react-native";
import Button from "@mui/material/Button";
import * as React from "react";
import {useAppDispatch} from "../../redux/hooks";
import {IoActionType} from "../../model/Action";
import {DarkSeparatorLine, SeparatorLine} from "../UI";
import {pushBlindActions, updateBlindChecked} from "../../redux/structure/structureSlice";


interface IBlindComponent {
    zoneId: string,
    dark?: boolean;
    blindStates: Blind[],
}

export const DIM_PERCENT = 20;

export const BlindComponent = ({blindStates, zoneId, dark}: IBlindComponent) => {
    const dispatch = useAppDispatch();

    const handleBlindChecked = (blind: Blind, v: boolean) => {
        dispatch(updateBlindChecked({zoneId, ioId: blind.ioId, checked: v}))
    }

    const handleBlindSelectLongClick = (blind: Blind) => {
        const checkedCount = blindStates.filter(b => b.checked).length;

        if (checkedCount <= 1) {
            blindStates.forEach(b => handleBlindChecked(b, true));
        } else {
            handleBlindChecked(blind, true)
            blindStates.filter(b => b.ioId !== blind.ioId).forEach(b => handleBlindChecked(b, false));
        }
    }

    const handleBlindAction = (actionType: EIoBlindAction) => {
        handleBlindFullAction(actionType, 0);
    }

    const handleBlindFullAction= (actionType: EIoBlindAction, percent: number) => {
        const actions: IoActionType[] = [];

        blindStates.filter(b => b.checked)
            .forEach(b => actions.push({...b, ioType: IoBlindType.BLIND, action: actionType, percent}));

        dispatch(pushBlindActions({
            actions, zoneId, sceneId: ''
        }));
    }

    return (
        <>
            <Box sx={{...boxSx}}>
                {blindStates.map(blind => (
                    <TouchableOpacity key={blind.ioId}
                                      onLongPress={() => { handleBlindSelectLongClick(blind) }}>
                        <Checkbox
                            checked={blind.checked}
                            onChange={(e) => handleBlindChecked(blind, e.target.checked)}
                            // @ts-ignore
                            size="large"
                            inputProps={{'aria-label': 'controlled'}}
                        />
                    </TouchableOpacity >
                ))}
            </Box>
            {dark ? <DarkSeparatorLine/> : <SeparatorLine/>}
            <Box sx={boxSx}>
                <ButtonGroup
                    orientation="vertical"
                    aria-label="vertical outlined button group">
                    <TouchableOpacity onLongPress={() => handleBlindAction(EIoBlindAction.UP) }>
                        <Button key="up">Up</Button>
                    </TouchableOpacity>
                    <TouchableOpacity onLongPress={() => handleBlindAction(EIoBlindAction.DOWN) }>
                        <Button key="down">Down</Button>
                    </TouchableOpacity>
                </ButtonGroup>
                <ButtonGroup
                    orientation="vertical"
                    aria-label="vertical outlined button group">
                    <TouchableOpacity onPress={() => handleBlindFullAction(EIoBlindAction.DIM_UP, DIM_PERCENT) }
                                      onLongPress={() => handleBlindFullAction(EIoBlindAction.DIM_UP, 100) }>
                        <Button key="dimUp">Dim Up</Button>
                    </TouchableOpacity>
                    <TouchableOpacity onPress={ () => handleBlindFullAction(EIoBlindAction.DIM_DOWN, DIM_PERCENT) }
                                      onLongPress={() => handleBlindFullAction(EIoBlindAction.DIM_DOWN, 100) }>
                        <Button key="dimDown">Dim Down</Button>
                    </TouchableOpacity>
                </ButtonGroup>
            </Box>
            {dark ? <DarkSeparatorLine/> : <SeparatorLine/>}
        </>
    )
}

const boxSx = {
    display: 'flex',
    '& > *': {
        m: 3,
    },
};