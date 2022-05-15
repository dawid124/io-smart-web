import * as React from 'react';
import {Button, ScrollView, Text, View} from 'react-native';
import {BaseUiStyles} from "../components/ui/BaseUi";
import {useAppSelector} from "../redux/hooks";
import {Box} from "@mui/material";
import {LightGroup} from "../components/light/LightGroup";
import {Scene} from "../redux/structure/HomeStructure";


export const CURRENT_SCENE_VALUE = 'current';

export const SceneScreen = ({route, navigation}: any) => {

    const stateZones = useAppSelector((state) => state.zone.zones);
    const structureZones = useAppSelector((state) => state.structure.zones);
    const { zoneId } = route.params;
    const redirectToHome = () => navigation.navigate('Root')

    const zoneState = stateZones[zoneId];
    if (!zoneState) {
        redirectToHome();
        return <></>;
    }

    const sceneId = zoneState.activeScene;
    const scene: Scene = structureZones[zoneId].scenes[sceneId];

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
                        <LightGroup zoneId={zoneId}
                                    sceneId={sceneId}
                                    isGroup={false}
                                    initialState={zoneState.deviceState}/>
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