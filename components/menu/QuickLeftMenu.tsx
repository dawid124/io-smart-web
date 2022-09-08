import styled from "styled-components";
import * as React from 'react';
import {MainButton} from "../button/MainButton";

const ManuContainer = styled.div`
    min-width: 150px;
  background: #252525;
  height: 100%;
`;

interface IQuickLeftMenuProps {
    navigate: Function;
    close: Function;
}

export const QuickLeftMenu = ({ navigate, close } : IQuickLeftMenuProps) => {
    return (
        <ManuContainer>
            <MainButton checked={true}
                        label="Sound Config"
                        onPress={() => {
                            close();
                            navigate('Sound', {});
                        }}/>
        </ManuContainer>
    )
};