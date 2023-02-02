import React from 'react';
import {TabProps} from "./MiniPanel";
import {BlindTabStyled} from "./BlindTab.styled";
import {DIM_PERCENT, useBlind} from "../../components/blind/BlindComponent";
import {useAppSelector} from "../../redux/hooks";
import {Zone} from "../../redux/structure/HomeStructure";
import {LargeImageButton} from "../../components/button/LargeImageButton";
import {Blinds} from "../../constants/Icons";
import styled from "styled-components";
import {MainTabStyled} from "./MainTab.styled";
import {EIoBlindAction} from "../../model/Blind";
import {MainButton} from "../../components/button/MainButton";

const StyledBlindIcon = styled.img`
  position: absolute;
  top: 5px;
  left: calc(50% - 42px);
  width: 84px;
`;

interface BlindIconProps {
    src: string;
}

const BlindIcon = ({src}: BlindIconProps) => {
    return <StyledBlindIcon src={src}/>
}

export const BlindTab = ({route, navigation}: TabProps) => {
    const zonesStructure = useAppSelector((state) => state.structure.zones);
    const zoneId = route.params.zoneId;
    const zone: Zone = zonesStructure[zoneId];
    const {handleBlindChecked, handleBlindSelectLongClick, handleBlindAction, handleBlindFullAction} =
        useBlind(zoneId, zone.blinds);

    return <BlindTabStyled><MainTabStyled className="tab-container">

            <div className="top-container">
                <div className="blur"/>
                <div className="header">
                    Rolety
                </div>
                {zone.blinds.length > 1 && (
                    <div className="blinds">
                        {zone.blinds.map(blind => (
                            <MainButton key={blind.ioId}
                                        className="active-white-color"
                                        onPress={() => handleBlindChecked(blind, !blind.checked)}
                                        onLongPress={() => handleBlindSelectLongClick(blind)}
                                        label={blind.shortName}
                                        checked={blind.checked}/>
                        ))}
                    </div>
                )}
            </div>
            <div className="bottom-container">
                <div className="bottom-container">
                    <div className="scenes">
                        <LargeImageButton label="⇧" className="gray-background1"
                                          icon={<BlindIcon src={Blinds.Blind1}/>}
                                          onLongPress={() => handleBlindAction(EIoBlindAction.UP)}
                        />
                        <LargeImageButton label="+" className="gray-background1"
                                          icon={<BlindIcon src={Blinds.Blind2}/>}
                                          onPress={() => handleBlindFullAction(EIoBlindAction.DIM_UP, DIM_PERCENT)}
                                          onLongPress={() => handleBlindFullAction(EIoBlindAction.DIM_UP, 100)}
                        />
                        <LargeImageButton label="⇩" className="gray-background1"
                                          icon={<BlindIcon src={Blinds.Blind4}/>}
                                          onLongPress={() => handleBlindAction(EIoBlindAction.DOWN)}
                        />
                        <LargeImageButton label="-" className="gray-background1"
                                          icon={<BlindIcon src={Blinds.Blind3}/>}
                                          onPress={() => handleBlindFullAction(EIoBlindAction.DIM_DOWN, DIM_PERCENT)}
                                          onLongPress={() => handleBlindFullAction(EIoBlindAction.DIM_DOWN, 100)}
                        />
                    </div>
                </div>
            </div>

    </MainTabStyled>
    </BlindTabStyled>
}
