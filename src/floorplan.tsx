import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { colors, fonts, shadow } from './theme';
import { Icon, IconKey } from './ui';
import { PLAN_ROOMS, ROUTE_SEGMENTS, Segment } from './data';

const TONES: Record<string, { bg: string; border: string; ink: string }> = {
  room: { bg: colors.room, border: colors.roomBorder, ink: colors.textTertiary },
  target: { bg: colors.primary100, border: colors.primary500, ink: colors.primary900 },
  targetSoft: { bg: '#EFF3FB', border: '#D5DEED', ink: colors.textSecondary },
  accent: { bg: colors.accent50, border: '#BFE9EF', ink: '#1F8C9B' },
  warm: { bg: colors.warning50, border: '#F4DAB4', ink: '#8A5A14' },
  green: { bg: colors.success50, border: '#CDEBDC', ink: '#0B6B48' },
  missing: { bg: colors.room, border: colors.roomBorder, ink: colors.textTertiary },
};

export function FloorPlan({
  floor,
  route = [],
  showRoute = false,
  destination,
  current,
  start,
  height,
  style,
  hideLabels,
}: {
  floor: number;
  route?: Segment[];
  showRoute?: boolean;
  destination?: { x: number; y: number; label?: string };
  current?: { x: number; y: number };
  start?: { x: number; y: number };
  height?: number | string;
  style?: object;
  hideLabels?: boolean;
}) {
  const rooms = PLAN_ROOMS[floor] ?? PLAN_ROOMS[2];
  const segments = route.length ? route : ROUTE_SEGMENTS[floor] ?? [];
  const scale = typeof height === 'number' && height < 270 ? 0.72 : 1;
  return (
    <View style={[styles.plan, { height: height as never }, style]} accessibilityLabel={`Denah lantai ${floor}`}>
      <View style={styles.envelope} />
      <View style={styles.corridorH} />
      <View style={styles.corridorV} />
      {rooms.map((room) => {
        const tone = TONES[room.tone ?? 'room'] ?? TONES.room;
        return (
          <View
            key={`${floor}-${room.label}`}
            style={[
              styles.roomBox,
              {
                left: `${room.x}%`,
                top: `${room.y}%`,
                width: `${room.w}%`,
                height: `${room.h}%`,
                backgroundColor: tone.bg,
                borderColor: tone.border,
                borderStyle: room.tone === 'missing' ? 'dashed' : 'solid',
              },
            ]}
          >
            {!hideLabels ? (
              <Text style={[styles.roomLabel, { color: tone.ink }]} numberOfLines={2}>
                {room.label}
              </Text>
            ) : null}
          </View>
        );
      })}
      <View style={styles.stairCore}>
        <Icon name="chevrons-up-down" size={14} color={colors.warning} />
      </View>
      <View style={styles.liftCore}>
        <Text style={styles.liftLabel}>LIFT</Text>
      </View>

      {showRoute
        ? segments.map((seg, i) => (
            <React.Fragment key={`seg-${i}`}>
              <View
                style={[
                  styles.routeHalo,
                  {
                    left: `${seg[0] - 0.8}%`,
                    top: `${seg[1] - 0.8}%`,
                    width: `${seg[2] + 1.6}%`,
                    height: `${seg[3] + 1.6}%`,
                  },
                ]}
              />
              <View
                style={[
                  styles.routeSeg,
                  {
                    left: `${seg[0]}%`,
                    top: `${seg[1]}%`,
                    width: `${seg[2]}%`,
                    height: `${seg[3]}%`,
                  },
                ]}
              />
            </React.Fragment>
          ))
        : null}

      {start ? <Marker x={start.x} y={start.y} kind="start" scale={scale} /> : null}
      {current ? <Marker x={current.x} y={current.y} kind="current" scale={scale} /> : null}
      {destination ? <Marker x={destination.x} y={destination.y} kind="destination" label={destination.label} scale={scale} /> : null}
    </View>
  );
}

export function Marker({
  x,
  y,
  kind,
  label,
  scale = 1,
}: {
  x: number;
  y: number;
  kind: 'destination' | 'current' | 'start' | 'transition';
  label?: string;
  scale?: number;
}) {
  const scaleStyle = scale !== 1 ? { transform: [{ scale }] } : undefined;
  if (kind === 'current') {
    return (
      <View style={[styles.markerWrap, { left: `${x}%`, top: `${y}%` }, scaleStyle]} pointerEvents="none">
        <View style={styles.pulse} />
        <View style={styles.currentDot} />
      </View>
    );
  }
  if (kind === 'start') {
    return (
      <View style={[styles.markerWrap, { left: `${x}%`, top: `${y}%` }, scaleStyle]} pointerEvents="none">
        <View style={styles.startCircle}>
          <Icon name="navigation" size={14} color={colors.primary700} />
        </View>
      </View>
    );
  }
  if (kind === 'transition') {
    return (
      <View style={[styles.markerWrap, { left: `${x}%`, top: `${y}%` }, scaleStyle]} pointerEvents="none">
        <View style={styles.transitionBox}>
          <Icon name="chevrons-up-down" size={16} color={colors.warning} />
        </View>
      </View>
    );
  }
  return (
    <View style={[styles.destWrap, { left: `${x}%`, top: `${y}%` }, scaleStyle]} pointerEvents="none">
      <View style={styles.pinHalo} />
      <View style={styles.pinCircle}>
        <Icon name="map-pin" size={18} color="#FFFFFF" />
      </View>
      {label ? <Text style={styles.pinLabel}>{label}</Text> : null}
    </View>
  );
}

