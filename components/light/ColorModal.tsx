import {Button, Modal} from "react-native";
import ColorPicker from 'react-native-wheel-color-picker';
import styled from "styled-components";
import {hexToRgb, LightColor, LightState, RGBToHex} from "../../model/Light";
import * as React from "react";
import Colors from "../../constants/Colors";

interface IColorModalProps {
    visible: boolean;
    color: LightColor,
    hideModal: Function;
    apply: (newState: LightColor) => void;
}

const ModalContent = styled.div`
  display: flex;
  flex-direction: column;
  height: 100%;
  background:  ${Colors.dark.background};
  
  .content {
    flex: 1 0 auto;
    display: flex;
    overflow-y: auto;
    padding: 20px;
    box-sizing: border-box;
    > div {
      height: 60%;
    }
  }
  
  .footer {
    padding: 10px 20px;
    box-sizing: border-box;
    height: 60px;
    flex: 0;
  }
  
`;


export const ColorModal = ({visible, hideModal, apply, color}: IColorModalProps) => {

    return (
        <Modal
            animationType="slide"
            transparent={true}
            visible={visible}
            onRequestClose={() => hideModal()}
        >
            <ModalContent>
                <div className="content">
                    <ColorPicker
                        color={RGBToHex(color.r, color.g, color.b)}
                        swatchesOnly={false}
                        onColorChange={() => {
                        }}
                        onColorChangeComplete={(value) => {
                            apply({...color, ...hexToRgb(value)});
                        }}
                        thumbSize={30}
                        sliderSize={20}
                        noSnap={true}
                        row={true}
                        swatchesLast={true}
                        swatches={false}
                        discrete={false}
                    />
                </div>

                <div className="footer">
                    <Button
                        title="Powrót"
                        onPress={() => hideModal()}
                    />
                </div>
            </ModalContent>
        </Modal>
    )
}