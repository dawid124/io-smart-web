import {Modal, Picker, Pressable, SafeAreaView, ScrollView, StyleSheet} from "react-native";
import {Text, View} from "../Themed";
import ColorPicker from 'react-native-wheel-color-picker';
import {SeparatorLine} from "../UI";
import styled from "styled-components";
import Slider from '@mui/material/Slider';
import {hexToRgb, LightState, RGBToHex} from "../../model/Light";
import {IoType} from "../../model/Action";
import {FormControl, InputLabel, MenuItem, Select} from "@mui/material";
import {AnimationId, AnimationIdList, AnimationList} from "../../model/Neo";
import * as React from "react";
import {BaseUiStyles} from "../ui/BaseUi";
import {IoLightType} from "../../model/LightAction";

import {AlphaPicker, HuePicker, MaterialPicker, SliderPicker, TwitterPicker} from 'react-color';

interface IColorModalProps {
    visible: boolean;
    initialState: LightState,
    hideModal: Function;
    apply: (newState: LightState) => void;
}

const ModalContent = styled.div`
    max-height: 1024px;
`;

const StyledSelect = styled(Select)`
    width: 100%;
`;

export const ColorModal = ({visible, hideModal, apply, initialState}: IColorModalProps) => {

    const COLORS = ['#000000', '#FFFFFF', '#fff1e0', '#ffd6aa', '#ffc58f',
        '#ffb74c', '#FF9329', '#FF6900',
        '#c9e2ff', '#409cff', '#d4ebff',
        '#ff4cb7', '#a700ff', '#FF00FF', '#8B4513',
        '#FF0000', '#00FF00', '#0000FF', '#FFFF00', '#808000', '#ADFF2FS',

    ];
    return (
        <Modal
            animationType="slide"
            transparent={true}
            visible={visible}
            onRequestClose={() => hideModal()}
        >
            <View style={styles.centeredView}>
                { visible &&
                <SafeAreaView style={BaseUiStyles.container}>
                    <ScrollView style={BaseUiStyles.scrollView}>
                    <View style={styles.modalView}>
                        <ColorPicker
                            color={RGBToHex(initialState.color.r, initialState.color.g, initialState.color.b)}
                            swatchesOnly={false}
                            onColorChange={() => {}}
                            onColorChangeComplete={(value) => {
                                apply({...initialState, color: {...initialState.color, ...hexToRgb(value)} });
                            }}
                            thumbSize={30}
                            sliderSize={20}
                            noSnap={true}
                            row={true}
                            swatchesLast={true}
                            swatches={false}
                            discrete={false}
                        />
                        <SeparatorLine/>
                        <HuePicker color={RGBToHex(initialState.color.r, initialState.color.g, initialState.color.b)}
                                   onChangeComplete={(value) => {
                                       apply({...initialState, color: {...initialState.color, ...value.rgb}})
                                   }}/>

                        <SeparatorLine/>
                        <TwitterPicker color={RGBToHex(initialState.color.r, initialState.color.g, initialState.color.b)}
                                       colors={COLORS}
                                       triangle='hide'
                                       onChangeComplete={(value) => {
                                           apply({...initialState, color: {...initialState.color, ...value.rgb}})
                                       }}/>

                        <SeparatorLine/>
                        <Text>CW</Text>
                        <input type="range" name="volume"
                               value={initialState.color.w}
                               style={{width: '100%'}}
                               onChange={(e) => {
                                   apply({...initialState, color: {...initialState.color, w: Number(e.target.value)} })
                               }}
                               step={5}
                               min="0" max="255"/>
                        <SeparatorLine/>
                        <Text>WW</Text>
                        <input type="range" name="volume"
                               value={initialState.color.ww}
                               style={{width: '100%'}}
                               onChange={(e) => {
                                   apply({...initialState, color: {...initialState.color, ww: Number(e.target.value)} })
                               }}
                               step={5}
                               min="0" max="255"/>
                        {/*<Slider min={0} max={255} defaultValue={255}*/}
                        {/*        value={initialState.color.w}*/}
                        {/*        onChange={(e, v: any) => {*/}
                        {/*            apply({...initialState, color: {...initialState.color, w: v} })*/}
                        {/*        }}*/}
                        {/*        aria-label="Default" valueLabelDisplay="auto" />*/}

                        <SeparatorLine/>

                        {initialState.ioType === IoLightType.NEO &&
                            <View style={styles.w100}>
                                <Picker
                                    selectedValue={initialState.animationId + ''}
                                    style={{ height: 50, width: '100%' }}
                                    onValueChange={(itemValue, itemIndex) => {
                                        apply({...initialState, animationId: Number(itemValue) })
                                    }}
                                >
                                    {AnimationList.map((a) => <Picker.Item key={a.id} label={a.label} value={a.id} />)}
                                </Picker>
                                <SeparatorLine/>

                                <Text>delay</Text>
                                <Slider min={1} max={10000} defaultValue={255}
                                        value={initialState.speed}
                                        onChange={(e, v: any) => {
                                            apply({...initialState, speed: v })
                                        }}
                                        aria-label="Default" valueLabelDisplay="auto" />

                                <SeparatorLine/>
                            </View>
                        }

                        <MaterialPicker color={ RGBToHex(initialState.color.r, initialState.color.g, initialState.color.b) }
                                        onChangeComplete={ (value) => {
                                            apply({...initialState, color: {...initialState.color, ...value.rgb} })
                                        }}/>
                        <SliderPicker color={ RGBToHex(initialState.color.r, initialState.color.g, initialState.color.b) }
                                      onChangeComplete={ (value) => {
                                          apply({...initialState, color: {...initialState.color, ...value.rgb} })
                                      }}/>

                        <View style={styles.bts}>
                            <Pressable
                                style={[styles.button, styles.buttonOpen]}
                                onPress={() => { hideModal() } }
                            >
                                <Text style={styles.textStyle}>Zmień</Text>
                            </Pressable>
                            <Pressable
                                style={[styles.button, styles.buttonClose]}
                                onPress={() => hideModal()}
                            >
                                <Text style={styles.textStyle}>Anuluj</Text>
                            </Pressable>
                        </View>
                    </View>
                    </ScrollView>
                </SafeAreaView>
                }
            </View>
        </Modal>
    )
}

const styles = StyleSheet.create({
    w100: {
      width: '100%'
    },
    centeredView: {
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        marginTop: 22
    },
    modalView: {
        margin: 20,
        backgroundColor: "white",
        borderRadius: 20,
        padding: 35,
        alignItems: "center",
        shadowColor: "#000",
        shadowOffset: {
            width: 0,
            height: 2
        },
        shadowOpacity: 0.25,
        shadowRadius: 4,
        elevation: 5
    },
    button: {
        borderRadius: 20,
        padding: 10,
        elevation: 2
    },
    bts: {
        display: "flex",
        flexDirection: 'row',
    },
    buttonOpen: {
        minWidth: 100,
        backgroundColor: "#2196F3",
    },
    buttonClose: {
        minWidth: 100,
        backgroundColor: "#6b6b6b",
    },
    textStyle: {
        color: "white",
        fontWeight: "bold",
        textAlign: "center"
    },
    modalText: {
        marginBottom: 15,
        textAlign: "center"
    }
});