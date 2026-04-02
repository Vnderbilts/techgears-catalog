import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  useWindowDimensions,
  TouchableOpacity,
  ToastAndroid,
  Platform,
  Alert,
} from 'react-native';
import { useCart } from '../../context/CartContext';

const products = [
  { id: 1, name: 'AirPods Pro',     price: 3299000, originalPrice: 'Rp 4.199.000', emoji: '🎧', badge: true,  discount: '21% OFF', color: '#1C1C2E' },
  { id: 2, name: 'Smart Watch X',   price: 1899000, originalPrice: 'Rp 2.499.000', emoji: '⌚', badge: false, discount: '24% OFF', color: '#0A2540' },
  { id: 3, name: 'MagSafe Charger', price: 649000,  originalPrice: 'Rp 899.000',   emoji: '🔋', badge: false, discount: '28% OFF', color: '#1A1A2E' },
  { id: 4, name: 'Mechanical KB',   price: 2199000, originalPrice: 'Rp 2.799.000', emoji: '⌨️', badge: false, discount: '21% OFF', color: '#16213E' },
  { id: 5, name: 'USB-C Hub Pro',   price: 799000,  originalPrice: 'Rp 1.199.000', emoji: '🔌', badge: false, discount: '33% OFF', color: '#0F3460' },
  { id: 6, name: 'Webcam 4K Ultra', price: 1499000, originalPrice: 'Rp 2.199.000', emoji: '📷', badge: false, discount: '32% OFF', color: '#1B1B2F' },
];

const fmt = (n: number) => 'Rp ' + n.toLocaleString('id-ID');

