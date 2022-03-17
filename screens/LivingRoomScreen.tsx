import {Text, View} from '../components/Themed';
import {StyleSheet, StatusBar, ScrollView, SafeAreaView} from 'react-native';
import {RootTabScreenProps} from '../types';
import * as React from "react";
import {
    Accordion,
    AccordionDetails,
    AccordionSummary,
    Box,
    ButtonGroup,
    Checkbox,
    Tabs,
    Typography
} from '@mui/material';
import Tab from '@mui/material/Tab';
import Button from '@mui/material/Button';
import {ELightType, LightSlider} from "../components/light/LightSlider";
import {LightGroup} from "../components/light/LightGroup";
import {LightColor, LightState} from "../model/Light";
import styled from "styled-components";
import {SeparatorLine, TitleText} from "../components/UI";

interface ITabProps {
    children?: React.ReactFragment,
    index: number
    value: number,
}

const TabPanelContent = styled.div`
  display: flex;
  width: 100%;
`;

function TabPanel(props: ITabProps) {
    const {children, value, index, ...other} = props;

    return (
        <TabPanelContent
            role="tabpanel"
            hidden={value !== index}
            id={`simple-tabpanel-${index}`}
            aria-labelledby={`simple-tab-${index}`}
            {...other}
        >
            {value === index && (
                <Box sx={{p: 3}} width="100%">
                    {children}
                </Box>
            )}
        </TabPanelContent>
    );
}


export default function LivingRoomScreen({navigation}: RootTabScreenProps<'LivingRoom'>) {

    const [value, setValue] = React.useState(0);

    const handleChange = (event: any, newValue: any) => {
        setValue(newValue);
    };

    function a11yProps(index: number) {
        return {
            id: `simple-tab-${index}`,
            'aria-controls': `simple-tabpanel-${index}`,
        };
    }

    const lightInitial: LightState[] = [{
        id: 'f0-kitchen-1',
        name: 'Kuchnia główna',
        brightness: 255,
        color: {
            R: 0, G: 0, B: 0, W: 255
        }
    }, {
        id: 'f0-dinning-1',
        name: 'Jadalnia',
        brightness: 100,
        color: {
            R: 0, G: 0, B: 0, W: 255
        }
    }]


    return (
        <SafeAreaView style={styles.container}>
            <ScrollView style={styles.scrollView}>
                <View style={styles.container}>
                    <TitleText title="Sceny"/>
                    <SeparatorLine/>
                    <Box sx={{borderBottom: 1, borderColor: 'divider'}}>
                        <Tabs value={value} onChange={handleChange} aria-label="basic tabs example">
                            <Tab label="Standard" {...a11yProps(0)} />
                            <Tab label="Film" {...a11yProps(1)} />
                            <Tab label="Party" {...a11yProps(2)} />
                            <Tab label="Hard" {...a11yProps(3)} />
                        </Tabs>
                    </Box>
                    <TabPanel value={value} index={0}>
                        <LightGroup initialState={lightInitial}/>
                    </TabPanel>
                    <TabPanel value={value} index={1}>
                        <LightGroup initialState={lightInitial}/>
                    </TabPanel>
                    <TabPanel value={value} index={2}>
                        <LightGroup initialState={lightInitial}/>
                    </TabPanel>
                    <TabPanel value={value} index={2}>
                        <LightGroup initialState={lightInitial}/>
                    </TabPanel>
                    {/*<Accordion>*/}
                    {/*    <AccordionSummary*/}
                    {/*        aria-controls="panel1a-content"*/}
                    {/*        id="panel1a-header">*/}
                    {/*        <Typography>Custom</Typography>*/}
                    {/*    </AccordionSummary>*/}
                    {/*    <AccordionDetails>*/}
                    {/*        <LightGroup initialState={lightInitial}/>*/}
                    {/*    </AccordionDetails>*/}
                    {/*</Accordion>*/}
                    <TitleText title="Rolety"/>
                    <SeparatorLine/>
                    <Box sx={{
                        display: 'flex',
                        '& > *': {
                            m: 3,
                        },
                    }}>
                        <Checkbox
                            // checked={checked}
                            // onChange={handleChange}
                            size="large"
                            inputProps={{'aria-label': 'controlled'}}
                        />
                        <Checkbox
                            // checked={checked}
                            // onChange={handleChange}
                            size="large"
                            inputProps={{'aria-label': 'controlled'}}
                        />
                        <Checkbox
                            // checked={checked}
                            // onChange={handleChange}
                            size="large"
                            inputProps={{'aria-label': 'controlled'}}
                        />
                        <Checkbox
                            // checked={checked}
                            // onChange={handleChange}
                            size="large"
                            inputProps={{'aria-label': 'controlled'}}
                        />
                    </Box>
                    <Box sx={{
                        display: 'flex',
                        '& > *': {
                            m: 3,
                        },
                    }}>
                        <ButtonGroup
                            orientation="vertical"
                            aria-label="vertical contained button group"
                            variant="text">
                            <Button key="up">Up</Button>
                            <Button key="two">Down</Button>
                        </ButtonGroup>
                        <ButtonGroup
                            orientation="vertical"
                            aria-label="vertical contained button group"
                            variant="text">
                            <Button key="up">Dim Up</Button>
                            <Button key="two">Dim Down</Button>
                        </ButtonGroup>
                    </Box>
                </View>
            </ScrollView>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: 'white',
        marginTop: 40,
        paddingTop: StatusBar.currentHeight,
        alignItems: 'center',
        justifyContent: 'center',
    },
    scrollView: {
        marginHorizontal: 20,
    },
    blindBox: {
        display: 'flex',
    }
});
