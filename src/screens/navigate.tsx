import React, { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { useApp } from '../state';
import { FloorPlan, FloorSelector } from '../floorplan';
import { ZoomableMap } from '../zoomable';
import { Button, HomeIndicator, Icon, InfoBanner, Screen, SearchBar, TabBar } from '../ui';
import { colors, fonts, radius, shadow } from '../theme';

export function MapTabScreen() {
  const { navigate, destination, tab, setTab, setDestination } = useApp();
  const [floor, setFloor] = useState<number>(destination.floor);

  return (
    <Screen>
      <View style={styles.mapTop}>
        <Pressable onPress={() => setTab('beranda')} accessibilityRole="button" accessibilityLabel="Kembali" style={styles.smallBtn}>
          <Icon name="arrow-left" size={19} color={colors.text} />
        </Pressable>
        <View style={{ flex: 1 }}>
          <SearchBar compact placeholder="Cari lokasi di denah" onPress={() => navigate('search')} />
        </View>
      </View>
      <View style={{ flex: 1 }}>
        <ZoomableMap key={`map-floor-${floor}`} controlsStyle={{ right: 12, bottom: 96 }}>
          <FloorPlan
            floor={floor}
            height="100%"
            showRoute={floor === destination.floor}
            destination={floor === destination.floor ? { x: 14, y: 18, label: destination.roomNumber ?? '' } : undefined}
            current={{ x: 10, y: 44 }}
            style={{ backgroundColor: '#EDF1F8' }}
          />
        </ZoomableMap>
        <View style={styles.floorSelectorWrap}>
          <FloorSelector floor={floor} onChange={setFloor} />
        </View>
        <View style={styles.mapLevelChip}>
          <Icon name="layers" size={12} color={colors.primary700} />
          <Text style={styles.mapLevelText}>Lantai {floor} · Gedung Utama</Text>
        </View>
        <View style={styles.mapCard}>
          <View style={styles.mapCardIcon}>
            <Icon name="door-open" size={20} color={colors.primary700} />
          </View>
          <View style={{ flex: 1, gap: 1 }}>
            <Text style={styles.mapCardTitle}>{destination.name}</Text>
            <Text style={styles.mapCardSub}>
              Lantai {destination.floor} · {destination.route?.steps.length ?? 0} segmen · {destination.route?.transitions ?? 0} transisi
            </Text>
          </View>
          <Pressable
            style={styles.mapRouteBtn}
            accessibilityRole="button"
            accessibilityLabel="Buka rute"
            onPress={() => {
              setDestination(destination.id);
              navigate('start');
            }}
          >
            <Text style={styles.mapRouteBtnText}>Rute</Text>
          </Pressable>
        </View>
      </View>
      <TabBar active={tab} onChange={setTab} />
      <HomeIndicator />
    </Screen>
  );
}

const INSTRUCTIONS = [
  {
    step: 0,
    eyebrow: 'INSTRUKSI BERIKUTNYA',
    text: 'Berjalan lurus menuju koridor utama.',
    icon: 'arrow-right' as const,
    progress: 0.18,
  },
  {
    step: 1,
    eyebrow: 'TRANSISI LANTAI',
    text: 'Gunakan tangga menuju Lantai 2.',
    icon: 'chevrons-up-down' as const,
    progress: 0.45,
  },
  {
    step: 2,
    eyebrow: 'INSTRUKSI BERIKUTNYA',
    text: 'Belok kanan, tujuan di ujung koridor.',
    icon: 'corner-up-right' as const,
    progress: 0.78,
  },
];

export function NavigateScreen() {
  const { navigate, destination, navStep, advanceNav, showToast, resetJourney } = useApp();
  const [cancelOpen, setCancelOpen] = useState(false);
  const [audio, setAudio] = useState(true);
  const floor = navStep >= 2 ? destination.floor : 1;
  const info = INSTRUCTIONS[Math.min(navStep, 2)];
  const isLast = navStep >= 2;
  const nextHint =
    navStep === 0
      ? 'Setelah itu: tangga sayap timur menuju Lantai 2.'
      : navStep === 1
        ? 'Transisi lantai perlu dikonfirmasi saat Anda tiba.'
        : 'Ruang 201 ada di ujung koridor sebelah kanan.';

  return (
    <Screen bg="#EDF1F8">
      <View style={{ flex: 1 }}>
        <ZoomableMap controlsStyle={{ right: 12, bottom: 330 }} hint="">
          <FloorPlan
            floor={floor}
            height="100%"
            showRoute
            destination={{ x: 14, y: 18, label: destination.roomNumber ?? '' }}
            current={{ x: 10, y: 44 }}
            style={{ backgroundColor: '#EDF1F8' }}
          />
        </ZoomableMap>
        <View style={styles.progressRail} />
        <View style={styles.navTop}>
          <Pressable onPress={() => setCancelOpen(true)} accessibilityRole="button" accessibilityLabel="Akhiri navigasi" style={styles.overlayBtn}>
            <Icon name="x" size={19} color={colors.text} />
          </Pressable>
          <View style={styles.floorPill}>
            <Icon name="layers" size={14} color={colors.primary700} />
            <Text style={styles.floorPillText}>Lantai {floor}{navStep === 1 ? ' → ' + destination.floor : ''}</Text>
          </View>
          <View style={{ flex: 1 }} />
          <Pressable
            onPress={() => setAudio((v) => !v)}
            accessibilityRole="button"
            accessibilityLabel={audio ? 'Matikan panduan suara' : 'Aktifkan panduan suara'}
            accessibilityState={{ selected: audio }}
            style={[styles.overlayBtn, audio && { backgroundColor: colors.primary100 }]}
          >
            <Icon name="volume-2" size={18} color={audio ? colors.primary700 : colors.text} />
          </Pressable>
        </View>

        <View style={styles.navSheetV2}>
          <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
            <Text style={styles.navEyebrow}>
              {info.eyebrow} · {Math.min(navStep + 1, 3)} DARI 3
            </Text>
            <View style={styles.audioTag}>
              <Icon name="volume-2" size={11} color={colors.textSecondary} />
              <Text style={styles.audioTagText}>{audio ? 'Suara aktif' : 'Suara mati'}</Text>
            </View>
          </View>
          <View style={styles.instrRowV2}>
            <View style={styles.instrBoxV2}>
              <Icon name={info.icon} size={24} color={colors.primary700} />
            </View>
            <Text style={styles.instrTextV2}>{info.text}</Text>
          </View>
          <Text style={styles.hintV2}>{nextHint}</Text>
          <View style={styles.destRowV2}>
            <Icon name="door-open" size={16} color={colors.textSecondary} />
            <Text style={styles.destRowTextV2}>
              {destination.name} · Lantai {destination.floor} · {destination.wing}
            </Text>
          </View>
          <Button
            label={navStep === 1 ? 'Lihat transisi lantai' : isLast ? 'Saya sudah sampai' : 'Lanjut'}
            icon={navStep === 1 ? 'chevrons-up-down' : isLast ? 'map-pin' : 'arrow-right'}
            onPress={() => {
              if (navStep === 0) advanceNav();
              else if (navStep === 1) navigate('transition');
              else navigate('last100');
            }}
            style={{ height: 52 }}
          />
          <Pressable onPress={() => setCancelOpen(true)} accessibilityRole="button" accessibilityLabel="Akhiri navigasi">
            <Text style={styles.endLinkV2}>Akhiri navigasi</Text>
          </Pressable>
        </View>

        {cancelOpen ? (
          <View style={styles.dialogLayer}>
            <View style={styles.dialog}>
              <View style={styles.dialogIcon}>
                <Icon name="square" size={20} color={colors.error} />
              </View>
              <Text style={styles.dialogTitle}>Hentikan navigasi?</Text>
              <Text style={styles.dialogBody}>
                Rute menuju {destination.name} akan dihentikan. Kamu bisa memulainya lagi dari Riwayat.
              </Text>
              <View style={{ flexDirection: 'row', gap: 8, paddingTop: 6 }}>
                <View style={{ flex: 1 }}>
                  <Button label="Lanjut" variant="secondary" size="sm" onPress={() => setCancelOpen(false)} />
                </View>
                <View style={{ flex: 1 }}>
                  <Button
                    label="Hentikan"
                    size="sm"
                    onPress={() => {
                      setCancelOpen(false);
                      resetJourney();
                      showToast('Navigasi telah dihentikan.');
                    }}
                  />
                </View>
              </View>
            </View>
          </View>
        ) : null}
      </View>
      <HomeIndicator />
    </Screen>
  );
}

export function FloorTransitionScreen() {
  const { back, destination, setNavStep, showToast } = useApp();
  const target = destination.floor;

  return (
    <Screen bg="#EBEFF7">
      <View style={{ height: 250 }}>
        <FloorPlan floor={1} height={250} showRoute destination={{ x: 32, y: 30, label: '' }} current={{ x: 10, y: 44 }} />
        <View style={styles.transitionTop}>
          <Pressable onPress={back} accessibilityRole="button" accessibilityLabel="Tutup" style={styles.overlayBtn}>
            <Icon name="x" size={19} color={colors.text} />
          </Pressable>
        </View>
      </View>
      <View style={styles.transitionSheet}>
        <View style={styles.transitionBadge}>
          <Icon name="chevrons-up-down" size={13} color={colors.warning} />
          <Text style={styles.transitionBadgeText}>Transisi lantai</Text>
        </View>
        <Text style={styles.transitionTitle}>Gunakan lift ke Lantai {target}</Text>
        <Text style={styles.transitionBody}>
          Anda berada di Lantai 1. Lift berada di ujung koridor sayap timur, di sebelah kanan tangga.
        </Text>
        <View style={styles.elevation}>
          {[1, 2, 3].map((f, i) => {
            const isCurrent = f === 1;
            const isTarget = f === target;
            return (
              <React.Fragment key={f}>
                <View
                  style={[
                    styles.elevationPill,
                    isTarget && { backgroundColor: colors.primary700, borderWidth: 0 },
                    isCurrent && { borderColor: colors.primary700, borderWidth: 2 },
                    !isTarget && !isCurrent && { backgroundColor: '#F0F3F9' },
                  ]}
                >
                  <Text style={[styles.elevationNumber, (isTarget || isCurrent) && { color: isTarget ? '#FFFFFF' : colors.primary700 }]}>{f}</Text>
                  <Text style={[styles.elevationLabel, isTarget && { color: '#C3D0E8' }]}>
                    {isTarget ? 'Tujuan' : isCurrent ? 'Saat ini' : 'Lantai'}
                  </Text>
                </View>
                {i < 2 ? <Icon name="arrow-right" size={14} color={colors.textTertiary} /> : null}
              </React.Fragment>
            );
          })}
        </View>
        <InfoBanner tone="warning" icon="info">
          Way2Go tidak mendeteksi lantai secara otomatis. Tekan tombol di bawah setelah Anda benar-benar tiba di Lantai {target}.
        </InfoBanner>
        <View style={styles.transitionSteps}>
          {[
            ['Jalan ke ujung koridor sayap timur', 'Lift berada di sebelah kanan tangga.'],
            ['Tekan tombol Lantai ' + target, 'Tunggu pintu lift terbuka sepenuhnya.'],
          ].map(([t, d], i) => (
            <View key={i} style={{ flexDirection: 'row', gap: 10, alignItems: 'flex-start' }}>
              <View style={styles.transitionStepNum}>
                <Text style={styles.transitionStepNumText}>{i + 1}</Text>
              </View>
              <View style={{ flex: 1, gap: 1 }}>
                <Text style={styles.transitionStepTitle}>{t}</Text>
                <Text style={styles.transitionStepSub}>{d}</Text>
              </View>
            </View>
          ))}
        </View>
        <View style={{ flex: 1 }} />
        <Button
          label={`Saya sudah di Lantai ${target}`}
          icon="check"
          onPress={() => {
            setNavStep(2);
            back();
            showToast(`Lantai ${target}`);
          }}
        />
        <Button label="Batalkan navigasi" variant="ghost" onPress={back} style={{ height: 34, marginTop: 6 }} />
      </View>
      <HomeIndicator />
    </Screen>
  );
}

function FinalApproach() {
  return (
    <View style={styles.approach}>
      <View style={styles.approachEnvelope}>
        <View style={styles.approachCorridor} />
        <View style={styles.approachSide} />
        <View style={[styles.approachRoom, { left: '4%', top: '6%', width: '40%', height: '28%' }]}>
          <Text style={styles.approachRoomTag}>204</Text>
        </View>
        <View style={[styles.approachRoom, { left: '56%', top: '6%', width: '40%', height: '28%' }]}>
          <Text style={styles.approachRoomTag}>203</Text>
        </View>
        <View style={[styles.approachRoom, { left: '4%', top: '56%', width: '40%', height: '40%' }]}>
          <Text style={styles.approachRoomTag}>202 · Ruang Kelas</Text>
        </View>
        <View style={[styles.approachRoom, styles.approachTarget, { left: '56%', top: '56%', width: '40%', height: '40%' }]}>
          <Text style={styles.approachTargetTitle}>201</Text>
          <Text style={styles.approachTargetSub}>Ruang Kelas</Text>
          <Text style={styles.approachTargetNote}>Sayap timur</Text>
        </View>
        <View style={styles.approachRouteH} />
        <View style={styles.approachRouteV} />
        <View style={styles.approachCurrent}>
          <View style={styles.approachCurrentDot} />
        </View>
        <Text style={styles.approachHere}>Posisi Anda</Text>
        <View style={styles.approachDest}>
          <View style={styles.approachDestPin}>
            <Icon name="map-pin" size={17} color="#FFFFFF" />
          </View>
        </View>
        <View style={styles.approachBoard}>
          <Icon name="presentation" size={16} color={colors.textSecondary} />
          <Text style={styles.approachBoardText}>Papan</Text>
        </View>
      </View>
    </View>
  );
}

export function Last100Screen() {
  const { back, navigate, destination } = useApp();
  return (
    <Screen bg="#EDF1F8">
      <View style={{ flex: 1 }}>
        <FinalApproach />
        <View style={styles.lastTop}>
          <View style={styles.lastPill}>
            <Icon name="layers" size={14} color={colors.primary700} />
            <Text style={styles.lastPillText}>Lantai {destination.floor} · 100 m terakhir</Text>
          </View>
          <Pressable onPress={back} accessibilityRole="button" accessibilityLabel="Kembali" style={styles.overlayBtn}>
            <Icon name="share-2" size={17} color={colors.text} />
          </Pressable>
        </View>
        <View style={styles.finalInstruction}>
          <Text style={styles.finalEyebrow}>LANGKAH TERAKHIR</Text>
          <Text style={styles.finalText}>Tujuan Anda berada di ujung koridor sebelah kanan.</Text>
        </View>
        <View style={styles.arrivalCard}>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10 }}>
            <Text style={styles.arrivalTitle}>{destination.name}</Text>
            <View style={styles.nearTag}>
              <Text style={styles.nearTagText}>Dekat</Text>
            </View>
          </View>
          <Text style={styles.arrivalLandmark}>Patokan: di samping papan pengumuman, seberang Ruang 202.</Text>
          <Button label="Saya sudah sampai" icon="map-pin" onPress={() => navigate('arrival')} style={{ height: 46 }} />
        </View>
      </View>
      <HomeIndicator />
    </Screen>
  );
}

