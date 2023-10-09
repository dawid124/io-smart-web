import {Blind, EIoBlindAction, IoBlindType} from "../../model/Blind";
import * as React from "react";
import {useAppDispatch} from "../../redux/hooks";
import {IoActionType} from "../../model/Action";
import {pushBlindActions, updateBlindChecked} from "../../redux/structure/structureSlice";
import {MainButton} from "../button/MainButton";
import styled from "styled-components";
import {Expander} from "../container/Expander";


interface IBlindComponent {
    zoneId: string,
    blindStates: Blind[],
}

export const DIM_PERCENT = 20;

const BlindStyled = styled.div`
  .blinds {
    display: flex;
    flex-direction: row;
    justify-content: space-evenly;
  }
  .action-group {
    display: flex;
    justify-content: space-evenly;
    margin-top: 30px;
    .btn-group {
      display: flex;
      flex-direction: column;
      .main-button {
        margin: 2px;
        height: 40px;
        width: 100px;
      }
    }
  }
`;

export const useBlind = (zoneId: string, blindStates: Blind[]) => {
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
        window.navigator.vibrate(700);
    }

    const handleBlindFullAction = (actionType: EIoBlindAction, percent: number) => {
        const actions: IoActionType[] = [];

        blindStates.filter(b => b.checked)
            .forEach(b => actions.push({...b, ioType: IoBlindType.BLIND, action: actionType, percent}));

        dispatch(pushBlindActions({
            actions, zoneId, sceneId: ''
        }));

        if (percent > DIM_PERCENT) {
            window.navigator.vibrate(700);
        } else {
            window.navigator.vibrate(100);
        }
    }

    return {handleBlindChecked, handleBlindSelectLongClick, handleBlindAction, handleBlindFullAction}
}

export const BlindComponent = (props: IBlindComponent) => {
    const {handleBlindChecked, handleBlindSelectLongClick, handleBlindAction, handleBlindFullAction}
        = useBlind(props.zoneId, props.blindStates)

    if (!props.blindStates || props.blindStates?.length === 0) return <></>
    return (
        <Expander id="zone-blinds" title="Rolety" zoneId={props.zoneId} defaultState={true}>
            <BlindStyled>
                {props.blindStates.length > 1 && (
                    <div className="blinds">
                        {props.blindStates.map(blind => (
                            <MainButton key={blind.ioId}
                                        onPress={() => handleBlindChecked(blind, !blind.checked)}
                                        onLongPress={() => handleBlindSelectLongClick(blind)}
                                        label={blind.shortName}
                                        checked={blind.checked}/>
                        ))}
                    </div>
                )}

                <div className="action-group">
                    <div className="btn-group">
                        <MainButton onLongPress={() => handleBlindAction(EIoBlindAction.UP)}
                                    label="Up"
                                    checked={false}/>
                        <MainButton onLongPress={() => handleBlindAction(EIoBlindAction.DOWN)}
                                    label="Down"
                                    checked={false}/>
                    </div>
                    <div className="btn-group">
                        <MainButton onPress={() => handleBlindFullAction(EIoBlindAction.DIM_UP, DIM_PERCENT)}
                                    onLongPress={() => handleBlindFullAction(EIoBlindAction.DIM_UP, 100)}
                                    label="Dim Up"
                                    checked={false}/>
                        <MainButton onPress={() => handleBlindFullAction(EIoBlindAction.DIM_DOWN, DIM_PERCENT)}
                                    onLongPress={() => handleBlindFullAction(EIoBlindAction.DIM_DOWN, 100)}
                                    label="Dim Down"
                                    checked={false}/>
                    </div>
                </div>
            </BlindStyled>
        </Expander>

    )
}

const boxSx = {
    display: 'flex',
    '& > *': {
        m: 3,
    },
};