import * as React from 'react';
import {useEffect, useState} from 'react';
import {Button, Image, TouchableOpacity, View} from 'react-native';
import {BaseUiStyles} from "../components/ui/BaseUi";
import {useAppDispatch, useAppSelector} from "../redux/hooks";
import {
    changePreset,
    fetchSoundDefinitions,
    pushNewAllColor,
    pushNewSoundDef,
    toggleExpandSoundDef
} from "../redux/sound/soundSlice";
import {MiddleText, NormalText} from "../components/UI";
import {ScreenContainer} from "./ZoneScreen";
import {DropDown} from "../components/light/SelectDropdown";
import {AnimationList} from "../model/Neo";
import {EEffectType, EToneType, SoundLightDefinition} from "../redux/sound/soundStructure";
import styled from "styled-components";
import {MainButton} from "../components/button/MainButton";
import {styles} from "../components/light/LightSlider";
import {Input} from "../components/light/Input";
import {TwitterPicker} from "react-color";
import {LightColor, RGBToHex} from "../model/Light";
import {BrightnessSlider} from "../components/light/BrightnessSlider";
import {COLORS, LightSettingsStyled} from "./LightSettingsScreen";
import {ColorModal} from "../components/light/ColorModal";
import {pushVariable} from "../redux/zone/stateSlice";
import {EVariableType} from "../redux/zone/StateStructure";


export const CURRENT_SCENE_VALUE = 'current';

export const SoundScreen = ({route, navigation}: any) => {
    const [modalVisible, setModalVisible] = useState(false);
    const [allColors, setAllColors] = useState<LightColor>({r: 0, g: 0, b: 0, w: 0, ww: 0});
    const dispatch = useAppDispatch();
    const soundState = useAppSelector((state) => state.sound);
    const visualizerValue = useAppSelector(state => state.zone.variables['sound-visualizer-active'].value);

    useEffect(() => {
        dispatch(fetchSoundDefinitions());
    }, []);

    const redirectToHome = () => navigation.navigate('Root');

    const handleBack = () => {
        if (navigation.canGoBack()) {
            navigation.goBack()
        } else {
            navigation.navigate('Root')
        }
    };

    const updateAllColor = (newColor: LightColor) => {
        setAllColors(newColor);
        dispatch(pushNewAllColor(newColor));
    };

    const changeVisualizerValue = () => {
        dispatch(pushVariable({
            name: 'sound-visualizer-active',
            value: {type: EVariableType.BOOLEAN, value: !visualizerValue}
        }));
    };

    const changePresetValue = (id: string | undefined) => {
        if (id) dispatch(changePreset(id));
    };

    const expandedGroups = useAppSelector((state) => state.sound.expandedGroups);
    const expandedAllColors = expandedGroups['allColors'];

    return (
        <View style={BaseUiStyles.container}>
            {soundState.loaded && (<ScreenContainer>
                    <div className="boxes">
                        <MainButton checked={visualizerValue}
                                    label="active"
                                    onPress={() => changeVisualizerValue()}/>
                    </div>
                    <div className="boxes">
                        <DropDown value={soundState.soundDefinition?.id}
                                  onChange={(e) => {
                                      changePresetValue(e.target.value)
                                  }}>
                            {soundState.presets.map((id) => <option key={id} label={id} value={id}/>)}
                        </DropDown>
                    </div>

                    <div className="boxes">
                        <DefinitionContainer>
                            <div className="header color-header">
                                <div className="id-box">
                                    <MiddleText title="All Colors"/>
                                </div>
                                <div className="action-box">
                                    <div></div>
                                    <div className="expand">
                                        <TouchableOpacity onPress={() => dispatch(toggleExpandSoundDef('allColors'))}>
                                            <Image
                                                style={expandedAllColors ? styles.expandedIcon : styles.collapsedIcon}
                                                source={require('../assets/images/expand.png')}
                                            />
                                        </TouchableOpacity>
                                    </div>
                                </div>
                            </div>
                            {expandedAllColors && <LightSettingsStyled>
                                <TouchableOpacity onPress={() => setModalVisible(true)}>
                                    <NormalText title="RGB Color"/>
                                </TouchableOpacity>

                                <TwitterPicker color={RGBToHex(allColors.r, allColors.g, allColors.b)}
                                               colors={COLORS}
                                               triangle='hide'
                                               onChangeComplete={(value) => {
                                                   updateAllColor({...allColors, ...value.rgb})
                                               }}/>


                                <NormalText title="Cold White"/>
                                <BrightnessSlider value={allColors.w}
                                                  onChange={(v: number) => {
                                                      updateAllColor({...allColors, w: Number(v)})
                                                  }}/>

                                <NormalText title="Warm White"/>
                                <BrightnessSlider value={allColors.ww}
                                                  onChange={(v: number) => {
                                                      updateAllColor({...allColors, ww: Number(v)})
                                                  }}/>
                            </LightSettingsStyled>}
                        </DefinitionContainer>
                    </div>

                    {soundState.soundDefinition?.lightDefinitions.map(def => (
                        <SoundLightDefinitionComponent key={def.ioId} def={def}/>
                    ))}
                </ScreenContainer>
            )}
            <View style={BaseUiStyles.footerView}>
                <Button
                    title="Powrót"
                    onPress={handleBack}
                />
            </View>
            <ColorModal hideModal={() => setModalVisible(false)}
                        color={allColors}
                        apply={(state) => {
                            updateAllColor({...allColors, ...state})
                        }}
                        visible={modalVisible}/>
        </View>
    );
};

