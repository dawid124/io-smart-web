/**
 * If you are not familiar with React Navigation, refer to the "Fundamentals" guide:
 * https://reactnavigation.org/docs/getting-started
 *
 */
import {DarkTheme, DefaultTheme, NavigationContainer} from '@react-navigation/native';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import * as React from 'react';
import {ColorSchemeName, StyleSheet, TouchableOpacity, View, Text} from 'react-native';
import ModalScreen from '../screens/ModalScreen';
import NotFoundScreen from '../screens/NotFoundScreen';
import {RootStackParamList} from '../types';
import LinkingConfiguration from './LinkingConfiguration';
import {createMaterialTopTabNavigator} from '@react-navigation/material-top-tabs';
import Animated from 'react-native-reanimated';
import {useAppSelector} from "../redux/hooks";
import {ZoneScreen} from "../screens/ZoneScreen";
import {SceneScreen} from "../screens/SceneScreen";
import {PanelScreen, PanelZoneTabs} from "../screens/PanelScreen";

const Tab = createMaterialTopTabNavigator();

const styles = StyleSheet.create({
    tab: {
        flex: 1,
        display: 'flex',
        fontWeight: 'bold',
        alignItems: 'center',
        justifyContent: 'center',
    }
});


function MyTabBar({state, descriptors, navigation, position}: any) {
    return (
        <View style={{flexDirection: 'row', paddingTop: 20, paddingBottom: 20}}>
            {state.routes.map((route: any, index: number) => {
                const {options} = descriptors[route.key];
                const label =
                    options.tabBarLabel !== undefined
                        ? options.tabBarLabel
                        : options.title !== undefined
                            ? options.title
                            : route.name;

                const isFocused = state.index === index;

                const onPress = () => {
                    const event = navigation.emit({
                        type: 'tabPress',
                        target: route.key,
                    });

                    if (!isFocused && !event.defaultPrevented) {
                        navigation.navigate(route.name);
                    }
                };

                const onLongPress = () => {
                    navigation.emit({
                        type: 'tabLongPress',
                        target: route.key,
                    });
                };
                // modify inputRange for custom behavior
                const inputRange = state.routes.map((_: any, i: number) => i);
                // @ts-ignore
                // const opacity = Animated.interpolate(position, {
                //     inputRange,
                //     outputRange: inputRange.map((i: number) => (i === index ? 1 : 0)),
                // });

                return (
                    <TouchableOpacity
                        accessibilityRole="button"
                        accessibilityState={isFocused ? {selected: true} : {}}
                        accessibilityLabel={options.tabBarAccessibilityLabel}
                        key={index}
                        testID={options.tabBarTestID}
                        onPress={onPress}
                        onLongPress={onLongPress}
                        style={{flex: 1}}
                    >
                        <Animated.Text style={styles.tab}>{label}</Animated.Text>
                    </TouchableOpacity>
                );
            })}
        </View>
    );
}

const Stack = createNativeStackNavigator<RootStackParamList>();


function RootNavigator() {
    return (
        <Stack.Navigator>
            <Stack.Screen name="Root" component={TabNavigator} options={{headerShown: false}}/>
            <Stack.Screen name="Scene" component={SceneScreen} options={{headerShown: false}}/>
            <Stack.Screen name="Panel" component={PanelZoneTabs} options={{headerShown: false}}/>
            <Stack.Screen name="NotFound" component={NotFoundScreen} options={{title: 'Oops!'}}/>
            <Stack.Group screenOptions={{presentation: 'modal'}}>
                <Stack.Screen name="Modal" component={ModalScreen}/>
            </Stack.Group>
        </Stack.Navigator>
    );
}

const ZoneTabs = ({navigation, route}: any) => {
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

const screenOptions = {
    tabBarStyle:{
        backgroundColor:'#000000',
    },
    // tabBarItemStyle:{
    //     backgroundColor:'#000000',
    // },
    tabBarLabelStyle: {
        color: "white"
    },
    navigator: {
        backgroundColor: 'black',
        color: 'white !important'
    }
};

function TabNavigator() {
    return (
        // <Stack.Screen name="Menu" component={ZoneTabs} />
        <Tab.Navigator  initialRouteName='Zone' style={screenOptions.navigator}
                        screenOptions={{swipeEnabled: true}}
                        tabBar={(props) => <MyTabBar {...props} />}>
            <Stack.Screen name="Zone" options={{
                title: 'Smart Home App',
                headerTintColor: '#fff',
                headerTitleStyle: {
                    fontWeight: 'bold',
                }
            }} component={ZoneTabs}/>
            {/*<Tab.Screen name="LivingRoom" options={{tabBarLabel: 'Salon'}} component={LivingRoomScreen} />*/}
            {/*<Tab.Screen name="floor1" options={{tabBarLabel: 'Piętro'}} component={Floor1Screen} />*/}
            {/*<Tab.Screen name="office" options={{tabBarLabel: 'Biuro'}} component={OfficeScreen} />*/}
        </Tab.Navigator>
    )
}


export default function Navigation({colorScheme}: { colorScheme: ColorSchemeName }) {
    return (
        <NavigationContainer
            linking={LinkingConfiguration}
            theme={colorScheme === 'dark' ? DarkTheme : DefaultTheme}>
            <RootNavigator/>
        </NavigationContainer>
    );
}


