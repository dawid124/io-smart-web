/**
 * If you are not familiar with React Navigation, refer to the "Fundamentals" guide:
 * https://reactnavigation.org/docs/getting-started
 *
 */
import {DarkTheme, NavigationContainer, useNavigation} from '@react-navigation/native';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import * as React from 'react';
import NotFoundScreen from '../screens/NotFoundScreen';
import {RootStackParamList} from '../types';
import LinkingConfiguration from './LinkingConfiguration';
import {SceneScreen} from "../screens/SceneScreen";
import {PanelZoneTabs} from "../screens/PanelScreen";
import {ZoneTabs} from "../screens/ZoneTabs";
import {LightSettingsScreen} from "../screens/LightSettingsScreen";
import {SoundScreen} from "../screens/SoundScreen";
import {useEffect} from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";
import {MiniPanelScreen} from "../screens/mini/MiniPanel";

const Stack = createNativeStackNavigator<RootStackParamList>();


export const navigationRef = React.createRef();

export function navigate(name: string, params: any) {
    // @ts-ignore
    navigationRef.current?.navigate(name, params);
}

export function RootNavigator() {
    const navigation = useNavigation();


    try {
        AsyncStorage.getItem('mode').then((mode => {
            // @ts-ignore
            let route = navigation.getCurrentRoute().name;
            if (mode && mode == 'MINI') {
                if (route !== 'MiniPanel') navigation.navigate("MiniPanel");
            } else if (mode && mode == 'STANDARD') {
                if (route !== 'Root') navigation.navigate("Root");
            }
        }));
    } catch (e) {}

    return (
        <Stack.Navigator>
            <Stack.Screen name="Root" component={ZoneTabs} options={{headerShown: false}}/>
            <Stack.Screen name="MiniPanel" component={MiniPanelScreen} options={{headerShown: false}}/>
            <Stack.Screen name="Panel" component={PanelZoneTabs} options={{headerShown: false}}/>
            <Stack.Screen name="Sound" component={SoundScreen} options={{headerShown: false}}/>
            <Stack.Screen name="Scene" component={SceneScreen} options={{headerShown: false}}/>
            <Stack.Screen name="LightSettings" component={LightSettingsScreen} options={{headerShown: false}}/>
            <Stack.Screen name="NotFound" component={NotFoundScreen} options={{title: 'Oops!'}}/>
        </Stack.Navigator>
    );
}

