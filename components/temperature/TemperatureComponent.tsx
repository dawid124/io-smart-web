import React, {useState} from "react";
import {IMqttTemperatureSensorState} from "../../redux/zone/StateStructure";
import styled from "styled-components";
import Colors from "../../constants/Colors";
import {TouchableOpacity} from "react-native";
import {ITemperatureRange, TemperatureScene} from "../../redux/structure/HomeStructure";
import {pushTemperature, updateTemperature} from "../../redux/zone/stateSlice";
import {useAppDispatch} from "../../redux/hooks";
import {BatteryIcon} from "./BatteryIcon";
import {TemperatureModal} from "../../screens/standard/TemperatureModal";

export const TemperaturesDiv = styled.div`
  display: flex;
  flex-wrap: wrap;
  justify-content: space-around;
  align-items: center;
  width: 100%;
`;
export const TemperatureComponentStyle = styled.div`
  display: flex;
  position: relative;
  width: 100%;
  justify-content: center;
  align-items: center;
  flex-direction: column;
  color: white;

  > .name {
    color: ${Colors.dark.text2};
    position: absolute;
    top: 0;
    left: 0;
  }
  
  > .battery {
    position: absolute;
    top: 0;
    right: 0;
  }

  .temperature-container {
    position: relative;
    display: flex;
    align-items: center;
    justify-content: center;
    width: 130px;
    height: 130px;
    border: 2px solid ${Colors.dark.mainColor};
    border-radius: 100%;

    > .value {
      font-size: 1.6rem;
      padding-right: 10px;
      position: relative;

      > .unit {
        position: absolute;
        top: 2px;
        right: -4px;
        font-size: 0.7rem;
      }
    }

    .mini-info {
      position: absolute;
      display: flex;
      color: ${Colors.dark.text2};
      font-size: 0.75rem;
    }

    > .set-value {
      bottom: 0;
      padding-bottom: 10px;
      font-size: 1rem;
    }

    > .humidity {
      top: 0;
      padding-top: 10px;
    }

    > .decrease, > .increase {
      position: absolute;
      z-index: 10;
      top: 0;
      display: flex;
      align-items: center;
      font-family: cursive;
      height: 120px;
      width: 100px;
      padding: 0 7px;
      color: ${Colors.dark.text2};
      font-size: 1.5rem;
      > div {
        display: flex;
        justify-content: center;
        height: 100%;
        width: 100%;
      }
    }

    .decrease {
      left: -25px;
      justify-content: left;
      > div {
        > span {
          padding-left: 25px;
        }
      }
    }

    .increase {
      right: -25px;
      justify-content: right;
      > div {
        align-items: end;
        > span {
          padding-right: 25px;
        }
      }
    }
  }
`;

export interface ITemperatureComponentProps {
    sensorSate: IMqttTemperatureSensorState;
    temperatureState: TemperatureScene;
    zoneId: string;
}

export const isBetween = (f: string, t: string) => {
    let hour, from, to;
    let hArray = new Date().toLocaleTimeString().split(":");
    let fArray = f.split(":");
    let tArray = t.split(":");
    hour = 60 * Number(hArray[0]) + Number(hArray[1]);
    from = 60 * Number(fArray[0]) + Number(fArray[1]);
    to = 60 * Number(tArray[0]) + Number(tArray[1]);

    if (from > to) {
        return hour >= from || hour <= to;
    } else {
        return hour >= from && hour < to;
    }
}

export const TemperatureComponent = ({sensorSate, temperatureState, zoneId}: ITemperatureComponentProps) => {
    const dispatch = useAppDispatch();

    if (!sensorSate || !sensorSate.temperature || !temperatureState) {
        return <></>
    }

    const range = temperatureState.ranges
        .find(r => r.allTime || isBetween(`${r.hourFrom[0]}:${r.hourFrom[1]}`, `${r.hourTo[0]}:${r.hourTo[1]}`))

    if (!sensorSate || !sensorSate.temperature || !range) {
        return <></>
    }

    const handleTemperatureChange = (temperature: number) => {
        let request = {
            zoneId, temperature, sceneId: temperatureState.id, rangeId: range.id
        };
        dispatch(pushTemperature(request));
        dispatch(updateTemperature(request));
    }

    const increase = () => {
        handleTemperatureChange(range.temperature + 0.5);
        window.navigator.vibrate(100);
    }
    const decrease = () => {
        handleTemperatureChange(range.temperature - 0.5);
        window.navigator.vibrate(100);
    }
    return (
        <TemperatureComponentStyle>
            <div className="battery">
                <BatteryIcon value={sensorSate.battery}/>
            </div>
            <div className="name">
                {range.name}
            </div>
            <div className="temperature-container">

                {!temperatureState.lock && (
                    <div className="mini-info decrease">
                        <TouchableOpacity onPress={decrease}>
                            <span>&#60;</span>
                        </TouchableOpacity>
                    </div>
                )}

                <div className="mini-info humidity">
                    {sensorSate.humidity}%
                </div>
                <div className="value">
                    {sensorSate.temperature?.toFixed(1)}
                    <div className="unit">
                        °C
                    </div>
                </div>
                <div className="mini-info set-value">
                    {range?.temperature.toFixed(1)}
                </div>
                {!temperatureState.lock && (
                    <div className="mini-info increase">
                        <TouchableOpacity onPress={increase}>
                            <span>&#62;</span>
                        </TouchableOpacity>
                    </div>
                )}

            </div>

        </TemperatureComponentStyle>)
}