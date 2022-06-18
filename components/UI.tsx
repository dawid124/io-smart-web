import {Text, View} from "./Themed";
import * as React from "react";
import {StatusBar, StyleSheet} from "react-native";

const styles = StyleSheet.create({
    title: {
        fontSize: 16,
        fontWeight: 'bold',
    },
    separator: {
        marginVertical: 20,
        height: 1,
        width: '80%',
    },
    verticalSeparator: {
        height: '80%',
        width: 1,
        marginHorizontal: 10,
    }
});


export const DarkSeparatorLine = () => {
    return <View style={styles.separator} lightColor="#rgb(100,100,100)" darkColor="rgb(100,100,100)"/>
}

export const SeparatorLine = () => {
    return <View style={styles.separator} lightColor="#eee" darkColor="rgba(255,255,255,0.1)"/>
}

export const VerticalSeparatorLine = () => {
    return <View style={styles.verticalSeparator} lightColor="#eee" darkColor="rgba(255,255,255,0.1)"/>
}

interface ITitleTextProps {
    title: string;
}

export const MiddleText = (props: ITitleTextProps) => {
    return <Text style={styles.title}>{props.title}</Text>
}
