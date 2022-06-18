import * as React from 'react';
import {useAppDispatch, useAppSelector} from "../redux/hooks";
import {Scene, Zone} from "../redux/structure/HomeStructure";
import {Button, SafeAreaView, ScrollView, Text, View} from "react-native";
import {BasePanelUiStyles, BaseUiStyles} from "../components/ui/BaseUi";
import {Box, Tab as UiTab, Tabs} from "@mui/material";
import {LightGroup} from "../components/light/LightGroup";
import { fetchZonesState, pushScene } from "../redux/zone/stateSlice";
import {MiddleText, SeparatorLine, DarkSeparatorLine} from "../components/UI";
import {BlindComponent} from "../components/blind/BlindComponent";
import {IZoneComponentProps, ZoneScreen} from "./ZoneScreen";
import styled from "styled-components";
import {createMaterialTopTabNavigator} from "@react-navigation/material-top-tabs";
import ReactWeather, { useOpenWeather } from 'react-open-weather';
import { useEffect, useState } from "react";
import { fetchStructure } from "../redux/structure/structureSlice";

const Tab = createMaterialTopTabNavigator();

export const PanelContainer = styled.div`
    width: 100%;
    height: 100vh;
    padding: 10px 0;
    background: black;
    display: flex;
    justify-content: space-around;
    padding: 20px;
    padding-left: 100px;
    box-sizing: border-box;
    .panel-menu {
        width: 500px;
        background: black;
    }
    .weather-panel {
        display: flex;
        align-items: center;
        height: 640px;
        .rw-container {
            width: 640px;
        }
        .rw-container-main {
            background: unset;
        }
        .rw-today-date, .rw-today-desc {
            font-size: 20px;
        }
        .rw-forecast-date {
            font-size: 16px;
        }
        .rw-forecast-range {
             font-size: 14px;
        }
    }
    .clock-panel {
        color: rgb(181, 222, 244);
        font-family Helvetica, sans-serif;
        font-size 45px;
        
        display: flex;
        flex-direction: column;
        justify-content: center;
        align-items: center;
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
    .zone-content {
        display: flex;
        flex-direction: column;
        justify-content: center;
        align-items: center;
    }
    .MuiButton-outlined {
        color: white;
    }
`;

const Weather = () => {
    const { data, isLoading, errorMessage } = useOpenWeather({
        key: '16414517eca05c3557680d9d28f84a87',
        lat: '51.126145',
        lon: '19.417705',
        lang: 'en',
        unit: 'metric',
    });

    return (
        <ReactWeather
            isLoading={isLoading}
            errorMessage={errorMessage}
            data={data}
            lang="en"
            locationLabel="Biała Góra"
            unitsLabels={{ temperature: 'C', windSpeed: 'Km/h' }}
            showForecast
        />
    );
};

const Clock = () => {
    const [dateTime, setDateTime] = useState(new Date());

    // const date = new Intl.DateTimeFormat('pl', { year: 'numeric', month: '2-digit',  day: '2-digit'  }).format(dateTime);
    const time = new Intl.DateTimeFormat('pl', { hour: '2-digit', minute: '2-digit' }).format(dateTime);
    useEffect(() => {
        const interval = setInterval(() => setDateTime(new Date()), 1000);
        return () => clearInterval(interval);
    }, []);

    return (
        <div>{time}</div>
    )
}

export const PanelZoneTabs = ({navigation, route}) => {
    const refreshStateInterval = 60 * 1000;
    const refreshWeatherInterval = 15 * 60 * 1000;

    const dispatch = useAppDispatch();
    const zonesState = useAppSelector((state) => state.zone);
    const structure = useAppSelector((state) => state.structure);

    const [showWeather, setShowWeather] = useState(false);

    useEffect(() => reloadWeather(), []);

    useEffect(() => {
        if (refreshStateInterval && refreshStateInterval > 0) {
            const interval = setInterval(reloadState, refreshStateInterval);
            return () => clearInterval(interval);
        }
    }, [refreshStateInterval]);

    useEffect(() => {
        if (refreshWeatherInterval && refreshWeatherInterval > 0) {
            const interval = setInterval(reloadWeather, refreshWeatherInterval);
            return () => clearInterval(interval);
        }
    }, [refreshWeatherInterval]);
    const reloadState = () => {
        dispatch(fetchStructure());
        dispatch(fetchZonesState());
    };

    const reloadWeather = () => {
        setShowWeather(false);
        setShowWeather(true);
    };

    if (!zonesState.loaded || !structure.loaded) {
        return <></>
    }

    return (
        <PanelContainer>
            <div className="weather-panel">
                {showWeather && <Weather/>}
            </div>
            <div className="clock-panel">
                <Clock/>
            </div>
            <div className='panel-menu'>
                {/*<Tab.Navigator>*/}
                {/*    {Object.keys(structure.zones).map((id) => (*/}
                {/*        <Tab.Screen name={id} key={id}*/}
                {/*                    options={{tabBarLabel: structure.zones[id].name}}*/}
                {/*                    component={PanelScreen}/>*/}
                {/*    ))}*/}
                {/*</Tab.Navigator>*/}
                <PanelScreen navigation={navigation} route={route}/>
            </div>
        </PanelContainer>
    );
};

export const PanelScreen = ({navigation, route}) => {

    const zoneId = 'floor1';
    const stateFull = useAppSelector((state) => state)
    // const zones = useAppSelector((state) => state.home.zones)

    const zonesState = useAppSelector((state) => state.zone.zones)
    const zonesStructure = useAppSelector((state) => state.structure.zones)

    // @ts-ignore
    const zone = zonesStructure[zoneId];

    const sceneId = zonesState[zoneId].activeScene;
    const zoneState = zonesState[zoneId];
    const activeScene = zone.scenes[sceneId];
    const dispatch = useAppDispatch();

    const handleSceneChange = (event, v) => {
        dispatch(pushScene({zoneId, sceneId: v}))
        // dispatch(updateScene({zoneId, sceneId: v}));
        // dispatch(pushActiveLightScene(zoneId))
    }

    const handleTabClick = (id) => {
        if (sceneId === id) {
            navigation.navigate('Scene', {zoneId})
        }
    }

    return (
        <div className="zone-content">
            <MiddleText title="Sceny"/>
            <DarkSeparatorLine/>
            <Box sx={{borderBottom: 1, borderColor: 'divider'}} style={{background: 'black'}}>
                <Tabs value={sceneId} onChange={handleSceneChange} aria-label="basic tabs example">
                    {Object.keys(zone.scenes).map(id => (
                        <UiTab label={zone.scenes[id].name}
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
                    <LightGroup initialState={zoneState.groupState}
                                isGroup={true}
                                sceneId={sceneId}
                                zoneId={zoneId}/>
                </Box>
                <DarkSeparatorLine/>
            </>
            }

            {zone.blinds &&
            <View style={BasePanelUiStyles.container}>
                {/*<SeparatorLine/>*/}
                <MiddleText title="Rolety"/>
                <DarkSeparatorLine/>
                <BlindComponent dark={true} zoneId={zoneId} blindStates={zone.blinds}/>
            </View>
            }

            {/*{zone.scenes.map(scene => (*/}
            {/*    <ScenePanel value={sceneId} sceneId={scene.id} key={scene.id}>*/}
            {/*        {scene.name}*/}
            {/*    </ScenePanel>*/}
            {/*))}*/}
        </div>
    )
}