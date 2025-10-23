import React from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import PlaceholderScreen from '../src/components/PlaceholderScreen';

export default function NotificationsScreen() {
  return (
    <SafeAreaView style={{ flex: 1 }}>
      <PlaceholderScreen
        icon="notifications-outline"
        title="Henüz bildirim yok"
        description="Yeni kampanyalar ve duyurular burada görünecek."
      />
    </SafeAreaView>
  );
}
