/**
 * If you are not familiar with React Navigation, refer to the "Fundamentals" guide:
 * https://reactnavigation.org/docs/getting-started
 *
 */
import {DarkTheme, NavigationContainer} from '@react-navigation/native';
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

const Stack = createNativeStackNavigator<RootStackParamList>();


export const navigationRef = React.createRef();

export function navigate(name: string, params: any) {
    // @ts-ignore
    navigationRef.current?.navigate(name, params);
}

function RootNavigator() {
    return (
        <Stack.Navigator>
            <Stack.Screen name="Root" component={ZoneTabs} options={{headerShown: false}}/>
            <Stack.Screen name="Panel" component={PanelZoneTabs} options={{headerShown: false}}/>
            <Stack.Screen name="Sound" component={SoundScreen} options={{headerShown: false}}/>
            <Stack.Screen name="Scene" component={SceneScreen} options={{headerShown: false}}/>
            <Stack.Screen name="LightSettings" component={LightSettingsScreen} options={{headerShown: false}}/>
            <Stack.Screen name="NotFound" component={NotFoundScreen} options={{title: 'Oops!'}}/>
        </Stack.Navigator>
    );
}

export default function Navigation() {
    return (
        <NavigationContainer
            ref={navigationRef}
            linking={LinkingConfiguration}
            theme={DarkTheme}>
            <RootNavigator/>
        </NavigationContainer>
    );
}


