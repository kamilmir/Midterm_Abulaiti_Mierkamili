import * as React from 'react';
import {
  Alert,
  Button,
  FlatList,
  SafeAreaView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  Platform,
  ToastAndroid,
} from 'react-native';
import { StackScreenProps } from '@react-navigation/stack';
import { useTimesTable } from '../context/TimesTableContext';
import type { RootStackParamList } from '../types/navigation';

type Props = StackScreenProps<RootStackParamList, 'History'>;

const HistoryScreen: React.FC<Props> = ({ navigation }) => {
  const { history, clearHistory, generateTable, setCurrentInput } = useTimesTable();

  React.useLayoutEffect(() => {
    navigation.setOptions({
      headerRight: () => (
        <Button
          title="Clear All"
          onPress={() => {
            if (!history.length) return;
            Alert.alert('Clear all history?', '', [
              { text: 'Cancel', style: 'cancel' },
              {
                text: 'Clear',
                style: 'destructive',
                onPress: () => {
                  clearHistory();
                  toast('History cleared');
                },
              },
            ]);
          }}
        />
      ),
    });
  }, [navigation, history, clearHistory]);

  const onSelectNumber = (n: number) => {
    setCurrentInput(String(n));
    generateTable(n);
    navigation.goBack();
  };

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.container}>
        <Text style={styles.title}>History</Text>
        <FlatList
          data={history}
          keyExtractor={(item, idx) => `${item}-${idx}`}
          ItemSeparatorComponent={() => <View style={styles.sep} />}
          renderItem={({ item }) => (
            <TouchableOpacity onPress={() => onSelectNumber(item)}>
              <View style={styles.row}>
                <Text style={styles.rowText}>{item}</Text>
              </View>
            </TouchableOpacity>
          )}
          ListEmptyComponent={<Text style={styles.empty}>No history yet.</Text>}
        />
      </View>
    </SafeAreaView>
  );
};

export default HistoryScreen;

function toast(msg: string) {
  if (Platform.OS === 'android') ToastAndroid.show(msg, ToastAndroid.SHORT);
  else Alert.alert(msg);
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#fff' },
  container: { flex: 1, padding: 16 },
  title: { fontSize: 22, fontWeight: '700', marginBottom: 12 },
  row: { paddingVertical: 14, paddingHorizontal: 8 },
  rowText: { fontSize: 16 },
  sep: { height: 1, backgroundColor: '#eee' },
  empty: { padding: 16, color: '#777' },
});
