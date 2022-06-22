import React, {ChangeEventHandler, useRef, useState} from 'react';
import styled from "styled-components";
import {Image} from "react-native";
// @ts-ignore
import LightOn from '../../assets/images/light-on.svg';
// @ts-ignore
import LightOff from '../../assets/images/light-off.svg';
import Colors from '../../constants/Colors';
export interface IBrightnessSlider {
    value: number;
    onChange: (v: number) => void;
}

const BrightnessSliderDiv = styled.div`
  position: relative;
  width: 100%;

  input {
    width: 100%;
    outline: 0;
    border: 0;
    border-radius: 10px;
    width: 100%;
    margin: 0 0 10px;
    transition: box-shadow 0.2s ease-in-out;
    // Chrome
    @media screen and (-webkit-min-device-pixel-ratio: 0) {
      & {
        overflow: hidden;
        height: 40px;
        -webkit-appearance: none;
        background-color: #333;
      }

      &::-webkit-slider-runnable-track {
        height: 40px;
        -webkit-appearance: none;
        color: ${Colors.dark.lightBackground};
        // margin-top: -1px;
        transition: box-shadow 0.2s ease-in-out;
      }

      &::-webkit-slider-thumb {
        width: 0;
        -webkit-appearance: none;
        height: 40px;
        cursor: ew-resize;
        background: #fff;
        box-shadow: -360px 0 0 360px ${Colors.dark.mainColor}, inset 0 0 0 40px ${Colors.dark.mainColor};
        // box-shadow: -340px 0 0 320px #1597ff, inset 0 0 0 40px #1597ff;
        // background: linear-gradient(90deg, rgba(0,0,0,1) 0%, rgba(255,255,255,1) 100%);
        border-radius: 0;
        // transition: box-shadow 0.2s ease-in-out;
        position: relative;
        // top: 1px;
      }

      &:active::-webkit-slider-thumb {
        // background: #fff;
        // box-shadow: -340px 0 0 320px #00f9ff, inset 0 0 0 3px #00f9ff;
      }
    }

    //input:not(:active) + .value-panel {
    //  // opacity: 0;
    //  margin-top: -50px;
    //  pointer-events: none;
    //}
  }
  .value-panel {
    color: #FFFFFF;
    font-size: 16px;
    position: absolute;
    left: 0;
    top: 12px;
    width: 100%;
    height: 16px;
    display: flex;
    justify-content: center;
    align-content: center;
    pointer-events: none;
    > span {
      
    }
  }
  .light-on-btn, .light-off-btn  {
    cursor: pointer;
    position: absolute;
    top: 8px;
    width: 25px;
    height: 30px;
    display: flex;
    justify-content: center;
    align-content: center;
    img {
      width: 25px;
      height: 25px;
    }
  }
  .light-on-btn {
    right: 8px;
  }
  .light-off-btn {
    left: 8px;
  }
`;

export const BrightnessSlider = ({value, onChange}: IBrightnessSlider) => {

    const handleOnChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        onChange(Number(e.target.value));
    }
    const setValue = (v: number) => {
        onChange(v);
    }

    return (
        <BrightnessSliderDiv>
            <input type="range"
                   value={value}
                   onChange={handleOnChange}
                   step="5" min="0" max="255"/>
            <div className="value-panel">
                <span>{value}</span>
            </div>
            <div className="light-off-btn" onClick={() => setValue(0)}>
                <img src={LightOff}/>
            </div>
            <div className="light-on-btn" onClick={() => setValue(255)}>
                <img src={LightOn}/>
            </div>
        </BrightnessSliderDiv>
    )
};
