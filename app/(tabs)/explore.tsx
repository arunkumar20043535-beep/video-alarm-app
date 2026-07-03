import React from 'react';
import { Text, View } from 'react-native';

export default function ExploreScreen() {
  return (
    <View
      style={{
        flex: 1,
        backgroundColor: '#000',
        justifyContent: 'center',
        alignItems: 'center',
      }}>
      <Text
        style={{
          color: 'white',
          fontSize: 28,
          fontWeight: 'bold',
        }}>
        Explore Screen
      </Text>
    </View>
  );
}