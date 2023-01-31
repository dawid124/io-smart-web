/**
 * Learn more about deep linking with React Navigation
 * https://reactnavigation.org/docs/deep-linking
 * https://reactnavigation.org/docs/configuring-links
 */

import {LinkingOptions} from '@react-navigation/native';

import {RootStackParamList} from '../types';

const linking: LinkingOptions<RootStackParamList> = {
  prefixes: [],
  config: {
    screens: {
      Root: {
        path: "",
      },
      Modal: 'modal',
      Sound: {
        path: "/sound",
      },
      Scene: {
        path: "/zone/:zoneId/:sceneId",
      },
      MiniPanel: {
        path: "/mini",
      },
      LightSettings: {
        path: "/light/:zoneId/:ioId",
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
