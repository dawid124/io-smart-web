import * as React from 'react';
import {useState} from 'react';
import {Image, TouchableOpacity, View} from 'react-native';
import {BaseUiStyles} from "../components/ui/BaseUi";
import {MiddleText} from "../components/UI";
import {LightGroup} from "../components/light/LightGroup";
import {useAppDispatch, useAppSelector} from "../redux/hooks";
import {
    pushScene,
    pushSceneDelay, pushTemperatureScene,
    resetScene,
    sensorsStateSelector,
    temperatureStateSelector,
    zonesStateSelector
} from "../redux/zone/stateSlice";
import {Scene, Zone} from "../redux/structure/HomeStructure";
import {BlindComponent} from "../components/blind/BlindComponent";
import styled from "styled-components";
import {MainButton} from "../components/button/MainButton";
import {styles} from "../components/light/LightSlider";
import {
    changeSensorLock,
    temperatureStructureSelector,
    zonesStructureSelector
} from "../redux/structure/structureSlice";
import {useFocusEffect} from '@react-navigation/native';
import AsyncStorage from "@react-native-async-storage/async-storage";
import {ContainerSeparator, WrappedContainer} from "../components/ui/Containers";
import {EDeviceStateType, IMqttTemperatureSensorState, MotionSensorState} from "../redux/zone/StateStructure";
import {TemperatureComponent, TemperaturesDiv} from "../components/temperature/TemperatureComponent";
import {Expander} from "../components/container/Expander";
import {TemperatureSection} from "./standard/TemperatureSection";
import {SceneSection} from "./standard/SceneSection";
import {SensorSection} from "./standard/SensorSection";

export interface IZoneComponentProps {
    route?: any;
    navigation: any;
    miniPanel?: boolean;
    staticZoneId?: string;
    goToLightSettings?: (ioId: string) => void;
}

interface ITabProps {
    children?: React.ReactFragment,
    sceneId: string,
    value: string | undefined,
}

export const ScreenContainer = styled.div`
  height: 100%;
  //background: black;
  overflow-y: auto;
  padding: 0 20px;

  .scene-header {
    display: flex;
    justify-content: space-between;
  }

  .MuiButton-outlined {
    border-color: white;
  }

  .MuiCheckbox-colorPrimary {
    color: white !important;
  }

  [data-testid="CheckBoxIcon"] {
    color: white;
  }

  .MuiTab-textColorPrimary {
    color: white;
  }

  .MuiTabs-indicator {
    background-color: white;
  }

  .MuiButton-outlined {
    color: white;
  }

  .expandable-box {
    display: flex;
    justify-content: space-between;

    .action-box {
      width: 30%;
      filter: brightness(0) invert(1);
      display: flex;
      justify-content: end;
      margin-right: 15px;
    }
  }
  
  .light-group {
    margin-left: 13px;
  }

`;

const avg = (numbers: number[]) => {
    let sum = numbers.reduce((accumulator, currentValue) => {
        return accumulator + currentValue;
    }, 0);

    return sum / numbers.length;
}

export const ZoneScreen = ({navigation, route, staticZoneId, miniPanel, goToLightSettings}: IZoneComponentProps) => {
    const zoneId = staticZoneId ? staticZoneId : route.name;

    const zonesState = useAppSelector(zonesStateSelector())
    const zonesStructure = useAppSelector(zonesStructureSelector())

    // @ts-ignore
    const zone: Zone = zonesStructure[zoneId];
    if (!zone) navigation.navigate("NotFound");

    const sceneId = zonesState[zoneId].activeScene;

    useFocusEffect(() => {
        AsyncStorage.setItem('zoneId', zoneId).then(() => {
        });
    });

    if (!goToLightSettings) {
        goToLightSettings = (ioId: string) => {
            navigation.navigate('LightSettings', {zoneId, sceneId, ioId, miniPanel})
        }
    }


    return (
        <ScreenContainer>
            <View style={BaseUiStyles.container}>

                <SceneSection zoneId={zoneId} zone={zone} goToLightSettings={goToLightSettings}/>
                <ContainerSeparator/>

                <TemperatureSection zone={zone} zoneId={zoneId}/>
                <ContainerSeparator/>

                <SensorSection zoneId={zoneId} zone={zone}/>
                <ContainerSeparator/>

                <BlindComponent zoneId={zoneId} blindStates={zone.blinds}/>

            </View>
        </ScreenContainer>
    )
}