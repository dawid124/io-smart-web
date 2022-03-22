import {Zone} from "../model/State";
import * as React from 'react';
import {SafeAreaView, ScrollView, TouchableOpacity, View} from 'react-native';
import {BaseUiStyles} from "../components/ui/BaseUi";
import {MiddleText, SeparatorLine} from "../components/UI";
import {Box, ButtonGroup, Checkbox, Tab, Tabs} from "@mui/material";
import {LightGroup} from "../components/light/LightGroup";
import {useAppDispatch, useAppSelector} from "../redux/hooks";
import {pushActiveScene, updateBlindChecked, updateScene} from "../redux/home/homeSlice";
import {RootTabScreenProps} from "../types";
import {CURRENT_SCENE_VALUE} from "./SceneScreen";
import Button from "@mui/material/Button";
import {initialState} from "../model/InitialState";
import {Blind} from "../model/Blind";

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

    // @ts-ignore
    const zone: Zone = zones.find(z => z.id === zoneId);
    if (!zone) navigation.navigate("NotFound")

    const sceneId = zone?.activeScene?.id;
    const dispatch = useAppDispatch();

    const handleSceneChange = (event: any, v: string) => {
        dispatch(updateScene({zoneId, sceneId: v}));
        dispatch(pushActiveScene(zoneId))
    }

    const handleTabClick = (id: string) => {
        if (sceneId === id) {
            navigation.navigate('Scene', {zoneId, sceneId: CURRENT_SCENE_VALUE})
        }
    }

    const handleBlindChecked = (blind: Blind, v: boolean) => {
        dispatch(updateBlindChecked({zoneId, ioId: blind.ioId, checked: v}))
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
                        <>
                            <Box sx={{
                                display: 'flex',
                                my: 5,
                                '& > *': {
                                    m: 3,
                                },
                            }}>
                                {zone.blinds?.map(blind => (
                                    <Checkbox
                                        checked={blind.checked}
                                        key={blind.ioId}
                                        onChange={(e) => handleBlindChecked(blind, e.target.checked)}
                                        size="large"
                                        inputProps={{'aria-label': 'controlled'}}
                                    />
                                ))}
                            </Box>
                            <Box sx={{
                                display: 'flex',
                                '& > *': {
                                    m: 3,
                                },
                            }}>
                                <ButtonGroup
                                    orientation="vertical"
                                    aria-label="vertical outlined button group">
                                    <TouchableOpacity onLongPress={() => {}}>
                                        <Button key="up">Up</Button>
                                    </TouchableOpacity>
                                    <TouchableOpacity onLongPress={() => {}}>
                                        <Button key="down">Down</Button>
                                    </TouchableOpacity>
                                </ButtonGroup>
                                <ButtonGroup
                                    orientation="vertical"
                                    aria-label="vertical outlined button group">
                                    <TouchableOpacity onPress={() => {}} onLongPress={() => {}}>
                                        <Button key="dimUp">Dim Up</Button>
                                    </TouchableOpacity>
                                    <TouchableOpacity onLongPress={() => {}}>
                                        <Button key="dimDown">Dim Down</Button>
                                    </TouchableOpacity>
                                </ButtonGroup>
                            </Box>
                        </>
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