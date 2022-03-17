import {LightState} from "../../model/Light";
import {ELightType, LightSlider} from "./LightSlider";
import * as React from "react";
import styled from "styled-components";


interface ILightGroupProps {
    initialState: LightState[];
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
                    <LightSlider type={ELightType.RGBW} key={item.id} initialState={item}/>
            ))}
        </LightGroupDiv>
    );
}