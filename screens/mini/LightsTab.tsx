import React from 'react';
import {LightGroup} from "../../components/light/LightGroup";
import {LightTabStyled} from "./LightTab.styled";
import {useAppSelector} from "../../redux/hooks";
import {TabProps} from "./MiniPanel";

export const LightTab = ({route, navigation}: TabProps) => {
    const zonesState = useAppSelector((state) => state.zone.zones);
    const zoneId = route.params.zoneId;
    const zoneState = zonesState[zoneId];
    const sceneId = zonesState[zoneId].activeScene;

    const goToLightSettings = (ioId: string) => {
        navigation.navigate('LightSettings', {zoneId, sceneId, ioId, miniPanel: true});
    }

    return <LightTabStyled className="tab-container">

        <div className="lights">
            {Object.keys(zoneState.groupState).map((id) => (
                <LightGroup key={id}
                    // @ts-ignore
                            goToLightSettings={goToLightSettings}
                            initialState={zoneState.groupState[id]}
                            sceneId={sceneId}
                            zoneId={zoneId}/>
            ))}
        </div>

    </LightTabStyled>
}