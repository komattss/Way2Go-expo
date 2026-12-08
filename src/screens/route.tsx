import React, { useEffect } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { START_POINTS } from '../data';
import { useApp } from '../state';
import { FloorPlan } from '../floorplan';
import { StatPill } from '../shared';
import { BackHeader, Button, HomeIndicator, Icon, InfoBanner, Screen } from '../ui';
import { colors, fonts, radius, shadow } from '../theme';

export function StartPointScreen() {
  const { back, navigate, destination, startId, setStartId } = useApp();

  return (
    <Screen>
      <BackHeader title="Tentukan Titik Awal" onBack={back} />
      <View style={{ flex: 1, paddingHorizontal: 20, paddingTop: 6, gap: 12 }}>
        <View style={styles.destSummary}>
          <View style={styles.summaryIcon}>
            <Icon name="map-pin" size={17} color="#FFFFFF" />
          </View>
          <View style={{ flex: 1, gap: 1 }}>
            <Text style={styles.summaryLabel}>TUJUAN</Text>
            <Text style={styles.summaryTitle} numberOfLines={1}>
              {destination.name} · Lantai {destination.floor}
            </Text>
          </View>
          <Pressable onPress={back} accessibilityRole="button" accessibilityLabel="Ubah tujuan">
            <Text style={styles.summaryChange}>Ubah</Text>
          </Pressable>
        </View>

        <FloorPlan
          floor={destination.floor}
          height={200}
          start={{ x: 10, y: 44 }}
          destination={{ x: 14, y: 18, label: destination.roomNumber ?? '' }}
          style={{ borderRadius: 16 }}
        />

        <Text style={styles.optionLabel}>Pilih titik awal</Text>
        <View style={{ gap: 8 }}>
          {START_POINTS.map((point) => {
            const selected = startId === point.id;
            return (
              <Pressable
                key={point.id}
                onPress={() => setStartId(point.id)}
                accessibilityRole="radio"
                accessibilityState={{ selected }}
                accessibilityLabel={point.name}
                style={[styles.option, selected && styles.optionSelected]}
              >
                <Icon name={point.icon} size={18} color={selected ? colors.primary700 : colors.textSecondary} />
                <View style={{ flex: 1, gap: 1 }}>
                  <Text style={styles.optionTitle}>{point.name}</Text>
                  <Text style={styles.optionSub} numberOfLines={1}>
                    {point.detail}
                  </Text>
                </View>
                <View style={[styles.radio, selected && styles.radioOn]}>
                  {selected ? <Icon name="check" size={12} color="#FFFFFF" /> : null}
                </View>
              </Pressable>
            );
          })}
        </View>

        <InfoBanner tone="warning" icon="info">
          Posisi awal dipilih manual. Way2Go belum memakai pelacakan posisi dalam ruangan.
        </InfoBanner>
        <View style={{ flex: 1 }} />
        <Button
          label="Cari Rute"
          icon="route"
          onPress={() => navigate(destination.route ? 'loading' : 'noroute')}
        />
      </View>
      <HomeIndicator />
    </Screen>
  );
}

export function LoadingScreen() {
  const { back, replace, destination } = useApp();
  useEffect(() => {
    const t = setTimeout(() => replace('route'), 1500);
    return () => clearTimeout(t);
  }, [replace]);

  return (
    <Screen bg={colors.planBg}>
      <View style={styles.loadingTop}>
        <Pressable onPress={back} accessibilityRole="button" accessibilityLabel="Batal" style={styles.loadingBtn}>
          <Icon name="arrow-left" size={19} color={colors.text} />
        </Pressable>
        <Text style={styles.loadingTitle}>Menyiapkan rute</Text>
      </View>
      <View style={styles.skeleton}>
        <View style={styles.skeletonEnvelope}>
          <View style={styles.skeletonCorridor} />
          {Array.from({ length: 8 }).map((_, i) => (
            <View
              key={i}
              style={[
                styles.skeletonRoom,
                {
                  left: 12 + (i % 4) * 76,
                  top: i < 4 ? 28 : 210,
                },
              ]}
            />
          ))}
        </View>
      </View>
      <View style={styles.loadingSheet}>
        <View style={styles.loader}>
          <Icon name="route" size={26} color={colors.primary700} />
        </View>
        <Text style={styles.loadingHeadline}>Mencari rute terbaik…</Text>
        <Text style={styles.loadingBody}>
          Menghubungkan titik awal ke {destination.name} melalui data denah lokal.
        </Text>
        <View style={{ gap: 10, paddingTop: 4 }}>
          {[
            ['Membaca titik awal', true],
            ['Menghitung jalur antar lantai', true],
            ['Memeriksa rute tanpa tangga', false],
          ].map(([label, done], i) => (
            <View key={i} style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
              <Icon name={done ? 'circle-check' : 'circle-alert'} size={15} color={done ? colors.success : colors.textTertiary} />
              <Text style={[styles.loadingStep, { color: done ? colors.textSecondary : colors.textTertiary }]}>{label as string}</Text>
            </View>
          ))}
        </View>
        <View style={{ flex: 1 }} />
        <Button label="Batalkan" variant="ghost" onPress={back} />
      </View>
      <HomeIndicator />
    </Screen>
  );
}

