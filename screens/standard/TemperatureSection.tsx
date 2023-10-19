import React, {useState} from 'react';
import {useAppDispatch, useAppSelector} from "../../redux/hooks";
import {temperatureStructureSelector} from "../../redux/structure/structureSlice";
import {Expander} from "../../components/container/Expander";
import {ContainerSeparator, WrappedContainer} from "../../components/ui/Containers";
import {MainButton} from "../../components/button/MainButton";
import {TemperatureComponent, TemperaturesDiv} from "../../components/temperature/TemperatureComponent";
import {
    pushSceneDelay,
    pushTemperatureScene, sensorsStateSelector,
    temperatureStateSelector,
    zonesStateSelector
} from "../../redux/zone/stateSlice";
import {
    DeviceStateMap,
    EDeviceStateType,
    IMqttTemperatureSensorState,
    TemperatureSceneMap,
    ZoneState
} from "../../redux/zone/StateStructure";
import {Zone} from "../../redux/structure/HomeStructure";
import {TemperatureModal} from "./TemperatureModal";

interface ITemperatureSectionProps {
    zoneId: string,
    zone: Zone;
}

export const TemperatureSection = ({ zoneId, zone }: ITemperatureSectionProps) => {
    const dispatch = useAppDispatch();

    const [modalVisible, setModalVisible] = useState(false);

    const temperatureStructure = useAppSelector(temperatureStructureSelector(zoneId));
    const zonesState = useAppSelector(zonesStateSelector())
    const temperatureState = useAppSelector(temperatureStateSelector(zoneId))
    const temperatureSceneId = zonesState[zoneId].activeTemperatureScene;
    const sensorsState = useAppSelector(sensorsStateSelector())

    if (!temperatureStructure) {
        return <></>
    }

    const showTemperatureScenes = temperatureStructure && temperatureStructure.scenes && Object.keys(temperatureStructure.scenes).length > 1;
    const temperature = calculateTemperature(zone, sensorsState);

    const handleTemperatureSceneChange = (v: string) => {
        dispatch(pushTemperatureScene({zoneId, sceneId: v}))
        window.navigator.vibrate(100);
    };

    const handleSceneChangeDelay = (v: string) => {
        dispatch(pushSceneDelay({zoneId, sceneId: v}));
        window.navigator.vibrate(700);
    };

    return (
        <Expander id='home-temperature' title='Temperatura' zoneId={zoneId} defaultState={true}
                  onPress={() => setModalVisible(true)}>
            <div>
                {showTemperatureScenes && (
                    <WrappedContainer>
                        {Object.values(temperatureStructure.scenes).map(scene => (
                            <MainButton key={scene.id}
                                        checked={scene.id === temperatureSceneId}
                                        label={scene.name}
                                        onPress={() => handleTemperatureSceneChange(scene.id)}/>
                        ))}
                    </WrappedContainer>
                )}

                <ContainerSeparator/>
                <WrappedContainer>
                    <TemperaturesDiv>
                        <TemperatureComponent zoneId={zoneId}
                                              sensorSate={temperature}
                                              temperatureState={temperatureState[temperatureSceneId]}
                        />
                    </TemperaturesDiv>
                </WrappedContainer>
                <TemperatureModal  ioId={temperature.ioId} visible={modalVisible} setVisible={setModalVisible}/>
            </div>
        </Expander>

    );
}

const avg = (numbers: number[]) => {
    let sum = numbers.reduce((accumulator, currentValue) => {
        return accumulator + currentValue;
    }, 0);

    return sum / numbers.length;
}

const calculateTemperature = (zone: Zone, devices: DeviceStateMap) => {
    const temperatureSensors = Object.values(zone.sensors)
        .filter(s => s.ioType === EDeviceStateType.MQTT_TEMPERATURE_SENSOR)
        .map(sensor => devices[sensor.ioId]) as IMqttTemperatureSensorState[];

    let temperature: IMqttTemperatureSensorState;
    if (Object.keys(zone.sensors).length > 1) {

        return {
            ioId: temperatureSensors[0].ioId,
            ioType: EDeviceStateType.MQTT_TEMPERATURE_SENSOR,
            name: 'Średnia',
            battery: avg(temperatureSensors.map(t => t.battery)),
            humidity: avg(temperatureSensors.map(t => t.humidity)),
            temperature: avg(temperatureSensors.map(t => t.temperature)),
        }
    } else {
        return temperatureSensors[0];
    }
}