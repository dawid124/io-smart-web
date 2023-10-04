import React from "react";
import styled from "styled-components";
import Colors from "../../constants/Colors";


export const BatteryIconStyle = styled.div`
  display: flex;
  justify-content: left;
  flex-direction: row;
  position: relative;
  color: ${Colors.dark.text2};;
  width: 30px;
  height: 12px;
  border: 1px solid ${Colors.dark.text2};

  &.red {
    border: 1px solid darkred;
    &:after {
      border: 1px solid darkred;
    }
  }

  > div {
    box-sizing: border-box;
    height: calc(100% - 2px);
    width: calc(25% - 2px);
    margin: 1px;
    background: ${Colors.dark.text2};
  }

  &:after {
    content: '';
    position: absolute;
    right: -6px;
    top: 2px;
    width: 4px;
    height: 6px;
    background: unset;
    border: 1px solid ${Colors.dark.text2};
  }
`;

export interface IBatteryIconProps {
    value: number;
}

export const BatteryIcon = ({value}: IBatteryIconProps) => {
    return (
        <BatteryIconStyle className={value < 15 ? 'red' : ''}>
            {value >= 15 && <div></div>}
            {value >= 35 && <div></div>}
            {value >= 60 && <div></div>}
            {value >= 85 && <div></div>}
        </BatteryIconStyle>
    )
}