import * as React from 'react';
import {ColorSchemeName, StyleSheet, TouchableOpacity, ScrollView, View, Text, Button} from 'react-native';
import {BaseUiStyles} from "../components/ui/BaseUi";
import {useAppSelector} from "../redux/hooks";
import {IChangeScene, Scene} from "../model/State";
import {Box} from "@mui/material";
import {LightGroup} from "../components/light/LightGroup";


export const CURRENT_SCENE_VALUE = 'current';

export const SceneScreen = ({route, navigation}: any) => {

    const zones = useAppSelector((state) => state.home.zones)
    const { zoneId, sceneId } = route.params;
    const redirectToHome = () => navigation.navigate('Root')

    const zone = zones.find(z => z.id === zoneId);
    if (!zone) {
        redirectToHome();
        return <></>;
    }

    const currentScene = sceneId === CURRENT_SCENE_VALUE
    let scene: Scene
    if (currentScene) {
        scene = zone.activeScene;
    } else {
        // @ts-ignore
        scene = zone.scenes.find(s => s.id === sceneId);
        if (!scene) {
            redirectToHome();
            return <></>;
        }
    }

    const handleBack = () => {
        if (navigation.canGoBack()) {
            navigation.goBack()
        } else {
            navigation.navigate('Root')
        }
    }

    return (
        <View style={BaseUiStyles.container}>
            <ScrollView style={BaseUiStyles.scrollView}>
                <View style={BaseUiStyles.box}>
                    <Text>
                        <Text style={{fontWeight: "bold"}}>Scene: </Text>
                        {scene.name}
                    </Text>

                    <Box sx={{p: 3}}>
                        <LightGroup zoneId={zoneId} scene={scene} initialState={scene.lights}/>
                    </Box>
                </View>
            </ScrollView>
            <View style={BaseUiStyles.footerView} >
                <Button
                    title="Powrót"
                    onPress={handleBack}
                />
            </View>
        </View>
    );
};