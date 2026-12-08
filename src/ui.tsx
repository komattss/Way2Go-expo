import React, { ReactNode } from 'react';
import {
  ActivityIndicator,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
  ViewStyle,
} from 'react-native';
import {
  Accessibility,
  ArrowLeft,
  ArrowRight,
  ArrowUpDown,
  Bath,
  Bell,
  Bookmark,
  BookOpen,
  Briefcase,
  Check,
  ChevronLeft,
  ChevronRight,
  ChevronsUpDown,
  CircleAlert,
  CircleCheck,
  Coffee,
  Contrast,
  Compass,
  CornerUpLeft,
  CornerUpRight,
  DoorClosed,
  DoorOpen,
  Flag,
  FlaskConical,
  Footprints,
  GraduationCap,
  History,
  House,
  Info,
  Layers,
  ListChecks,
  LocateFixed,
  Map as MapIcon,
  MapPin,
  Maximize2,
  Minus,
  Monitor,
  Navigation,
  Plus,
  Presentation,
  RefreshCcw,
  RotateCcw,
  Route,
  Search,
  Send,
  Settings,
  Share2,
  Sparkles,
  Square,
  Star,
  SlidersHorizontal,
  Trash2,
  Type,
  User,
  Users,
  Volume2,
  Wifi,
  X,
  Zap,
} from 'lucide-react-native';
import { colors, fonts, radius, shadow, space, type } from './theme';

const ICONS = {
  accessibility: Accessibility,
  'arrow-left': ArrowLeft,
  'arrow-right': ArrowRight,
  'arrow-up-down': ArrowUpDown,
  'arrow-up': ArrowUpDown,
  bath: Bath,
  bell: Bell,
  bookmark: Bookmark,
  'book-open': BookOpen,
  briefcase: Briefcase,
  check: Check,
  'chevron-left': ChevronLeft,
  'chevron-right': ChevronRight,
  'chevrons-up-down': ChevronsUpDown,
  'circle-alert': CircleAlert,
  contrast: Contrast,
  'circle-check': CircleCheck,
  coffee: Coffee,
  compass: Compass,
  'corner-up-left': CornerUpLeft,
  'corner-up-right': CornerUpRight,
  'door-closed': DoorClosed,
  'door-open': DoorOpen,
  flag: Flag,
  'flask-conical': FlaskConical,
  footprints: Footprints,
  'graduation-cap': GraduationCap,
  history: History,
  house: House,
  info: Info,
  layers: Layers,
  'list-checks': ListChecks,
  'locate-fixed': LocateFixed,
  map: MapIcon,
  'map-pin': MapPin,
  maximize: Maximize2,
  minus: Minus,
  monitor: Monitor,
  navigation: Navigation,
  plus: Plus,
  presentation: Presentation,
  'refresh-ccw': RefreshCcw,
  'rotate-ccw': RotateCcw,
  route: Route,
  search: Search,
  send: Send,
  settings: Settings,
  'share-2': Share2,
  sparkles: Sparkles,
  square: Square,
  star: Star,
  'sliders-horizontal': SlidersHorizontal,
  'trash-2': Trash2,
  type: Type,
  user: User,
  users: Users,
  'volume-2': Volume2,
  wifi: Wifi,
  x: X,
  zap: Zap,
};

export type IconKey = keyof typeof ICONS;

export function Icon({ name, size = 18, color = colors.text }: { name: IconKey; size?: number; color?: string }) {
  const Cmp = ICONS[name] ?? Info;
  return <Cmp size={size} color={color} strokeWidth={2} />;
}

export function PhoneStatusBar({ dark = false }: { dark?: boolean }) {
  const fg = dark ? '#FFFFFF' : colors.text;
  return (
    <View style={styles.statusBar}>
      <Text style={[styles.statusTime, { color: fg }]}>09:41</Text>
      <View style={styles.statusIcons}>
        <Wifi size={14} color={fg} strokeWidth={2.2} />
        <View style={[styles.battery, { borderColor: fg }]}>
          <View style={[styles.batteryLevel, { backgroundColor: fg }]} />
        </View>
      </View>
    </View>
  );
}

