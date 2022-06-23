import {useAppSelector} from "../redux/hooks";
import {ZoneScreen} from "./ZoneScreen";
import * as React from "react";
import {createMaterialTopTabNavigator} from "@react-navigation/material-top-tabs";
import Colors from "../constants/Colors";

const Tab = createMaterialTopTabNavigator();

const screenOptions = {
    tabBarStyle:{
        // backgroundColor:'#000000',
    },
    tabBarLabelStyle: {
        // color: "white"
    },
    // tabBarActiveTintColor: '#000',
    // tabBarInactiveTintColor: '#000',
    navigator: {
        // backgroundColor: 'black',
        // color: 'white !important'
    },
    tabBarIndicatorStyle: {
        backgroundColor: Colors.dark.mainColor,
    }
};

export const ZoneTabs = ({navigation, route}: any) => {
    const zonesState = useAppSelector((state) => state.zone)
    const structure = useAppSelector((state) => state.structure)

    if (!zonesState.loaded || !structure.loaded) {
        return <></>
    }
    return (
        <Tab.Navigator {...{ screenOptions }}>
            {Object.keys(structure.zones).map((id) => (
                <Tab.Screen name={id} key={id} options={{tabBarLabel: structure.zones[id].name}}
                            component={ZoneScreen}/>
            ))}
        </Tab.Navigator>
    );
};