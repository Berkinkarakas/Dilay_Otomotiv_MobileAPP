import React from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import PlaceholderScreen from '../src/components/PlaceholderScreen';

export default function CheckoutScreen() {
  return (
    <SafeAreaView style={{ flex: 1 }}>
      <PlaceholderScreen
        icon="card-outline"
        title="Mobil ödeme çok yakında"
        description="Siparişinizi tamamlamak için şu anda web sitemiz üzerinden ödeme yapabilirsiniz."
      />
    </SafeAreaView>
  );
}
