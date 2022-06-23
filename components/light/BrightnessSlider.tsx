import React from 'react';
// @ts-ignore
import LightOn from '../../assets/images/light-on.svg';
// @ts-ignore
import LightOff from '../../assets/images/light-off.svg';
import {ValueSlider} from "./ValueSlider";

export interface IBrightnessSlider {
    value: number | undefined;
    onChange: (v: number) => void;
}

export const BrightnessSlider = ({value, onChange}: IBrightnessSlider) => {

    return (
        <ValueSlider value={value}
                     min={0}
                     max={255}
                     step={5}
                     onChange={onChange}
                     leftIcon={<img src={LightOff}/>}
                     rightIcon={<img src={LightOn}/>}/>

    )
};
