import React, {useEffect, useState} from 'react';
import {Modal} from 'react-native';
import styled from "styled-components";
import {MainButton} from "../../components/button/MainButton";
import {fetchLogs} from "../../services/EventLogService";
import {EventLog} from "../../services/EventLog";
import {CartesianGrid, Line, LineChart, XAxis, YAxis} from 'recharts';
import {EDeviceStateType} from "../../redux/zone/StateStructure";
import Colors from "../../constants/Colors";
import moment from 'moment';

export interface TemperatureModalProps {
    ioId: string;
    visible: boolean;
    setVisible: Function;
}

export const ModalDiv = styled.div`
  height: 100%;
  background-color: ${Colors.dark.background};
  padding-top: 20px;

  .btn {
    position: absolute;
    width: 100%;
    bottom: 0;
  }

  .ranges {
    display: flex;
    justify-content: space-around;
    padding-bottom: 10px;
  }
  
`;

interface ScrollDivProps {
    height: number;
}

export const ScrollDiv = styled.div<ScrollDivProps>`
  position: relative;
  width: 100vw;
  height: 100%;
  overflow-y: scroll;

  .yaix {
    position: fixed;
    height: ${(props) => `${props.height - 90}px`};
    left: 30px;
    color: white;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
  }
`;


export interface temperatureChartData {
    time: number;
    temperature: number;
}

enum EMode {
    DAY = 1, WEEK = 7, MONTH = 30, YEAR = 365
}

const arrayRange = (start: number, stop: number, step: number) =>
    Array.from(
        {length: (stop - start) / step + 1},
        (value, index) => start + index * step
    );

const roundToNearestHour = (timestamp: number) => {
    const ms = 1000 * 60 * 60;
    return new Date(Math.ceil(timestamp / ms) * ms - ms);
}

export const TemperatureModal = ({ioId, visible, setVisible}: TemperatureModalProps) => {

    const [logs, setLogs] = useState<EventLog[]>([]);
    const [height, setHeight] = useState<number>(0);
    const [mode, setMode] = useState<EMode>(EMode.DAY);

    useEffect(() => {
        setHeight(window.innerHeight - 120)
        if (!visible) return;
        const yesterday = new Date(new Date().getTime() - (mode * 24 * 60 * 60 * 1000));
        fetchLogs({ioId, dateFrom: yesterday.getTime(), dateTo: Date.now()})
            .then(logResponse => setLogs(logResponse['logs']))
    }, [visible, mode]);


    const aggregateDataToFullHour = () => {
        let data = [];
        let groupTimestamp = 0;
        let groupHour = 0;
        let groupSum = 0;
        let groupCount = 0;

        for (let i = 0; i < logs.length; i++) {
            const log = logs[i];
            const hour = Number(moment.unix(log.time / 1000).format('HH'));
            // @ts-ignore
            const temperature = log.msg['temperature'];
            if (hour === groupHour || i == 0) {
                groupTimestamp = log.time;
                groupHour = hour;
                groupSum += temperature;
                groupCount++;
            } else {
                data.push({
                    time: roundToNearestHour(groupTimestamp),
                    temperature: groupSum / groupCount,
                });
                groupHour = hour;
                groupSum = temperature;
                groupCount = 1;
            }
        }

        return data;
    }
    const timeFormatter = (value: any, index: number) => {
        switch (mode) {
            case EMode.DAY:
                return moment.unix(value / 1000).format('HH:mm');
            case EMode.WEEK:
                return moment.unix(value / 1000).format('DD/MM HH:mm');
            case EMode.MONTH:
                return moment.unix(value / 1000).format('DD/MM HH:mm');
            case EMode.YEAR:
                return moment.unix(value / 1000).format('DD/MM');
        }
    }

    const ticks = arrayRange(15, 30, 1);
    return (
        <Modal
            animationType="slide"
            transparent={false}
            visible={visible}
            onRequestClose={() => {
                setVisible(!visible);
            }}>
            <ModalDiv>

                {
                    visible && logs.length > 0 && (
                        <div>
                            <div className="ranges">
                                <MainButton onPress={() => setMode(EMode.DAY)}
                                            label="Day"
                                            checked={mode === EMode.DAY}/>
                                <MainButton onPress={() => setMode(EMode.WEEK)}
                                            label="Week"
                                            checked={mode === EMode.WEEK}/>
                                <MainButton onPress={() => setMode(EMode.MONTH)}
                                            label="Month"
                                            checked={mode === EMode.MONTH}/>
                                <MainButton onPress={() => setMode(EMode.YEAR)}
                                            label="Year"
                                            checked={mode === EMode.YEAR}/>
                            </div>
                            <ScrollDiv height={height}>
                                <div className="yaix">
                                    {ticks.reverse().map((i) => <div>{i}</div>)}
                                </div>
                                <LineChart width={1000 * mode} height={height} margin={{top: 5, left: -20, bottom: 70}}
                                           data={aggregateDataToFullHour()}>
                                    <Line dot={false} type="linear" dataKey="temperature" stroke={Colors.dark.mainColor}/>
                                    <CartesianGrid stroke="#555" strokeDasharray="5 5"/>
                                    <YAxis dataKey="temperature" display="none" stroke="#fff" domain={[15, 30]}
                                           ticks={ticks}/>
                                    <XAxis dataKey="time" angle={90} axisLine={false} dy={45} stroke="#fff"
                                           tickFormatter={timeFormatter}
                                    />
                                </LineChart>
                            </ScrollDiv>
                        </div>
                    )
                }
                <div className="btn">
                    <MainButton onPress={() => setVisible(false)}
                                label="Hide"
                                checked={false}/>
                </div>

            </ModalDiv>
        </Modal>
    )
}