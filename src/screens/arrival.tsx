import React from 'react';
import Svg, { Circle } from 'react-native-svg';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useApp } from '../state';
import { BackHeader, Button, Checkbox, HomeIndicator, Icon, InfoBanner, Screen } from '../ui';
import { colors, fonts, shadow } from '../theme';

export function ArrivalScreen() {
  const { destination, navigate, resetJourney, saved, toggleSaved } = useApp();
  const isSaved = saved.includes(destination.id);
  return (
    <Screen>
      <View style={{ flexDirection: 'row', justifyContent: 'flex-end', paddingHorizontal: 20, height: 40 }}>
        <Pressable
          onPress={() => toggleSaved(destination.id)}
          accessibilityRole="button"
          accessibilityLabel={isSaved ? 'Hapus simpanan' : 'Simpan lokasi'}
          style={styles.closeBtn}
        >
          <Icon name="bookmark" size={17} color={isSaved ? colors.primary700 : colors.textSecondary} />
        </Pressable>
      </View>
      <View style={styles.arrivalBody}>
        <View style={styles.figure}>
          <View style={styles.halo} />
          <View style={styles.ring} />
          <View style={styles.checkCircle}>
            <Icon name="check" size={38} color="#FFFFFF" />
          </View>
        </View>
        <Text style={styles.eyebrow}>KEDATANGAN TERKONFIRMASI</Text>
        <Text style={styles.title}>Anda telah sampai!</Text>
        <Text style={styles.body}>Pastikan nomor ruangan sesuai sebelum melanjutkan.</Text>
        <View style={styles.roomCard}>
          <View style={styles.roomIcon}>
            <Icon name="door-open" size={21} color={colors.primary700} />
          </View>
          <View style={{ flex: 1, gap: 1 }}>
            <Text style={styles.roomName}>{destination.name}</Text>
            <Text style={styles.roomMeta}>
              Lantai {destination.floor} · {destination.wing} · {destination.building}
            </Text>
          </View>
          <View style={styles.arrivedTag}>
            <Text style={styles.arrivedTagText}>Tiba</Text>
          </View>
        </View>
        <View style={styles.guideTeaser}>
          <View style={styles.teaserIcon}>
            <Icon name="list-checks" size={18} color="#1F8C9B" />
          </View>
          <View style={{ flex: 1 }}>
            <Text style={styles.teaserTitle}>Panduan setelah tiba</Text>
            <Text style={styles.teaserBody}>{destination.guide?.length ?? 0} langkah sebelum masuk kelas</Text>
          </View>
          <Icon name="chevron-right" size={16} color="#1F8C9B" />
        </View>
        <InfoBanner tone="info" icon="info">
          Kedatangan dikonfirmasi oleh Anda. Way2Go belum memakai pelacakan posisi otomatis.
        </InfoBanner>
        <View style={{ flex: 1 }} />
        <Button label="Lihat Panduan Selanjutnya" icon="list-checks" onPress={() => navigate('guide')} />
        <Button label="Kembali ke Beranda" variant="ghost" onPress={resetJourney} style={{ height: 36, marginTop: 6 }} />
      </View>
      <HomeIndicator />
    </Screen>
  );
}

