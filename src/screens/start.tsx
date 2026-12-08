import React, { useEffect, useState } from 'react';
import { Image, Pressable, StyleSheet, Text, View } from 'react-native';
import { useApp } from '../state';
import { Button, HomeIndicator, Icon, IconKey, PhoneStatusBar, Screen } from '../ui';
import { colors, fonts, radius, shadow } from '../theme';

export function SplashScreen() {
  const { replace } = useApp();
  useEffect(() => {
    const t = setTimeout(() => replace('onboarding', { index: 1 }), 1800);
    return () => clearTimeout(t);
  }, [replace]);

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel="Way2Go dengan SONA, lanjutkan"
      onPress={() => replace('onboarding', { index: 1 })}
      style={styles.splash}
    >
      <PhoneStatusBar dark />
      <View style={styles.glowA} />
      <View style={styles.glowB} />
      <View style={styles.splashBody}>
        <View style={styles.mascotHalo}>
          <View style={styles.haloOuter} />
          <View style={styles.haloInner} />
          <Image source={require('../../assets/sona.png')} style={styles.mascot} resizeMode="contain" />
        </View>
        <View style={styles.wordmark}>
          <Text style={styles.word}>Way</Text>
          <Text style={[styles.word, { color: colors.accent500 }]}>2</Text>
          <Text style={styles.word}>Go</Text>
        </View>
        <Text style={styles.tagline}>Don't Just Arrive. Know What's Next.</Text>
        <View style={styles.sonaBadge}>
          <Image source={require('../../assets/sona-icon.png')} style={styles.badgeIcon} resizeMode="contain" />
          <Text style={styles.sonaBadgeText}>Didukung SONA · panduan suara</Text>
        </View>
        <Text style={styles.sonaMicro}>Pradita University · SONA masih eksperimental.</Text>
      </View>
      <View style={styles.splashFooter}>
        <View style={styles.loadingTrack}>
          <View style={styles.loadingFill} />
        </View>
        <Text style={styles.loadingText}>Menyiapkan peta kampus…</Text>
      </View>
      <HomeIndicator dark />
    </Pressable>
  );
}

const SLIDES: {
  eyebrow: string;
  title: string;
  body: string;
  cta: string;
}[] = [
  {
    eyebrow: 'LANGKAH 1 DARI 3',
    title: 'Temukan tujuanmu di kampus',
    body: 'Cari ruang kelas, laboratorium, atau layanan administrasi dengan nama ruangan maupun kategori.',
    cta: 'Lanjut',
  },
  {
    eyebrow: 'LANGKAH 2 DARI 3',
    title: 'Navigasi setiap lantai',
    body: 'Ikuti rute di dalam gedung, dari koridor hingga tangga dan lift, tanpa kehilangan arah.',
    cta: 'Lanjut',
  },
  {
    eyebrow: 'LANGKAH 3 DARI 3',
    title: 'Tahu apa yang harus dilakukan',
    body: 'Setelah tiba, Way2Go menampilkan panduan langkah demi langkah sesuai tujuanmu.',
    cta: 'Mulai Sekarang',
  },
];

export function OnboardingScreen({ index = 1 }: { index?: number }) {
  const { navigate, replace } = useApp();
  const [slide, setSlide] = useState(Math.min(Math.max(index, 1), 3));
  const data = SLIDES[slide - 1];

  return (
    <Screen>
      <View style={styles.onboardTop}>
        <Pressable onPress={() => replace('tabs')} accessibilityRole="button" accessibilityLabel="Lewati onboarding" hitSlop={8}>
          <Text style={styles.skip}>Lewati</Text>
        </Pressable>
      </View>
      <View style={styles.onboardBody}>
        <View style={styles.artCard}>{slide === 1 ? <ArtFind /> : slide === 2 ? <ArtFloors /> : <ArtGuide />}</View>
        <View style={{ gap: 12 }}>
          <Text style={styles.eyebrow}>{data.eyebrow}</Text>
          <Text style={styles.slideTitle}>{data.title}</Text>
          <Text style={styles.slideBody}>{data.body}</Text>
        </View>
      </View>
      <View style={styles.onboardFooter}>
        <View style={styles.dots}>
          {[1, 2, 3].map((i) => (
            <View key={i} style={[styles.dot, i === slide && styles.dotActive]} />
          ))}
        </View>
        <Button
          label={data.cta}
          onPress={() => {
            if (slide === 3) replace('tabs');
            else setSlide(slide + 1);
          }}
        />
      </View>
      <HomeIndicator />
    </Screen>
  );
}

