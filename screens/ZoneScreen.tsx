import * as React from 'react';
import {useState} from 'react';
import {Image, TouchableOpacity, View} from 'react-native';
import {BaseUiStyles} from "../components/ui/BaseUi";
import {MiddleText} from "../components/UI";
import {LightGroup} from "../components/light/LightGroup";
import {useAppDispatch, useAppSelector} from "../redux/hooks";
import {pushScene, pushSceneDelay, resetScene} from "../redux/zone/stateSlice";
import {Scene, Zone} from "../redux/structure/HomeStructure";
import {BlindComponent} from "../components/blind/BlindComponent";
import styled from "styled-components";
import {MainButton} from "../components/button/MainButton";
import {styles} from "../components/light/LightSlider";
import {changeSensorLock} from "../redux/structure/structureSlice";
import {useFocusEffect} from '@react-navigation/native';
import {AnimationId} from "../model/Neo";
import AsyncStorage from "@react-native-async-storage/async-storage";
import {ContainerSeparator, WrappedContainer} from "../components/ui/Containers";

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

export const ZoneScreen = ({navigation, route, staticZoneId, miniPanel, goToLightSettings}: IZoneComponentProps) => {
    const zoneId = staticZoneId ? staticZoneId : route.name;

    const zonesState = useAppSelector((state) => state.zone.zones)
    const zonesStructure = useAppSelector((state) => state.structure.zones)

    const [sensorExpanded, setSensorExpanded] = useState(false);

    // @ts-ignore
    const zone: Zone = zonesStructure[zoneId];
    if (!zone) navigation.navigate("NotFound");

    const sceneId = zonesState[zoneId].activeScene;
    const zoneState = zonesState[zoneId];
    const activeScene: Scene = zone.scenes[sceneId];
    const dispatch = useAppDispatch();

    useFocusEffect(() => {
        AsyncStorage.setItem('zoneId', zoneId).then(() => {
        });
    });

    const handleSceneChange = (v: string) => {
        dispatch(pushScene({zoneId, sceneId: v}))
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
                                {sensorExpanded && Object.keys(zone.sensors).map(id => (
                                    <MainButton key={id}
                                                checked={!zone.sensors[id].lock}
                                                onPress={() => handleSensorLock(zone.sensors[id].ioId, zone.sensors[id].lock)}
                                                label={zone.sensors[id].name}/>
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