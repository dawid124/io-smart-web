import {LightSlider} from "./LightSlider";
import * as React from "react";
import styled from "styled-components";
import {LightStateMap} from "../../redux/zone/StateStructure";


interface ILightGroupProps {
    zoneId: string;
    sceneId: string;
    initialState: LightStateMap;
    isGroup: boolean;
}

const LightGroupDiv = styled.div`
  display: flex;
  flex-direction: column;
  width: 100%;
`;

export const LightGroup = (props: ILightGroupProps) => {

    return (
        <LightGroupDiv>
            {Object.keys(props.initialState).map((ioId) => (
                    <LightSlider key={ioId} initialState={props.initialState[ioId]}
                                 isGroup={props.isGroup}
                                 zoneId={props.zoneId} sceneId={props.sceneId}/>
            ))}
        </LightGroupDiv>
    );
}