export function HomeIndicator({ dark = false }: { dark?: boolean }) {
  return (
    <View style={styles.homeBar}>
      <View style={[styles.homeIndicator, { backgroundColor: dark ? 'rgba(255,255,255,0.7)' : 'rgba(24,34,48,0.6)' }]} />
    </View>
  );
}

export function Screen({
  children,
  bg = colors.bg,
  dark,
  scroll = false,
  padded = false,
  style,
}: {
  children: ReactNode;
  bg?: string;
  dark?: boolean;
  scroll?: boolean;
  padded?: boolean;
  style?: ViewStyle;
}) {
  const inner = (
    <View style={[styles.screenBody, padded && { paddingHorizontal: 20 }, style]}>{children}</View>
  );
  return (
    <View style={[styles.screen, { backgroundColor: bg }]}>
      <PhoneStatusBar dark={dark} />
      {scroll ? (
        <ScrollView style={{ flex: 1 }} contentContainerStyle={{ flexGrow: 1 }} showsVerticalScrollIndicator={false}>
          {inner}
        </ScrollView>
      ) : (
        inner
      )}
    </View>
  );
}

export function Button({
  label,
  onPress,
  variant = 'primary',
  icon,
  disabled,
  loading,
  size = 'md',
  full = true,
  style,
}: {
  label: string;
  onPress?: () => void;
  variant?: 'primary' | 'secondary' | 'tertiary' | 'ghost' | 'disabled' | 'danger';
  icon?: IconKey;
  disabled?: boolean;
  loading?: boolean;
  size?: 'sm' | 'md';
  full?: boolean;
  style?: ViewStyle;
}) {
  const isDisabled = disabled || variant === 'disabled' || loading;
  const bg =
    variant === 'primary'
      ? colors.primary700
      : variant === 'secondary'
        ? colors.surface
        : variant === 'tertiary'
          ? colors.primary100
          : variant === 'danger'
            ? colors.error50
            : variant === 'disabled'
              ? '#E9ECF3'
              : 'transparent';
  const fg =
    variant === 'primary' || loading
      ? '#FFFFFF'
      : variant === 'secondary' || variant === 'tertiary'
        ? colors.primary700
        : variant === 'danger'
          ? colors.error
          : variant === 'disabled'
            ? colors.textTertiary
            : colors.textSecondary;
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={label}
      onPress={isDisabled ? undefined : onPress}
      style={[
        styles.button,
        {
          backgroundColor: bg,
          borderColor: variant === 'secondary' ? colors.primary700 : 'transparent',
          borderWidth: variant === 'secondary' ? 1.5 : 0,
          height: size === 'sm' ? 44 : 52,
          width: full ? '100%' : undefined,
          paddingHorizontal: size === 'sm' ? 16 : 20,
          opacity: variant === 'disabled' ? 1 : isDisabled && !loading ? 0.7 : 1,
        },
        style,
      ]}
    >
      {loading ? (
        <ActivityIndicator size="small" color="#FFFFFF" />
      ) : (
        <>
          {icon ? <Icon name={icon} size={17} color={fg} /> : null}
          <Text style={[styles.buttonLabel, { color: fg }]} numberOfLines={1}>
            {label}
          </Text>
        </>
      )}
    </Pressable>
  );
}

export function IconButton({
  icon,
  onPress,
  size = 42,
  variant = 'light',
  accessibilityLabel,
  style,
}: {
  icon: IconKey;
  onPress?: () => void;
  size?: number;
  variant?: 'light' | 'overlay' | 'plain';
  accessibilityLabel?: string;
  style?: ViewStyle;
}) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel ?? icon}
      onPress={onPress}
      hitSlop={6}
      style={[
        styles.iconButton,
        {
          width: size,
          height: size,
          backgroundColor: variant === 'overlay' ? 'rgba(255,255,255,0.92)' : variant === 'plain' ? 'transparent' : colors.surface,
          borderWidth: variant === 'plain' ? 0 : 1,
        },
        variant !== 'plain' && shadow.card,
        style,
      ]}
    >
      <Icon name={icon} size={Math.round(size * 0.45)} color={colors.text} />
    </Pressable>
  );
}

