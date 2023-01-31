import * as React from "react";
import styled from "styled-components";
import {MiddleText, NormalText} from "../UI";
import Colors from "../../constants/Colors";
import {TouchableOpacity} from "react-native";
import {EIoBlindAction} from "../../model/Blind";
import {DIM_PERCENT} from "../blind/BlindComponent";

const MainButtonStyled = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  flex-direction: row;
  height: 32px;
  margin: 5px;
  padding: 5px;
  background-color: ${Colors.dark.lightBackground};
  border-radius: 5px;
  box-sizing: border-box;

    ${props => props.large && `
        height: 45px;
        padding: 10px;
        font-size: 20px;
    `};

  &.active {
    border: 1px solid ${Colors.dark.mainColor};;
  }

  .label {
    padding: 0 5px 0 5px;
  }

  .icon {
    width: 28px;
    height: 28px;

    img {
      max-width: 28px;
      max-height: 28px;
    }
  }
`;

export interface IMainButtonProps {
    label: string,
    onPress?: Function;
    onLongPress?: Function;
    icon?: () => React.ReactNode;
    checked?: boolean;
}

export interface IMainButtonProps {
    label: string,
    large?: boolean;
    onPress?: Function;
    onLongPress?: Function;
    icon?: () => React.ReactNode;
    checked?: boolean;
}

export const MainButton = ({label, icon, large, onPress, onLongPress, checked}: IMainButtonProps) => {

    return (
        <TouchableOpacity onPress={() => onPress && onPress()}
                          onLongPress={() => onLongPress && onLongPress()}>
            <MainButtonStyled large={large} className={`main-button ${checked ? 'active' : ''}`}>

                {icon &&
                <div className="icon">
                    {icon()}
                </div>
                }
                <div className="label">
                    <NormalText title={label}></NormalText>
                </div>

            </MainButtonStyled>
        </TouchableOpacity>
    )
}