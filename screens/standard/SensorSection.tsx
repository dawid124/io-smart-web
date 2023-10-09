import React from 'react';
import {useAppDispatch, useAppSelector} from "../../redux/hooks";
import {changeSensorLock, temperatureStructureSelector} from "../../redux/structure/structureSlice";
import {Expander} from "../../components/container/Expander";
import {ContainerSeparator, WrappedContainer} from "../../components/ui/Containers";
import {MainButton} from "../../components/button/MainButton";
import {TemperatureComponent, TemperaturesDiv} from "../../components/temperature/TemperatureComponent";
import {
    pushScene,
    pushSceneDelay,
    pushTemperatureScene, resetScene, sensorsStateSelector,
    temperatureStateSelector, updateSensorLock,
    zonesStateSelector
} from "../../redux/zone/stateSlice";
import {EDeviceStateType, IMqttTemperatureSensorState, MotionSensorState} from "../../redux/zone/StateStructure";
import {Zone} from "../../redux/structure/HomeStructure";
import {LightGroup} from "../../components/light/LightGroup";

interface ISensorSectionProps {
    zoneId: string,
    zone: Zone;
}

export const SensorSection = ({ zoneId, zone }: ISensorSectionProps) => {
    const dispatch = useAppDispatch();

    const sensorsState = useAppSelector(sensorsStateSelector())
    const motionSensors = Object.values(zone.sensors)
        .filter(s => s.ioType === EDeviceStateType.MOTION_SENSOR) as MotionSensorState[];

    const handleSensorLock = (sensorId: string, lock: boolean) => {
        dispatch(changeSensorLock({zoneId, sensorId, lock}));
        dispatch(updateSensorLock({zoneId, sensorId, lock}));
        window.navigator.vibrate(100);
    };

    return (
        <Expander id='sensor-scenes' title='Czujki' zoneId={zoneId} defaultState={false}>
            <WrappedContainer>
                {motionSensors.map(sensor => (
                    <MainButton key={sensor.ioId}
                                checked={!(sensorsState[sensor.ioId] as MotionSensorState).lock}
                                onPress={() => handleSensorLock(sensor.ioId, (sensorsState[sensor.ioId] as MotionSensorState).lock)}
                                label={sensor.name}/>
                ))}
            </WrappedContainer>
        </Expander>

    );
}