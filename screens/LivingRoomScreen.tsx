import {View} from '../components/Themed';
import {SafeAreaView, ScrollView, StyleSheet} from 'react-native';
import {RootTabScreenProps} from '../types';
import * as React from "react";
import {Box, ButtonGroup, Checkbox, Tabs} from '@mui/material';
import Tab from '@mui/material/Tab';
import Button from '@mui/material/Button';
import {LightGroup} from "../components/light/LightGroup";
import styled from "styled-components";
import {SeparatorLine, MiddleText} from "../components/UI";
import {useAppSelector} from "../redux/hooks";
import {BaseUiStyles} from "../components/ui/BaseUi";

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


export default function LivingRoomScreen({navigation}: RootTabScreenProps<'Zone'>) {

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


    const lights = useAppSelector((state) => state.home.lights)

    return (
        <SafeAreaView style={BaseUiStyles.container}>
            <ScrollView style={BaseUiStyles.scrollView}>
                <View style={BaseUiStyles.container}>
                    <MiddleText title="Sceny"/>
                    <SeparatorLine/>
                    <Box sx={{borderBottom: 1, borderColor: 'divider'}}>
                        <Tabs value={value} onChange={handleChange} aria-label="basic tabs example">
                            <Tab label="Standard" {...a11yProps(0)} />
                            <Tab label="Film" {...a11yProps(1)} />
                            <Tab label="Party" {...a11yProps(2)} />
                            <Tab label="Hard" {...a11yProps(3)} />
                        </Tabs>
                    </Box>
                    {/*<TabPanel value={value} index={0}>*/}
                    {/*    <LightGroup initialState={lights}/>*/}
                    {/*</TabPanel>*/}
                    {/*<TabPanel value={value} index={1}>*/}
                    {/*    <LightGroup initialState={lights}/>*/}
                    {/*</TabPanel>*/}
                    {/*<TabPanel value={value} index={2}>*/}
                    {/*    <LightGroup initialState={lights}/>*/}
                    {/*</TabPanel>*/}
                    {/*<TabPanel value={value} index={2}>*/}
                    {/*    <LightGroup initialState={lights}/>*/}
                    {/*</TabPanel>*/}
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
                    <MiddleText title="Rolety"/>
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
                            size="medium"
                            inputProps={{'aria-label': 'controlled'}}
                        />
                        <Checkbox
                            // checked={checked}
                            // onChange={handleChange}
                            size="medium"
                            inputProps={{'aria-label': 'controlled'}}
                        />
                        <Checkbox
                            // checked={checked}
                            // onChange={handleChange}
                            size="medium"
                            inputProps={{'aria-label': 'controlled'}}
                        />
                        <Checkbox
                            // checked={checked}
                            // onChange={handleChange}
                            size="medium"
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
