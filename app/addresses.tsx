import React from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import PlaceholderScreen from '../src/components/PlaceholderScreen';

export default function AddressesScreen() {
  return (
    <SafeAreaView style={{ flex: 1 }}>
      <PlaceholderScreen
        icon="location-outline"
        title="Adres yönetimi yakında"
        description="Adreslerinizi yönetmek için web sitemizi kullanabilir veya yakında gelecek güncellemeyi bekleyebilirsiniz."
      />
    </SafeAreaView>
  );
}
