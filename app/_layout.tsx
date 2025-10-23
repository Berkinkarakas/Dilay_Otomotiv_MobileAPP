import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import FlashMessage from 'react-native-flash-message';
import { AuthProvider } from '../src/contexts/AuthContext';
import { CartProvider } from '../src/contexts/CartContext';

export default function RootLayout() {
  return (
    <SafeAreaProvider>
      <AuthProvider>
        <CartProvider>
          <Stack
            screenOptions={{
              headerShown: false,
              contentStyle: { backgroundColor: '#ffffff' },
            }}
          >
            <Stack.Screen name="index" />
            <Stack.Screen name="(tabs)" />
            <Stack.Screen name="auth" />
            <Stack.Screen name="product" />
            <Stack.Screen name="products" />
            <Stack.Screen name="categories" />
            <Stack.Screen name="search" />
            <Stack.Screen name="notifications" />
            <Stack.Screen name="tow-truck" />
            <Stack.Screen name="contact" />
            <Stack.Screen name="orders" />
            <Stack.Screen name="favorites" />
            <Stack.Screen name="addresses" />
            <Stack.Screen name="settings" />
            <Stack.Screen name="help" />
            <Stack.Screen name="about" />
            <Stack.Screen name="checkout" />
            <Stack.Screen name="profile" />
          </Stack>
          <FlashMessage position="top" />
          <StatusBar style="dark" backgroundColor="#ffffff" />
        </CartProvider>
      </AuthProvider>
    </SafeAreaProvider>
  );
}