export function GuideScreen() {
  const { back, destination, tasks, toggleTask, guideProgress, navigate, arrivedAt, showToast } = useApp();
  const steps = destination.guide ?? [];
  const state = tasks[destination.id] ?? new Array(steps.length).fill(false);
  const { done, total } = guideProgress(destination.id);
  const complete = total > 0 && done === total;
  const percent = total ? Math.round((done / total) * 100) : 0;
  const circumference = 2 * Math.PI * 28;

  return (
    <Screen>
      <BackHeader
        title="Panduan setelah tiba"
        onBack={back}
        right={
          <Pressable style={styles.closeBtn} accessibilityRole="button" accessibilityLabel="Opsi panduan">
            <Icon name="settings" size={18} color={colors.textSecondary} />
          </Pressable>
        }
      />
      <View style={styles.guideBody}>
        <View style={styles.guideDest}>
          <View style={styles.guideDestIcon}>
            <Icon name="door-open" size={21} color="#FFFFFF" />
          </View>
          <View style={{ flex: 1, gap: 1 }}>
            <Text style={styles.guideEyebrow}>ANDA TELAH TIBA DI</Text>
            <Text style={styles.guideDestTitle}>{destination.name}</Text>
            <Text style={styles.guideDestSub}>Lantai {destination.floor} · {arrivedAt}</Text>
          </View>
        </View>

        <View style={styles.progressCard}>
          <View style={styles.ringWrap}>
            <Svg width={72} height={72}>
              <Circle cx={36} cy={36} r={28} stroke="#E9EDF5" strokeWidth={7} fill="none" />
              {percent > 0 ? (
                <Circle
                  cx={36}
                  cy={36}
                  r={28}
                  stroke={colors.success}
                  strokeWidth={7}
                  fill="none"
                  strokeLinecap="round"
                  strokeDasharray={`${(percent / 100) * circumference} ${circumference}`}
                  transform="rotate(-90 36 36)"
                />
              ) : null}
            </Svg>
            <View style={styles.ringLabel}>
              <Text style={styles.ringValue}>{percent}%</Text>
            </View>
          </View>
          <View style={{ flex: 1, gap: 2 }}>
            <Text style={styles.progressTitle}>{done} dari {total} tugas</Text>
            <Text style={styles.progressSub}>Langkah mengikuti tujuan ini</Text>
          </View>
          <Pressable
            onPress={() => showToast('Panduan mengikuti data tujuan ini')}
            accessibilityRole="button"
            accessibilityLabel="Ubah panduan"
            style={styles.editTasks}
          >
            <Icon name="settings" size={12} color={colors.primary700} />
            <Text style={styles.editTasksText}>Ubah</Text>
          </Pressable>
        </View>

        <ScrollView style={{ flex: 1 }} showsVerticalScrollIndicator={false} contentContainerStyle={{ gap: 8 }}>
          {steps.map((step, i) => {
            const checked = !!state[i];
            return (
              <Pressable
                key={i}
                onPress={() => toggleTask(destination.id, i)}
                accessibilityRole="checkbox"
                accessibilityState={{ checked }}
                accessibilityLabel={step.title}
                style={[styles.task, checked && { borderColor: '#E2EEE7' }]}
              >
                <Checkbox checked={checked} onPress={() => toggleTask(destination.id, i)} accessibilityLabel={step.title} />
                <View style={{ flex: 1, gap: 2 }}>
                  <Text style={[styles.taskTitle, checked && { color: colors.textTertiary }]}>{step.title}</Text>
                  <Text style={styles.taskDesc}>{step.detail}</Text>
                </View>
                <Text style={styles.taskIndex}>{i + 1}/{steps.length}</Text>
              </Pressable>
            );
          })}
          <Pressable style={styles.helpCard} accessibilityRole="button" accessibilityLabel="Hubungi admin gedung" onPress={() => showToast('Bantuan gedung belum tersambung di MVP')}>
            <View style={styles.helpIcon}>
              <Icon name="send" size={16} color={colors.textSecondary} />
            </View>
            <View style={{ flex: 1, gap: 1 }}>
              <Text style={styles.helpTitle}>Butuh bantuan ruangan?</Text>
              <Text style={styles.helpSub}>Hubungi admin gedung melalui layanan kampus.</Text>
            </View>
            <Icon name="chevron-right" size={16} color={colors.textTertiary} />
          </Pressable>
          <InfoBanner tone="accent" icon="info">
            Langkah ini contoh untuk ruang kelas. Prosedur resmi menyusul setelah data ruangan diverifikasi.
          </InfoBanner>
        </ScrollView>

        <Text style={styles.hint}>
          {complete ? 'Semua langkah selesai.' : `Selesaikan ${total - done} langkah lagi untuk menutup panduan.`}
        </Text>
        <Button
          label="Selesaikan Panduan"
          variant={complete ? 'primary' : 'disabled'}
          disabled={!complete}
          onPress={() => navigate('complete')}
        />
      </View>
      <HomeIndicator />
    </Screen>
  );
}

