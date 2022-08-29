import {LightSlider} from "./LightSlider";
import * as React from "react";
import styled from "styled-components";
import {GroupState} from "../../redux/structure/HomeStructure";
import {SeparatorLine} from "../UI";
import {useAppSelector} from "../../redux/hooks";

interface ILightGroupProps {
    zoneId: string;
    sceneId: string;
    initialState: GroupState;
    goToLightSettings: (ioId: string) => void;
}

const LightGroupDiv = styled.div`
  display: flex;
  flex-direction: column;
  width: 100%;
`;

const NextGroupLevelDiv = styled.div`
  margin-left: 20px;
`;

const SubGroupsDiv = styled.div`
   display: flex;
   justify-content: center;
   align-items: center;
   flex-direction: column;
`;

export const LightGroup = ({zoneId, sceneId, initialState, goToLightSettings}: ILightGroupProps) => {

    const children = initialState.children;
    const itemState = initialState.state;
    const isGroup = children && children.length > 0;

    const expandedGroups = useAppSelector((state) => state.zone.expandedGroups);
    const expanded = initialState ? expandedGroups[initialState.state.ioId] : false;

    return (
        <LightGroupDiv>
            {!initialState.hidden && <>
                <LightSlider
                    initialState={itemState}
                    isGroup={isGroup}
                    expanded={expanded}
                    goToLightSettings={goToLightSettings}
                    zoneId={zoneId} sceneId={sceneId}/>

                {children &&
                <>
                    <SubGroupsDiv>

                    </SubGroupsDiv>

                    {expanded && children.map((child) => (
                        <NextGroupLevelDiv key={child.state.ioId}>
                            <LightGroup zoneId={zoneId}
                                        sceneId={sceneId}
                                        initialState={child}
                                        goToLightSettings={goToLightSettings}/>
                        </NextGroupLevelDiv>
                    ))}
                    {expanded && <SeparatorLine/>}

                </>}
            </>}
        </LightGroupDiv>
    );
}