export function RouteOverviewScreen() {
  const { back, navigate, destination, prefs, togglePref, startId, setNavStep } = useApp();
  const steps = destination.route?.steps ?? [];
  const startLabel = START_POINTS.find((p) => p.id === startId)?.name ?? 'Lobi Utama';

  return (
    <Screen bg={colors.planBg}>
      <BackHeader
        title="Rute Perjalanan"
        onBack={back}
        right={
          <Pressable style={styles.infoBtn} accessibilityRole="button" accessibilityLabel="Informasi rute">
            <Icon name="info" size={17} color={colors.textSecondary} />
          </Pressable>
        }
      />
      <View style={{ height: 210, overflow: 'hidden' }}>
        <FloorPlan
          floor={destination.floor}
          height={210}
          showRoute
          destination={{ x: 14, y: 18, label: destination.roomNumber ?? '' }}
          start={{ x: 10, y: 44 }}
          style={{ backgroundColor: '#EDF1F8' }}
        />
        <View style={styles.planTag}>
          <Text style={styles.planTagText}>Lantai {destination.floor}</Text>
        </View>
      </View>

      <View style={styles.routeSheet}>
        <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
          <View style={{ gap: 2 }}>
            <Text style={styles.fromLabel}>DARI {startLabel.toUpperCase()} · LANTAI 1</Text>
            <Text style={styles.routeTitle}>{destination.name}</Text>
            <Text style={styles.routeSub}>
              Lantai {destination.floor} · {destination.wing}
            </Text>
          </View>
          <View style={styles.floorBadge}>
            <Text style={styles.floorBadgeText}>{destination.floor}</Text>
          </View>
        </View>

        <View style={{ flexDirection: 'row', gap: 6, flexWrap: 'wrap' }}>
          <StatPill icon="layers" label={`${Math.max(1, (destination.route?.transitions ?? 0) + 1)} lantai`} />
          <StatPill icon="chevrons-up-down" label={`${destination.route?.transitions ?? 0} transisi`} />
          <StatPill icon="route" label={`${steps.length} segmen`} />
        </View>

        <View style={styles.segment}>
          {[
            { key: 'fastest' as const, label: 'Rute tercepat' },
            { key: 'stepFree' as const, label: 'Tanpa tangga' },
          ].map((option) => {
            const on = option.key === 'stepFree' ? prefs.stepFree : !prefs.stepFree;
            return (
              <Pressable
                key={option.key}
                onPress={() => {
                  if ((option.key === 'stepFree') !== prefs.stepFree) togglePref('stepFree');
                }}
                accessibilityRole="button"
                accessibilityState={{ selected: on }}
                style={[styles.segmentItem, on && styles.segmentItemOn]}
              >
                <Text style={[styles.segmentText, on && { color: colors.text, fontFamily: fonts.bold }]}>{option.label}</Text>
              </Pressable>
            );
          })}
        </View>

        <ScrollView style={{ flex: 1 }} showsVerticalScrollIndicator={false} contentContainerStyle={{ gap: 0 }}>
          {steps.map((step, i) => (
            <View key={i} style={styles.stepRow}>
              <View style={{ alignItems: 'center' }}>
                <View
                  style={[
                    styles.stepDot,
                    {
                      backgroundColor: i === 0 ? colors.primary700 : step.icon === 'chevrons-up-down' || step.icon === 'arrow-up-down' ? colors.warning50 : colors.accent50,
                      borderWidth: step.icon === 'chevrons-up-down' ? 1 : 0,
                      borderColor: colors.warning,
                    },
                  ]}
                >
                  <Icon
                    name={step.icon}
                    size={14}
                    color={i === 0 ? '#FFFFFF' : step.icon === 'chevrons-up-down' || step.icon === 'arrow-up-down' ? colors.warning : '#1F8C9B'}
                  />
                </View>
                {i < steps.length - 1 ? <View style={styles.stepLine} /> : null}
              </View>
              <View style={{ flex: 1, gap: 1, paddingTop: 4 }}>
                <Text style={styles.stepTitle}>{step.title}</Text>
                <Text style={styles.stepSub}>{step.detail}</Text>
              </View>
              {i === steps.length - 1 ? (
                <View style={styles.goalTag}>
                  <Text style={styles.goalText}>Tujuan</Text>
                </View>
              ) : null}
            </View>
          ))}
          <InfoBanner tone="success" icon="accessibility">
            {prefs.stepFree
              ? 'Rute tanpa tangga aktif: lift digunakan di setiap perpindahan lantai.'
              : 'Rute tanpa tangga tersedia untuk tujuan ini.'}
          </InfoBanner>
        </ScrollView>

        <Button
          label="Mulai Perjalanan"
          icon="navigation"
          onPress={() => {
            setNavStep(0);
            navigate('navigate');
          }}
        />
      </View>
      <HomeIndicator />
    </Screen>
  );
}