export function BackHeader({
  title,
  onBack,
  right,
  subtitle,
}: {
  title?: string;
  onBack: () => void;
  right?: ReactNode;
  subtitle?: string;
}) {
  return (
    <View style={styles.backHeader}>
      <IconButton icon="arrow-left" onPress={onBack} accessibilityLabel="Kembali" />
      {title ? (
        <View style={{ flex: 1 }}>
          <Text style={[type.h3, { fontSize: 17 }]} numberOfLines={1}>
            {title}
          </Text>
          {subtitle ? <Text style={type.micro}>{subtitle}</Text> : null}
        </View>
      ) : (
        <View style={{ flex: 1 }} />
      )}
      {right}
    </View>
  );
}

export function SearchBar({
  value,
  onChangeText,
  placeholder = 'Mau ke mana hari ini?',
  onPress,
  editable = true,
  autoFocus,
  onFilter,
  onClear,
  compact,
}: {
  value?: string;
  onChangeText?: (v: string) => void;
  placeholder?: string;
  onPress?: () => void;
  editable?: boolean;
  autoFocus?: boolean;
  onFilter?: () => void;
  onClear?: () => void;
  compact?: boolean;
}) {
  const field = (
    <View style={[styles.searchBar, { height: compact ? 46 : 54 }]}>
      <Icon name="search" size={19} color={colors.primary700} />
      <TextInput
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder}
        placeholderTextColor={colors.textSecondary}
        style={styles.searchInput}
        editable={editable}
        autoFocus={autoFocus}
        returnKeyType="search"
        accessibilityLabel="Cari lokasi"
      />
      {value ? (
        <Pressable onPress={onClear} hitSlop={8} accessibilityLabel="Hapus pencarian">
          <Icon name="x" size={16} color={colors.textTertiary} />
        </Pressable>
      ) : null}
      {onFilter ? <View style={styles.searchDivider} /> : null}
      {onFilter ? (
        <Pressable onPress={onFilter} hitSlop={8} accessibilityLabel="Filter">
          <Icon name="sliders-horizontal" size={18} color={colors.primary700} />
        </Pressable>
      ) : null}
    </View>
  );
  if (onPress) {
    return (
      <Pressable onPress={onPress} accessibilityRole="button" accessibilityLabel="Buka pencarian">
        {field}
      </Pressable>
    );
  }
  return field;
}

export function Chip({
  label,
  selected,
  onPress,
  icon,
  size = 'md',
}: {
  label: string;
  selected?: boolean;
  onPress?: () => void;
  icon?: IconKey;
  size?: 'md' | 'sm';
}) {
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityState={{ selected }}
      style={[
        styles.chip,
        {
          height: size === 'md' ? 40 : 34,
          backgroundColor: selected ? colors.primary700 : colors.surface,
          borderColor: selected ? colors.primary700 : colors.border,
          paddingHorizontal: size === 'md' ? 13 : 10,
        },
      ]}
    >
      {selected ? <Icon name="check" size={13} color="#FFFFFF" /> : icon ? <Icon name={icon} size={13} color={colors.textSecondary} /> : null}
      <Text style={[styles.chipLabel, { color: selected ? '#FFFFFF' : colors.textSecondary }]}>{label}</Text>
    </Pressable>
  );
}

