import {SafeAreaProvider} from 'react-native-safe-area-context';
import useCachedResources from './hooks/useCachedResources';
import {navigate, navigationRef, RootNavigator} from './navigation';
import {Provider} from "react-redux";
import {store} from './redux/store';
import {SwipeableDrawer} from "@mui/material";
import React, {useEffect, useState} from "react";
import {QuickRightMenu} from "./components/menu/QuickRightMenu";
import {QuickBottomMenu} from "./components/menu/QuickBottomMenu";
import {useAppDispatch} from "./redux/hooks";
import {fetchZonesState} from "./redux/zone/stateSlice";
import {fetchStructure} from "./redux/structure/structureSlice";
import {AppState, BackHandler} from "react-native";
import {DarkTheme, NavigationContainer} from "@react-navigation/native";
import LinkingConfiguration from "./navigation/LinkingConfiguration";
import styled from "styled-components";
import Colors from "./constants/Colors";
import {installAuthFetch, REQUIRE_LOGIN, useAuthState} from "./services/Auth";
import {LoginScreen} from "./components/LoginScreen";

installAuthFetch();

const ReduxInitializer = () => {
    const dispatch = useAppDispatch();
    useEffect(() => {
        dispatch(fetchStructure());
        dispatch(fetchZonesState());
    }, []);

    useEffect(() => {
        const subscription = AppState.addEventListener("change", nextAppState => {
            if (nextAppState === 'active') {
                dispatch(fetchStructure());
                dispatch(fetchZonesState());
            }
        });

        // @ts-ignore
        return () => subscription.remove();
    }, []);

    return <></>
}

export const GlobalStyle = styled.span`
  display: inherit;
  font-family: ${Colors.dark.fontFamily};
  width: 100%;
  height: 100%;

`;

export default function Web() {

    const isLoadingComplete = useCachedResources();
    const authState = useAuthState();

    const [rightMenu, setRightMenu] = useState<boolean>(false);
    const [bottomMenu, setBottomMenu] = useState<boolean>(false);

    useEffect(() => {
        const backAction = () => {
            return true;
        };

        const backHandler = BackHandler.addEventListener("hardwareBackPress", backAction);
        return () => backHandler.remove();
    }, []);

    const toggleDrawer = (open: boolean, direction: string) => (event: any) => {
        if (
            event &&
            event.type === 'keydown' &&
            (event.key === 'Tab' || event.key === 'Shift')
        ) {
            return;
        }

        if (direction === 'left') setRightMenu(open);
        if (direction === 'bottom') setBottomMenu(open);
    };


    if (!isLoadingComplete) {
        return null;
    } else if (REQUIRE_LOGIN && authState === 'loggedOut') {
        return <LoginScreen/>;
    } else {
        return (
            <Provider store={store}>
                <link href='https://fonts.googleapis.com/css?family=Roboto' rel='stylesheet' type='text/css'/>
                <GlobalStyle>
                <ReduxInitializer/>

                <SafeAreaProvider>

                    <NavigationContainer
                        ref={navigationRef}
                        linking={LinkingConfiguration}
                        theme={DarkTheme}>
                        <SwipeableDrawer
                            anchor="right"
                            open={rightMenu}
                            onClose={toggleDrawer(false, 'left')}
                            onOpen={toggleDrawer(true, 'left')}>
                            <QuickRightMenu navigate={navigate} active={rightMenu} close={() => setRightMenu(false)}/>
                        </SwipeableDrawer>

                        <SwipeableDrawer
                            anchor="bottom"
                            open={bottomMenu}
                            onClose={toggleDrawer(false, 'bottom')}
                            onOpen={toggleDrawer(true, 'bottom')}>
                            <QuickBottomMenu close={() => setBottomMenu(false)}/>
                        </SwipeableDrawer>


                        <RootNavigator/>
                    </NavigationContainer>
                </SafeAreaProvider>
                </GlobalStyle>
            </Provider>

        )
            ;
    }
}
