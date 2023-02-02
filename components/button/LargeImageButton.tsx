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
  border-radius: 8px;
  box-sizing: border-box;
  min-height: min-content;

  > div {
    width: 100%;
    height: inherit;
    display: flex;
    flex-direction: row;
    justify-content: center;
    align-items: center;
  }

  &.gray-background1 {
    //background: radial-gradient(circle at 50% 50%,rgb(100,100,100) 30%,rgb(50,50,50) 95%);
    //background: radial-gradient(circle at 50% 50%,rgb(100,100,100) 0%,rgb(50,50,50) 75%);

    background-color: rgba(255, 255, 255, 0.20);
    backdrop-filter: blur(15px);
  }

  .back {
    border-radius: 8px;
    width: 100%;
    height: 100%;
    position: absolute;
    top: 0;
    left: 0;
    background-image: url(${(props) => props.img});
    background-repeat: no-repeat;
    background-size: 100% auto;
    filter: blur(1px);
    filter: brightness(0.9);
  }

  &.active {
    border: 2px solid ${Colors.dark.text};
    // box-shadow: 0px 0px 8px ${Colors.dark.text};
    .back {
      filter: brightness(1.3);
      height: calc(100% - 4px);
    }

    .label {
      // &:after {
      //   content: '';
      //   position: absolute;
      //   display: block;
      //   width: 100%;
      //   height: 3px;
      //   margin: 0px 0;
      //   background-color: ${Colors.dark.text};
      //   box-shadow: 2px 2px 3px ${Colors.dark.background};
      // }
      // &:before {
      //   margin: -5px 0;
      // }
      // &:after {
      //   margin: 5px 0;
      // }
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
    className?: string,
    onPress?: Function;
    onLongPress?: Function;
    icon?: React.ReactNode;
    img?: string;
    checked?: boolean;
}

export const LargeImageButton = ({
     label,
     img = '',
     onPress = () => {},
     onLongPress = () => {},
     checked,
     icon,
     className = ''
}: IMainButtonProps) => {

    return (
        <LargeButtonStyled img={img} className={`main-button ${className} ${checked ? 'active' : ''}`}>
            <TouchableOpacity onPress={() => onPress()}
                              onLongPress={() => onLongPress()}>
                <div className="back"></div>
                { icon && <div className="icon">{icon}</div> }
                <div className="label">
                    {label}
                </div>
            </TouchableOpacity>
        </LargeButtonStyled>

    )
}