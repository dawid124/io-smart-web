/**
 * Learn more about deep linking with React Navigation
 * https://reactnavigation.org/docs/deep-linking
 * https://reactnavigation.org/docs/configuring-links
 */

import {LinkingOptions} from '@react-navigation/native';
import * as Linking from 'expo-linking';

import {RootStackParamList} from '../types';

const linking: LinkingOptions<RootStackParamList> = {
  prefixes: [],
  config: {
    screens: {
      Root: {
        path: "",
        screens: {
          Zone: {
            path: "/zone",
            screens: {
              floor1: "floor1",
              floor2: "floor2",
              office: "office",
            },
          },
        },
      },
      Modal: 'modal',
      Scene: {
        path: "/zone/:zoneId/:sceneId",
      },
      Panel: {
        path: "/panel",
        screens: {
          floor1: "floor1",
          floor2: "floor2",
          office: "office",
        },
      },
      NotFound: '*',
    },
  },
};


export default linking;