const styles = StyleSheet.create({
  mapTop: { flexDirection: 'row', alignItems: 'center', gap: 10, paddingHorizontal: 16, paddingTop: 4 },
  smallBtn: {
    width: 42,
    height: 42,
    borderRadius: 14,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
  floorSelectorWrap: { position: 'absolute', right: 12, top: 16 },
  mapLevelChip: {
    position: 'absolute',
    left: 12,
    top: 16,
    height: 30,
    paddingHorizontal: 10,
    borderRadius: 9,
    backgroundColor: 'rgba(255,255,255,0.92)',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    ...shadow.card,
  },
  mapLevelText: { fontFamily: fonts.semibold, fontSize: 10.5, color: colors.text },
  mapControls: { position: 'absolute', right: 14, top: '52%', gap: 6 },
  mapCard: {
    position: 'absolute',
    left: 16,
    right: 16,
    bottom: 16,
    minHeight: 76,
    borderRadius: 18,
    backgroundColor: colors.surface,
    paddingHorizontal: 14,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    ...shadow.sheet,
  },
  mapCardIcon: { width: 40, height: 40, borderRadius: 12, backgroundColor: colors.primary100, alignItems: 'center', justifyContent: 'center' },
  mapCardTitle: { fontFamily: fonts.bold, fontSize: 13, color: colors.text },
  mapCardSub: { fontFamily: fonts.body, fontSize: 10, color: colors.textSecondary },
  mapRouteBtn: { height: 38, paddingHorizontal: 16, borderRadius: 11, backgroundColor: colors.primary700, alignItems: 'center', justifyContent: 'center' },
  mapRouteBtnText: { fontFamily: fonts.semibold, fontSize: 12, color: '#FFFFFF' },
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
  navTop: { position: 'absolute', left: 16, right: 16, top: 50, flexDirection: 'row', alignItems: 'center', gap: 10 },
  floorPill: {
    height: 38,
    paddingHorizontal: 14,
    borderRadius: 999,
    backgroundColor: 'rgba(255,255,255,0.94)',
    borderWidth: 1,
    borderColor: colors.border,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    ...shadow.card,
  },
  floorPillText: { fontFamily: fonts.bold, fontSize: 11.5, color: colors.text },
  instructionCard: {
    position: 'absolute',
    left: 16,
    right: 16,
    top: 104,
    borderRadius: 18,
    backgroundColor: colors.primary900,
    padding: 18,
    gap: 8,
    ...shadow.sheet,
  },
  instructionEyebrow: { fontFamily: fonts.semibold, fontSize: 9.5, letterSpacing: 1.1, color: colors.accent500 },
  instructionIcon: { width: 42, height: 42, borderRadius: 13, backgroundColor: 'rgba(255,255,255,0.12)', alignItems: 'center', justifyContent: 'center' },
  instructionText: { flex: 1, fontFamily: fonts.heading, fontSize: 18, lineHeight: 24, color: '#FFFFFF' },
  progressCard: {
    position: 'absolute',
    left: 16,
    right: 16,
    bottom: 14,
    borderRadius: 20,
    backgroundColor: colors.surface,
    padding: 16,
    gap: 10,
    ...shadow.sheet,
  },
  progressLabel: { fontFamily: fonts.semibold, fontSize: 9, letterSpacing: 0.8, color: colors.textTertiary },
  progressEta: { fontFamily: fonts.semibold, fontSize: 10, color: colors.primary700 },
  progressTrack: { height: 6, borderRadius: 999, backgroundColor: '#E9EDF5', overflow: 'hidden' },
  progressFill: { height: 6, borderRadius: 999, backgroundColor: colors.primary500 },
  progressDestIcon: { width: 34, height: 34, borderRadius: 10, backgroundColor: colors.primary100, alignItems: 'center', justifyContent: 'center' },
  progressDestTitle: { fontFamily: fonts.bold, fontSize: 12.5, color: colors.text },
  progressDestSub: { fontFamily: fonts.body, fontSize: 10, color: colors.textSecondary },
  endBtn: { height: 32, paddingHorizontal: 12, borderRadius: 10, backgroundColor: colors.error50, alignItems: 'center', justifyContent: 'center' },
  endBtnText: { fontFamily: fonts.semibold, fontSize: 10.5, color: colors.error },
  dialogLayer: {
    position: 'absolute',
    left: 0,
    right: 0,
    top: 0,
    bottom: 0,
    backgroundColor: colors.scrim,
    justifyContent: 'center',
    paddingHorizontal: 20,
  },
  dialog: { backgroundColor: colors.surface, borderRadius: 22, padding: 20, gap: 10, ...shadow.sheet },
  dialogIcon: { width: 46, height: 46, borderRadius: 14, backgroundColor: colors.error50, alignItems: 'center', justifyContent: 'center' },
  dialogTitle: { fontFamily: fonts.display, fontSize: 20, color: colors.text },
  dialogBody: { fontFamily: fonts.body, fontSize: 12, lineHeight: 18, color: colors.textSecondary },

  transitionTop: { position: 'absolute', left: 16, right: 16, top: 50, flexDirection: 'row', justifyContent: 'space-between' },
  transitionSheet: {
    flex: 1,
    marginTop: -26,
    borderTopLeftRadius: 28,
    borderTopRightRadius: 28,
    backgroundColor: colors.surface,
    paddingHorizontal: 20,
    paddingTop: 16,
    paddingBottom: 4,
    gap: 14,
    ...shadow.sheet,
  },
  transitionBadge: {
    alignSelf: 'center',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    height: 28,
    paddingHorizontal: 12,
    borderRadius: 999,
    backgroundColor: colors.warning50,
  },
  transitionBadgeText: { fontFamily: fonts.semibold, fontSize: 10.5, color: colors.warningInk },
  transitionTitle: { fontFamily: fonts.display, fontSize: 23, lineHeight: 29, color: colors.text, textAlign: 'center' },
  transitionBody: { fontFamily: fonts.body, fontSize: 12, lineHeight: 18, color: colors.textSecondary, textAlign: 'center', paddingHorizontal: 4 },
  elevation: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 10, paddingVertical: 4 },
  elevationPill: {
    width: 74,
    height: 46,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.surface,
    alignItems: 'center',
    justifyContent: 'center',
  },
  elevationNumber: { fontFamily: fonts.display, fontSize: 17, color: colors.textSecondary },
  elevationLabel: { fontFamily: fonts.semibold, fontSize: 8, color: colors.textTertiary },

  lastTop: { position: 'absolute', left: 16, right: 16, top: 50, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 10 },
  lastPill: {
    height: 38,
    paddingHorizontal: 14,
    borderRadius: 999,
    backgroundColor: 'rgba(255,255,255,0.94)',
    borderWidth: 1,
    borderColor: colors.border,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    ...shadow.card,
  },
  lastPillText: { fontFamily: fonts.semibold, fontSize: 11, color: colors.text },
  finalInstruction: {
    position: 'absolute',
    left: 16,
    right: 16,
    top: 112,
    borderRadius: 18,
    backgroundColor: colors.primary900,
    padding: 16,
    gap: 6,
    ...shadow.sheet,
  },
  finalEyebrow: { fontFamily: fonts.semibold, fontSize: 9.5, letterSpacing: 1, color: colors.accent500 },
  finalText: { fontFamily: fonts.heading, fontSize: 17, lineHeight: 23, color: '#FFFFFF' },
  arrivalCard: {
    position: 'absolute',
    left: 16,
    right: 16,
    bottom: 14,
    borderRadius: 20,
    backgroundColor: colors.surface,
    padding: 16,
    gap: 10,
    ...shadow.sheet,
  },
  arrivalTitle: { flex: 1, fontFamily: fonts.display, fontSize: 17, color: colors.text },
  nearTag: { height: 24, paddingHorizontal: 9, borderRadius: 999, backgroundColor: colors.accent50, alignItems: 'center', justifyContent: 'center' },
  nearTagText: { fontFamily: fonts.bold, fontSize: 9.5, color: '#1F8C9B' },
  arrivalLandmark: { fontFamily: fonts.body, fontSize: 11, lineHeight: 16, color: colors.textSecondary },
  transitionSteps: { padding: 14, borderRadius: 14, backgroundColor: colors.bg, gap: 12 },
  transitionStepNum: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: colors.primary100,
    alignItems: 'center',
    justifyContent: 'center',
  },
  transitionStepNumText: { fontFamily: fonts.bold, fontSize: 11, color: colors.primary700 },
  transitionStepTitle: { fontFamily: fonts.semibold, fontSize: 12, color: colors.text },
  transitionStepSub: { fontFamily: fonts.body, fontSize: 10.5, color: colors.textSecondary },

  approach: { flex: 1, backgroundColor: '#EDF1F8', paddingHorizontal: 20, paddingTop: 140, paddingBottom: 190 },
  approachEnvelope: {
    flex: 1,
    borderRadius: 16,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: colors.roomBorder,
    overflow: 'hidden',
  },
  approachCorridor: { position: 'absolute', left: 0, right: 0, top: '40%', height: '14%', backgroundColor: colors.corridor },
  approachSide: { position: 'absolute', left: '46%', width: '8%', top: 0, bottom: 0, backgroundColor: colors.corridor },
  approachRoom: {
    position: 'absolute',
    borderRadius: 8,
    backgroundColor: colors.room,
    borderWidth: 1,
    borderColor: colors.roomBorder,
    padding: 8,
    justifyContent: 'flex-end',
  },
  approachRoomTag: { fontFamily: fonts.semibold, fontSize: 10, color: colors.textTertiary },
  approachTarget: { backgroundColor: colors.primary100, borderColor: colors.primary500, borderWidth: 2, justifyContent: 'center', gap: 2 },
  approachTargetTitle: { fontFamily: fonts.display, fontSize: 34, color: colors.primary900 },
  approachTargetSub: { fontFamily: fonts.semibold, fontSize: 11, color: colors.primary700 },
  approachTargetNote: { fontFamily: fonts.body, fontSize: 9.5, color: colors.primary700 },
  approachRouteH: { position: 'absolute', left: '10%', top: '46.5%', width: '64%', height: 5, borderRadius: 999, backgroundColor: colors.primary500 },
  approachRouteV: { position: 'absolute', left: '71%', top: '46.5%', width: 5, height: '12%', borderRadius: 999, backgroundColor: colors.primary500 },
  approachCurrent: {
    position: 'absolute',
    left: '10%',
    top: '46.5%',
    width: 18,
    height: 18,
    borderRadius: 9,
    backgroundColor: colors.primary500,
    borderWidth: 3,
    borderColor: '#FFFFFF',
    marginLeft: -7,
    marginTop: -7,
  },
  approachCurrentDot: { flex: 1 },
  approachHere: {
    position: 'absolute',
    left: '4%',
    top: '50%',
    fontFamily: fonts.semibold,
    fontSize: 9,
    color: colors.primary700,
    backgroundColor: 'rgba(255,255,255,0.9)',
    paddingHorizontal: 5,
    paddingVertical: 2,
    borderRadius: 5,
  },
  approachDest: { position: 'absolute', left: '71%', top: '55%', marginLeft: -18, marginTop: -6 },
  approachDestPin: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: colors.primary700,
    borderWidth: 3,
    borderColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
    ...shadow.card,
  },
  approachBoard: {
    position: 'absolute',
    left: '38%',
    top: '40%',
    height: '14%',
    width: '10%',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 2,
  },
  approachBoardText: { fontFamily: fonts.body, fontSize: 8, color: colors.textSecondary },
  progressRail: { position: 'absolute', left: 0, top: 44, width: 128, height: 4, backgroundColor: colors.primary500 },
  navSheetV2: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    borderTopLeftRadius: 26,
    borderTopRightRadius: 26,
    backgroundColor: colors.surface,
    paddingHorizontal: 20,
    paddingTop: 16,
    paddingBottom: 10,
    gap: 8,
    ...shadow.sheet,
  },
  navEyebrow: { fontFamily: fonts.semibold, fontSize: 10, letterSpacing: 0.7, color: colors.primary700 },
  audioTag: { flexDirection: 'row', alignItems: 'center', gap: 4, height: 22, paddingHorizontal: 8, borderRadius: 6, backgroundColor: colors.bg },
  audioTagText: { fontFamily: fonts.body, fontSize: 9.5, color: colors.textSecondary },
  instrRowV2: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  instrBoxV2: { width: 48, height: 48, borderRadius: 14, backgroundColor: colors.primary100, alignItems: 'center', justifyContent: 'center' },
  instrTextV2: { flex: 1, fontFamily: fonts.display, fontSize: 21, lineHeight: 27, color: colors.text },
  hintV2: { fontFamily: fonts.body, fontSize: 12, lineHeight: 17, color: colors.textSecondary },
  destRowV2: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    paddingVertical: 9,
    borderTopWidth: 1,
    borderBottomWidth: 1,
    borderColor: colors.border,
  },
  destRowTextV2: { flex: 1, fontFamily: fonts.body, fontSize: 12, color: colors.text },
  endLinkV2: { fontFamily: fonts.semibold, fontSize: 11, color: colors.textSecondary, textAlign: 'center' },
});
