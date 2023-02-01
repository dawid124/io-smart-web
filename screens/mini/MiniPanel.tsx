import * as React from "react";
import {useAppSelector} from "../../redux/hooks";
import {useEffect, useState} from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";
import {createMaterialTopTabNavigator} from "@react-navigation/material-top-tabs";
import {MiniPanelStyle} from "./MiniPanel.styled";
import {BlindTab} from "./BlindTab";
import {LightTab} from "./LightsTab";
import {MainTab} from "./MainTab";

export interface MiniPanelProps {
    route?: any;
    navigation: any;
}

export const MiniPanelScreen = ({navigation, route}: MiniPanelProps) => {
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

    return (
        <MiniPanelStyle>
            <Tab.Navigator initialRouteName="main-tab"
                           screenOptions={{
                               tabBarStyle:{
                                   height: 0,
                               },
                           }}>
                <Tab.Screen name="light-tab" key="light-tab" options={{tabBarLabel: 'light', tabBarShowLabel: false }}
                                component={LightTab}/>
                <Tab.Screen name="main-tab" key="main-tab" options={{tabBarLabel: 'main', tabBarShowLabel: false }}
                            component={MainTab}  initialParams={{zoneId: validZoneId}} />
                <Tab.Screen name="blind-tab" key="blind-tab" options={{tabBarLabel: 'blind', tabBarShowLabel: false }}
                            component={BlindTab} />
            </Tab.Navigator>
        </MiniPanelStyle>
        // <ZoneScreen navigation={navigation} route={route} staticZoneId={validZoneId} miniPanel={true}/>
    );
};