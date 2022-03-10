import {Button, StyleSheet} from 'react-native';
import {Text, View} from '../components/Themed';
import {RootTabScreenProps} from '../types';
import { useMqttState } from 'mqtt-react-hooks';
import * as React from "react";


export default function LivingRoomScreen({ navigation }: RootTabScreenProps<'LivingRoom'>) {
  const { client } = useMqttState();

  const msg = {
    actions: [{

    }]
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Salon</Text>
      <View style={styles.separator} lightColor="#eee" darkColor="rgba(255,255,255,0.1)" />
      <Button title="Light"
              onPress={() => client?.publish('io-actions', JSON.stringify(msg))}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
  },
  separator: {
    marginVertical: 30,
    height: 1,
    width: '80%',
  },
});
