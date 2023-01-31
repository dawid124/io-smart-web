import {ZoneScreen} from "./ZoneScreen";
import * as React from "react";
import {useAppSelector} from "../redux/hooks";
import {ZoneMapType} from "../redux/structure/HomeStructure";
import {useEffect, useState} from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";

export interface MiniPanelProps {
    route?: any;
    navigation: any;
}

export const MiniPanelScreen = ({navigation, route}: MiniPanelProps) => {

    const [zoneId, setZoneId] = useState<string | undefined>();

    useEffect(() => {
        AsyncStorage.setItem('mode', 'MINI').then(() => {});
        AsyncStorage.getItem('zoneId').then(id => setZoneId(id || ''));
    }, []);

    // const zoneId = route.params.zoneId;

    const zonesState = useAppSelector((state) => state.zone);
    const structure = useAppSelector((state) => state.structure);

    if (!zonesState.loaded || !structure.loaded || zoneId === undefined) {
        return <></>
    }

    const validZoneId = zoneId || Object.keys(structure.zones)[0];

    return (
        <ZoneScreen navigation={navigation} route={route} staticZoneId={validZoneId} miniPanel={true}/>
    );
};