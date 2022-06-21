import {StyleSheet} from "react-native";
import styled from "styled-components";

export const BaseUiStyles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: 'black',
        paddingTop: 20,
        alignItems: 'center',
        justifyContent: 'center',
    },
    scrollView: {
        width: '100%',
        paddingHorizontal: 25,
    },
    footerView: {
        width: '100%',
        padding: 15,
    },
    box: {
        display: "flex",
        width: '100%',
        flex: 1
    },
    blindBox: {
        display: 'flex',
    }
});

export const BasePanelUiStyles = StyleSheet.create({
    container: {
        flex: 1,
        paddingTop: 20,
        alignItems: 'center',
        justifyContent: 'center',
    },
    scrollView: {
        width: '100%',
        paddingHorizontal: 25,
    },
    footerView: {
        width: '100%',
        padding: 15,
    },
    box: {
        display: "flex",
        width: '100%',
        flex: 1
    },
    blindBox: {
        display: 'flex',
    }
});

export const UiSlider = styled.input`
    width: 100%;
    padding: 10px 0;
`;