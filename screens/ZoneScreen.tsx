import * as React from 'react';
import {SafeAreaView, ScrollView, View} from 'react-native';
import {BaseUiStyles} from "../components/ui/BaseUi";
import {MiddleText, SeparatorLine} from "../components/UI";
import {Box, Tab, Tabs} from "@mui/material";
import {LightGroup} from "../components/light/LightGroup";
import {useAppDispatch, useAppSelector} from "../redux/hooks";
import {pushScene} from "../redux/zone/stateSlice";
import {Scene, Zone} from "../redux/structure/HomeStructure";
import {BlindComponent} from "../components/blind/BlindComponent";
import styled from "styled-components";

export interface IZoneComponentProps {
    // zone: Zone;
    route?: any;
    navigation: any;
}

interface ITabProps {
    children?: React.ReactFragment,
    sceneId: string,
    value: string | undefined,
}

function ScenePanel(props: ITabProps) {
    const {children, value, sceneId, ...other} = props;

    return (
        <div
            role="tabpanel"
            hidden={value !== sceneId}
            id={`scene-tabpanel-${sceneId}`}
            aria-labelledby={`scene-tab-${sceneId}`}
            {...other}
        >
            {value === sceneId && (
                <Box sx={{p: 3}} width="100%">
                    {children}
                </Box>
            )}
        </div>
    );
}

export const ScreenContainer = styled.div`
  height: 100%;
  background: black;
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

export const ZoneScreen = ({navigation, route}: IZoneComponentProps) => {

    const zoneId = route.name;
    // const zones = useAppSelector((state) => state.home.zones)

    const zonesState = useAppSelector((state) => state.zone.zones)
    const zonesStructure = useAppSelector((state) => state.structure.zones)

    // @ts-ignore
    const zone: Zone = zonesStructure[zoneId];
    if (!zone) navigation.navigate("NotFound")

    const sceneId = zonesState[zoneId].activeScene;
    const zoneState = zonesState[zoneId];
    const activeScene: Scene = zone.scenes[sceneId];
    const dispatch = useAppDispatch();

    const handleSceneChange = (event: any, v: string) => {
        dispatch(pushScene({zoneId, sceneId: v}))
        // dispatch(updateScene({zoneId, sceneId: v}));
        // dispatch(pushActiveLightScene(zoneId))
    }

    const handleTabClick = (id: string) => {
        if (sceneId === id) {
            navigation.navigate('Scene', {zoneId})
        }
    }

    return (
        <ScreenContainer>
            <SafeAreaView style={BaseUiStyles.container}>
                <ScrollView style={BaseUiStyles.scrollView}>
                    <View style={BaseUiStyles.container}>
                        <MiddleText title="Sceny"/>
                        <SeparatorLine/>
                        <Box sx={{borderBottom: 1, borderColor: 'divider'}}>
                            <Tabs value={sceneId} onChange={handleSceneChange} aria-label="basic tabs example">
                                {Object.keys(zone.scenes).map(id => (
                                    <Tab label={zone.scenes[id].name}
                                         id={`scene-tab-${id}`}
                                         aria-controls={`scene-tabpanel-${id}`}
                                         onClick={() => handleTabClick(id)}
                                         key={id}
                                         value={id}
                                    />
                                ))}
                            </Tabs>
                        </Box>
                        {activeScene.groups &&
                            <>
                                <Box sx={{p: 1, mt: 2}} width="100%">
                                    {Object.keys(zoneState.groupState).map((id) => (
                                        <LightGroup key={id}
                                                    initialState={zoneState.groupState[id]}
                                                    sceneId={sceneId}
                                                    zoneId={zoneId}/>
                                    ))}

                                </Box>
                                <SeparatorLine/>
                            </>
                        }

                        {zone.blinds &&
                            <View style={BaseUiStyles.container}>
                                {/*<SeparatorLine/>*/}
                                <MiddleText title="Rolety"/>
                                <SeparatorLine/>
                                <BlindComponent zoneId={zoneId} blindStates={zone.blinds}/>
                            </View>
                        }

                        {/*{zone.scenes.map(scene => (*/}
                        {/*    <ScenePanel value={sceneId} sceneId={scene.id} key={scene.id}>*/}
                        {/*        {scene.name}*/}
                        {/*    </ScenePanel>*/}
                        {/*))}*/}

                    </View>
                </ScrollView>
            </SafeAreaView>
        </ScreenContainer>
    )
}