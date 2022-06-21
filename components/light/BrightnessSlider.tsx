import React, {ChangeEventHandler, useRef, useState} from 'react';
import styled from "styled-components";

export interface IBrightnessSlider {
    value: number;
    onChange: ChangeEventHandler<HTMLInputElement>;
}

const BrightnessSliderDiv = styled.div`
    width: 100%;
    input {
        width: 100%;
         outline: 0;
          border: 0;
          border-radius: 15px;
          width: 100%;
          max-width: 100%;
          margin: 24px 0 16px;
          transition: box-shadow 0.2s ease-in-out;
          // Chrome
          @media screen and (-webkit-min-device-pixel-ratio:0) {
           & {
            overflow: hidden;
            height: 60px;
            -webkit-appearance: none;
            background-color: #ddd;
           }
           &::-webkit-slider-runnable-track {
            height: 60px;
            -webkit-appearance: none;
            color: #444;
            // margin-top: -1px;
            transition: box-shadow 0.2s ease-in-out;
           }
           &::-webkit-slider-thumb {
            width: 0px;
            -webkit-appearance: none;
            height: 60px;
            cursor: ew-resize;
            background: #fff;
            box-shadow: -360px 0 0 360px #00ffbc, inset 0 0 0 40px #00ffbc;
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
`;

export const BrightnessSlider = ({value, onChange} : IBrightnessSlider) => {

    return (
        <BrightnessSliderDiv>
            <input type="range"
                   value={value}
                   onChange={onChange}
                   step="5" min="0" max="255"/>
        </BrightnessSliderDiv>
    )
};
