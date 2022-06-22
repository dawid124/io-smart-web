import {Text, View} from "./Themed";
import * as React from "react";
import {StatusBar, StyleSheet} from "react-native";

const styles = StyleSheet.create({
    title: {
        fontSize: 16,
        fontWeight: 'bold',
        textAlign: "left",
        paddingBottom: 4,
    },
    normal: {
        fontSize: 14,
        fontWeight: 'normal',
    },
    separator: {
        marginVertical: 20,
        height: 1,
        width: '100%',
        backgroundColor: '#CCC'
    },
    verticalSeparator: {
        height: '100%',
        width: 1,
        marginHorizontal: 10,
        backgroundColor: '#CCC'
    }
});


export const DarkSeparatorLine = () => {
    return <View style={styles.separator}/>
}

export const SeparatorLine = () => {
    return <View style={styles.separator} />
}

export const VerticalSeparatorLine = () => {
    return <View style={styles.verticalSeparator}/>
}

interface ITitleTextProps {
    title: string;
}

export const MiddleText = (props: ITitleTextProps) => {
    return <Text style={styles.title}>{props.title}</Text>
}

export const NormalText = (props: ITitleTextProps) => {
    return <Text style={styles.normal}>{props.title}</Text>
}
