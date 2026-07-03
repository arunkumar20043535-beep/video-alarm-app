import { ResizeMode, Video } from 'expo-av';
import { Stack, router, useLocalSearchParams } from 'expo-router';
import React, { useEffect, useRef, useState } from 'react';
import {
  Alert,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';

export default function VideoPlayerScreen() {
  const { videoUri } = useLocalSearchParams();

  const videoRef = useRef<Video>(null);

  const [currentTime, setCurrentTime] = useState('');
  const [currentDate, setCurrentDate] = useState('');

  useEffect(() => {
    const updateClock = () => {
      const now = new Date();

      setCurrentTime(
        now.toLocaleTimeString([], {
          hour: '2-digit',
          minute: '2-digit',
          hour12: true,
        }),
      );

      setCurrentDate(
        now.toLocaleDateString([], {
          weekday: 'long',
          month: 'long',
          day: 'numeric',
        }),
      );
    };

    updateClock();

    const interval = setInterval(updateClock, 1000);

    return () => clearInterval(interval);
  }, []);

  const snoozeAlarm = () => {
    Alert.alert(
      '😴 Snoozed',
      'Alarm snooze for 5 minutes',
    );
  };

  const stopAlarm = async () => {
    try {
      await videoRef.current?.stopAsync();
    } catch {}

    router.back();
  };

  return (
    <>
      <Stack.Screen options={{ headerShown: false }} />

      <View
        style={{
          flex: 1,
          backgroundColor: '#000',
        }}>

        <Video
          ref={videoRef}
          source={{
            uri: String(videoUri),
          }}
          style={{
            position: 'absolute',
            width: '100%',
            height: '100%',
          }}
          resizeMode={ResizeMode.COVER}
          shouldPlay
          isLooping
          isMuted={false}
          volume={1.0}
        />

        <View
          style={{
            flex: 1,
            backgroundColor: 'rgba(0,0,0,0.45)',
            justifyContent: 'space-between',
            alignItems: 'center',
            paddingTop: 70,
            paddingBottom: 40,
          }}>

          <View
            style={{
              alignItems: 'center',
            }}>
            <Text
              style={{
                fontSize: 55,
              }}>
              🔔
            </Text>

            <Text
              style={{
                color: '#ffffff',
                fontSize: 18,
                marginTop: 8,
                fontWeight: '600',
              }}>
              VIDEO ALARM
            </Text>
          </View>

          <View
            style={{
              alignItems: 'center',
            }}>
            <Text
              style={{
                color: 'white',
                fontSize: 78,
                fontWeight: 'bold',
              }}>
              {currentTime}
            </Text>

            <Text
              style={{
                color: '#e0e0e0',
                fontSize: 24,
                marginTop: 10,
              }}>
              {currentDate}
            </Text>
          </View>

          <View
            style={{
              width: '90%',
            }}>

            <TouchableOpacity
              onPress={snoozeAlarm}
              activeOpacity={0.8}
              style={{
                backgroundColor: '#f1c40f',
                paddingVertical: 20,
                borderRadius: 50,
                alignItems: 'center',
                marginBottom: 18,
              }}>
              <Text
                style={{
                  color: '#000',
                  fontSize: 22,
                  fontWeight: 'bold',
                }}>
                😴 Snooze 5 Min
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              onPress={stopAlarm}
              activeOpacity={0.8}
              style={{
                backgroundColor: '#e74c3c',
                paddingVertical: 20,
                borderRadius: 50,
                alignItems: 'center',
              }}>
              <Text
                style={{
                  color: '#fff',
                  fontSize: 22,
                  fontWeight: 'bold',
                }}>
                🛑 Stop Alarm
              </Text>
            </TouchableOpacity>

          </View>
        </View>
      </View>
    </>
  );
}