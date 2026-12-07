// Task 2: header + scrollable body + fixed footer, Flexbox only (no absolute positioning).
import React from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { theme } from './theme';
import { SafeAreaView } from 'react-native-safe-area-context';

const stocks = [
  { name: 'Millmando', gain: '0.523', note: '15.8% returns in 3 months' },
  { name: 'Millmando', gain: '0.267', note: '7.5% returns in 9 months' },
];
const tabs = ['Home', 'Energy', 'Invest', 'Feed'];

export default function FlexboxScreen() {
  return (
    <SafeAreaView style={s.screen}>
      {/* HEADER */}
      <View style={s.header}><Text style={s.icon}>⚠︎</Text></View>

      {/* SCROLLABLE BODY: flex:1 takes all space between header and footer */}
      <ScrollView style={s.body} contentContainerStyle={s.bodyContent}>
        <View style={s.summary}>
          <View style={s.summaryText}>
            <Text style={s.badge}>5.041% aggregated increase</Text>
            <Text style={s.muted}>Total investment</Text>
            <Text style={s.amount}>$4,251.56</Text>
          </View>
          <View style={s.illustration} />
        </View>

        <View style={s.map} />

        <View style={s.sectionRow}>
          <Text style={s.sectionTitle}>Available Stocks</Text>
          <Text style={s.seeAll}>See all ›</Text>
        </View>

        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={s.cards}>
          {stocks.map((st, i) => (
            <View key={i} style={s.stockCard}>
              <View style={s.stockImage} />
              <View style={s.stockRow}>
                <Text style={s.stockName}>{st.name}</Text>
                <Text style={s.badge}>{st.gain}</Text>
              </View>
              <Text style={s.muted}>{st.note}</Text>
            </View>
          ))}
        </ScrollView>
      </ScrollView>

      {/* FIXED FOOTER: sits outside the ScrollView, so it never scrolls */}
      <View style={s.footer}>
        {tabs.map(t => (
          <View key={t} style={s.tab}>
            <View style={s.tabIcon} />
            <Text style={s.tabLabel}>{t}</Text>
          </View>
        ))}
      </View>
    </SafeAreaView>
  );
}

const s = StyleSheet.create({
  screen: { flex: 1, flexDirection: 'column', backgroundColor: theme.colors.bg },
  header: { flexDirection: 'row', justifyContent: 'flex-end', alignItems: 'center', padding: theme.spacing.md },
  icon: { color: theme.colors.text, fontSize: 20 },
  body: { flex: 1 },
  bodyContent: { padding: theme.spacing.md, gap: theme.spacing.md },
  summary: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', backgroundColor: theme.colors.card, borderRadius: theme.radius.md, padding: theme.spacing.md },
  summaryText: { flex: 1, gap: theme.spacing.xs },
  illustration: { width: 90, height: 90, borderRadius: theme.radius.md, backgroundColor: theme.colors.accentBg },
  map: { height: 200, borderRadius: theme.radius.md, backgroundColor: theme.colors.surface },
  sectionRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  sectionTitle: { color: theme.colors.text, fontSize: 18 },
  seeAll: { color: theme.colors.text, backgroundColor: theme.colors.surface, paddingVertical: 6, paddingHorizontal: 12, borderRadius: theme.radius.pill, overflow: 'hidden' },
  cards: { gap: theme.spacing.md },
  stockCard: { width: 190, backgroundColor: theme.colors.surface, borderRadius: theme.radius.md, padding: theme.spacing.sm, gap: theme.spacing.sm },
  stockImage: { height: 110, borderRadius: theme.radius.sm, backgroundColor: theme.colors.accentBg },
  stockRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  stockName: { color: theme.colors.text, fontSize: 16, fontWeight: '600' },
  badge: { color: theme.colors.accent, fontSize: 12 },
  muted: { color: theme.colors.textMuted, fontSize: 13 },
  amount: { color: theme.colors.text, fontSize: 22, fontWeight: '700' },
  footer: { flexDirection: 'row', justifyContent: 'space-around', alignItems: 'center', paddingVertical: theme.spacing.sm, backgroundColor: theme.colors.bg, borderTopWidth: 1, borderColor: theme.colors.border },
  tab: { alignItems: 'center', gap: theme.spacing.xs, flex: 1 },
  tabIcon: { width: 22, height: 22, borderRadius: 4, borderWidth: 2, borderColor: theme.colors.text },
  tabLabel: { color: theme.colors.text, fontSize: 12 },
});
