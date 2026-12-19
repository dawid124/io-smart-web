import {TouchableOpacity} from "react-native";
import React, {memo} from "react";

export interface IValueIconButtonProps {
    value: number,
    type: EValueIconType;
    onChange: (value: number) => void,
    className?: string,
    children?: React.ReactNode,
}

export enum EValueIconType {
    INCREASE, DECREASE
}

const ValueIconButton = ({value, type, onChange, children, className}: IValueIconButtonProps) => {

    return (
        <div className={className}>
            <TouchableOpacity
                onLongPress={() => onChange(type === EValueIconType.INCREASE ? 255 : 0)}
                onPress={() => onChange(type === EValueIconType.INCREASE ? value + 1 : value - 1)}>
                <span >{children}</span>
            </TouchableOpacity>
        </div>
    )
}

export default memo(ValueIconButton)