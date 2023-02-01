import * as React from "react";
import styled from "styled-components";
import Colors from "../../constants/Colors";
import {TouchableOpacity} from "react-native";

interface StyledButtonProps {
    img: string;
}

const LargeButtonStyled = styled.div<StyledButtonProps>`
  position: relative;
  flex: 1 0 auto;
  height: 105px;
  
  min-width: 200px;
  max-width: 220px;
  margin: 5px;
  background-color: ${Colors.dark.lightBackground};
  border-radius: 5px;
  box-sizing: border-box;
  > div {
    width: 100%;
    height: inherit;
    display: flex;
    flex-direction: row;
    justify-content: center;
    align-items: center;
  }

  min-height: min-content;

  .back {
    width: 100%;
    height: 100%;
    position: absolute;
    background-image: url(${(props) => props.img});
    background-repeat: no-repeat;
    background-size: 100% auto;
    filter: blur(1px);
    filter: brightness(0.8);
  }

  &.active {
    .back {
      filter: brightness(1.2);
    }

    background-color: ${Colors.dark.mainColorA30};
  }

  .label {
    font-size: 24px;
    filter: drop-shadow(0px 0px 3px ${Colors.dark.background});
    text-shadow: 2px 2px 3px ${Colors.dark.background};
    z-index: 1;
  }
`;

export interface IMainButtonProps {
    label: string,
    onPress?: Function;
    onLongPress?: Function;
    icon?: React.ReactNode;
    img?: string;
    checked?: boolean;
}

export const LargeImageButton = ({label, icon, img = '', onPress, onLongPress, checked}: IMainButtonProps) => {

    return (
        <LargeButtonStyled img={img} className={`main-button ${checked ? 'active' : ''}`}>
            <TouchableOpacity  onPress={() => onPress && onPress()}
                              onLongPress={() => onLongPress && onLongPress()}>
                <div className="back"></div>
                <div className="label">
                    {label}
                </div>
            </TouchableOpacity>
        </LargeButtonStyled>

    )
}