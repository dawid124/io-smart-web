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

  .boxes {
    margin-bottom: 20px;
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
    const sensorsState = useAppSelector(sensorsStateSelector())
    const temperatureStructure = useAppSelector(temperatureStructureSelector(zoneId))
    const temperatureState = useAppSelector(temperatureStateSelector(zoneId))

    const [sensorExpanded, setSensorExpanded] = useState(false);
    const [temperatureExpanded, setTemperatureExpanded] = useState(true);

    // @ts-ignore
    const zone: Zone = zonesStructure[zoneId];
    if (!zone) navigation.navigate("NotFound");

    const sceneId = zonesState[zoneId].activeScene;
    const temperatureSceneId = zonesState[zoneId].activeTemperatureScene;
    const zoneState = zonesState[zoneId];
    const activeScene: Scene = zone.scenes[sceneId];
    const dispatch = useAppDispatch();
    const motionSensors = Object.values(zone.sensors)
        .filter(s => s.ioType === EDeviceStateType.MOTION_SENSOR) as MotionSensorState[];

    const temperatureSensors = Object.values(zone.sensors)
        .filter(s => s.ioType === EDeviceStateType.MQTT_TEMPERATURE_SENSOR) as IMqttTemperatureSensorState[];
    let temperature: IMqttTemperatureSensorState;
    if (Object.keys(zone.sensors).length > 1) {
        temperature = {
            ioId: 'avgTemperature',
            ioType: EDeviceStateType.MQTT_TEMPERATURE_SENSOR,
            name: 'Średnia',
            battery: avg(temperatureSensors.map(t => t.battery)),
            humidity: avg(temperatureSensors.map(t => t.humidity)),
            temperature: avg(temperatureSensors.map(t => t.temperature)),
        }
    } else {
        temperature = temperatureSensors[0];
    }

    useFocusEffect(() => {
        AsyncStorage.setItem('zoneId', zoneId).then(() => {
        });
    });

    const handleSceneChange = (v: string) => {
        dispatch(pushScene({zoneId, sceneId: v}))
        window.navigator.vibrate(100);
    };

    const handleTemperatureSceneChange = (v: string) => {
        dispatch(pushTemperatureScene({zoneId, sceneId: v}))
        window.navigator.vibrate(100);
    };

    const handleSceneChangeDelay = (v: string) => {
        dispatch(pushSceneDelay({zoneId, sceneId: v}));
        window.navigator.vibrate(700);
    };

    const handleSensorLock = (sensorId: string, lock: boolean) => {
        dispatch(changeSensorLock({zoneId, sensorId, lock}));
        window.navigator.vibrate(100);
    };

    const resetSceneChange = () => {
        dispatch(resetScene({zoneId, sceneId: sceneId}))
        window.navigator.vibrate(700);
    };

    if (!goToLightSettings) {
        goToLightSettings = (ioId: string) => {
            navigation.navigate('LightSettings', {zoneId, sceneId, ioId, miniPanel})
        }
    }

    let showTemperatureScenes = temperatureStructure && temperatureStructure.scenes && Object.keys(temperatureStructure.scenes).length > 1;
    return (
        <ScreenContainer>
            <View style={BaseUiStyles.container}>
                <div className="scene-header">
                    <MiddleText title="Sceny"/>
                    <TouchableOpacity onPress={() => resetSceneChange()}>
                        <MiddleText title="Reset"/>
                    </TouchableOpacity>
                </div>

                <WrappedContainer>
                    {Object.keys(zone.scenes).map(id => (
                        <MainButton key={id}
                                    large={miniPanel}
                                    checked={id === sceneId}
                                    label={zone.scenes[id].name}
                                    onLongPress={() => handleSceneChangeDelay(id)}
                                    onPress={() => handleSceneChange(id)}/>
                    ))}
                </WrappedContainer>
                <ContainerSeparator/>

                {activeScene.groups &&
                    <div className="boxes">
                        {Object.keys(zoneState.groupState).map((id) => (
                            <LightGroup key={id}
                                // @ts-ignore
                                        goToLightSettings={goToLightSettings}
                                        initialState={zoneState.groupState[id]}
                                        sceneId={sceneId}
                                        zoneId={zoneId}/>
                        ))}
                    </div>
                }

                {!miniPanel &&
                    <>
                        {temperatureStructure && (
                            <>
                                <View style={BaseUiStyles.container}>
                                    <div className="expandable-box">
                                        <MiddleText title="Temperatura"/>
                                        <div className="action-box">
                                            <TouchableOpacity
                                                onPress={() => setTemperatureExpanded(!temperatureExpanded)}>
                                                <Image
                                                    style={temperatureExpanded ? styles.expandedIcon : styles.collapsedIcon}
                                                    source={require('../assets/images/expand.png')}
                                                />
                                            </TouchableOpacity>
                                        </div>
                                    </div>

                                    {temperatureExpanded && (
                                        <div>
                                            {showTemperatureScenes && (
                                                <WrappedContainer>
                                                    {Object.values(temperatureStructure.scenes).map(scene => (
                                                        <MainButton key={scene.id}
                                                                    checked={scene.id === temperatureSceneId}
                                                                    label={scene.name}
                                                                    onPress={() => handleTemperatureSceneChange(scene.id)}/>
                                                    ))}
                                                </WrappedContainer>
                                            )}

                                            <ContainerSeparator/>
                                            <WrappedContainer>
                                                <TemperaturesDiv>
                                                    <TemperatureComponent zoneId={zoneId}
                                                                          sensorSate={temperature}
                                                                          temperatureState={temperatureState[temperatureSceneId]}
                                                    />
                                                </TemperaturesDiv>
                                            </WrappedContainer>
                                        </div>
                                    )}


                                </View>
                                <ContainerSeparator/>
                            </>
                        )}

                        <View style={BaseUiStyles.container}>
                            <div className="expandable-box">
                                <MiddleText title="Czujki"/>
                                <div className="action-box">
                                    <TouchableOpacity onPress={() => setSensorExpanded(!sensorExpanded)}>
                                        <Image
                                            style={sensorExpanded ? styles.expandedIcon : styles.collapsedIcon}
                                            source={require('../assets/images/expand.png')}
                                        />
                                    </TouchableOpacity>
                                </div>
                            </div>

                            <WrappedContainer>
                                {sensorExpanded && motionSensors.map(sensor => (
                                    <MainButton key={sensor.ioId}
                                                checked={!(sensorsState[sensor.ioId] as MotionSensorState).lock}
                                                onPress={() => handleSensorLock(sensor.ioId, (sensorsState[sensor.ioId] as MotionSensorState).lock)}
                                                label={sensor.name}/>
                                ))}
                            </WrappedContainer>

                        </View>
                        <ContainerSeparator/>
                    </>
                }

                {zone.blinds &&
                    <div className="boxes">
                        <View style={BaseUiStyles.container}>
                            <MiddleText title="Rolety"/>
                            <BlindComponent zoneId={zoneId} blindStates={zone.blinds}/>
                        </View>
                    </div>
                }

            </View>
        </ScreenContainer>
    )
}