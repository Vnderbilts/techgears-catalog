import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { useCart } from '../../context/CartContext';

const fmt = (n: number) => 'Rp ' + n.toLocaleString('id-ID');

export default function CartScreen() {
  const { items, updateQty, totalItems } = useCart();

  const total = items.reduce((sum, i) => sum + i.price * i.qty, 0);

  return (
    <View style={styles.root}>
      <View style={styles.header}>
        <Text style={styles.headerEyebrow}>🛒 YOUR</Text>
        <Text style={styles.headerTitle}>Cart</Text>
        <Text style={styles.headerSub}>
          {totalItems > 0 ? `${totalItems} item(s)` : 'Kosong'}
        </Text>
      </View>

      <ScrollView contentContainerStyle={styles.content}>
        {items.length === 0 ? (
          <View style={styles.emptyWrap}>
            <Text style={styles.emptyEmoji}>🛒</Text>
            <Text style={styles.emptyText}>Keranjang kamu kosong!</Text>
            <Text style={styles.emptySubText}>
              Yuk belanja di halaman Catalog
            </Text>
          </View>
        ) : (
          items.map((item) => (
            <View key={item.id} style={styles.card}>
              <View style={styles.emojiWrap}>
                <Text style={styles.emoji}>{item.emoji}</Text>
              </View>

              <View style={styles.info}>
                <Text style={styles.name}>{item.name}</Text>
                <Text style={styles.price}>{fmt(item.price)}</Text>
                <Text style={styles.subtotal}>
                  Subtotal: {fmt(item.price * item.qty)}
                </Text>
              </View>

              <View style={styles.qtyRow}>
                <TouchableOpacity
                  style={styles.qtyBtn}
                  onPress={() => updateQty(item.id, -1)}
                >
                  <Text style={styles.qtyBtnText}>−</Text>
                </TouchableOpacity>
                <Text style={styles.qty}>{item.qty}</Text>
                <TouchableOpacity
                  style={styles.qtyBtn}
                  onPress={() => updateQty(item.id, 1)}
                >
                  <Text style={styles.qtyBtnText}>+</Text>
                </TouchableOpacity>
              </View>
            </View>
          ))
        )}
      </ScrollView>

      {items.length > 0 && (
        <View style={styles.checkout}>
          <View>
            <Text style={styles.totalLabel}>Total ({totalItems} item)</Text>
            <Text style={styles.totalValue}>{fmt(total)}</Text>
          </View>
          <TouchableOpacity style={styles.checkoutBtn}>
            <Text style={styles.checkoutBtnText}>Checkout →</Text>
          </TouchableOpacity>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: '#050510' },

  header: {
    paddingTop: 52,
    paddingBottom: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#1a1a3a',
    alignItems: 'center',
    flexDirection: 'column',
  },
  headerEyebrow: { color: '#4DFFB4', fontSize: 11, fontWeight: '700', letterSpacing: 4, marginBottom: 2 },
  headerTitle:   { color: '#fff', fontSize: 36, fontWeight: '900', letterSpacing: -1 },
  headerSub:     { color: '#6B7CB0', fontSize: 12, marginTop: 4 },

  content: { padding: 16, gap: 12, paddingBottom: 32 },

  emptyWrap:    { alignItems: 'center', paddingTop: 80 },
  emptyEmoji:   { fontSize: 60, marginBottom: 16 },
  emptyText:    { color: '#fff', fontSize: 18, fontWeight: '700' },
  emptySubText: { color: '#6B7CB0', fontSize: 13, marginTop: 6 },

  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#0F1030',
    borderRadius: 14,
    padding: 14,
    borderWidth: 1,
    borderColor: '#1E2040',
    gap: 12,
  },
  emojiWrap: {
    width: 52,
    height: 52,
    backgroundColor: '#1a1a40',
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  emoji:    { fontSize: 26 },
  info:     { flex: 1 },
  name:     { color: '#E8EAF6', fontSize: 14, fontWeight: '700' },
  price:    { color: '#4DFFB4', fontSize: 13, fontWeight: '600', marginTop: 2 },
  subtotal: { color: '#6B7CB0', fontSize: 11, marginTop: 2 },

  qtyRow:    { alignItems: 'center', gap: 8 },
  qtyBtn:    {
    width: 30,
    height: 30,
    borderRadius: 8,
    backgroundColor: 'rgba(77,255,180,0.12)',
    borderWidth: 1,
    borderColor: 'rgba(77,255,180,0.3)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  qtyBtnText: { color: '#4DFFB4', fontSize: 18, fontWeight: '700', lineHeight: 22 },
  qty:        { color: '#fff', fontSize: 15, fontWeight: '700', minWidth: 24, textAlign: 'center' },

  checkout: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#0F1030',
    borderTopWidth: 1,
    borderTopColor: '#1E2040',
    padding: 20,
  },
  totalLabel:      { color: '#6B7CB0', fontSize: 12 },
  totalValue:      { color: '#fff', fontSize: 20, fontWeight: '900' },
  checkoutBtn:     { backgroundColor: '#4DFFB4', paddingHorizontal: 24, paddingVertical: 14, borderRadius: 12 },
  checkoutBtnText: { color: '#050510', fontSize: 14, fontWeight: '900' },
});