export function NoRouteScreen() {
  const { back, navigate, destination } = useApp();
  return (
    <Screen bg={colors.planBg}>
      <View style={styles.loadingTop}>
        <Pressable onPress={back} accessibilityRole="button" accessibilityLabel="Kembali" style={styles.loadingBtn}>
          <Icon name="arrow-left" size={19} color={colors.text} />
        </Pressable>
      </View>
      <View style={{ flex: 1 }}>
        <FloorPlan floor={destination.floor} height={330} hideLabels />
      </View>
      <View style={styles.errorSheet}>
        <View style={styles.errorIcon}>
          <Icon name="circle-alert" size={24} color={colors.warning} />
        </View>
        <Text style={styles.errorTitle}>Rute belum tersedia</Text>
        <Text style={styles.errorBody}>
          Lokasi ini belum memiliki data navigasi yang lengkap. Denah Lantai {destination.floor} masih dalam tahap verifikasi.
        </Text>
        <View style={styles.errorDest}>
          <View style={styles.errorDestIcon}>
            <Icon name="door-closed" size={16} color={colors.textTertiary} />
          </View>
          <View style={{ flex: 1, gap: 1 }}>
            <Text style={styles.errorDestTitle}>{destination.name}</Text>
            <Text style={styles.errorDestSub}>Lantai {destination.floor} · Belum memiliki rute</Text>
          </View>
          <View style={styles.errorTag}>
            <Text style={styles.errorTagText}>Tidak tersedia</Text>
          </View>
        </View>
        <View style={{ flex: 1 }} />
        <Button label="Coba lokasi lain" icon="search" onPress={() => navigate('search')} />
        <Button label="Kembali ke peta" variant="ghost" onPress={back} style={{ height: 36, marginTop: 8 }} />
      </View>
      <HomeIndicator />
    </Screen>
  );
}

