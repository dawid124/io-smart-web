import React, {ChangeEventHandler, ReactElement, useEffect, useRef, useState} from 'react';
import styled from "styled-components";
import {Image} from "react-native";
// @ts-ignore
import LightOn from '../../assets/images/light-on.svg';
// @ts-ignore
import LightOff from '../../assets/images/light-off.svg';
import Colors from '../../constants/Colors';
export interface IInput {
    value: string | number | undefined;
    onChange: (v: string | number |undefined) => void;
    min?: number;
    max?: number;
    type?: string;
    leftIcon?: ReactElement;
    rightIcon?: ReactElement;
}

const SliderStyled = styled.div`
  position: relative;
  width: 100%;

  input {
    width: 100%;
    outline: 0;
    border: 0;
    border-radius: 10px;
    text-align: center;
    font-size: 16px;
    color: white;
    font-weight: 500;
    margin: 0 0 10px;
    transition: box-shadow 0.2s ease-in-out;
    overflow: hidden;
    height: 40px;
    -webkit-appearance: none;
    background-color: ${Colors.dark.lightBackground};
  }
`;

export const Input = ({
                                value,
                                onChange,
                                min,
                                max,
                                type = 'text'
                            }: IInput) => {

    const [valueState, setValueState] = useState(value);

    useEffect(() => setValueState(value), [value]);

    return (
        <SliderStyled>
            <input type={type}
                   value={valueState}
                   onChange={(e) =>  setValueState(e.target.value)}
                   onBlur={() =>  onChange(valueState)}
                   min={min} max={max}/>
        </SliderStyled>
    )
};
