// Task 4: three refactored components. Every hardcoded value now comes from theme.
// BEFORE (example): backgroundColor: '#26382F', padding: 16, borderRadius: 16, fontSize: 22
import React from 'react';
import { Pressable, StyleSheet, Text, View, ViewProps } from 'react-native';
import { theme } from './theme';

export const Card = (props: ViewProps) => <View {...props} style={[styles.card, props.style]} />;

export const SectionTitle = ({ children }: { children: string }) => (
  <Text style={styles.title}>{children}</Text>
);

export const PillButton = ({ label, onPress }: { label: string; onPress?: () => void }) => (
  <Pressable onPress={onPress} style={styles.pill}>
    <Text style={styles.pillText}>{label}</Text>
  </Pressable>
);

const styles = StyleSheet.create({
  card: {
    backgroundColor: theme.colors.card,
    padding: theme.spacing.md,
    borderRadius: theme.radius.md,
  },
  title: { ...theme.typography.title, color: theme.colors.text, marginBottom: theme.spacing.sm },
  pill: {
    backgroundColor: theme.colors.surface,
    paddingVertical: theme.spacing.sm,
    paddingHorizontal: theme.spacing.md,
    borderRadius: theme.radius.pill,
    borderWidth: 1,
    borderColor: theme.colors.border,
  },
  pillText: { ...theme.typography.body, color: theme.colors.text },
});