function ArtFind() {
  return (
    <View style={{ flex: 1 }}>
      <View style={styles.artBlob} />
      <View style={styles.miniMap}>
        <View style={styles.miniCorridor} />
        {[0, 1, 2, 3].map((i) => (
          <View key={`t${i}`} style={[styles.miniRoom, { left: 16 + i * 78, top: 46, width: i === 1 ? 60 : 70 }]} />
        ))}
        {[0, 1, 2, 3].map((i) => (
          <View key={`b${i}`} style={[styles.miniRoom, { left: 16 + i * 78, top: 156, width: i === 2 ? 58 : 70 }]} />
        ))}
      </View>
      <View style={styles.artSearch}>
        <Icon name="search" size={16} color={colors.primary700} />
        <Text style={styles.artSearchText}>Ruang Kelas 201</Text>
      </View>
      <View style={styles.artPin}>
        <Icon name="map-pin" size={18} color="#FFFFFF" />
      </View>
      <View style={styles.artChip}>
        <Text style={styles.artChipText}>Lantai 2 · 201</Text>
      </View>
    </View>
  );
}

function ArtFloors() {
  return (
    <View style={{ flex: 1 }}>
      <View style={styles.artBlob} />
      <View style={[styles.floorCard, { top: 112, left: 52 }]}>
        <Text style={styles.floorCardLabel}>LANTAI 2</Text>
        <View style={styles.floorCorridor} />
        <View style={styles.floorRoute} />
        {[0, 1, 2, 3].map((i) => (
          <View key={i} style={[styles.floorRoom, { left: 14 + i * 58 }]} />
        ))}
      </View>
      <View style={[styles.floorCard, { top: 40, left: 52 }]}>
        <Text style={styles.floorCardLabel}>LANTAI 1</Text>
        <View style={styles.floorCorridor} />
        <View style={styles.floorRoute} />
        {[0, 1, 2, 3].map((i) => (
          <View key={i} style={[styles.floorRoom, { left: 14 + i * 58 }]} />
        ))}
      </View>
      <View style={styles.connector}>
        <Icon name="chevrons-up-down" size={17} color={colors.warning} />
      </View>
      <View style={styles.floorCallout}>
        <Text style={styles.floorCalloutText}>Naik 1 lantai</Text>
      </View>
    </View>
  );
}