const styles = StyleSheet.create({
  destSummary: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    padding: 12,
    borderRadius: 14,
    backgroundColor: colors.primary900,
  },
  summaryIcon: { width: 34, height: 34, borderRadius: 10, backgroundColor: 'rgba(255,255,255,0.12)', alignItems: 'center', justifyContent: 'center' },
  summaryLabel: { fontFamily: fonts.semibold, fontSize: 8.5, letterSpacing: 1, color: colors.accent500 },
  summaryTitle: { fontFamily: fonts.semibold, fontSize: 12.5, color: '#FFFFFF' },
  summaryChange: { fontFamily: fonts.semibold, fontSize: 10.5, color: '#C3D0E8' },
  optionLabel: { fontFamily: fonts.semibold, fontSize: 10.5, color: colors.textTertiary },
  option: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    height: 54,
    paddingHorizontal: 14,
    borderRadius: 13,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
  },
  optionSelected: { borderWidth: 1.5, borderColor: colors.primary700 },
  optionTitle: { fontFamily: fonts.semibold, fontSize: 12.5, color: colors.text },
  optionSub: { fontFamily: fonts.body, fontSize: 10, color: colors.textSecondary },
  radio: { width: 20, height: 20, borderRadius: 6, borderWidth: 1.5, borderColor: '#C6CCDA', alignItems: 'center', justifyContent: 'center' },
  radioOn: { backgroundColor: colors.success, borderWidth: 0 },

  loadingTop: { flexDirection: 'row', alignItems: 'center', gap: 10, paddingHorizontal: 16, paddingTop: 4 },
  loadingBtn: {
    width: 42,
    height: 42,
    borderRadius: 14,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
  loadingTitle: { fontFamily: fonts.heading, fontSize: 16, color: colors.text },
  skeleton: { paddingHorizontal: 18, paddingTop: 12 },
  skeletonEnvelope: {
    height: 330,
    borderRadius: 14,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E1E7F1',
    overflow: 'hidden',
  },
  skeletonCorridor: { position: 'absolute', left: 0, right: 0, top: 186, height: 40, backgroundColor: '#E9EFF8' },
  skeletonRoom: { position: 'absolute', width: 68, height: 84, borderRadius: 6, backgroundColor: '#EFF3FA' },
  loadingSheet: {
    flex: 1,
    marginTop: 12,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    backgroundColor: colors.surface,
    padding: 20,
    gap: 12,
  },
  loader: { width: 52, height: 52, borderRadius: 26, backgroundColor: colors.primary100, alignItems: 'center', justifyContent: 'center' },
  loadingHeadline: { fontFamily: fonts.display, fontSize: 20, color: colors.text },
  loadingBody: { fontFamily: fonts.body, fontSize: 12, lineHeight: 18, color: colors.textSecondary },
  loadingStep: { fontFamily: fonts.body, fontSize: 10.5 },

  infoBtn: {
    width: 38,
    height: 38,
    borderRadius: 12,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
  planTag: {
    position: 'absolute',
    left: 12,
    bottom: 8,
    height: 22,
    paddingHorizontal: 8,
    borderRadius: 6,
    backgroundColor: 'rgba(255,255,255,0.9)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  planTagText: { fontFamily: fonts.bold, fontSize: 9, color: colors.textSecondary },
  routeSheet: {
    flex: 1,
    marginTop: -20,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    backgroundColor: colors.bg,
    paddingHorizontal: 20,
    paddingTop: 16,
    paddingBottom: 4,
    gap: 12,
  },
  fromLabel: { fontFamily: fonts.semibold, fontSize: 8.5, letterSpacing: 0.8, color: colors.textTertiary },
  routeTitle: { fontFamily: fonts.display, fontSize: 20, color: colors.text },
  routeSub: { fontFamily: fonts.body, fontSize: 10.5, color: colors.textSecondary },
  floorBadge: { width: 44, height: 44, borderRadius: 12, backgroundColor: colors.primary100, alignItems: 'center', justifyContent: 'center' },
  floorBadgeText: { fontFamily: fonts.display, fontSize: 18, color: colors.primary700 },
  segment: { flexDirection: 'row', height: 42, borderRadius: 12, backgroundColor: '#E9EDF5', padding: 3, gap: 3 },
  segmentItem: { flex: 1, height: 36, borderRadius: 9, alignItems: 'center', justifyContent: 'center' },
  segmentItemOn: { backgroundColor: colors.surface, ...shadow.card },
  segmentText: { fontFamily: fonts.medium, fontSize: 11.5, color: colors.textSecondary },
  stepRow: { flexDirection: 'row', gap: 12, paddingVertical: 5 },
  stepDot: { width: 30, height: 30, borderRadius: 15, alignItems: 'center', justifyContent: 'center' },
  stepLine: { width: 2, flex: 1, minHeight: 16, backgroundColor: '#D8DFEC', marginVertical: 2 },
  stepTitle: { fontFamily: fonts.semibold, fontSize: 12, color: colors.text },
  stepSub: { fontFamily: fonts.body, fontSize: 10, color: colors.textSecondary },
  goalTag: { height: 22, paddingHorizontal: 8, borderRadius: 6, backgroundColor: colors.success50, alignItems: 'center', justifyContent: 'center', alignSelf: 'center' },
  goalText: { fontFamily: fonts.bold, fontSize: 9, color: colors.success },

  errorSheet: {
    flex: 1,
    marginTop: -24,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    backgroundColor: colors.surface,
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 4,
    gap: 12,
  },
  errorIcon: { width: 52, height: 52, borderRadius: 16, backgroundColor: colors.warning50, alignItems: 'center', justifyContent: 'center' },
  errorTitle: { fontFamily: fonts.display, fontSize: 22, lineHeight: 28, color: colors.text },
  errorBody: { fontFamily: fonts.body, fontSize: 12, lineHeight: 18, color: colors.textSecondary },
  errorDest: { flexDirection: 'row', alignItems: 'center', gap: 10, padding: 12, borderRadius: 12, backgroundColor: colors.bg },
  errorDestIcon: { width: 34, height: 34, borderRadius: 10, backgroundColor: colors.surface, borderWidth: 1, borderColor: colors.border, alignItems: 'center', justifyContent: 'center' },
  errorDestTitle: { fontFamily: fonts.semibold, fontSize: 12, color: colors.text },
  errorDestSub: { fontFamily: fonts.body, fontSize: 10, color: colors.textTertiary },
  errorTag: { height: 22, paddingHorizontal: 8, borderRadius: 999, backgroundColor: colors.warning50, alignItems: 'center', justifyContent: 'center' },
  errorTagText: { fontFamily: fonts.bold, fontSize: 9, color: colors.warningInk },
});
