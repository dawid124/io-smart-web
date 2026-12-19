import React, {memo, ReactElement, useCallback} from 'react';
import styled from "styled-components";
// @ts-ignore
import LightOn from '../../assets/images/light-on.svg';
// @ts-ignore
import LightOff from '../../assets/images/light-off.svg';
import Colors from '../../constants/Colors';
import ValueIconButton, {EValueIconType} from "./ValueIconButton";

export interface IBrightnessSlider {
    value: number | undefined;
    onChange: (v: number) => void;
    min?: number;
    max?: number;
    step?: number;
    leftIcon?: ReactElement;
    rightIcon?: ReactElement;
}

const SliderStyled = styled.div`
    position: relative;
    width: 100%;
    user-select: none;
    * {
        user-select: none;  
    }

    input {
        width: 100%;
        outline: 0;
        border: 0;
        border-radius: 10px;
        margin: 0 0 10px;
        transition: box-shadow 0.2s ease-in-out;
        // Chrome
        @media screen and (-webkit-min-device-pixel-ratio: 0) {
            & {
                overflow: hidden;
                height: 40px;
                -webkit-appearance: none;
                background-color: ${Colors.dark.lightBackground};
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

    .left-icon-btn, .right-icon-btn {
        cursor: pointer;
        position: absolute;
        z-index: 100;
        top: 0;
        width: 40px;
        height: 40px;
        display: flex;
        justify-content: center;
        align-content: center;

        img {
            width: 25px;
            height: 25px;
            padding: 7px;
        }
    }

    .right-icon-btn {
        right: 0px;
    }

    .left-icon-btn {
        left: 0px;
    }
`;

export const ValueSlider = memo(({
                                value,
                                onChange,
                                leftIcon,
                                rightIcon,
                                min = 0,
                                max = 255,
                                step = 5
                            }: IBrightnessSlider) => {

    const handleOnChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        onChange(Number(e.target.value));
    }

    return (
        <SliderStyled>
            <input type="range"
                   value={value}
                   onChange={handleOnChange}
                   step={step} min={min} max={max}/>
            <div className="value-panel">
                <span>{value}</span>
            </div>
            {leftIcon &&
                <ValueIconButton className="left-icon-btn" value={value as number} onChange={onChange} type={EValueIconType.DECREASE}  >
                    {leftIcon}
                </ValueIconButton>
            }
            {rightIcon &&
                <ValueIconButton className="right-icon-btn" value={value as number} onChange={onChange} type={EValueIconType.INCREASE}  >
                    {rightIcon}
                </ValueIconButton>
            }
        </SliderStyled>
    )
});
