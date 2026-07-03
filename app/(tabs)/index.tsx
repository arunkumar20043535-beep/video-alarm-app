import DateTimePicker from '@react-native-community/datetimepicker';
import * as DocumentPicker from 'expo-document-picker';
import * as Notifications from 'expo-notifications';
import { router } from 'expo-router';
import React, { useEffect, useState } from 'react';
import {
  Alert,
  Text,
  TouchableOpacity,
  View,
  NativeModules,
  Platform,
} from 'react-native';

export default function HomeScreen() {
  const [showPicker, setShowPicker] = useState(false);
  const [time, setTime] = useState(new Date());
  const [videoName, setVideoName] = useState('No Video Selected');
  const [videoUri, setVideoUri] = useState('');

  useEffect(() => {
    const init = async () => {
      await Notifications.requestPermissionsAsync();

      try {
        if (Platform.OS === 'android') {
          const exact =
            await NativeModules.AlarmModule.canScheduleExactAlarms();

          if (!exact) {
            Alert.alert(
              "Exact Alarm Permission",
              "Enable Exact Alarm permission.",
              [
                {
                  text: "Open Settings",
                  onPress: () =>
                    NativeModules.AlarmModule.requestExactAlarmPermission(),
                },
              ]
            );
          }

          const battery =
            await NativeModules.AlarmModule.checkBatteryOptimization();

          if (!battery) {
            Alert.alert(
              "Battery Optimization",
              "Disable battery optimization and enable Auto Start for reliable alarms.",
              [
                {
                  text: "Battery",
                  onPress: () =>
                    NativeModules.AlarmModule.requestDisableBatteryOptimization(),
                },
                {
                  text: "Auto Start",
                  onPress: () =>
                    NativeModules.AlarmModule.openAutoStartSettings(),
                },
                {
                  text: "Cancel",
                  style: "cancel",
                },
              ]
            );
          }

          if (NativeModules.AlarmModule.canUseFullScreenIntent) {
            const fullScreen =
              await NativeModules.AlarmModule.canUseFullScreenIntent();

            if (!fullScreen) {
              Alert.alert(
                "Warning",
                "Full Screen Intent permission is disabled."
              );
            }
          }
        }
      } catch (e) {
        console.log(e);
      }
    };

    init();
  }, []);

  const pickVideo = async () => {
    const result = await DocumentPicker.getDocumentAsync({
      type: 'video/*',
    });

    if (!result.canceled) {
      setVideoName(result.assets[0].name);
      setVideoUri(result.assets[0].uri);
    }
  };

  const saveAlarm = async () => {
    if (!videoUri) {
      Alert.alert('Error', 'Pehle video select karo');
      return;
    }
const exact =
  await NativeModules.AlarmModule.canScheduleExactAlarms();

if (!exact) {
  Alert.alert(
    "Permission Required",
    "Please enable Exact Alarm permission first.",
    [
      {
        text: "Open Settings",
        onPress: () =>
          NativeModules.AlarmModule.requestExactAlarmPermission(),
      },
      {
        text: "Cancel",
        style: "cancel",
      },
    ]
  );
  return;
}
await NativeModules.AlarmModule.scheduleAlarm({
  alarmId: Date.now(),
  triggerAtMillis: time.getTime(),
  videoUri: videoUri,
  label: "Video Alarm",
  vibrate: true,
  flashlight: false,
});

Alert.alert(
  "Alarm Saved",
  `Alarm set for ${time.toLocaleTimeString()}`
);

    Alert.alert(
      'Alarm Saved',
      `Alarm set for ${time.toLocaleTimeString()}`
    );
  };

  const openVideoPlayer = () => {
    if (!videoUri) {
      Alert.alert('Error', 'Pehle video select karo');
      return;
    }

    router.push({
      pathname: '/video-player',
      params: {
        videoUri,
      },
    });
  };

  return (
    <View
      style={{
        flex: 1,
        backgroundColor: '#000',
        justifyContent: 'center',
        alignItems: 'center',
        padding: 20,
      }}
    >
      <Text
        style={{
          color: '#fff',
          fontSize: 32,
          fontWeight: 'bold',
          marginBottom: 20,
        }}
      >
        Video Alarm
      </Text>

      <Text
        style={{
          color: '#fff',
          fontSize: 22,
          marginBottom: 20,
        }}
      >
        {time.toLocaleTimeString()}
      </Text>

      <Text
        style={{
          color: 'yellow',
          marginBottom: 20,
          textAlign: 'center',
        }}
      >
        {videoName}
      </Text>

      <TouchableOpacity
        onPress={() => setShowPicker(true)}
        style={{
          backgroundColor: 'red',
          padding: 15,
          borderRadius: 12,
          width: 220,
          marginBottom: 15,
        }}
      >
        <Text
          style={{
            color: '#fff',
            textAlign: 'center',
            fontWeight: 'bold',
          }}
        >
          Set Alarm
        </Text>
      </TouchableOpacity>

      <TouchableOpacity
        onPress={pickVideo}
        style={{
          backgroundColor: '#0066ff',
          padding: 15,
          borderRadius: 12,
          width: 220,
          marginBottom: 15,
        }}
      >
        <Text
          style={{
            color: '#fff',
            textAlign: 'center',
            fontWeight: 'bold',
          }}
        >
          Select Video
        </Text>
      </TouchableOpacity>

      <TouchableOpacity
        onPress={saveAlarm}
        style={{
          backgroundColor: 'green',
          padding: 15,
          borderRadius: 12,
          width: 220,
          marginBottom: 15,
        }}
      >
        <Text
          style={{
            color: '#fff',
            textAlign: 'center',
            fontWeight: 'bold',
          }}
        >
          Save Alarm
        </Text>
      </TouchableOpacity>

      <TouchableOpacity
        onPress={openVideoPlayer}
        style={{
          backgroundColor: '#ff6600',
          padding: 15,
          borderRadius: 12,
          width: 220,
        }}
      >
        <Text
          style={{
            color: '#fff',
            textAlign: 'center',
            fontWeight: 'bold',
          }}
        >
          Open Video Player
        </Text>
      </TouchableOpacity>

      {showPicker && (
        <DateTimePicker
          value={time}
          mode="time"
          is24Hour={false}
          display="default"
          onChange={(event, selectedTime) => {
            setShowPicker(false);

            if (selectedTime) {
              setTime(selectedTime);
            }
          }}
        />
      )}
    </View>
  );
}