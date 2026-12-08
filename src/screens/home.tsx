import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { roomById } from '../data';
import { useApp } from '../state';
import { DestinationRow } from '../shared';
import { HomeIndicator, Icon, Screen, TabBar } from '../ui';
import { colors, fonts, radius, shadow } from '../theme';

export function HomeScreen() {
  const { navigate, setTab, tab, setDestination, history } = useApp();
  const recent = history.length
    ? history.slice(0, 4)
    : [
        { roomId: 'r201', time: '09:47 · Lantai 2', day: 'Hari ini' as const },
        { roomId: 'lab3', time: '08:12 · Lantai 3', day: 'Hari ini' as const },
        { roomId: 'admin', time: '14:20 · Lantai 1', day: 'Kemarin' as const },
        { roomId: 'lib', time: '10:05 · Lantai 1', day: 'Kemarin' as const },
      ];

  const openRoom = (id: string) => {
    setDestination(id);
    navigate('details');
  };

  return (
    <Screen>
      <View style={styles.body}>
        <View style={styles.greetingRow}>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>RP</Text>
          </View>
          <View style={{ flex: 1 }}>
            <Text style={styles.greeting}>Halo, selamat datang!</Text>
            <Text style={styles.name}>Raka Pratama</Text>
          </View>
          <Pressable style={styles.bell} accessibilityRole="button" accessibilityLabel="Notifikasi">
            <Icon name="bell" size={19} color={colors.text} />
            <View style={styles.bellDot} />
          </Pressable>
        </View>

        <View style={styles.searchHero}>
          <Pressable
            style={styles.searchMain}
            onPress={() => navigate('search')}
            accessibilityRole="button"
            accessibilityLabel="Cari tujuan di kampus"
          >
            <Icon name="search" size={20} color={colors.primary700} />
            <View style={{ flex: 1, gap: 0 }}>
              <Text style={styles.searchTitle}>Mau ke mana hari ini?</Text>
              <Text style={styles.searchHint}>Ruang kelas, lab, layanan</Text>
            </View>
          </Pressable>
          <View style={styles.searchDivider} />
          <Pressable
            onPress={() => setTab('peta')}
            accessibilityRole="button"
            accessibilityLabel="Buka peta kampus"
            hitSlop={10}
            style={styles.mapShortcut}
          >
            <Icon name="map" size={20} color={colors.primary700} />
          </Pressable>
        </View>

        <View style={styles.categorySection}>
          <Text style={styles.sectionLabel}>Kategori</Text>
          <View style={styles.categoryRow}>
            {[
              { label: 'Kelas', icon: 'door-open' as const, tint: colors.primary100, ink: colors.primary700 },
              { label: 'Lab', icon: 'flask-conical' as const, tint: colors.accent50, ink: '#1F8C9B' },
              { label: 'Layanan', icon: 'briefcase' as const, tint: colors.warning50, ink: colors.warning },
              { label: 'Fasilitas', icon: 'coffee' as const, tint: colors.success50, ink: colors.success },
            ].map((cat) => (
              <Pressable
                key={cat.label}
                onPress={() => navigate('search')}
                accessibilityRole="button"
                accessibilityLabel={`Kategori ${cat.label}`}
                style={styles.category}
              >
                <View style={[styles.categoryIcon, { backgroundColor: cat.tint }]}>
                  <Icon name={cat.icon} size={21} color={cat.ink} />
                </View>
                <Text style={styles.categoryLabel}>{cat.label}</Text>
              </Pressable>
            ))}
          </View>
        </View>

        <View style={styles.recentSection}>
          <View style={styles.recentHeader}>
            <Text style={styles.sectionTitle}>Terakhir dikunjungi</Text>
            <Pressable onPress={() => setTab('aktivitas')} accessibilityRole="button">
              <Text style={styles.link}>Riwayat</Text>
            </Pressable>
          </View>
          <View style={{ gap: 8 }}>
            {recent.map((entry) => {
              const room = roomById(entry.roomId);
              if (!room) return null;
              return (
                <DestinationRow
                  key={`${entry.roomId}-${entry.time}`}
                  room={room}
                  subtitle={entry.time}
                  onPress={() => openRoom(room.id)}
                />
              );
            })}
          </View>
          <Text style={styles.footnote}>Riwayat hanya tersimpan di perangkat ini.</Text>
        </View>
        <View style={{ flex: 1 }} />
      </View>
      <TabBar active={tab} onChange={setTab} />
      <HomeIndicator />
    </Screen>
  );
}

const styles = StyleSheet.create({
  body: { flex: 1, paddingHorizontal: 20, paddingTop: 6, paddingBottom: 8, gap: 18 },
  greetingRow: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  avatar: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: colors.primary700,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: { fontFamily: fonts.bold, fontSize: 14, color: '#FFFFFF' },
  greeting: { fontFamily: fonts.body, fontSize: 12, color: colors.textSecondary },
  name: { fontFamily: fonts.heading, fontSize: 18, color: colors.text },
  bell: {
    width: 44,
    height: 44,
    borderRadius: 14,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
  bellDot: { position: 'absolute', top: 12, right: 12, width: 7, height: 7, borderRadius: 4, backgroundColor: colors.error },
  searchHero: {
    height: 60,
    borderRadius: 18,
    borderWidth: 1.5,
    borderColor: colors.primary700,
    backgroundColor: colors.surface,
    paddingHorizontal: 16,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    ...shadow.card,
  },
  searchMain: { flex: 1, flexDirection: 'row', alignItems: 'center', gap: 12 },
  mapShortcut: { paddingLeft: 12, paddingVertical: 8 },
  searchTitle: { fontFamily: fonts.semibold, fontSize: 14, color: colors.text },
  searchHint: { fontFamily: fonts.body, fontSize: 11, color: colors.textSecondary },
  searchDivider: { width: 1, height: 26, backgroundColor: colors.border },
  categorySection: { gap: 10 },
  sectionLabel: { fontFamily: fonts.semibold, fontSize: 12, color: colors.textSecondary },
  categoryRow: { flexDirection: 'row', justifyContent: 'space-between' },
  category: { alignItems: 'center', gap: 6, width: 76 },
  categoryIcon: { width: 48, height: 44, borderRadius: 14, alignItems: 'center', justifyContent: 'center' },
  categoryLabel: { fontFamily: fonts.body, fontSize: 11, color: colors.textSecondary },
  recentSection: { gap: 10 },
  recentHeader: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  sectionTitle: { fontFamily: fonts.heading, fontSize: 16, color: colors.text },
  link: { fontFamily: fonts.semibold, fontSize: 11, color: colors.primary700 },
  footnote: { fontFamily: fonts.body, fontSize: 11, color: colors.textSecondary },
});
