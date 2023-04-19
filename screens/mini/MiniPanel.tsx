import * as React from "react";
import {useAppSelector} from "../../redux/hooks";
import {useEffect, useState} from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";
import {createMaterialTopTabNavigator} from "@react-navigation/material-top-tabs";
import {MiniPanelStyle} from "./MiniPanel.styled";
import {BlindTab} from "./BlindTab";
import {LightTab} from "./LightsTab";
import {MainTab} from "./MainTab";
import {Zone} from "../../redux/structure/HomeStructure";

export interface TabProps {
    route: any;
    navigation: any;
}

export const MiniPanelScreen = ({navigation, route}: TabProps) => {
    const Tab = createMaterialTopTabNavigator();

    const [zoneId, setZoneId] = useState<string | undefined>();

    useEffect(() => {
        AsyncStorage.setItem('mode', 'MINI').then(() => {});
        AsyncStorage.getItem('zoneId').then((id: string | null) => setZoneId(id || ''));
    }, []);

    const zonesState = useAppSelector((state) => state.zone);
    const structure = useAppSelector((state) => state.structure);

    if (!zonesState.loaded || !structure.loaded || zoneId === undefined) {
        return <></>
    }

    const validZoneId = zoneId || Object.keys(structure.zones)[0];
    const zone: Zone = structure.zones[validZoneId];

    return (
        <MiniPanelStyle>
            <meta http-equiv="refresh" content="3600" />
            <Tab.Navigator initialRouteName="main-tab"
                           screenOptions={{ tabBarStyle:{ height: 0 } }}>
                <Tab.Screen name="light-tab" key="light-tab" options={{tabBarLabel: 'light', tabBarShowLabel: false }}
                                component={LightTab} initialParams={{zoneId: validZoneId}}/>
                <Tab.Screen name="main-tab" key="main-tab" options={{tabBarLabel: 'main', tabBarShowLabel: false }}
                            component={MainTab} initialParams={{zoneId: validZoneId}} />
                {zone.blinds && <Tab.Screen name="blind-tab" key="blind-tab" options={{tabBarLabel: 'blind', tabBarShowLabel: false }}
                            component={BlindTab} initialParams={{zoneId: validZoneId}} />
                }
            </Tab.Navigator>
        </MiniPanelStyle>
    );
};