export function FloorSelector({
  floor,
  onChange,
  floors = [3, 2, 1],
  style,
}: {
  floor: number;
  onChange?: (f: number) => void;
  floors?: number[];
  style?: object;
}) {
  return (
    <View style={[styles.floorSelector, style]}>
      {floors.map((f) => {
        const on = f === floor;
        return (
          <Pressable
            key={f}
            onPress={() => onChange?.(f)}
            accessibilityRole="button"
            accessibilityLabel={`Lantai ${f}`}
            accessibilityState={{ selected: on }}
            style={[styles.floorPill, on && { backgroundColor: colors.primary700 }]}
          >
            <Text style={[styles.floorPillText, on && { color: '#FFFFFF', fontFamily: fonts.bold }]}>{f}</Text>
          </Pressable>
        );
      })}
    </View>
  );
}

export function MapControl({ icon, onPress, label }: { icon: IconKey; onPress?: () => void; label: string }) {
  return (
    <Pressable style={styles.mapControl} onPress={onPress} accessibilityRole="button" accessibilityLabel={label}>
      <Icon name={icon} size={17} color={colors.text} />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  plan: { width: '100%', backgroundColor: colors.planBg, overflow: 'hidden' },
  envelope: {
    position: 'absolute',
    left: '4.5%',
    top: '2%',
    width: '91%',
    height: '96%',
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: colors.roomBorder,
    shadowColor: '#182230',
    shadowOpacity: 0.06,
    shadowRadius: 14,
    shadowOffset: { width: 0, height: 6 },
    elevation: 2,
  },
  corridorH: {
    position: 'absolute',
    left: '4.5%',
    top: '39%',
    width: '91%',
    height: '12%',
    backgroundColor: colors.corridor,
  },
  corridorV: {
    position: 'absolute',
    left: '46%',
    top: '2%',
    width: '7%',
    height: '96%',
    backgroundColor: colors.corridor,
  },
  roomBox: { position: 'absolute', borderRadius: 5, borderWidth: 1, padding: 5, justifyContent: 'flex-end' },
  roomLabel: { fontFamily: fonts.semibold, fontSize: 8, lineHeight: 10 },
  stairCore: {
    position: 'absolute',
    right: '6%',
    top: '22%',
    width: 34,
    height: 32,
    borderRadius: 7,
    backgroundColor: colors.warning50,
    borderWidth: 1,
    borderColor: colors.warning,
    alignItems: 'center',
    justifyContent: 'center',
  },
  liftCore: {
    position: 'absolute',
    right: '6%',
    top: '64%',
    width: 34,
    height: 34,
    borderRadius: 7,
    backgroundColor: colors.primary100,
    borderWidth: 1,
    borderColor: '#C4D3EE',
    alignItems: 'center',
    justifyContent: 'center',
  },
  liftLabel: { fontFamily: fonts.bold, fontSize: 7, color: colors.primary700 },
  routeSeg: { position: 'absolute', backgroundColor: colors.primary500, borderRadius: 999, opacity: 0.95 },
  routeHalo: { position: 'absolute', backgroundColor: 'rgba(71,120,216,0.16)', borderRadius: 999 },
  markerWrap: { position: 'absolute', width: 44, height: 44, alignItems: 'center', justifyContent: 'center', marginLeft: -22, marginTop: -22 },
  pulse: { position: 'absolute', width: 44, height: 44, borderRadius: 22, backgroundColor: 'rgba(71,120,216,0.2)' },
  currentDot: { width: 18, height: 18, borderRadius: 9, backgroundColor: colors.primary500, borderWidth: 3, borderColor: '#FFFFFF' },
  startCircle: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#FFFFFF',
    borderWidth: 2.5,
    borderColor: colors.primary700,
    alignItems: 'center',
    justifyContent: 'center',
    ...shadow.card,
  },
  transitionBox: {
    width: 34,
    height: 34,
    borderRadius: 10,
    backgroundColor: colors.warning50,
    borderWidth: 1.5,
    borderColor: colors.warning,
    alignItems: 'center',
    justifyContent: 'center',
  },
  destWrap: { position: 'absolute', width: 44, alignItems: 'center', marginLeft: -22, marginTop: -20 },
  pinHalo: { position: 'absolute', top: -6, width: 48, height: 48, borderRadius: 24, backgroundColor: 'rgba(49,86,163,0.14)' },
  pinCircle: {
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
  pinLabel: { fontFamily: fonts.bold, fontSize: 9, color: colors.primary900, marginTop: 1 },
  floorSelector: {
    width: 44,
    paddingVertical: 6,
    gap: 6,
    borderRadius: 14,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    alignItems: 'center',
    ...shadow.card,
  },
  floorPill: { width: 32, height: 30, borderRadius: 9, alignItems: 'center', justifyContent: 'center' },
  floorPillText: { fontFamily: fonts.medium, fontSize: 12, color: colors.textSecondary },
  mapControl: {
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    alignItems: 'center',
    justifyContent: 'center',
    ...shadow.card,
  },
});
