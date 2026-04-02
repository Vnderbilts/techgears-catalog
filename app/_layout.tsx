import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { CartProvider } from '../context/CartContext';

export default function RootLayout() {
  return (
    <CartProvider>
      <StatusBar style="light" backgroundColor="#050510" />
      <Stack screenOptions={{ headerShown: false }} />
    </CartProvider>
  );
}