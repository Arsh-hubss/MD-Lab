// Task 1: toggle between ScrollView and FlatList with 1,000 rows.
// Measure: shake device > "Show Perf Monitor" (RN) or Android "Profile GPU rendering".
import React, { useState } from 'react';
import { FlatList, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const DATA = Array.from({ length: 1000 }, (_, i) => ({ id: String(i), title: `Item ${i + 1}` }));
const Row = ({ title }: { title: string }) => (
  <View style={styles.row}><Text style={styles.text}>{title}</Text></View>
);

export default function ListPerf() {
  const [mode, setMode] = useState<'scroll' | 'flat'>('flat');
  return (
    <SafeAreaView style={styles.container}>
      <Pressable style={styles.toggle} onPress={() => setMode(m => (m === 'flat' ? 'scroll' : 'flat'))}>
        <Text style={styles.text}>Using: {mode === 'flat' ? 'FlatList' : 'ScrollView'} (tap to switch)</Text>
      </Pressable>
      {mode === 'scroll' ? (
        <ScrollView>{DATA.map(d => <Row key={d.id} title={d.title} />)}</ScrollView>
      ) : (
        <FlatList
          data={DATA}
          keyExtractor={d => d.id}
          renderItem={({ item }) => <Row title={item.title} />}
          initialNumToRender={12}
          windowSize={7}
          getItemLayout={(_, i) => ({ length: 56, offset: 56 * i, index: i })}
        />
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#121614' },
  toggle: { padding: 16, backgroundColor: '#26382F' },
  row: { height: 56, justifyContent: 'center', paddingHorizontal: 16, borderBottomWidth: 1, borderColor: '#2E3B34' },
  text: { color: '#fff' },
});
