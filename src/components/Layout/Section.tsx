import type { ReactNode } from 'react';
import {
  StyleSheet,
  Text,
  useColorScheme,
  View,
  type StyleProp,
  type ViewStyle,
} from 'react-native';
import { Colors, MaxContentWidth, Spacing } from '@/constants/theme';

type SectionProps = {
  children: ReactNode;
  title?: string;
  spacing?: keyof typeof Spacing;
  style?: StyleProp<ViewStyle>;
};

export function Section({ children, title, spacing = 'three', style }: SectionProps) {
  const theme = useColorScheme() === 'dark' ? Colors.dark : Colors.light;

  return (
    <View style={[styles.section, { marginVertical: Spacing[spacing] }, style]}>
      {title ? (
        <Text accessibilityRole="header" style={[styles.title, { color: theme.text }]}>
          {title}
        </Text>
      ) : null}
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  section: {
    width: '100%',
    maxWidth: MaxContentWidth,
    alignSelf: 'center',
    paddingHorizontal: Spacing.three,
    gap: Spacing.two,
  },
  title: {
    fontSize: 20,
    fontWeight: '600',
  },
});