export default function CatalogScreen() {
  const { width } = useWindowDimensions();
  const { addToCart, items } = useCart();

  const isLandscape = width > 600;
  const cols = isLandscape ? 3 : 2;
  const cardWidth = (width - 16 * 2 - 12 * (cols - 1)) / cols;

  const rows: typeof products[] = [];
  for (let i = 0; i < products.length; i += cols) {
    rows.push(products.slice(i, i + cols));
  }

  const getQtyInCart = (id: number) => {
    const item = items.find((i) => i.id === id);
    return item ? item.qty : 0;
  };

  const handleAddToCart = (product: typeof products[0]) => {
    addToCart({
      id: product.id,
      name: product.name,
      price: product.price,
      emoji: product.emoji,
    });

    if (Platform.OS === 'android') {
      ToastAndroid.show(`✓ ${product.name} ditambahkan ke cart!`, ToastAndroid.SHORT);
    } else {
      Alert.alert('Berhasil!', `${product.name} ditambahkan ke cart.`);
    }
  };

  return (
    <View style={styles.root}>
      {/* HEADER */}
      <View style={styles.header}>
        <Text style={styles.headerEyebrow}>⚡ WELCOME TO</Text>
        <Text style={styles.headerTitle}>TechGears</Text>
        <Text style={styles.headerSubtitle}>Store</Text>
        <Text style={styles.headerTagline}>Premium Tech, Unbeatable Prices</Text>
      </View>

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <Text style={styles.sectionTitle}>🔥 Featured Products</Text>
        <Text style={styles.sectionSub}>{products.length} items · Flash Sale ends tonight</Text>

        {rows.map((row, rowIdx) => (
          <View key={rowIdx} style={styles.row}>
            {row.map((product) => {
              const qtyInCart = getQtyInCart(product.id);
              return (
                <TouchableOpacity
                  key={product.id}
                  activeOpacity={0.85}
                  style={[styles.card, { width: cardWidth, backgroundColor: product.color }]}
                >
                  {/* ABSOLUTE BADGE "OFF" */}
                  {product.badge && (
                    <View style={styles.discountBadge}>
                      <Text style={styles.discountBadgeText}>OFF</Text>
                    </View>
                  )}

                  {/* Qty badge jika sudah ada di cart */}
                  {qtyInCart > 0 && (
                    <View style={styles.qtyBadge}>
                      <Text style={styles.qtyBadgeText}>{qtyInCart}</Text>
                    </View>
                  )}

                  <View style={styles.discountChip}>
                    <Text style={styles.discountChipText}>{product.discount}</Text>
                  </View>

                  <View style={styles.emojiWrap}>
                    <Text style={styles.emoji}>{product.emoji}</Text>
                  </View>

                  <Text style={styles.productName}>{product.name}</Text>
                  <Text style={styles.productOriginalPrice}>{product.originalPrice}</Text>
                  <Text style={styles.productPrice}>{fmt(product.price)}</Text>

                  <TouchableOpacity
                    style={[styles.addBtn, qtyInCart > 0 && styles.addBtnActive]}
                    onPress={() => handleAddToCart(product)}
                    activeOpacity={0.7}
                  >
                    <Text style={[styles.addBtnText, qtyInCart > 0 && styles.addBtnTextActive]}>
                      {qtyInCart > 0 ? `✓ Di Cart (${qtyInCart})` : '+ Keranjang'}
                    </Text>
                  </TouchableOpacity>
                </TouchableOpacity>
              );
            })}
          </View>
        ))}

        <View style={styles.footer}>
          <Text style={styles.footerText}>© 2025 TechGears · All rights reserved</Text>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: '#050510' },

  header: {
    backgroundColor: '#050510',
    paddingTop: 52,
    paddingBottom: 20,
    alignItems: 'center',
    flexDirection: 'column',
    borderBottomWidth: 1,
    borderBottomColor: '#1a1a3a',
  },
  headerEyebrow:  { color: '#4DFFB4', fontSize: 11, fontWeight: '700', letterSpacing: 4, marginBottom: 4 },
  headerTitle:    { color: '#FFFFFF', fontSize: 42, fontWeight: '900', letterSpacing: -1, lineHeight: 46 },
  headerSubtitle: { color: '#4DFFB4', fontSize: 28, fontWeight: '300', letterSpacing: 12, marginTop: -4 },
  headerTagline:  { color: '#6B7CB0', fontSize: 12, marginTop: 8, letterSpacing: 1 },

  scroll:        { flex: 1 },
  scrollContent: { paddingHorizontal: 16, paddingTop: 20, paddingBottom: 32 },

  sectionTitle: { color: '#FFFFFF', fontSize: 20, fontWeight: '800', marginBottom: 2 },
  sectionSub:   { color: '#6B7CB0', fontSize: 12, marginBottom: 16 },

  row:  { flexDirection: 'row', gap: 12, marginBottom: 12 },
  card: {
    borderRadius: 16,
    padding: 14,
    borderWidth: 1,
    borderColor: '#1E2040',
    overflow: 'hidden',
    position: 'relative',
  },

  /* Badge OFF — absolute pojok kanan atas */
  discountBadge: {
    position: 'absolute',
    top: 10,
    right: 10,
    backgroundColor: '#FF3B5C',
    borderRadius: 6,
    paddingHorizontal: 7,
    paddingVertical: 4,
    zIndex: 10,
    elevation: 5,
  },
  discountBadgeText: { color: '#FFF', fontSize: 10, fontWeight: '900', letterSpacing: 1 },

  /* Badge qty di cart — pojok kiri atas */
  qtyBadge: {
    position: 'absolute',
    top: 10,
    left: 10,
    backgroundColor: '#4DFFB4',
    borderRadius: 99,
    minWidth: 20,
    height: 20,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 5,
    zIndex: 10,
    elevation: 5,
  },
  qtyBadgeText: { color: '#050510', fontSize: 10, fontWeight: '900' },

  discountChip:     { alignSelf: 'flex-start', backgroundColor: 'rgba(77,255,180,0.12)', borderRadius: 99, paddingHorizontal: 8, paddingVertical: 3, marginBottom: 10 },
  discountChipText: { color: '#4DFFB4', fontSize: 10, fontWeight: '700' },

  emojiWrap: { alignItems: 'center', marginBottom: 10 },
  emoji:     { fontSize: 40 },

  productName:          { color: '#E8EAF6', fontSize: 13, fontWeight: '700', marginBottom: 4 },
  productOriginalPrice: { color: '#4A5080', fontSize: 11, textDecorationLine: 'line-through', marginBottom: 2 },
  productPrice:         { color: '#4DFFB4', fontSize: 14, fontWeight: '800', marginBottom: 12 },

  addBtn: {
    backgroundColor: 'rgba(77,255,180,0.1)',
    borderWidth: 1,
    borderColor: 'rgba(77,255,180,0.3)',
    borderRadius: 8,
    paddingVertical: 8,
    alignItems: 'center',
  },
  addBtnActive: {
    backgroundColor: 'rgba(77,255,180,0.2)',
    borderColor: '#4DFFB4',
  },
  addBtnText:       { color: '#4DFFB4', fontSize: 11, fontWeight: '700' },
  addBtnTextActive: { color: '#4DFFB4', fontSize: 11, fontWeight: '900' },

  footer:     { marginTop: 24, alignItems: 'center' },
  footerText: { color: '#2A2D4A', fontSize: 11 },
});