function ArtGuide() {
  return (
    <View style={{ flex: 1 }}>
      <View style={styles.artBlobGreen} />
      <View style={styles.guideCard}>
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
          <View style={styles.guideIcon}>
            <Icon name="list-checks" size={16} color={colors.primary700} />
          </View>
          <Text style={styles.guideTitle}>Panduan Setelah Tiba</Text>
        </View>
        {[
          ['Siapkan dokumen', true],
          ['Ambil nomor antrean', true],
          ['Datangi meja layanan', false],
        ].map(([label, done], i) => (
          <View key={i} style={styles.guideRow}>
            <View style={[styles.guideCheck, { backgroundColor: done ? colors.success : colors.surface, borderWidth: done ? 0 : 1.5 }]}>
              {done ? <Icon name="check" size={12} color="#FFFFFF" /> : null}
            </View>
            <Text style={[styles.guideTask, { color: done ? colors.textTertiary : colors.text }]}>{label as string}</Text>
          </View>
        ))}
      </View>
      <View style={styles.guideBadge}>
        <Icon name="circle-check" size={14} color={colors.accent500} />
        <Text style={styles.guideBadgeText}>2 dari 3 selesai</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  splash: {
    flex: 1,
    backgroundColor: colors.primary900,
    overflow: 'hidden',
  },
  glowA: {
    position: 'absolute',
    width: 360,
    height: 360,
    borderRadius: 180,
    backgroundColor: 'rgba(53,184,201,0.12)',
    top: -120,
    right: -110,
  },
  glowB: {
    position: 'absolute',
    width: 300,
    height: 300,
    borderRadius: 150,
    backgroundColor: 'rgba(71,120,216,0.18)',
    bottom: -60,
    left: -100,
  },
  splashBody: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: 14, paddingHorizontal: 32 },
  mascotHalo: { width: 300, height: 300, alignItems: 'center', justifyContent: 'center' },
  haloOuter: { position: 'absolute', width: 280, height: 280, borderRadius: 140, backgroundColor: 'rgba(53,184,201,0.08)' },
  haloInner: { position: 'absolute', width: 220, height: 220, borderRadius: 110, backgroundColor: 'rgba(53,184,201,0.12)' },
  mascot: { width: 204, height: 222 },
  wordmark: { flexDirection: 'row', alignItems: 'center' },
  word: { fontFamily: fonts.display, fontSize: 42, color: '#FFFFFF', letterSpacing: -1 },
  tagline: { fontFamily: fonts.body, fontSize: 14, color: '#C7D4EC', textAlign: 'center' },
  sonaBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 7,
    height: 30,
    paddingLeft: 5,
    paddingRight: 12,
    borderRadius: 999,
    backgroundColor: 'rgba(255,255,255,0.08)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.12)',
    marginTop: 6,
  },
  badgeIcon: { width: 20, height: 20, borderRadius: 10 },
  sonaBadgeText: { fontFamily: fonts.medium, fontSize: 11, color: '#D7E2F5' },
  sonaMicro: { fontFamily: fonts.body, fontSize: 10.5, color: '#8FA3C7', marginTop: 2 },
  splashFooter: { alignItems: 'center', gap: 16, paddingBottom: 26 },
  loadingTrack: { width: 120, height: 3, borderRadius: 999, backgroundColor: 'rgba(255,255,255,0.15)' },
  loadingFill: { width: 56, height: 3, borderRadius: 999, backgroundColor: colors.accent500 },
  loadingText: { fontFamily: fonts.body, fontSize: 10.5, color: 'rgba(255,255,255,0.6)' },

  onboardTop: { height: 48, paddingHorizontal: 20, alignItems: 'flex-end', justifyContent: 'center' },
  skip: { fontFamily: fonts.semibold, fontSize: 13, color: colors.textSecondary },
  onboardBody: { flex: 1, paddingHorizontal: 20, gap: 20, paddingBottom: 8 },
  artCard: {
    flex: 1,
    minHeight: 250,
    borderRadius: radius.xl,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    overflow: 'hidden',
  },
  artBlob: {
    position: 'absolute',
    width: 220,
    height: 220,
    borderRadius: 110,
    backgroundColor: colors.accent50,
    top: -40,
    right: -30,
  },
  artBlobGreen: {
    position: 'absolute',
    width: 200,
    height: 200,
    borderRadius: 100,
    backgroundColor: colors.success50,
    bottom: -50,
    right: -30,
  },
  miniMap: {
    position: 'absolute',
    left: 22,
    top: 66,
    right: 22,
    height: 214,
    borderRadius: 16,
    backgroundColor: '#F4F7FD',
    borderWidth: 1,
    borderColor: colors.border,
    overflow: 'hidden',
  },
  miniCorridor: { position: 'absolute', left: 0, right: 0, top: 92, height: 32, backgroundColor: colors.corridor },
  miniRoom: { position: 'absolute', height: 54, borderRadius: 5, backgroundColor: colors.room, borderWidth: 1, borderColor: colors.roomBorder },
  artSearch: {
    position: 'absolute',
    left: 38,
    top: 26,
    right: 38,
    height: 46,
    borderRadius: 12,
    backgroundColor: '#FFFFFF',
    borderWidth: 1.5,
    borderColor: colors.primary700,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    paddingHorizontal: 12,
    ...shadow.card,
  },
  artSearchText: { fontFamily: fonts.semibold, fontSize: 13, color: colors.text },
  artPin: {
    position: 'absolute',
    left: '47%',
    top: 170,
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: colors.primary700,
    borderWidth: 3,
    borderColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
    ...shadow.card,
  },
  artChip: {
    position: 'absolute',
    right: 30,
    bottom: 26,
    height: 34,
    borderRadius: 999,
    paddingHorizontal: 14,
    backgroundColor: colors.primary700,
    alignItems: 'center',
    justifyContent: 'center',
  },
  artChipText: { fontFamily: fonts.semibold, fontSize: 11, color: '#FFFFFF' },
  floorCard: {
    position: 'absolute',
    width: 254,
    height: 118,
    borderRadius: 16,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: colors.border,
    ...shadow.card,
  },
  floorCardLabel: { fontFamily: fonts.bold, fontSize: 9, letterSpacing: 0.6, color: colors.primary700, marginLeft: 14, marginTop: 12 },
  floorCorridor: { position: 'absolute', left: 14, right: 14, top: 48, height: 20, backgroundColor: colors.corridor, borderRadius: 4 },
  floorRoute: { position: 'absolute', left: 14, top: 55, width: 140, height: 4, borderRadius: 999, backgroundColor: colors.primary500 },
  floorRoom: { position: 'absolute', top: 78, width: 46, height: 26, borderRadius: 4, backgroundColor: colors.room, borderWidth: 1, borderColor: colors.roomBorder },
  connector: {
    position: 'absolute',
    left: '59%',
    top: 138,
    width: 38,
    height: 38,
    borderRadius: 12,
    backgroundColor: colors.warning50,
    borderWidth: 1.5,
    borderColor: colors.warning,
    alignItems: 'center',
    justifyContent: 'center',
  },
  floorCallout: {
    position: 'absolute',
    right: 34,
    top: 186,
    height: 38,
    borderRadius: 12,
    paddingHorizontal: 14,
    backgroundColor: colors.primary900,
    alignItems: 'center',
    justifyContent: 'center',
  },
  floorCalloutText: { fontFamily: fonts.semibold, fontSize: 11, color: '#FFFFFF' },
  guideCard: {
    position: 'absolute',
    left: 28,
    top: 36,
    right: 28,
    borderRadius: 18,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: colors.border,
    padding: 16,
    gap: 10,
    ...shadow.card,
  },
  guideIcon: { width: 30, height: 30, borderRadius: 9, backgroundColor: colors.primary100, alignItems: 'center', justifyContent: 'center' },
  guideTitle: { fontFamily: fonts.heading, fontSize: 13, color: colors.text },
  guideRow: { flexDirection: 'row', alignItems: 'center', gap: 9, paddingVertical: 4, borderBottomWidth: 1, borderBottomColor: colors.divider },
  guideCheck: { width: 20, height: 20, borderRadius: 6, borderColor: '#C6CCDA', alignItems: 'center', justifyContent: 'center' },
  guideTask: { fontFamily: fonts.body, fontSize: 11.5 },
  guideBadge: {
    position: 'absolute',
    left: 30,
    bottom: 24,
    height: 36,
    borderRadius: 999,
    paddingHorizontal: 14,
    backgroundColor: colors.primary900,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  guideBadgeText: { fontFamily: fonts.semibold, fontSize: 10.5, color: '#FFFFFF' },

  onboardFooter: { paddingHorizontal: 20, paddingTop: 14, paddingBottom: 4, gap: 18 },
  dots: { flexDirection: 'row', justifyContent: 'center', gap: 7 },
  dot: { width: 7, height: 7, borderRadius: 999, backgroundColor: '#CBD5E5' },
  dotActive: { width: 24, backgroundColor: colors.primary700 },
  eyebrow: { fontFamily: fonts.semibold, fontSize: 10, letterSpacing: 1.2, color: colors.accent500 },
  slideTitle: { fontFamily: fonts.display, fontSize: 25, lineHeight: 31, color: colors.text, letterSpacing: -0.4 },
  slideBody: { fontFamily: fonts.body, fontSize: 13.5, lineHeight: 21, color: colors.textSecondary },
});
