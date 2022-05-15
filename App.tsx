import {StatusBar} from 'expo-status-bar';
import {SafeAreaProvider} from 'react-native-safe-area-context';
import useCachedResources from './hooks/useCachedResources';
import useColorScheme from './hooks/useColorScheme';
import Navigation from './navigation';
import {Provider} from "react-redux";
import { store } from './redux/store';
import Button from "@mui/material/Button";
import {SwipeableDrawer} from "@mui/material";
import {useEffect, useState} from "react";
import {QuickLeftMenu} from "./components/menu/QuickLeftMenu";
import {QuickBottomMenu} from "./components/menu/QuickBottomMenu";
import {useAppDispatch} from "./redux/hooks";
import {fetchZonesState} from "./redux/zone/stateSlice";
import {fetchStructure} from "./redux/structure/structureSlice";

const ReduxInitializer = () => {
    const dispatch = useAppDispatch();
    useEffect( () => {
        dispatch(fetchStructure());
        dispatch(fetchZonesState());
    }, []);

    return <></>
}

export default function App() {
    const isLoadingComplete = useCachedResources();
    const colorScheme = useColorScheme();

    const [leftMenu, setLeftMenu] = useState<boolean>(false);
    const [bottomMenu, setBottomMenu] = useState<boolean>(false);



    const toggleDrawer = (open: boolean, direction: string) => (event: any) => {
        if (
            event &&
            event.type === 'keydown' &&
            (event.key === 'Tab' || event.key === 'Shift')
        ) {
            return;
        }

        if (direction === 'left') setLeftMenu(open);
        if (direction === 'bottom') setBottomMenu(open);
    };

    if (!isLoadingComplete) {
        return null;
    } else {
        return (
            <Provider store={store}>
                <ReduxInitializer/>
                <SwipeableDrawer
                    anchor="right"
                    open={leftMenu}
                    onClose={toggleDrawer(false, 'left')}
                    onOpen={toggleDrawer(true, 'left')}>
                    <QuickLeftMenu/>
                </SwipeableDrawer>

                <SwipeableDrawer
                    anchor="bottom"
                    open={bottomMenu}
                    onClose={toggleDrawer(false, 'bottom')}
                    onOpen={toggleDrawer(true, 'bottom')}>
                    <QuickBottomMenu/>
                </SwipeableDrawer>

                <SafeAreaProvider>
                    <Navigation colorScheme={colorScheme}/>
                    <StatusBar/>
                </SafeAreaProvider>
            </Provider>
        );
    }
}