export function CompleteScreen() {
  const { destination, history, completeVisit } = useApp();
  const entry = history[0];
  return (
    <Screen>
      <View style={styles.completeBody}>
        <View style={styles.figure}>
          <View style={[styles.halo, { backgroundColor: colors.success50 }]} />
          <View style={styles.ring} />
          <View style={styles.checkCircle}>
            <Icon name="check" size={38} color="#FFFFFF" />
          </View>
        </View>
        <Text style={[styles.eyebrow, { color: colors.success }]}>PANDUAN SELESAI</Text>
        <Text style={styles.title}>Semua selesai!</Text>
        <Text style={styles.body}>
          Semoga aktivitasmu berjalan lancar. Kamu bisa membuka panduan ini lagi kapan saja dari Riwayat.
        </Text>
        <View style={styles.summary}>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10 }}>
            <View style={styles.roomIcon}>
              <Icon name="door-open" size={18} color={colors.primary700} />
            </View>
            <View style={{ flex: 1, gap: 1 }}>
              <Text style={styles.roomName}>{destination.name}</Text>
              <Text style={styles.roomMeta}>Lantai {destination.floor} · Selesai {entry?.time.split(' · ')[0] ?? '09:47'}</Text>
            </View>
          </View>
          <Text style={styles.summaryTasks}>{destination.guide?.length ?? 0} dari {destination.guide?.length ?? 0} langkah diselesaikan</Text>
        </View>
        <View style={{ flexDirection: 'row', gap: 8 }}>
          {[
            ['Lobi', 'Titik awal'],
            ['3 segmen', 'Rute'],
            [`${destination.route?.transitions ?? 0} transisi`, 'Perpindahan'],
          ].map(([value, label]) => (
            <View key={label} style={styles.tripStat}>
              <Text style={styles.tripValue}>{value}</Text>
              <Text style={styles.tripLabel}>{label}</Text>
            </View>
          ))}
        </View>
        <View style={{ flex: 1 }} />
        <Button label="Kembali ke Beranda" icon="house" onPress={completeVisit} />
        <Button label="Lihat riwayat aktivitas" variant="ghost" onPress={completeVisit} style={{ height: 36, marginTop: 6 }} />
      </View>
      <HomeIndicator />
    </Screen>
  );
}

