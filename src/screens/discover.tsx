import React, { useMemo, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { CATEGORY_CARDS, ROOMS, roomById, searchRooms } from '../data';
import { useApp } from '../state';
import { CategoryTile, DestinationRow, StatPill } from '../shared';
import { BackHeader, Button, Chip, EmptyState, HomeIndicator, Icon, InfoBanner, Screen, SearchBar, SectionHeader, TabBar } from '../ui';
import { colors, fonts, radius, shadow } from '../theme';
import { FloorPlan } from '../floorplan';

export function SearchScreen() {
  const { back, navigate, setDestination } = useApp();
  const [query, setQuery] = useState('ruang');
  const [filter, setFilter] = useState('Semua');
  const results = useMemo(() => {
    const list = searchRooms(query);
    if (filter === 'Semua') return list;
    if (filter === 'Fasilitas') return list.filter((r) => r.category === 'Fasilitas');
    return list.filter((r) => r.category.toLowerCase().startsWith(filter.toLowerCase()));
  }, [query, filter]);

  const floors = useMemo(() => {
    const map = new Map<number, typeof results>();
    results.forEach((r) => {
      map.set(r.floor, [...(map.get(r.floor) ?? []), r]);
    });
    return [...map.entries()].sort((a, b) => a[0] - b[0]);
  }, [results]);

  return (
    <Screen>
      <View style={styles.searchTop}>
        <Pressable onPress={back} accessibilityRole="button" accessibilityLabel="Kembali" style={styles.backBtn}>
          <Icon name="arrow-left" size={19} color={colors.text} />
        </Pressable>
        <View style={{ flex: 1 }}>
          <SearchBar
            value={query}
            onChangeText={setQuery}
            onClear={() => setQuery('')}
            editable
            autoFocus
            compact
            placeholder="Cari ruangan atau fasilitas"
          />
        </View>
      </View>
      <View style={styles.filters}>
        {['Semua', 'Kelas', 'Lab', 'Layanan', 'Fasilitas'].map((f) => (
          <Chip key={f} label={f} selected={filter === f} onPress={() => setFilter(f)} size="sm" />
        ))}
      </View>
      <ScrollView style={{ flex: 1 }} contentContainerStyle={{ paddingHorizontal: 16, paddingBottom: 16, gap: 10 }} showsVerticalScrollIndicator={false}>
        {results.length === 0 ? (
          <EmptyState
            icon="search"
            title="Tidak ada lokasi yang ditemukan"
            body="Periksa ejaan kata kunci, atau coba kategori lain di bawah ini."
          >
            <View style={{ flexDirection: 'row', gap: 8, marginTop: 4 }}>
              {['Toilet', 'Lift', 'Ruang 201'].map((s) => (
                <Chip key={s} label={s} onPress={() => setQuery(s)} />
              ))}
            </View>
          </EmptyState>
        ) : (
          <>
            <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
              <Text style={styles.resultCount}>{results.length} lokasi ditemukan</Text>
              <Text style={styles.sort}>Urut: Lantai</Text>
            </View>
            {floors.map(([floor, rooms]) => (
              <View key={floor} style={{ gap: 8 }}>
                <Text style={styles.groupLabel}>LANTAI {floor}</Text>
                {rooms.map((room) => (
                  <DestinationRow
                    key={room.id}
                    room={room}
                    onPress={() => {
                      setDestination(room.id);
                      navigate('details');
                    }}
                  />
                ))}
              </View>
            ))}
          </>
        )}
      </ScrollView>
      <HomeIndicator />
    </Screen>
  );
}

export function ExploreScreen() {
  const { navigate, setDestination, setTab, tab } = useApp();
  return (
    <Screen>
      <View style={styles.exploreBody}>
        <View style={{ gap: 3 }}>
          <Text style={styles.exploreTitle}>Jelajahi Kampus</Text>
          <Text style={{ fontFamily: fonts.body, fontSize: 11.5, color: colors.textSecondary }}>
            Gedung Utama · 3 lantai · 42 lokasi
          </Text>
        </View>
        <SearchBar placeholder="Cari ruangan atau fasilitas" onPress={() => navigate('search')} compact />
        <SectionHeader title="Kategori" action="42 lokasi" />
        <View style={{ gap: 10 }}>
          {[0, 1].map((rowIdx) => (
            <View key={rowIdx} style={{ flexDirection: 'row', gap: 10 }}>
              {CATEGORY_CARDS.slice(rowIdx * 2, rowIdx * 2 + 2).map((cat) => (
                <CategoryTile
                  key={cat.label}
                  label={cat.label}
                  icon={cat.icon}
                  tint={cat.tint}
                  ink={cat.ink}
                  count={cat.count}
                  onPress={() => navigate('search')}
                />
              ))}
            </View>
          ))}
        </View>
        <SectionHeader title="Sering dicari" action="Lihat semua" onAction={() => navigate('search')} />
        <ScrollView style={{ flex: 1 }} showsVerticalScrollIndicator={false} contentContainerStyle={{ gap: 8 }}>
          {['lib', 'admin', 'canteen', 'lab3'].map((id) => {
            const room = roomById(id);
            if (!room) return null;
            return (
              <DestinationRow
                key={id}
                room={room}
                compact
                onPress={() => {
                  setDestination(id);
                  navigate('details');
                }}
              />
            );
          })}
        </ScrollView>
      </View>
      <TabBar active={tab} onChange={setTab} />
      <HomeIndicator />
    </Screen>
  );
}

export function DetailsScreen() {
  const { back, navigate, destination, saved, toggleSaved } = useApp();
  const isSaved = saved.includes(destination.id);

  return (
    <Screen>
      <View style={styles.planWrap}>
        <FloorPlan floor={destination.floor} height={250} />
        <View style={styles.planOverlay}>
          <Pressable onPress={back} accessibilityRole="button" accessibilityLabel="Kembali" style={styles.overlayBtn}>
            <Icon name="arrow-left" size={19} color={colors.text} />
          </Pressable>
          <Pressable
            onPress={() => toggleSaved(destination.id)}
            accessibilityRole="button"
            accessibilityLabel={isSaved ? 'Hapus simpanan' : 'Simpan lokasi'}
            style={styles.overlayBtn}
          >
            <Icon name="bookmark" size={19} color={isSaved ? colors.primary700 : colors.text} />
          </Pressable>
        </View>
        <View style={styles.floorBadge}>
          <Icon name="layers" size={12} color={colors.primary700} />
          <Text style={styles.floorBadgeText}>Lantai {destination.floor} · sayap {destination.wing.split(' ')[1]?.toLowerCase() ?? 'timur'}</Text>
        </View>
      </View>

      <View style={styles.detailSheet}>
        <ScrollView contentContainerStyle={{ gap: 14, paddingBottom: 8 }} showsVerticalScrollIndicator={false}>
          <View style={{ gap: 4 }}>
            <Text style={styles.detailTitle}>{destination.name}</Text>
            <View style={styles.detailMetaRow}>
              <Text style={styles.detailSub} numberOfLines={1}>
                {destination.category} · {destination.roomNumber} · {destination.wing}
              </Text>
              <View style={styles.statusChip}>
                <Icon name="circle-check" size={12} color={colors.success} />
                <Text style={styles.statusText}>{destination.route ? 'Rute tersedia' : 'Tanpa rute'}</Text>
              </View>
            </View>
          </View>

          <View style={styles.facts}>
            {[
              { icon: 'layers' as const, label: 'Lantai', value: `${destination.floor} · ${destination.building}` },
              { icon: 'door-open' as const, label: 'Ruang', value: `${destination.roomNumber ?? '—'} · ${destination.wing}` },
              { icon: 'accessibility' as const, label: 'Akses', value: destination.accessibility },
            ].map((item) => (
              <View key={item.label} style={styles.factRow}>
                <Icon name={item.icon} size={14} color={colors.textSecondary} />
                <Text style={styles.factLabel}>{item.label}</Text>
                <Text style={styles.factValue} numberOfLines={1}>
                  {item.value}
                </Text>
              </View>
            ))}
          </View>

          <View style={{ gap: 6 }}>
            <View style={styles.aboutHeader}>
              <Text style={styles.aboutTitle}>Tentang ruangan</Text>
              <View style={styles.dataTag}>
                <Text style={styles.dataTagText}>Data contoh</Text>
              </View>
            </View>
            <Text style={styles.description}>{destination.description}</Text>
          </View>

          <View style={{ gap: 7 }}>
            <Text style={styles.aboutTitle}>Fasilitas terdekat</Text>
            <View style={{ flexDirection: 'row', gap: 6, flexWrap: 'wrap' }}>
              {destination.facilities.map((f) => (
                <View key={f} style={styles.facility}>
                  <Icon name={f === 'Toilet' ? 'bath' : f === 'Lift' ? 'arrow-up-down' : f === 'Kantin' ? 'coffee' : 'users'} size={12} color={colors.textSecondary} />
                  <Text style={styles.facilityText}>{f}</Text>
                </View>
              ))}
            </View>
          </View>

          <Pressable
            style={styles.guideTeaser}
            accessibilityRole="button"
            accessibilityLabel="Buka panduan setelah tiba"
            onPress={() => navigate('guide')}
          >
            <Icon name="list-checks" size={18} color="#0F6E78" />
            <View style={{ flex: 1 }}>
              <Text style={styles.teaserTitle}>Panduan setelah tiba</Text>
              <Text style={styles.teaserBody}>{destination.guide?.length ?? 0} langkah untuk ruang ini</Text>
            </View>
            <Icon name="chevron-right" size={16} color="#0F6E78" />
          </Pressable>

          <Button label="Mulai Navigasi" icon="navigation" onPress={() => navigate('start')} />
          <Text style={styles.ctaNote}>Rute dimulai dari titik yang kamu pilih, bukan dari GPS.</Text>
        </ScrollView>
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  searchTop: { flexDirection: 'row', alignItems: 'center', gap: 10, paddingHorizontal: 16, paddingTop: 4 },
  backBtn: {
    width: 42,
    height: 42,
    borderRadius: 14,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
  filters: { flexDirection: 'row', gap: 8, paddingHorizontal: 16, paddingVertical: 14, flexWrap: 'wrap' },
  resultCount: { fontFamily: fonts.body, fontSize: 11.5, color: colors.textSecondary },
  sort: { fontFamily: fonts.semibold, fontSize: 11.5, color: colors.primary700 },
  groupLabel: { fontFamily: fonts.bold, fontSize: 9.5, letterSpacing: 1, color: colors.textTertiary, marginTop: 2 },
  exploreBody: { flex: 1, paddingHorizontal: 20, paddingTop: 6, paddingBottom: 4, gap: 12 },
  exploreTitle: { fontFamily: fonts.display, fontSize: 26, letterSpacing: -0.4, color: colors.text },
  planWrap: { height: 250, overflow: 'hidden' },
  planOverlay: {
    position: 'absolute',
    left: 16,
    right: 16,
    top: 50,
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  overlayBtn: {
    width: 42,
    height: 42,
    borderRadius: 14,
    backgroundColor: 'rgba(255,255,255,0.94)',
    borderWidth: 1,
    borderColor: colors.border,
    alignItems: 'center',
    justifyContent: 'center',
    ...shadow.card,
  },
  floorBadge: {
    position: 'absolute',
    right: 16,
    bottom: 22,
    height: 28,
    paddingHorizontal: 12,
    borderRadius: 999,
    backgroundColor: 'rgba(255,255,255,0.92)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  floorBadgeText: { fontFamily: fonts.semibold, fontSize: 11, color: colors.text },
  detailSheet: {
    flex: 1,
    marginTop: -18,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    backgroundColor: colors.bg,
    paddingHorizontal: 20,
    paddingTop: 18,
    paddingBottom: 4,
  },
  detailTitle: { fontFamily: fonts.display, fontSize: 24, letterSpacing: -0.3, color: colors.text },
  detailSub: { fontFamily: fonts.body, fontSize: 11.5, color: colors.textSecondary, flexShrink: 1 },
  statusChip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    height: 22,
    paddingHorizontal: 8,
    borderRadius: 999,
    backgroundColor: colors.success50,
  },
  statusDot: { width: 5, height: 5, borderRadius: 3, backgroundColor: colors.success },
  statusText: { fontFamily: fonts.semibold, fontSize: 9.5, color: colors.success },
  infoCard: {
    flex: 1,
    padding: 10,
    borderRadius: 12,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    gap: 3,
  },
  infoLabel: { fontFamily: fonts.semibold, fontSize: 9, color: colors.textTertiary },
  infoValue: { fontFamily: fonts.semibold, fontSize: 11, lineHeight: 15, color: colors.text },
  description: { fontFamily: fonts.body, fontSize: 12, lineHeight: 18, color: colors.textSecondary },
  facility: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    height: 29,
    paddingHorizontal: 10,
    borderRadius: 999,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
  },
  facilityText: { fontFamily: fonts.body, fontSize: 10.5, color: colors.textSecondary },
  guideTeaser: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    padding: 12,
    borderRadius: 14,
    backgroundColor: colors.accent50,
    borderWidth: 1,
    borderColor: '#BFE9EF',
  },
  teaserIcon: { width: 32, height: 32, borderRadius: 10, backgroundColor: '#FFFFFF', alignItems: 'center', justifyContent: 'center' },
  teaserTitle: { fontFamily: fonts.semibold, fontSize: 11.5, color: '#0F5A63' },
  teaserBody: { fontFamily: fonts.body, fontSize: 10, color: '#2C7C88' },
  saveBtn: {
    width: 52,
    height: 52,
    borderRadius: 12,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
  detailMetaRow: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  facts: {
    padding: 14,
    borderRadius: 14,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    gap: 8,
  },
  factRow: { flexDirection: 'row', alignItems: 'center', gap: 9 },
  factLabel: { fontFamily: fonts.body, fontSize: 12, color: colors.textSecondary, width: 78 },
  factValue: { flex: 1, fontFamily: fonts.semibold, fontSize: 12, color: colors.text },
  aboutHeader: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  aboutTitle: { fontFamily: fonts.semibold, fontSize: 12, color: colors.text },
  dataTag: { height: 20, paddingHorizontal: 6, borderRadius: 5, backgroundColor: colors.warning50, alignItems: 'center', justifyContent: 'center' },
  dataTagText: { fontFamily: fonts.semibold, fontSize: 9, color: colors.warningInk },
  ctaNote: { fontFamily: fonts.body, fontSize: 10, lineHeight: 14, color: colors.textSecondary, textAlign: 'center' },
});
