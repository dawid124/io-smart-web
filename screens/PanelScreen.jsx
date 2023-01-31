import * as React from 'react';
import { useEffect, useState } from 'react';
import { useAppDispatch, useAppSelector } from "../redux/hooks";
import { fetchZonesState } from "../redux/zone/stateSlice";
import { ZoneScreen } from "./ZoneScreen";
import styled from "styled-components";
import { createMaterialTopTabNavigator } from "@react-navigation/material-top-tabs";
import ReactWeather, { useOpenWeather } from 'react-open-weather';
import { fetchStructure } from "../redux/structure/structureSlice";
import { LightSettingsScreen, LightSettingsScreenContent } from "./LightSettingsScreen";
import { EIoBlindAction } from "../model/Blind";
import { MainButton } from "../components/button/MainButton";
import { DIM_PERCENT } from "../components/blind/BlindComponent";
import { MenuItem } from "../components/menu/QuickBottomMenu";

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
        padding-top: 100px;
        width: 750px;
        background: black;
        > div {
          zoom: 150%;
        }
        > div::-webkit-scrollbar {
           display: none;
        }
    }
    .settings-panel { 
        display: flex;
    }
    .left-menu {
        display: flex;
        flex-direction: column;
        justify-content: center;
    }
    .weather-panel {
        display: flex;
        align-items: center;
        // height: 640px;
        max-width: 640px;
        .weather-content {
           &.hide {
                display: none;
            }
        }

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

const MenuContainer = styled.div`
  zoom: 150%;
  height: 200px;
  display: flex;
  align-items: center;
  padding: 10px;
  box-sizing: border-box;
`;

const Weather = ({ className }) => {
    const { data, isLoading, errorMessage } = useOpenWeather({
        key: '16414517eca05c3557680d9d28f84a87',
        lat: '51.126145',
        lon: '19.417705',
        lang: 'en',
        unit: 'metric',
    });

    return (
        <div className={`weather-content ${className}`}>
            <ReactWeather
                isLoading={isLoading}
                errorMessage={errorMessage}
                data={data}
                lang="en"
                locationLabel="Biała Góra"
                unitsLabels={{ temperature: 'C', windSpeed: 'Km/h' }}
                showForecast
            />
        </div>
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

export const PanelZoneTabs = ({ navigation, route }) => {
    const refreshStateInterval = 60 * 1000;
    const refreshWeatherInterval = 15 * 60 * 1000;

    const dispatch = useAppDispatch();
    const zonesState = useAppSelector((state) => state.zone);
    const structure = useAppSelector((state) => state.structure);

    const [showWeather, setShowWeather] = useState(false);
    const [showSettings, setShowSettings] = useState(false);
    const [selectedIoId, setSelectedIoId] = useState('');
    const [weatherClass, setWeatherClass] = useState('');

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

    const handleHideSettings = () => {
        setSelectedIoId('');
        setWeatherClass('');
        setShowSettings(false);
    }

    const handleSettingsShow = (ioId) => {
        setShowSettings(true);
        setWeatherClass('hide');
        setSelectedIoId(ioId);
    }

    return (
        <PanelContainer>
            <div className="left-menu">
                <MenuContainer>
                    {Object.values(structure.downBlindMacros).map((macro) =>  (
                        <MenuItem key={macro.label} macro={macro} close={() => {}}/>
                    ))};
                </MenuContainer>

                <div className="weather-panel">
                    {showWeather && <Weather className={weatherClass}/>}
                    {showSettings && <div className='settings-panel'><LightSettingsScreenContent
                        route={{ params: { zoneId: 'floor1', ioId: selectedIoId } }}
                        footerContent={<MainButton onPress={() => handleHideSettings()}
                                                   label="Hide"
                                                   checked={false}/>}/></div>}
                </div>
            </div>
            <div className="clock-panel">
                <Clock/>
            </div>
            <div className='panel-menu'>
                <ZoneScreen navigation={navigation} route={route} staticZoneId={'floor1'}
                            goToLightSettings={handleSettingsShow}
                />
            </div>
        </PanelContainer>
    );
};