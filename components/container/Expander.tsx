import React, {useEffect, useState} from 'react'
import {BaseUiStyles} from "../ui/BaseUi";
import {Image, TouchableOpacity, View} from "react-native";
import {MiddleText} from "../UI";
import {styles} from "../light/LightSlider";
import {ContainerSeparator, ExpandImg, WrappedContainer} from "../ui/Containers";
import {MainButton} from "../button/MainButton";
import {TemperatureComponent, TemperaturesDiv} from "../temperature/TemperatureComponent";
import AsyncStorage from "@react-native-async-storage/async-storage";
import styled from "styled-components";
// @ts-ignore
import ExpandIcon from "../../assets/images/expand.svg";

const ExpanderDiv = styled.div`
  display: flex;
  justify-content: space-between;

  .action-box {
    width: 30%;
    filter: brightness(0) invert(1);
    display: flex;
    justify-content: end;
    margin-right: 15px;
  }
`;

interface IExpanderProps {
    id: string;
    title: string;
    zoneId: string;
    defaultState?: boolean;
    visibleBox?: React.ReactChild;
    children?: React.ReactChild;
    onPress?: Function;
}

export const Expander = ({ id, title, zoneId, defaultState, visibleBox, children, onPress } : IExpanderProps) => {
    const [expanded, setExpanded] = useState(defaultState);

    useEffect(() => {
        AsyncStorage.getItem(getId()).then((expanded => {
            if (expanded === null) {
                AsyncStorage.setItem(getId(), `${defaultState}`).then(() => {});
            } else {
                setExpanded(expanded === 'true')
            }
        }));
    }, [])

    const getId = () => `expand-${zoneId}-${id}`;

    const toggleExpanded = () => {
        AsyncStorage.setItem(getId(), `${!expanded}`).then(() => {
            setExpanded(!expanded);
        });
    }

    return (
        <View style={BaseUiStyles.container}>
            <ExpanderDiv>
                <TouchableOpacity onPress={() => onPress && onPress()}>
                    <MiddleText title={title} />
                </TouchableOpacity>

                <div className="action-box">
                    <TouchableOpacity
                        onPress={toggleExpanded}>
                        <ExpandImg className={expanded ? 'expanded' : ''}/>
                    </TouchableOpacity>
                </div>
            </ExpanderDiv>

            { visibleBox }

            {expanded && (
                <div>
                    { children }
                </div>
            )}
        </View>
    )
}