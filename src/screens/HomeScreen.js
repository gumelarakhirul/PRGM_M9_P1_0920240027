import React, { useEffect, useRef, useState } from 'react';

import {
    StatusBar,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from 'react-native';

import * as Notifications from 'expo-notifications';

import {
    registerForPushNotificationsAsync,
} from '../services/notificationService';

export default function HomeScreen() {
  const [status, setStatus] = useState('');

  const notificationListener = useRef();
  const responseListener = useRef();

  useEffect(() => {
    registerForPushNotificationsAsync().then(result => {
      if (result) {
        setStatus(result);
      }
    });

    notificationListener.current =
      Notifications.addNotificationReceivedListener(notification => {
        console.log(notification);
      });

    responseListener.current =
      Notifications.addNotificationResponseReceivedListener(response => {
        console.log(response);
      });

    return () => {
      if (notificationListener.current) {
        notificationListener.current.remove();
      }

      if (responseListener.current) {
        responseListener.current.remove();
      }
    };
  }, []);

  async function sendLocalNotification() {
    await Notifications.scheduleNotificationAsync({
      content: {
        title: '🕌 Waktunya Sholat',
        body: 'Jangan lupa ambil wudhu dan sholat tepat waktu. Semoga harimu penuh berkah 🤲',
        subtitle: 'Reminder Sholat App',
        sound: true,
        priority: Notifications.AndroidNotificationPriority.HIGH,
      },
      trigger: null,
    });
  }

  return (
    <View style={styles.container}>
      <StatusBar backgroundColor="#064e3b" barStyle="light-content" />

      <View style={styles.circleOne} />
      <View style={styles.circleTwo} />

      <View style={styles.card}>
        <View style={styles.iconBox}>
          <Text style={styles.icon}>🕌</Text>
        </View>

        <Text style={styles.title}>
          Reminder Sholat
        </Text>

        <Text style={styles.subtitle}>
          Pengingat ibadah agar tetap tepat waktu dan lebih disiplin setiap hari.
        </Text>

        <View style={styles.prayerBox}>
          <Text style={styles.prayerLabel}>Hari ini</Text>
          <Text style={styles.prayerTitle}>Jangan lewatkan waktu sholatmu</Text>
          <Text style={styles.prayerText}>
            Tekan tombol di bawah untuk menampilkan notifikasi pengingat sholat.
          </Text>
        </View>

        <View style={styles.statusBox}>
          <Text style={styles.statusLabel}>Status Notifikasi</Text>
          <Text style={styles.statusText}>
            {status || 'Menunggu izin notifikasi...'}
          </Text>
        </View>

        <TouchableOpacity
          style={styles.button}
          onPress={sendLocalNotification}
        >
          <Text style={styles.buttonText}>
            🔔 Ingatkan Sholat
          </Text>
        </TouchableOpacity>

        <Text style={styles.footer}>
          “Sholat tepat waktu, hati jadi tenang.”
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: '#064e3b',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
  },

  circleOne: {
    position: 'absolute',
    width: 260,
    height: 260,
    borderRadius: 130,
    backgroundColor: '#10b981',
    top: -80,
    right: -70,
    opacity: 0.35,
  },

  circleTwo: {
    position: 'absolute',
    width: 220,
    height: 220,
    borderRadius: 110,
    backgroundColor: '#facc15',
    bottom: -70,
    left: -70,
    opacity: 0.25,
  },

  card: {
    width: '100%',
    backgroundColor: '#ffffff',
    borderRadius: 32,
    padding: 26,
    alignItems: 'center',
    elevation: 10,
  },

  iconBox: {
    width: 92,
    height: 92,
    borderRadius: 46,
    backgroundColor: '#ecfdf5',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 14,
    borderWidth: 2,
    borderColor: '#bbf7d0',
  },

  icon: {
    fontSize: 48,
  },

  title: {
    fontSize: 30,
    fontWeight: 'bold',
    color: '#064e3b',
    marginBottom: 8,
    textAlign: 'center',
  },

  subtitle: {
    fontSize: 14,
    color: '#6b7280',
    textAlign: 'center',
    lineHeight: 21,
    marginBottom: 22,
  },

  prayerBox: {
    width: '100%',
    backgroundColor: '#f0fdf4',
    borderRadius: 22,
    padding: 18,
    marginBottom: 16,
    borderLeftWidth: 6,
    borderLeftColor: '#16a34a',
  },

  prayerLabel: {
    fontSize: 12,
    color: '#15803d',
    fontWeight: 'bold',
    marginBottom: 6,
  },

  prayerTitle: {
    fontSize: 17,
    color: '#064e3b',
    fontWeight: 'bold',
    marginBottom: 6,
  },

  prayerText: {
    fontSize: 13,
    color: '#4b5563',
    lineHeight: 19,
  },

  statusBox: {
    width: '100%',
    backgroundColor: '#fffbeb',
    borderRadius: 18,
    padding: 14,
    marginBottom: 18,
  },

  statusLabel: {
    fontSize: 12,
    color: '#92400e',
    fontWeight: 'bold',
    marginBottom: 5,
  },

  statusText: {
    fontSize: 14,
    color: '#78350f',
    fontWeight: '600',
  },

  button: {
    width: '100%',
    backgroundColor: '#16a34a',
    paddingVertical: 16,
    borderRadius: 18,
    alignItems: 'center',
    elevation: 5,
    marginBottom: 18,
  },

  buttonText: {
    color: '#ffffff',
    fontWeight: 'bold',
    fontSize: 17,
  },

  footer: {
    fontSize: 13,
    color: '#065f46',
    fontStyle: 'italic',
    textAlign: 'center',
  },

});