import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Category, Room } from './data';
import { colors, fonts, radius, shadow } from './theme';
import { Icon, IconKey } from './ui';

export function DestinationRow({
  room,
  subtitle,
  onPress,
  right,
  compact,
}: {
  room: Room;
  subtitle?: string;
  onPress?: () => void;
  right?: React.ReactNode;
  compact?: boolean;
}) {
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={`${room.name}, ${room.category}, lantai ${room.floor}`}
      style={[styles.row, compact && { height: 68, paddingHorizontal: 12 }]}
    >
      <View style={[styles.iconTile, { backgroundColor: room.tint, width: compact ? 38 : 44, height: compact ? 38 : 44 }]}>
        <Icon name={room.icon} size={compact ? 18 : 21} color={room.ink} />
      </View>
      <View style={{ flex: 1, gap: 2 }}>
        <Text style={styles.rowTitle} numberOfLines={1}>
          {room.name}
        </Text>
        {subtitle ? (
          <Text style={styles.rowMeta} numberOfLines={1}>
            {subtitle}
          </Text>
        ) : (
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
            <Text style={styles.rowMeta} numberOfLines={1}>
              {room.category}
            </Text>
            <View style={styles.dot} />
            <Text style={styles.rowMeta}>Lantai {room.floor}</Text>
          </View>
        )}
      </View>
      {right ?? <Icon name="chevron-right" size={18} color={colors.textTertiary} />}
    </Pressable>
  );
}

export function CategoryTile({
  label,
  icon,
  tint,
  ink,
  count,
  onPress,
  compact,
}: {
  label: string;
  icon: IconKey;
  tint: string;
  ink: string;
  count?: number;
  onPress?: () => void;
  compact?: boolean;
}) {
  if (compact) {
    return (
      <Pressable onPress={onPress} accessibilityRole="button" accessibilityLabel={label} style={styles.quickItem}>
        <View style={[styles.quickIcon, { backgroundColor: tint }]}>
          <Icon name={icon} size={21} color={ink} />
        </View>
        <Text style={styles.quickLabel} numberOfLines={2}>
          {label}
        </Text>
      </Pressable>
    );
  }
  return (
    <Pressable onPress={onPress} accessibilityRole="button" accessibilityLabel={`${label}, ${count ?? 0} lokasi`} style={styles.catCard}>
      <View style={[styles.catIcon, { backgroundColor: tint }]}>
        <Icon name={icon} size={20} color={ink} />
      </View>
      <View style={{ flex: 1, gap: 1 }}>
        <Text style={styles.catTitle} numberOfLines={2}>
          {label}
        </Text>
        <Text style={styles.catCount}>{count ?? 0} lokasi</Text>
      </View>
    </Pressable>
  );
}

export function StatPill({ icon, label, tone }: { icon: IconKey; label: string; tone?: 'success' }) {
  return (
    <View style={styles.statPill}>
      <Icon name={icon} size={12} color={tone === 'success' ? colors.success : colors.textSecondary} />
      <Text style={styles.statLabel}>{label}</Text>
    </View>
  );
}

export function CategoryPill({ category }: { category: Category }) {
  return (
    <View style={styles.catPill}>
      <Text style={styles.catPillText}>{category}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    height: 72,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingHorizontal: 14,
    borderRadius: radius.lg,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
  },
  iconTile: { borderRadius: 12, alignItems: 'center', justifyContent: 'center' },
  rowTitle: { fontFamily: fonts.semibold, fontSize: 13.5, color: colors.text },
  rowMeta: { fontFamily: fonts.body, fontSize: 10.5, color: colors.textSecondary, maxWidth: '78%' },
  dot: { width: 3, height: 3, borderRadius: 2, backgroundColor: colors.textTertiary },
  quickItem: { alignItems: 'center', gap: 6, width: 62 },
  quickIcon: { width: 46, height: 46, borderRadius: 14, alignItems: 'center', justifyContent: 'center' },
  quickLabel: { fontFamily: fonts.body, fontSize: 9, lineHeight: 11.5, color: colors.textSecondary, textAlign: 'center' },
  catCard: {
    flex: 1,
    height: 80,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    paddingHorizontal: 12,
    borderRadius: radius.lg,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
  },
  catIcon: { width: 36, height: 36, borderRadius: 12, alignItems: 'center', justifyContent: 'center' },
  catTitle: { fontFamily: fonts.semibold, fontSize: 12, color: colors.text },
  catCount: { fontFamily: fonts.body, fontSize: 10, color: colors.textTertiary },
  statPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    height: 30,
    paddingHorizontal: 10,
    borderRadius: 999,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
  },
  statLabel: { fontFamily: fonts.body, fontSize: 10.5, color: colors.textSecondary },
  catPill: { height: 24, paddingHorizontal: 9, borderRadius: 999, backgroundColor: colors.primary100, alignItems: 'center', justifyContent: 'center' },
  catPillText: { fontFamily: fonts.semibold, fontSize: 10, color: colors.primary700 },
});