export function Toggle({ value, onValueChange, accessibilityLabel }: { value: boolean; onValueChange: (v: boolean) => void; accessibilityLabel: string }) {
  return (
    <Pressable
      accessibilityRole="switch"
      accessibilityLabel={accessibilityLabel}
      accessibilityState={{ checked: value }}
      onPress={() => onValueChange(!value)}
      style={[styles.toggle, { backgroundColor: value ? colors.primary700 : '#D0D5DD', justifyContent: value ? 'flex-end' : 'flex-start' }]}
    >
      <View style={styles.toggleKnob} />
    </Pressable>
  );
}

export function Checkbox({ checked, onPress, accessibilityLabel }: { checked: boolean; onPress?: () => void; accessibilityLabel: string }) {
  return (
    <Pressable
      accessibilityRole="checkbox"
      accessibilityLabel={accessibilityLabel}
      accessibilityState={{ checked }}
      onPress={onPress}
      hitSlop={6}
      style={[
        styles.checkbox,
        { backgroundColor: checked ? colors.success : colors.surface, borderColor: checked ? colors.success : '#C6CCDA', borderWidth: checked ? 0 : 1.5 },
      ]}
    >
      {checked ? <Icon name="check" size={15} color="#FFFFFF" /> : null}
    </Pressable>
  );
}

export function SectionHeader({ title, action, onAction }: { title: string; action?: string; onAction?: () => void }) {
  return (
    <View style={styles.sectionHeader}>
      <Text style={type.section}>{title}</Text>
      {action ? (
        <Pressable onPress={onAction} accessibilityRole="button">
          <Text style={styles.sectionAction}>{action}</Text>
        </Pressable>
      ) : null}
    </View>
  );
}

export function Card({ children, style, onPress, accessibilityLabel }: { children: ReactNode; style?: ViewStyle; onPress?: () => void; accessibilityLabel?: string }) {
  const content = <View style={[styles.card, style]}>{children}</View>;
  if (!onPress) return content;
  return (
    <Pressable accessibilityRole="button" accessibilityLabel={accessibilityLabel} onPress={onPress}>
      {content}
    </Pressable>
  );
}

export const TABS: { key: TabKey; label: string; icon: IconKey }[] = [
  { key: 'beranda', label: 'Beranda', icon: 'house' },
  { key: 'jelajahi', label: 'Jelajahi', icon: 'compass' },
  { key: 'peta', label: 'Peta', icon: 'map' },
  { key: 'aktivitas', label: 'Aktivitas', icon: 'history' },
  { key: 'profil', label: 'Profil', icon: 'user' },
];

export type TabKey = 'beranda' | 'jelajahi' | 'peta' | 'aktivitas' | 'profil';

export function TabBar({ active, onChange }: { active: TabKey; onChange: (t: TabKey) => void }) {
  return (
    <View style={styles.tabBar}>
      {TABS.map((tab) => {
        const on = tab.key === active;
        return (
          <Pressable
            key={tab.key}
            accessibilityRole="tab"
            accessibilityLabel={tab.label}
            accessibilityState={{ selected: on }}
            onPress={() => onChange(tab.key)}
            style={styles.tabItem}
          >
            <View style={[styles.tabPill, on && { backgroundColor: colors.primary100 }]}>
              <Icon name={tab.icon} size={19} color={on ? colors.primary700 : colors.textTertiary} />
            </View>
            <Text style={[styles.tabLabel, { color: on ? colors.primary700 : colors.textTertiary, fontFamily: on ? fonts.semibold : fonts.medium }]}>
              {tab.label}
            </Text>
          </Pressable>
        );
      })}
    </View>
  );
}

export function EmptyState({
  icon,
  title,
  body,
  children,
}: {
  icon: IconKey;
  title: string;
  body: string;
  children?: ReactNode;
}) {
  return (
    <View style={styles.emptyState}>
      <View style={styles.emptyCircle}>
        <Icon name={icon} size={42} color={colors.primary500} />
      </View>
      <Text style={[type.h3, { fontSize: 18, textAlign: 'center' }]}>{title}</Text>
      <Text style={[type.body, { fontSize: 13, textAlign: 'center', maxWidth: 300 }]}>{body}</Text>
      {children}
    </View>
  );
}

