import React, {ChangeEventHandler, ReactElement, useRef, useState} from 'react';
import styled from "styled-components";
import {Image} from "react-native";
// @ts-ignore
import LightOn from '../../assets/images/light-on.svg';
// @ts-ignore
import LightOff from '../../assets/images/light-off.svg';
import Colors from '../../constants/Colors';

export interface IDropdownProps {
    value: number | string | undefined;
    onChange: ChangeEventHandler<HTMLSelectElement>;
    leftIcon?: ReactElement;
}

const DropdownStyled = styled.div`
  select {
    border: none;
    color: white;
    width: 100%;
    height: 40px;
    border: unset;
    border-radius: 10px;
    font-weight: 600;
    text-align: center;
    padding: 10px;
    outline: 0;
    border: 0;
    background: ${Colors.dark.lightBackground};
    box-sizing: border-box;
    margin: 0 0 10px;
  }
    .left-icon-btn {
      
    }
`;

export const DropDown = ({
                                value,
                                onChange,
                                children,
                                leftIcon,
                            }:  React.PropsWithChildren<IDropdownProps>) => {


    return (
        <DropdownStyled>
            {leftIcon &&
                <div className="left-icon-btn" >
                    {leftIcon}
                </div>
            }
            <select value={value} onChange={onChange}>
                {children}
            </select>
        </DropdownStyled>
    )
};
