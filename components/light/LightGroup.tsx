import {GroupLightState, LightState} from "../../model/Light";
import {LightSlider} from "./LightSlider";
import * as React from "react";
import styled from "styled-components";
import {Scene} from "../../model/State";


interface ILightGroupProps {
    zoneId: string;
    scene: Scene;
    initialState: LightState[] | GroupLightState[];
}

const LightGroupDiv = styled.div`
  display: flex;
  flex-direction: column;
  width: 100%;
`;

export const LightGroup = (props: ILightGroupProps) => {

    return (
        <LightGroupDiv>
            {props.initialState.map((item, index) => (
                    <LightSlider key={item.ioId} initialState={item} zoneId={props.zoneId} scene={props.scene}/>
            ))}
        </LightGroupDiv>
    );
}