import React, {useEffect, useState} from 'react';
import {MainTabStyled} from "./MiniPanel.styled";
import {LargeImageButton} from "../../components/button/LargeImageButton";
import {Buttons, getButtonsIcon, getWeatherIcon, Icons} from "../../constants/Icons";
import useOpenWeather from "../../hooks/useOpenWeather";
import {Zone} from "../../redux/structure/HomeStructure";
import {useAppDispatch, useAppSelector} from "../../redux/hooks";
import {pushScene, pushSceneDelay} from "../../redux/zone/stateSlice";

const TimeDate = () => {
    const [date, setDate] = useState(new Date());

    useEffect(() => {
        const timer = setInterval(() => setDate(new Date()), 1000);

        return () => clearTimeout(timer);
    }, [])

    const timeStr = date.toLocaleTimeString(navigator.language, {hour: '2-digit', minute: '2-digit'})
    const dateStr = date.toLocaleDateString(navigator.language, {
        weekday: 'long',
        day: '2-digit',
        year: '2-digit',
        month: 'short'
    })

    return (
        <>
            <div className="time">
                {timeStr}
            </div>
            <div className="date">
                {dateStr}
            </div>
        </>
    )
}

interface MainTabProps {
    route: any;
    navigation: any;
}

export const MainTab = ({route, navigation}: MainTabProps) => {
    const {data, isLoading, errorMessage} = useOpenWeather({
        key: '16414517eca05c3557680d9d28f84a87',
        lat: '51.126145',
        lon: '19.417705',
        lang: 'pl',
        unit: 'metric',
    });
    const weatherLoaded = !!(!isLoading && !errorMessage && data);

    const dispatch = useAppDispatch();
    const zonesState = useAppSelector((state) => state.zone.zones);
    const zonesStructure = useAppSelector((state) => state.structure.zones);

    const zoneId = route.params.zoneId;
    const sceneId = zonesState[zoneId].activeScene;
    const zone: Zone = zonesStructure[zoneId];

    const handleSceneChangeDelay = (v: string) => {
        dispatch(pushSceneDelay({zoneId, sceneId: v}));
        window.navigator.vibrate(700);
    };

    const handleSceneChange = (v: string) => {
        dispatch(pushScene({zoneId, sceneId: v}))
        window.navigator.vibrate(100);
    };

    return <MainTabStyled className="tab-container" img={data?.current?.icon}>
        <div className="top-container">

            {weatherLoaded && data.current.wind > 7 && <div className="wind"/>}
            <div className="blur"/>

            <TimeDate/>

            {weatherLoaded && (
                <div className="weather">
                    <div className="temperature">
                        <div>{data.current.temperature.current}℃ {data.current.description}</div>
                    </div>
                    <div className="other">
                        <span>RH: {data.current.humidity}% | Wiatr: {data.current.wind}km/h</span>
                        <span></span>
                    </div>
                </div>
            )}
        </div>
        <div className="bottom-container">
            <div className="bottom-container">
                <div className="scenes">
                    {Object.keys(zone.scenes).map(id => (
                        <LargeImageButton label={zone.scenes[id].name}
                                          checked={id === sceneId}
                                          img={getButtonsIcon(zone.scenes[id].name)}
                                          onLongPress={() => handleSceneChangeDelay(id)}
                                          onPress={() => handleSceneChange(id)}/>
                    ))}
                    {/*<LargeImageButton label="Auto" checked={true} img={Buttons.Auto2}/>*/}
                    {/*<LargeImageButton label="Manual" img={Buttons.Manual1}/>*/}
                    {/*<LargeImageButton label="Eco" img={Buttons.Eco1}/>*/}
                    {/*<LargeImageButton label="Noc" img={Buttons.Night1}/>*/}
                </div>
            </div>
        </div>
    </MainTabStyled>
}