interface ISoundLightDefinitionComponentProps {
    def: SoundLightDefinition;
}

export const DefinitionContainer = styled.div`
    padding-bottom: 10px;
    border-bottom: 1px solid #CCC;
    .header {
        display:flex;
        .id-box {
           width: 70%;
           font-size: 24px !important;
        }
        .action-box {
          width: 30%;
       
          display: flex;
          justify-content: space-between;
          margin-right: 15px;
          .expand {
             filter: brightness(0) invert(1);
          }
        }
    }
    .color-header {
        padding-top: 20px;
    }
    .main-button {
        margin: 0;
        height: unset;
        padding: 0 5px;
    }
    .row {
        display: flex;
        gap: 10px;
        .col {
            flex: 1;
        }
    }

`;

export const SoundLightDefinitionComponent = ({def}: ISoundLightDefinitionComponentProps) => {
    const dispatch = useAppDispatch();
    const [modalVisible, setModalVisible] = useState(false);

    const updateDef = (def: SoundLightDefinition) => {
        dispatch(pushNewSoundDef(def));
    };

    const toggleExpand = (ioId: string) => {
        dispatch(toggleExpandSoundDef(ioId))
    };

    const expandedGroups = useAppSelector((state) => state.sound.expandedGroups);
    const expanded = expandedGroups[def.ioId];
    const expandedColor = expandedGroups['color'];
    const expandedTones = expandedGroups['tone'];
    const expandedAnimation = expandedGroups['animation'];

    return (
        <div className="boxes">
            <DefinitionContainer>
                <div className="header">
                    <div className="id-box">
                        <MiddleText title={def.name}/>
                    </div>
                    <div className="action-box">
                        <MainButton checked={def.active}
                                    label="Active"
                                    onPress={() => updateDef({...def, active: !def.active})}/>

                        <div className="expand">
                            <TouchableOpacity onPress={() => toggleExpand(def.ioId)}>
                                <Image
                                    style={expanded ? styles.expandedIcon : styles.collapsedIcon}
                                    source={require('../assets/images/expand.png')}
                                />
                            </TouchableOpacity>
                        </div>

                    </div>
                </div>

                {expanded && <LightSettingsStyled>


                    <div className="header color-header">
                        <div className="id-box">
                            <MiddleText title="Color"/>
                        </div>
                        <div className="action-box">
                            <div></div>
                            <div className="expand">
                                <TouchableOpacity onPress={() => toggleExpand('color')}>
                                    <Image
                                        style={expandedColor ? styles.expandedIcon : styles.collapsedIcon}
                                        source={require('../assets/images/expand.png')}
                                    />
                                </TouchableOpacity>
                            </div>
                        </div>
                    </div>
                    {expandedColor && <>
                        <TouchableOpacity onPress={() => setModalVisible(true)}>
                            <NormalText title="RGB Color"/>
                        </TouchableOpacity>

                        <TwitterPicker color={RGBToHex(def.color.r, def.color.g, def.color.b)}
                                       colors={COLORS}
                                       triangle='hide'
                                       onChangeComplete={(value) => {
                                           updateDef({...def, color: {...def.color, ...value.rgb}})
                                       }}/>


                        <NormalText title="Cold White"/>
                        <BrightnessSlider value={def.color.w}
                                          onChange={(v: number) => {
                                              updateDef({...def, color: {...def.color, w: Number(v)}})
                                          }}/>

                        <NormalText title="Warm White"/>
                        <BrightnessSlider value={def.color.ww}
                                          onChange={(v: number) => {
                                              updateDef({...def, color: {...def.color, ww: Number(v)}})
                                          }}/>
                    </>}


                    <div className="header color-header">
                        <div className="id-box">
                            <MiddleText title="Tones"/>
                        </div>
                        <div className="action-box">
                            <div></div>
                            <div className="expand">
                                <TouchableOpacity onPress={() => toggleExpand('tone')}>
                                    <Image
                                        style={expandedTones ? styles.expandedIcon : styles.collapsedIcon}
                                        source={require('../assets/images/expand.png')}
                                    />
                                </TouchableOpacity>
                            </div>
                        </div>
                    </div>
                    {expandedTones && <>
                        <div className="row">
                            <div className="col">
                                <NormalText title="Tone type"/>
                                <DropDown value={def.toneType} onChange={(e) => {
                                    updateDef({...def, toneType: EToneType[e.target.value as keyof typeof EToneType]})
                                }}>
                                    {Object.values(EToneType).map((id) => <option key={id} label={id} value={id}/>)}
                                </DropDown>
                            </div>
                            <div className="col">
                                <NormalText title="Effect"/>
                                <DropDown value={def.effect} onChange={(e) => {
                                    updateDef({...def, effect: EEffectType[e.target.value as keyof typeof EEffectType]})
                                }}>
                                    {Object.values(EEffectType).map((id) => <option key={id} label={id} value={id}/>)}
                                </DropDown>
                            </div>
                            <div className="col">
                                <NormalText title="Tone index"/>
                                <DropDown value={def.toneIndex} onChange={(e) => {
                                    updateDef({...def, toneIndex: Number(e.target.value)})
                                }}>
                                    {Object.values([0, 1, 2, 3, 4, 5, 6]).map((id) => <option key={id} label={id + ''}
                                                                                              value={id}/>)}
                                </DropDown>
                            </div>
                        </div>


                        <div className="row">
                            <div className="col">
                                <NormalText title="Value scale"/>
                                <Input value={def.scale}
                                       type="number"
                                       min={0}
                                       max={10}
                                       onChange={(v) => updateDef({...def, scale: Number(v)})}/>

                            </div>
                            <div className="col">
                                <NormalText title="Threshold"/>
                                <Input value={def.threshold}
                                       type="number"
                                       min={0}
                                       max={100}
                                       onChange={(v) => updateDef({...def, threshold: Number(v)})}/>
                            </div>
                            <div className="col">
                                <NormalText title="Static Leds"/>
                                <Input value={def.staticLeds}
                                       type="number"
                                       min={0}
                                       onChange={(v) => updateDef({...def, staticLeds: Number(v)})}/>
                            </div>
                        </div>


                        <div className="row">
                            <div className="col">
                                <NormalText title="Min Brightness"/>
                                <Input value={def.minBrightness}
                                       type="number"
                                       min={0}
                                       max={255}
                                       onChange={(v) => updateDef({...def, minBrightness: Number(v)})}/>
                            </div>
                            <div className="col">
                                <NormalText title="Initial Brightness"/>
                                <Input value={def.initialBrightness}
                                       type="number"
                                       min={0}
                                       max={255}
                                       onChange={(v) => updateDef({...def, initialBrightness: Number(v)})}/>
                            </div>
                        </div>
                    </>}

                    <div className="header color-header">
                        <div className="id-box">
                            <MiddleText title="Animation"/>
                        </div>
                        <div className="action-box">
                            <div></div>
                            <div className="expand">
                                <TouchableOpacity onPress={() => toggleExpand('animation')}>
                                    <Image
                                        style={expandedAnimation ? styles.expandedIcon : styles.collapsedIcon}
                                        source={require('../assets/images/expand.png')}
                                    />
                                </TouchableOpacity>
                            </div>
                        </div>
                    </div>

                    {expandedAnimation && <>
                        <div className="row">
                            <div className="col">
                                <NormalText title="Annimation ID"/>
                                <DropDown value={def.animationId} onChange={(e) => {
                                    updateDef({...def, animationId: Number(e.target.value)})
                                }}>
                                    {AnimationList.map((a) => <option key={a.id} label={a.label} value={a.id}/>)}
                                </DropDown>
                            </div>
                            <div className="col">
                                <NormalText title="Sub Annimation ID"/>
                                <DropDown value={def.subAnimationId} onChange={(e) => {
                                    updateDef({...def, subAnimationId: Number(e.target.value)})
                                }}>
                                    {Object.values([0, 10, 11]).map((id) => <option key={id} label={id + ''}
                                                                                    value={id}/>)}
                                </DropDown>
                            </div>
                        </div>
                    </>}

                </LightSettingsStyled>}


            </DefinitionContainer>
            <ColorModal hideModal={() => setModalVisible(false)}
                        color={def.color}
                        apply={(state) => {
                            updateDef({...def, color: state})
                        }}
                        visible={modalVisible}/>

        </div>
    )
};