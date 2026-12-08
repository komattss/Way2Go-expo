import React, { useMemo, useState } from 'react';
import { Image, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { roomById } from '../data';
import { useApp } from '../state';
import { DestinationRow } from '../shared';
import { BackHeader, Button, Chip, EmptyState, HomeIndicator, Icon, InfoBanner, Screen, TabBar, Toggle, textStyles } from '../ui';
import { colors, fonts, radius } from '../theme';

export function ActivityScreen() {
  const { history, saved, tab, setTab, navigate, setDestination, showToast } = useApp();
  const [mode, setMode] = useState<'riwayat' | 'disimpan'>('riwayat');

  const groups = useMemo(() => {
    const map = new Map<string, typeof history>();
    history.forEach((entry) => {
      map.set(entry.day, [...(map.get(entry.day) ?? []), entry]);
    });
    return [...map.entries()];
  }, [history]);

  const savedRooms = saved.map((id) => roomById(id)).filter(Boolean);

  return (
    <Screen>
      <View style={styles.header}>
        <View style={{ flex: 1, gap: 3 }}>
          <Text style={styles.pageTitle}>Aktivitas</Text>
          <Text style={styles.pageSub}>Riwayat dan lokasi yang kamu simpan.</Text>
        </View>
        <Pressable
          style={styles.headerBtn}
          accessibilityRole="button"
          accessibilityLabel="Hapus riwayat"
          onPress={() => showToast('Riwayat disimpan di perangkat ini')}
        >
          <Icon name="trash-2" size={17} color={colors.textSecondary} />
        </Pressable>
      </View>

      <View style={{ flex: 1, paddingHorizontal: 20, paddingTop: 10, gap: 12 }}>
        <View style={styles.tabs}>
          {[
            { key: 'riwayat' as const, label: 'Riwayat' },
            { key: 'disimpan' as const, label: 'Disimpan' },
          ].map((t) => {
            const on = mode === t.key;
            return (
              <Pressable
                key={t.key}
                onPress={() => setMode(t.key)}
                accessibilityRole="tab"
                accessibilityState={{ selected: on }}
                style={[styles.tab, on && styles.tabOn]}
              >
                <Text style={[styles.tabText, on && { color: colors.text, fontFamily: fonts.bold }]}>{t.label}</Text>
              </Pressable>
            );
          })}
        </View>

        {mode === 'riwayat' ? (
          history.length === 0 ? (
            <EmptyState
              icon="history"
              title="Belum ada aktivitas"
              body="Setelah kamu menyelesaikan perjalanan pertama, riwayatnya akan muncul di sini."
            >
              <Button label="Mulai jelajahi" icon="compass" variant="secondary" onPress={() => setTab('jelajahi')} full={false} style={{ paddingHorizontal: 24, height: 46 }} />
            </EmptyState>
          ) : (
            <ScrollView style={{ flex: 1 }} showsVerticalScrollIndicator={false} contentContainerStyle={{ gap: 12, flexGrow: 1 }}>
              {groups.map(([day, entries]) => (
                <View key={day} style={{ gap: 8 }}>
                  <Text style={styles.groupLabel}>{day.toUpperCase()}</Text>
                  {entries.map((entry) => {
                    const room = roomById(entry.roomId);
                    if (!room) return null;
                    return (
                      <Pressable
                        key={`${entry.roomId}-${entry.time}`}
                        style={styles.historyRow}
                        accessibilityRole="button"
                        accessibilityLabel={`${room.name}, ${entry.time}`}
                        onPress={() => {
                          setDestination(room.id);
                          navigate('details');
                        }}
                      >
                        <View style={[styles.historyIcon, { backgroundColor: room.tint }]}>
                          <Icon name={room.icon} size={18} color={room.ink} />
                        </View>
                        <View style={{ flex: 1, gap: 2 }}>
                          <Text style={styles.historyTitle}>{room.name}</Text>
                          <Text style={styles.historyMeta}>{entry.time}</Text>
                        </View>
                        <Pressable
                          onPress={() => {
                            setDestination(room.id);
                            navigate('start');
                          }}
                          accessibilityRole="button"
                          accessibilityLabel={`Ulangi navigasi ke ${room.name}`}
                          style={styles.repeat}
                        >
                          <Icon name="rotate-ccw" size={12} color={colors.primary700} />
                          <Text style={styles.repeatText}>Ulangi</Text>
                        </Pressable>
                      </Pressable>
                    );
                  })}
                </View>
              ))}
              <View style={{ flex: 1 }} />
              <Text style={styles.footer}>Riwayat disimpan di perangkat ini saja.</Text>
            </ScrollView>
          )
        ) : savedRooms.length === 0 ? (
          <EmptyState icon="bookmark" title="Belum ada lokasi disimpan" body="Simpan lokasi dari halaman detail agar mudah dibuka lagi.">
            <Button label="Jelajahi lokasi" variant="secondary" full={false} style={{ paddingHorizontal: 24, height: 46 }} onPress={() => setTab('jelajahi')} />
          </EmptyState>
        ) : (
          <ScrollView style={{ flex: 1 }} showsVerticalScrollIndicator={false} contentContainerStyle={{ gap: 8 }}>
            {savedRooms.map((room) => (
              <DestinationRow
                key={room!.id}
                room={room!}
                onPress={() => {
                  setDestination(room!.id);
                  navigate('details');
                }}
              />
            ))}
          </ScrollView>
        )}
      </View>
      <TabBar active={tab} onChange={setTab} />
      <HomeIndicator />
    </Screen>
  );
}

export function ProfileScreen() {
  const { tab, setTab, navigate, history, saved, showToast, prefs } = useApp();
  const menus = [
    { label: 'Preferensi aksesibilitas', sub: 'Atur teks, kontras, dan rute', icon: 'accessibility' as const, onPress: () => navigate('a11y') },
    { label: 'Lokasi disimpan', sub: `${saved.length} lokasi tersimpan`, icon: 'bookmark' as const, onPress: () => setTab('aktivitas') },
    { label: 'Riwayat aktivitas', sub: `${history.length} perjalanan selesai`, icon: 'history' as const, onPress: () => setTab('aktivitas') },
    { label: 'SONA · panduan suara', sub: 'Eksperimental · opsional', icon: 'volume-2' as const, onPress: () => navigate('a11y') },
    { label: 'Tentang Way2Go', sub: 'Versi 1.0.0 · MVP', icon: 'info' as const, onPress: () => showToast('Way2Go · Pradita University') },
    { label: 'Bantuan & masukan', sub: 'Kirim laporan atau saran', icon: 'send' as const, onPress: () => showToast('Terima kasih atas masukannya') },
  ];

  return (
    <Screen>
      <View style={styles.header}>
        <View style={{ flex: 1, gap: 3 }}>
          <Text style={styles.pageTitle}>Profil</Text>
          <Text style={styles.pageSub}>Preferensi dan pengaturan akun.</Text>
        </View>
        <Pressable style={styles.headerBtn} accessibilityRole="button" accessibilityLabel="Pengaturan" onPress={() => navigate('a11y')}>
          <Icon name="settings" size={18} color={colors.textSecondary} />
        </Pressable>
      </View>

      <View style={{ flex: 1, paddingHorizontal: 20, paddingTop: 12, gap: 12 }}>
        <View style={styles.profileCard}>
          <View style={styles.profileGlow} />
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>RP</Text>
          </View>
          <View style={{ flex: 1, gap: 2 }}>
            <Text style={styles.profileName}>Raka Pratama</Text>
            <Text style={styles.profileMeta}>NIM 202310055 · Teknologi Informasi</Text>
          </View>
          <Pressable style={styles.editBtn} accessibilityRole="button" accessibilityLabel="Ubah profil">
            <Icon name="user" size={16} color="#FFFFFF" />
          </Pressable>
        </View>

        <View style={{ flexDirection: 'row', gap: 10 }}>
          {[
            [String(history.length), 'Kunjungan'],
            [String(saved.length), 'Disimpan'],
            ['3', 'Panduan'],
          ].map(([value, label]) => (
            <View key={label} style={styles.statCard}>
              <Text style={styles.statValue}>{value}</Text>
              <Text style={styles.statLabel}>{label}</Text>
            </View>
          ))}
        </View>

        <View style={styles.menu}>
          {menus.map((item, i) => (
            <Pressable
              key={item.label}
              onPress={item.onPress}
              accessibilityRole="button"
              accessibilityLabel={item.label}
              style={[styles.menuRow, i < menus.length - 1 && styles.menuRowBorder]}
            >
              <View style={styles.menuIcon}>
                <Icon name={item.icon} size={16} color={colors.textSecondary} />
              </View>
              <View style={{ flex: 1, gap: 1 }}>
                <Text style={styles.menuTitle}>{item.label}</Text>
                <Text style={styles.menuSub}>{item.sub}</Text>
              </View>
              {item.label === 'Preferensi aksesibilitas' && prefs.stepFree ? <Chip label="Tanpa tangga" selected size="sm" /> : null}
              <Icon name="chevron-right" size={16} color={colors.textTertiary} />
            </Pressable>
          ))}
        </View>
        <View style={{ flex: 1 }} />
        <Text style={styles.footer}>Way2Go · Pradita University · Prototype MVP</Text>
      </View>
      <TabBar active={tab} onChange={setTab} />
      <HomeIndicator />
    </Screen>
  );
}

export function AccessibilityScreen() {
  const { back, prefs, togglePref, showToast } = useApp();
  const items = [
    { key: 'bigText' as const, title: 'Teks lebih besar', desc: 'Perbesar ukuran teks antarmuka.', icon: 'type' as const },
    { key: 'highContrast' as const, title: 'Kontras tinggi', desc: 'Tingkatkan kontras teks dan ikon.', icon: 'contrast' as const },
    { key: 'stepFree' as const, title: 'Rute tanpa tangga', desc: 'Prioritaskan lift dan jalur datar.', icon: 'accessibility' as const },
  ];

  return (
    <Screen>
      <BackHeader title="Aksesibilitas" onBack={back} />
      <View style={{ flex: 1, paddingHorizontal: 20, paddingTop: 6, gap: 12 }}>
        <View style={styles.sonaCard}>
          <Image source={require('../../assets/sona-icon.png')} style={styles.sonaImage} resizeMode="contain" />
          <View style={{ flex: 1, gap: 1 }}>
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
              <Text style={styles.sonaTitle}>SONA</Text>
              <View style={styles.sonaBadge}>
                <Text style={styles.sonaBadgeText}>Opsional</Text>
              </View>
            </View>
            <Text style={styles.sonaSub}>Panduan suara · eksperimental</Text>
          </View>
          <Toggle value={prefs.voice} onValueChange={() => togglePref('voice')} accessibilityLabel="Panduan suara SONA" />
        </View>
        <Text style={textStyles.body}>
          Sesuaikan tampilan dan rute agar Way2Go nyaman digunakan sesuai kebutuhanmu.
        </Text>
        <View style={styles.prefList}>
          {items.map((item, i) => {
            const on = prefs[item.key];
            return (
              <View key={item.key} style={[styles.prefRow, i < items.length - 1 && styles.menuRowBorder]}>
                <View style={[styles.prefIcon, { backgroundColor: on ? colors.primary100 : colors.bg }]}>
                  <Icon name={item.icon} size={18} color={on ? colors.primary700 : colors.textSecondary} />
                </View>
                <View style={{ flex: 1, gap: 2 }}>
                  <Text style={styles.menuTitle}>{item.title}</Text>
                  <Text style={styles.menuSub}>{item.desc}</Text>
                </View>
                <Toggle value={on} onValueChange={() => togglePref(item.key)} accessibilityLabel={item.title} />
              </View>
            );
          })}
        </View>
        <InfoBanner tone="warning" icon="info">
          Rute tanpa tangga hanya ditampilkan jika data denah memastikan jalur tersebut dapat dilalui.
        </InfoBanner>
        <View style={styles.preview}>
          <Text style={styles.previewLabel}>PRATINJAU TEKS</Text>
          <Text style={[styles.previewTitle, prefs.bigText && { fontSize: 24 }]}>Instruksi navigasi</Text>
          <Text style={[styles.previewBody, prefs.bigText && { fontSize: 15, lineHeight: 22 }]}>
            Belok kanan di persimpangan koridor utama, lalu gunakan lift menuju Lantai 2.
          </Text>
        </View>
        <View style={{ flex: 1 }} />
        <Button
          label="Simpan Preferensi"
          icon="check"
          onPress={() => {
            back();
            showToast('Preferensi disimpan');
          }}
        />
      </View>
      <HomeIndicator />
    </Screen>
  );
}

const styles = StyleSheet.create({
  header: { flexDirection: 'row', alignItems: 'flex-start', gap: 12, paddingHorizontal: 20, paddingTop: 4 },
  pageTitle: { fontFamily: fonts.display, fontSize: 26, letterSpacing: -0.4, color: colors.text },
  pageSub: { fontFamily: fonts.body, fontSize: 11.5, color: colors.textSecondary },
  headerBtn: {
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
  tabs: { flexDirection: 'row', height: 40, borderRadius: 12, backgroundColor: '#E9EDF5', padding: 3, gap: 3 },
  tab: { flex: 1, height: 34, borderRadius: 9, alignItems: 'center', justifyContent: 'center' },
  tabOn: { backgroundColor: colors.surface },
  tabText: { fontFamily: fonts.medium, fontSize: 11.5, color: colors.textSecondary },
  groupLabel: { fontFamily: fonts.bold, fontSize: 9.5, letterSpacing: 1, color: colors.textTertiary },
  historyRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 11,
    padding: 12,
    borderRadius: 14,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
  },
  historyIcon: { width: 38, height: 38, borderRadius: 11, alignItems: 'center', justifyContent: 'center' },
  historyTitle: { fontFamily: fonts.semibold, fontSize: 12.5, color: colors.text },
  historyMeta: { fontFamily: fonts.body, fontSize: 10, color: colors.textSecondary },
  repeat: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    height: 30,
    paddingHorizontal: 10,
    borderRadius: 999,
    backgroundColor: colors.bg,
  },
  repeatText: { fontFamily: fonts.semibold, fontSize: 9.5, color: colors.primary700 },
  footer: { fontFamily: fonts.body, fontSize: 9.5, color: colors.textTertiary, textAlign: 'center' },

  profileCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    padding: 16,
    borderRadius: 18,
    backgroundColor: colors.primary900,
    overflow: 'hidden',
  },
  profileGlow: { position: 'absolute', width: 200, height: 200, borderRadius: 100, backgroundColor: 'rgba(53,184,201,0.16)', right: -50, top: -70 },
  avatar: { width: 58, height: 58, borderRadius: 29, backgroundColor: '#FFFFFF', alignItems: 'center', justifyContent: 'center' },
  avatarText: { fontFamily: fonts.display, fontSize: 19, color: colors.primary900 },
  profileName: { fontFamily: fonts.heading, fontSize: 17, color: '#FFFFFF' },
  profileMeta: { fontFamily: fonts.body, fontSize: 10, color: '#C3D0E8' },
  editBtn: { width: 32, height: 32, borderRadius: 10, backgroundColor: 'rgba(255,255,255,0.12)', alignItems: 'center', justifyContent: 'center' },
  statCard: {
    flex: 1,
    alignItems: 'center',
    gap: 2,
    padding: 11,
    borderRadius: 14,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
  },
  statValue: { fontFamily: fonts.display, fontSize: 17, color: colors.primary700 },
  statLabel: { fontFamily: fonts.body, fontSize: 9.5, color: colors.textSecondary },
  menu: {
    borderRadius: radius.lg,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    paddingHorizontal: 14,
  },
  menuRow: { flexDirection: 'row', alignItems: 'center', gap: 11, paddingVertical: 11 },
  menuRowBorder: { borderBottomWidth: 1, borderBottomColor: colors.divider },
  menuIcon: { width: 34, height: 34, borderRadius: 10, backgroundColor: colors.bg, alignItems: 'center', justifyContent: 'center' },
  menuTitle: { fontFamily: fonts.semibold, fontSize: 12, color: colors.text },
  menuSub: { fontFamily: fonts.body, fontSize: 9.5, color: colors.textTertiary },
  prefList: {
    borderRadius: radius.lg,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    paddingHorizontal: 14,
  },
  prefRow: { flexDirection: 'row', alignItems: 'center', gap: 10, paddingVertical: 12 },
  prefIcon: { width: 36, height: 36, borderRadius: 11, alignItems: 'center', justifyContent: 'center' },
  preview: {
    gap: 6,
    padding: 14,
    borderRadius: radius.lg,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
  },
  previewLabel: { fontFamily: fonts.bold, fontSize: 9, letterSpacing: 1, color: colors.textTertiary },
  previewTitle: { fontFamily: fonts.heading, fontSize: 19, color: colors.text },
  previewBody: { fontFamily: fonts.body, fontSize: 12.5, lineHeight: 19, color: colors.textSecondary },
  sonaCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    padding: 12,
    borderRadius: 16,
    backgroundColor: colors.primary900,
    overflow: 'hidden',
  },
  sonaImage: { width: 56, height: 56 },
  sonaTitle: { fontFamily: fonts.display, fontSize: 18, color: '#FFFFFF', letterSpacing: -0.3 },
  sonaSub: { fontFamily: fonts.body, fontSize: 10.5, color: '#C3D0E8' },
  sonaBadge: { height: 18, paddingHorizontal: 7, borderRadius: 999, backgroundColor: 'rgba(255,255,255,0.12)', alignItems: 'center', justifyContent: 'center' },
  sonaBadgeText: { fontFamily: fonts.semibold, fontSize: 8.5, color: '#C3D0E8' },
});
