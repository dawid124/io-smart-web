import * as React from 'react';
import {View} from 'react-native';
import {BaseUiStyles} from "../components/ui/BaseUi";
import {MiddleText} from "../components/UI";
import {LightGroup} from "../components/light/LightGroup";
import {useAppDispatch, useAppSelector} from "../redux/hooks";
import {pushScene} from "../redux/zone/stateSlice";
import {Scene, Zone} from "../redux/structure/HomeStructure";
import {BlindComponent} from "../components/blind/BlindComponent";
import styled from "styled-components";
import {MainButton} from "../components/button/MainButton";

export interface IZoneComponentProps {
    route?: any;
    navigation: any;
    staticZoneId?: boolean;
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

  .scenes {
    display: flex;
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
`;

export const ZoneScreen = ({navigation, route, staticZoneId, goToLightSettings}: IZoneComponentProps) => {
    const zoneId = staticZoneId ? staticZoneId : route.name;

    const zonesState = useAppSelector((state) => state.zone.zones)
    const zonesStructure = useAppSelector((state) => state.structure.zones)

    // @ts-ignore
    const zone: Zone = zonesStructure[zoneId];
    if (!zone) navigation.navigate("NotFound");

    const sceneId = zonesState[zoneId].activeScene;
    const zoneState = zonesState[zoneId];
    const activeScene: Scene = zone.scenes[sceneId];
    const dispatch = useAppDispatch();

    const handleSceneChange = (v: string) => {
        dispatch(pushScene({zoneId, sceneId: v}))
    }

    if (!goToLightSettings) {
        goToLightSettings = (ioId: string) => {
            navigation.navigate('LightSettings', {zoneId, sceneId, ioId})
        }
    }

    return (
        <ScreenContainer>
            <View style={BaseUiStyles.container}>
                <MiddleText title="Sceny"/>

                <div className="scenes boxes">
                    {Object.keys(zone.scenes).map(id => (
                        <MainButton key={id}
                                    checked={id === sceneId}
                                    label={zone.scenes[id].name}
                                    onPress={() => handleSceneChange(id)}/>
                    ))}
                </div>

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