const styles = StyleSheet.create({
  closeBtn: {
    width: 36,
    height: 36,
    borderRadius: 12,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
  arrivalBody: { flex: 1, paddingHorizontal: 24, alignItems: 'center', gap: 8, paddingBottom: 4 },
  completeBody: { flex: 1, paddingHorizontal: 24, alignItems: 'center', gap: 10, paddingTop: 14, paddingBottom: 4 },
  figure: { height: 190, width: '100%', alignItems: 'center', justifyContent: 'center' },
  halo: { position: 'absolute', width: 190, height: 190, borderRadius: 95, backgroundColor: colors.success50 },
  ring: { position: 'absolute', width: 128, height: 128, borderRadius: 64, backgroundColor: colors.surface, borderWidth: 1.5, borderColor: '#CDEBDC' },
  checkCircle: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: colors.success,
    alignItems: 'center',
    justifyContent: 'center',
    ...shadow.sheet,
  },
  eyebrow: { fontFamily: fonts.bold, fontSize: 9.5, letterSpacing: 1.2, color: colors.success },
  title: { fontFamily: fonts.display, fontSize: 28, letterSpacing: -0.5, color: colors.text, textAlign: 'center' },
  body: { fontFamily: fonts.body, fontSize: 12.5, lineHeight: 19, color: colors.textSecondary, textAlign: 'center', maxWidth: 300 },
  roomCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    width: '100%',
    padding: 14,
    borderRadius: 16,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    marginTop: 4,
  },
  roomIcon: { width: 42, height: 42, borderRadius: 12, backgroundColor: colors.primary100, alignItems: 'center', justifyContent: 'center' },
  roomName: { fontFamily: fonts.bold, fontSize: 13.5, color: colors.text },
  roomMeta: { fontFamily: fonts.body, fontSize: 10.5, color: colors.textSecondary },
  arrivedTag: { height: 22, paddingHorizontal: 9, borderRadius: 999, backgroundColor: colors.success50, alignItems: 'center', justifyContent: 'center' },
  arrivedTagText: { fontFamily: fonts.bold, fontSize: 9, color: colors.success },
  guideTeaser: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    width: '100%',
    padding: 12,
    borderRadius: 14,
    backgroundColor: colors.accent50,
    borderWidth: 1,
    borderColor: '#BFE9EF',
  },
  teaserIcon: { width: 34, height: 34, borderRadius: 10, backgroundColor: '#FFFFFF', alignItems: 'center', justifyContent: 'center' },
  teaserTitle: { fontFamily: fonts.semibold, fontSize: 11.5, color: '#0F5A63' },
  teaserBody: { fontFamily: fonts.body, fontSize: 10, color: '#2C7C88' },
  summary: {
    width: '100%',
    gap: 10,
    padding: 16,
    borderRadius: 16,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
  },
  summaryTasks: { fontFamily: fonts.semibold, fontSize: 11, color: colors.success },
  tripStat: { flex: 1, alignItems: 'center', gap: 1, padding: 10, borderRadius: 12, backgroundColor: colors.surface },
  tripValue: { fontFamily: fonts.bold, fontSize: 10, color: colors.text, textAlign: 'center' },
  tripLabel: { fontFamily: fonts.body, fontSize: 9, color: colors.textTertiary },

  guideBody: { flex: 1, paddingHorizontal: 20, paddingTop: 6, gap: 12, paddingBottom: 4 },
  guideDest: { flexDirection: 'row', alignItems: 'center', gap: 12, padding: 14, borderRadius: 16, backgroundColor: colors.primary900 },
  guideDestIcon: { width: 42, height: 42, borderRadius: 12, backgroundColor: 'rgba(255,255,255,0.12)', alignItems: 'center', justifyContent: 'center' },
  guideEyebrow: { fontFamily: fonts.semibold, fontSize: 8.5, letterSpacing: 1, color: colors.accent500 },
  guideDestTitle: { fontFamily: fonts.heading, fontSize: 16, color: '#FFFFFF' },
  guideDestSub: { fontFamily: fonts.body, fontSize: 10.5, color: '#C3D0E8' },
  progressCard: {
    padding: 14,
    borderRadius: 14,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  progressTitle: { fontFamily: fonts.semibold, fontSize: 11.5, color: colors.text },
  progressPercent: { fontFamily: fonts.bold, fontSize: 11.5, color: colors.success },
  progressTrack: { height: 6, borderRadius: 999, backgroundColor: '#E9EDF5', overflow: 'hidden' },
  progressFill: { height: 6, borderRadius: 999, backgroundColor: colors.success },
  task: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 10,
    padding: 12,
    borderRadius: 14,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
  },
  taskTitle: { fontFamily: fonts.semibold, fontSize: 12.5, lineHeight: 17, color: colors.text },
  taskDesc: { fontFamily: fonts.body, fontSize: 10.5, lineHeight: 15, color: colors.textSecondary },
  helpCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    padding: 12,
    borderRadius: 14,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
  },
  helpIcon: { width: 32, height: 32, borderRadius: 10, backgroundColor: colors.bg, alignItems: 'center', justifyContent: 'center' },
  helpTitle: { fontFamily: fonts.semibold, fontSize: 11.5, color: colors.text },
  helpSub: { fontFamily: fonts.body, fontSize: 10, color: colors.textSecondary },
  hint: { fontFamily: fonts.body, fontSize: 9.5, color: colors.textTertiary, textAlign: 'center' },
  progressSub: { fontFamily: fonts.body, fontSize: 10.5, color: colors.textSecondary },
  ringWrap: { width: 72, height: 72, alignItems: 'center', justifyContent: 'center' },
  ringLabel: { position: 'absolute', alignItems: 'center', justifyContent: 'center' },
  ringValue: { fontFamily: fonts.display, fontSize: 16, color: colors.text },
  editTasks: { flexDirection: 'row', alignItems: 'center', gap: 4, height: 30, paddingHorizontal: 9, borderRadius: 8, backgroundColor: colors.bg },
  editTasksText: { fontFamily: fonts.semibold, fontSize: 10.5, color: colors.primary700 },
  taskIndex: { fontFamily: fonts.body, fontSize: 9.5, color: colors.textTertiary },
});
