import {Zone} from "../model/State";
import * as React from 'react';
import {SafeAreaView, ScrollView, View} from 'react-native';
import {BaseUiStyles} from "../components/ui/BaseUi";
import {MiddleText, SeparatorLine} from "../components/UI";
import {Box, Tab, Tabs} from "@mui/material";
import {LightGroup} from "../components/light/LightGroup";
import {useAppDispatch, useAppSelector} from "../redux/hooks";
import {pushActiveLightScene, updateScene} from "../redux/home/homeSlice";
import {CURRENT_SCENE_VALUE} from "./SceneScreen";
import {BlindComponent} from "../components/blind/BlindComponent";
import {pushScene} from "../redux/zone/zoneSlice";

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


export const ZoneScreen = ({navigation, route}: IZoneComponentProps) => {

    const zoneId = route.name;
    const zones = useAppSelector((state) => state.home.zones)

    const zonesState = useAppSelector((state) => state.zone.zones)

    debugger;

    // @ts-ignore
    const zone: Zone = zones.find(z => z.id === zoneId);
    if (!zone) navigation.navigate("NotFound")

    const sceneId = zonesState[zoneId].activeScene;
    const dispatch = useAppDispatch();

    const handleSceneChange = (event: any, v: string) => {
        dispatch(pushScene({zoneId, sceneId: v}))
        dispatch(updateScene({zoneId, sceneId: v}));
        dispatch(pushActiveLightScene(zoneId))
    }

    const handleTabClick = (id: string) => {
        if (sceneId === id) {
            navigation.navigate('Scene', {zoneId, sceneId: CURRENT_SCENE_VALUE})
        }
    }

    return (
        <SafeAreaView style={BaseUiStyles.container}>
            <ScrollView style={BaseUiStyles.scrollView}>
                <View style={BaseUiStyles.container}>
                    <MiddleText title="Sceny"/>
                    <SeparatorLine/>
                    <Box sx={{borderBottom: 1, borderColor: 'divider'}}>
                        <Tabs value={sceneId} onChange={handleSceneChange} aria-label="basic tabs example">
                            {zone.scenes.map(scene => (
                                <Tab label={scene.name}
                                     id={`scene-tab-${scene.id}`}
                                     aria-controls={`scene-tabpanel-${scene.id}`}
                                     onClick={() => handleTabClick(scene.id)}
                                     key={scene.id}
                                     value={scene.id}
                                />
                            ))}
                        </Tabs>
                    </Box>
                    {zone.activeScene.groups &&
                        <>
                            <Box sx={{p: 1, mt: 2}} width="100%">
                                <LightGroup initialState={zone.activeScene.groups} scene={zone?.activeScene}
                                            zoneId={zoneId}/>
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
    )
}