import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Animated, PanResponder, Platform, Pressable, StyleSheet, Text, View, ViewStyle } from 'react-native';
import { colors, fonts, shadow } from './theme';
import { Icon } from './ui';

type Props = {
  children: React.ReactNode;
  style?: ViewStyle;
  minScale?: number;
  maxScale?: number;
  controlsStyle?: ViewStyle;
  hint?: string;
};

const clamp = (v: number, min: number, max: number) => Math.min(max, Math.max(min, v));

export function ZoomableMap({
  children,
  style,
  minScale = 0.9,
  maxScale = 2.8,
  controlsStyle,
  hint = 'Geser · cubit · gulir untuk menjelajah',
}: Props) {
  const [size, setSize] = useState({ w: 0, h: 0 });
  const [label, setLabel] = useState('1.0×');
  const scale = useRef(new Animated.Value(1)).current;
  const tx = useRef(new Animated.Value(0)).current;
  const ty = useRef(new Animated.Value(0)).current;
  const cur = useRef({ scale: 1, x: 0, y: 0 });
  const start = useRef({ x: 0, y: 0, scale: 1, dist: 0 });
  const hostRef = useRef<any>(null);

  const dist = (e: any) => {
    const t = e.nativeEvent.touches;
    if (!t || t.length < 2) return 0;
    const dx = t[0].pageX - t[1].pageX;
    const dy = t[0].pageY - t[1].pageY;
    return Math.sqrt(dx * dx + dy * dy);
  };

  const limits = useCallback(
    (s: number) => ({
      x: Math.max(0, (size.w * (s - 1)) / 2),
      y: Math.max(0, (size.h * (s - 1)) / 2),
    }),
    [size],
  );

  const apply = useCallback(
    (nextScale: number, x: number, y: number, animate = false) => {
      const s = clamp(nextScale, minScale, maxScale);
      const lim = limits(s);
      const nx = clamp(x, -lim.x, lim.x);
      const ny = clamp(y, -lim.y, lim.y);
      cur.current = { scale: s, x: nx, y: ny };
      setLabel(`${s.toFixed(1)}×`);
      if (animate) {
        Animated.parallel([
          Animated.spring(scale, { toValue: s, useNativeDriver: true, bounciness: 0, speed: 18 }),
          Animated.spring(tx, { toValue: nx, useNativeDriver: true, bounciness: 0, speed: 18 }),
          Animated.spring(ty, { toValue: ny, useNativeDriver: true, bounciness: 0, speed: 18 }),
        ]).start();
      } else {
        scale.setValue(s);
        tx.setValue(nx);
        ty.setValue(ny);
      }
    },
    [limits, maxScale, minScale, scale, tx, ty],
  );

  const zoomBy = useCallback(
    (factor: number) => {
      apply(cur.current.scale * factor, cur.current.x, cur.current.y, true);
    },
    [apply],
  );

  const reset = useCallback(() => {
    apply(1, 0, 0, true);
  }, [apply]);

  const pan = useRef(
    PanResponder.create({
      onStartShouldSetPanResponder: () => true,
      onMoveShouldSetPanResponder: (e, g) => e.nativeEvent.touches.length > 1 || Math.abs(g.dx) > 2 || Math.abs(g.dy) > 2,
      onPanResponderGrant: (e) => {
        start.current = { x: cur.current.x, y: cur.current.y, scale: cur.current.scale, dist: dist(e) };
      },
      onPanResponderMove: (e, g) => {
        const touches = e.nativeEvent.touches;
        if (touches && touches.length >= 2 && start.current.dist > 0) {
          const d = dist(e);
          if (d > 0) apply(start.current.scale * (d / start.current.dist), cur.current.x, cur.current.y);
        } else {
          apply(cur.current.scale, start.current.x + g.dx, start.current.y + g.dy);
        }
      },
      onPanResponderRelease: () => apply(cur.current.scale, cur.current.x, cur.current.y, true),
      onPanResponderTerminate: () => apply(cur.current.scale, cur.current.x, cur.current.y, true),
    }),
  ).current;

  useEffect(() => {
    if (Platform.OS !== 'web') return;
    const node = hostRef.current as any;
    if (!node || typeof node.addEventListener !== 'function') return;
    const onWheel = (e: any) => {
      if (typeof e.preventDefault === 'function') e.preventDefault();
      const factor = Math.exp(-e.deltaY * 0.0016);
      apply(cur.current.scale * factor, cur.current.x, cur.current.y);
    };
    node.addEventListener('wheel', onWheel, { passive: false });
    return () => node.removeEventListener('wheel', onWheel);
  }, [apply, size.w]);

  return (
    <View
      ref={hostRef}
      style={[styles.host, style]}
      onLayout={(e) => {
        const { width, height } = e.nativeEvent.layout;
        if (Math.abs(width - size.w) > 1 || Math.abs(height - size.h) > 1) setSize({ w: width, h: height });
      }}
      {...pan.panHandlers}
    >
      <Animated.View
        style={[
          styles.canvas,
          { width: size.w || '100%', height: size.h || '100%' },
          { transform: [{ scale }, { translateX: tx }, { translateY: ty }] },
        ]}
      >
        {children}
      </Animated.View>

      <View style={[styles.hintWrap, controlsStyle]} pointerEvents="box-none">
        {hint ? (
          <View style={styles.hint}>
            <Icon name="maximize" size={12} color={colors.textSecondary} />
            <Text style={styles.hintText}>{hint}</Text>
          </View>
        ) : null}
        <View style={styles.controls}>
          <Pressable
            onPress={() => zoomBy(1.35)}
            style={[styles.control, { borderBottomLeftRadius: 0, borderBottomRightRadius: 0, borderBottomWidth: 0 }]}
            accessibilityRole="button"
            accessibilityLabel="Perbesar peta"
          >
            <Icon name="plus" size={18} color={colors.text} />
          </Pressable>
          <View style={styles.scaleBadge}>
            <Text style={styles.scaleText}>{label}</Text>
          </View>
          <Pressable
            onPress={() => zoomBy(1 / 1.35)}
            style={[styles.control, { borderTopLeftRadius: 0, borderTopRightRadius: 0, borderTopWidth: 0 }]}
            accessibilityRole="button"
            accessibilityLabel="Perkecil peta"
          >
            <Icon name="minus" size={18} color={colors.text} />
          </Pressable>
        </View>
        <Pressable onPress={reset} style={styles.recenter} accessibilityRole="button" accessibilityLabel="Pusatkan peta">
          <Icon name="locate-fixed" size={18} color={colors.primary700} />
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  host: { flex: 1, overflow: 'hidden' },
  canvas: { flex: 1 },
  hintWrap: { position: 'absolute', right: 12, bottom: 12, alignItems: 'flex-end', gap: 8 },
  hint: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    paddingHorizontal: 9,
    paddingVertical: 5,
    borderRadius: 999,
    backgroundColor: 'rgba(255,255,255,0.9)',
    ...shadow.card,
  },
  hintText: { fontFamily: fonts.body, fontSize: 10, color: colors.textSecondary },
  controls: { borderRadius: 12, ...shadow.card },
  control: {
    width: 40,
    height: 40,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    alignItems: 'center',
    justifyContent: 'center',
    borderTopLeftRadius: 12,
    borderTopRightRadius: 12,
    borderBottomLeftRadius: 12,
    borderBottomRightRadius: 12,
  },
  scaleBadge: {
    width: 40,
    height: 24,
    backgroundColor: colors.surface,
    borderLeftWidth: 1,
    borderRightWidth: 1,
    borderColor: colors.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
  scaleText: { fontFamily: fonts.semibold, fontSize: 9.5, color: colors.textSecondary },
  recenter: {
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
