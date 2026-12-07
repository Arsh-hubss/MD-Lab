// Task 3: iOS uses shadow* props, Android uses elevation. Platform.select keeps them separate.
import React from 'react';
import { Platform, StyleSheet, Text, View } from 'react-native';
import { theme } from './theme';

export default function ShadowCard({ title }: { title: string }) {
  return (
    <View style={styles.card}>
      <Text style={styles.text}>{title}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: theme.colors.card,
    borderRadius: theme.radius.md,
    padding: theme.spacing.md,
    ...Platform.select({
      ios: theme.shadow.card.ios,         // shadowColor/Offset/Opacity/Radius
      android: theme.shadow.card.android, // elevation (needs a solid backgroundColor)
    }),
  },
  text: { color: theme.colors.text },
});
// Note: iOS shadows are invisible on a dark bg with black shadowColor; test on a lighter
// screen background (or use a lighter shadowColor) when verifying in the simulator.
