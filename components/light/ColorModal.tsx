import {Modal, Pressable, StyleSheet} from "react-native";
import {View, Text} from "../Themed";
import {useState} from "react";
import ColorPicker from 'react-native-wheel-color-picker';
import {SeparatorLine} from "../UI";


interface IColorModalProps {
    visible: boolean;
    hideModal: Function;
    apply: (color: string) => void;
}

export const ColorModal = ({visible, hideModal, apply}: IColorModalProps) => {
    const [color, setColor] = useState('#FFFF00');
    return (
        <Modal
            animationType="slide"
            transparent={true}
            visible={visible}
            onRequestClose={() => hideModal()}
        >
            <View style={styles.centeredView}>
                <View style={styles.modalView}>
                    <ColorPicker
                        color={color}
                        swatchesOnly={false}
                        onColorChange={setColor}
                        onColorChangeComplete={() => {}}
                        thumbSize={30}
                        sliderSize={20}
                        noSnap={true}
                        row={false}
                        swatchesLast={true}
                        swatches={true}
                        discrete={false}
                    />
                    <SeparatorLine/>

                    <View style={styles.bts}>
                        <Pressable
                            style={[styles.button, styles.buttonOpen]}
                            onPress={() => { apply(color); hideModal() } }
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
            </View>
        </Modal>
    )
}

const styles = StyleSheet.create({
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