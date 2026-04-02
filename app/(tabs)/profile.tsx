import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';

const menuItems = [
  { icon: '📦', label: 'Pesanan Saya',  sub: '3 pesanan aktif' },
  { icon: '❤️', label: 'Wishlist',       sub: '12 produk disimpan' },
  { icon: '📍', label: 'Alamat',         sub: '2 alamat tersimpan' },
  { icon: '💳', label: 'Pembayaran',     sub: 'Kartu & e-wallet' },
  { icon: '🔔', label: 'Notifikasi',     sub: 'Aktif' },
  { icon: '⚙️', label: 'Pengaturan',    sub: 'Akun & privasi' },
];

export default function ProfileScreen() {
  return (
    <View style={styles.root}>
      <View style={styles.header}>
        <Text style={styles.headerEyebrow}>👤 MY</Text>
        <Text style={styles.headerTitle}>Profile</Text>
      </View>

      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.avatarCard}>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>TG</Text>
          </View>
          <View style={styles.avatarInfo}>
            <Text style={styles.avatarName}>Diki Simanjuntak</Text>
            <Text style={styles.avatarEmail}>dikiferdianto17@techgears.id</Text>
            <View style={styles.memberBadge}>
              <Text style={styles.memberBadgeText}>⭐ Premium Member</Text>
            </View>
          </View>
        </View>

        <View style={styles.statsRow}>
          {[{ value: '24', label: 'Pesanan' }, { value: '12', label: 'Wishlist' }, { value: '4.9', label: 'Rating' }].map((s, i) => (
            <View key={i} style={styles.statBox}>
              <Text style={styles.statValue}>{s.value}</Text>
              <Text style={styles.statLabel}>{s.label}</Text>
            </View>
          ))}
        </View>

        <Text style={styles.sectionTitle}>MENU</Text>

        {menuItems.map((item, i) => (
          <TouchableOpacity key={i} style={styles.menuItem} activeOpacity={0.7}>
            <View style={styles.menuIcon}>
              <Text style={styles.menuIconText}>{item.icon}</Text>
            </View>
            <View style={styles.menuInfo}>
              <Text style={styles.menuLabel}>{item.label}</Text>
              <Text style={styles.menuSub}>{item.sub}</Text>
            </View>
            <Text style={styles.menuArrow}>›</Text>
          </TouchableOpacity>
        ))}

        <TouchableOpacity style={styles.logoutBtn}>
          <Text style={styles.logoutText}>🚪 Keluar</Text>
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: '#050510' },
  header: { paddingTop: 52, paddingBottom: 20, borderBottomWidth: 1, borderBottomColor: '#1a1a3a', alignItems: 'center', flexDirection: 'column' },
  headerEyebrow: { color: '#4DFFB4', fontSize: 11, fontWeight: '700', letterSpacing: 4, marginBottom: 2 },
  headerTitle: { color: '#fff', fontSize: 36, fontWeight: '900', letterSpacing: -1 },
  content: { padding: 16, gap: 12, paddingBottom: 40 },
  avatarCard: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#0F1030', borderRadius: 16, padding: 16, borderWidth: 1, borderColor: '#1E2040', gap: 14 },
  avatar: { width: 64, height: 64, borderRadius: 32, backgroundColor: '#4DFFB4', alignItems: 'center', justifyContent: 'center' },
  avatarText: { color: '#050510', fontSize: 22, fontWeight: '900' },
  avatarInfo: { flex: 1 },
  avatarName: { color: '#fff', fontSize: 17, fontWeight: '800' },
  avatarEmail: { color: '#6B7CB0', fontSize: 12, marginTop: 2 },
  memberBadge: { alignSelf: 'flex-start', marginTop: 6, backgroundColor: 'rgba(77,255,180,0.1)', borderRadius: 99, paddingHorizontal: 10, paddingVertical: 3, borderWidth: 1, borderColor: 'rgba(77,255,180,0.2)' },
  memberBadgeText: { color: '#4DFFB4', fontSize: 10, fontWeight: '700' },
  statsRow: { flexDirection: 'row', gap: 10 },
  statBox: { flex: 1, backgroundColor: '#0F1030', borderRadius: 12, padding: 14, alignItems: 'center', borderWidth: 1, borderColor: '#1E2040' },
  statValue: { color: '#4DFFB4', fontSize: 22, fontWeight: '900' },
  statLabel: { color: '#6B7CB0', fontSize: 11, marginTop: 2 },
  sectionTitle: { color: '#6B7CB0', fontSize: 12, fontWeight: '700', letterSpacing: 2, marginTop: 4 },
  menuItem: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#0F1030', borderRadius: 12, padding: 14, borderWidth: 1, borderColor: '#1E2040', gap: 12 },
  menuIcon: { width: 40, height: 40, backgroundColor: '#1a1a40', borderRadius: 10, alignItems: 'center', justifyContent: 'center' },
  menuIconText: { fontSize: 20 },
  menuInfo: { flex: 1 },
  menuLabel: { color: '#E8EAF6', fontSize: 14, fontWeight: '700' },
  menuSub: { color: '#6B7CB0', fontSize: 12, marginTop: 2 },
  menuArrow: { color: '#4A5080', fontSize: 22, fontWeight: '300' },
  logoutBtn: { marginTop: 8, backgroundColor: 'rgba(255,59,92,0.08)', borderRadius: 12, padding: 16, alignItems: 'center', borderWidth: 1, borderColor: 'rgba(255,59,92,0.2)' },
  logoutText: { color: '#FF3B5C', fontSize: 14, fontWeight: '700' },
});