export function InfoBanner({
  icon = 'info',
  tone = 'warning',
  children,
}: {
  icon?: IconKey;
  tone?: 'warning' | 'info' | 'success' | 'accent';
  children: ReactNode;
}) {
  const map = {
    warning: { bg: colors.warning50, fg: colors.warning, ink: colors.warningInk },
    info: { bg: colors.primary100, fg: colors.primary700, ink: colors.primary900 },
    success: { bg: colors.success50, fg: colors.success, ink: '#0B6B48' },
    accent: { bg: colors.accent50, fg: '#1F8C9B', ink: '#2C7C88' },
  }[tone];
  return (
    <View style={[styles.banner, { backgroundColor: map.bg }]}>
      <Icon name={icon} size={15} color={map.fg} />
      <Text style={[styles.bannerText, { color: map.ink }]}>{children}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1 },
  screenBody: { flex: 1 },
  statusBar: {
    height: 44,
    paddingHorizontal: 24,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  statusTime: { fontFamily: fonts.semibold, fontSize: 13 },
  statusIcons: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  battery: { width: 22, height: 11, borderRadius: 3, borderWidth: 1.5, padding: 1.5, justifyContent: 'center' },
  batteryLevel: { width: '70%', height: 5, borderRadius: 1.5 },
  homeBar: { height: 22, alignItems: 'center', justifyContent: 'center' },
  homeIndicator: { width: 134, height: 5, borderRadius: 999 },
  button: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    borderRadius: radius.md,
  },
  buttonLabel: { fontFamily: fonts.semibold, fontSize: 15 },
  iconButton: {
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 14,
    borderColor: colors.border,
  },
  backHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingHorizontal: 20,
    paddingTop: 4,
    paddingBottom: 8,
  },
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    paddingHorizontal: 14,
    borderRadius: 14,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    ...shadow.card,
  },
  searchInput: {
    flex: 1,
    fontFamily: fonts.body,
    fontSize: 14,
    color: colors.text,
    paddingVertical: 0,
    outlineStyle: 'none' as never,
  },
  searchDivider: { width: 1, height: 20, backgroundColor: colors.border },
  chip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    borderRadius: 999,
    borderWidth: 1,
  },
  chipLabel: { fontFamily: fonts.medium, fontSize: 12 },
  toggle: { width: 46, height: 26, borderRadius: 999, padding: 3 },
  toggleKnob: { width: 20, height: 20, borderRadius: 999, backgroundColor: '#FFFFFF' },
  checkbox: { width: 22, height: 22, borderRadius: 7, alignItems: 'center', justifyContent: 'center' },
  sectionHeader: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  sectionAction: { fontFamily: fonts.semibold, fontSize: 11, color: colors.primary700 },
  card: {
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.border,
    padding: 14,
  },
  tabBar: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingTop: 10,
    paddingHorizontal: 12,
    paddingBottom: 4,
    backgroundColor: colors.surface,
    borderTopWidth: 1,
    borderTopColor: colors.border,
  },
  tabItem: { flex: 1, alignItems: 'center', gap: 3, paddingBottom: 4 },
  tabPill: { width: 44, height: 26, borderRadius: 999, alignItems: 'center', justifyContent: 'center' },
  tabLabel: { fontSize: 11 },
  emptyState: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: 12, paddingHorizontal: 16, paddingBottom: 40 },
  emptyCircle: { width: 120, height: 120, borderRadius: 999, alignItems: 'center', justifyContent: 'center', backgroundColor: colors.primary100, marginBottom: 8 },
  banner: { flexDirection: 'row', alignItems: 'flex-start', gap: 9, padding: 12, borderRadius: radius.md },
  bannerText: { flex: 1, fontFamily: fonts.body, fontSize: 10.5, lineHeight: 16 },
});

export { space, radius, colors, type as textStyles };
