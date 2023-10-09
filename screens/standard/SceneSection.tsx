import React from 'react';
import {useAppDispatch, useAppSelector} from "../../redux/hooks";
import {temperatureStructureSelector} from "../../redux/structure/structureSlice";
import {Expander} from "../../components/container/Expander";
import {ContainerSeparator, WrappedContainer} from "../../components/ui/Containers";
import {MainButton} from "../../components/button/MainButton";
import {TemperatureComponent, TemperaturesDiv} from "../../components/temperature/TemperatureComponent";
import {
    pushScene,
    pushSceneDelay,
    pushTemperatureScene, resetScene,
    temperatureStateSelector,
    zonesStateSelector
} from "../../redux/zone/stateSlice";
import {EDeviceStateType, IMqttTemperatureSensorState} from "../../redux/zone/StateStructure";
import {Zone} from "../../redux/structure/HomeStructure";
import {LightGroup} from "../../components/light/LightGroup";

interface ISceneSectionProps {
    zoneId: string,
    zone: Zone;
    goToLightSettings?: (ioId: string) => void;
}

export const SceneSection = ({ zoneId, zone, goToLightSettings }: ISceneSectionProps) => {
    const dispatch = useAppDispatch();

    const zonesState = useAppSelector(zonesStateSelector())
    const sceneId = zonesState[zoneId].activeScene;
    const zoneState = zonesState[zoneId];
    const resetSceneChange = (v: string) => {
        dispatch(resetScene({zoneId, sceneId: v}))
        window.navigator.vibrate(700);
    };

    const handleSceneChange = (v: string) => {
        dispatch(pushScene({zoneId, sceneId: v}))
        window.navigator.vibrate(100);
    };

    return (
        <Expander id='home-scenes' title='Sceny' zoneId={zoneId} defaultState={false} visibleBox={
            <WrappedContainer>
                {Object.keys(zone.scenes).map(id => (
                    <MainButton key={id}
                                checked={id === sceneId}
                                label={zone.scenes[id].name}
                                onLongPress={() => resetSceneChange(id)}
                                onPress={() => handleSceneChange(id)}/>
                ))}
            </WrappedContainer>
        }>
            <>
                <ContainerSeparator/>
                <div className="light-group">
                    {Object.keys(zoneState?.groupState).map((id) => (
                        <LightGroup key={id}
                            // @ts-ignore
                                    goToLightSettings={goToLightSettings}
                                    initialState={zoneState.groupState[id]}
                                    sceneId={sceneId}
                                    zoneId={zoneId}/>
                    ))}
                </div>
            </>
        </Expander>

    );
}