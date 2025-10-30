import * as React from 'react';
import {
  Alert,
  Button,
  FlatList,
  Platform,
  SafeAreaView,
  StyleSheet,
  Text,
  TextInput,
  ToastAndroid,
  TouchableOpacity,
  View,
} from 'react-native';
import { StackScreenProps } from '@react-navigation/stack';
import { useTimesTable } from '../context/TimesTableContext';
import type { RootStackParamList } from '../types/navigation';

type Props = StackScreenProps<RootStackParamList, 'Main'>;

const MainScreen: React.FC<Props> = ({ navigation }) => {
  const {
    currentInput,
    setCurrentInput,
    currentRows,
    setCurrentRows,
    generateTable,
    clearCurrentRows,
  } = useTimesTable();

  React.useLayoutEffect(() => {
    navigation.setOptions({
      headerRight: () => (
        <Button
          title="Clear All"
          onPress={() => {
            if (!currentRows.length) return;
            Alert.alert('Clear all rows?', '', [
              { text: 'Cancel', style: 'cancel' },
              {
                text: 'Clear',
                style: 'destructive',
                onPress: () => {
                  clearCurrentRows();
                  toast('All rows cleared');
                },
              },
            ]);
          }}
        />
      ),
    });
  }, [navigation, currentRows, clearCurrentRows]);

  const onGenerate = () => {
    const n = parseInt(currentInput, 10);
    if (Number.isNaN(n)) {
      Alert.alert('Please enter a whole number.');
      return;
    }
    generateTable(n);
  };

  const onDeleteRow = (index: number) => {
    const item = currentRows[index];
    Alert.alert('Delete row?', item, [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Delete',
        style: 'destructive',
        onPress: () => {
          const copy = [...currentRows];
          copy.splice(index, 1);
          setCurrentRows(copy);
          toast(`Deleted: ${item}`);
        },
      },
    ]);
  };

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.container}>
        <Text style={styles.title}>timesTable</Text>

        <View style={styles.inputRow}>
          <TextInput
            value={currentInput}
            onChangeText={setCurrentInput}
            keyboardType="number-pad"
            placeholder="Enter a number"
            style={styles.input}
            returnKeyType="done"
            onSubmitEditing={onGenerate}
          />
          <TouchableOpacity style={styles.primaryBtn} onPress={onGenerate}>
            <Text style={styles.primaryBtnText}>INSERT</Text>
          </TouchableOpacity>
        </View>

        <TouchableOpacity onPress={() => navigation.navigate('History')} style={styles.linkBtn}>
          <Text style={styles.linkBtnText}>History</Text>
        </TouchableOpacity>

        <FlatList
          data={currentRows}
          keyExtractor={(item, idx) => `${item}-${idx}`}
          ItemSeparatorComponent={() => <View style={styles.sep} />}
          renderItem={({ item, index }) => (
            <TouchableOpacity onPress={() => onDeleteRow(index)}>
              <View style={styles.row}>
                <Text style={styles.rowText}>{item}</Text>
              </View>
            </TouchableOpacity>
          )}
          contentContainerStyle={{ paddingBottom: 24 }}
        />
      </View>
    </SafeAreaView>
  );
};

export default MainScreen;

function toast(msg: string) {
  if (Platform.OS === 'android') ToastAndroid.show(msg, ToastAndroid.SHORT);
  else Alert.alert(msg);
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#fff' },
  container: { flex: 1, padding: 16 },
  title: { fontSize: 22, fontWeight: '700', marginBottom: 12 },
  inputRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 10 },
  input: {
    flex: 1,
    borderWidth: 1,
    borderColor: '#d0d0d0',
    borderRadius: 6,
    paddingHorizontal: 12,
    paddingVertical: 10,
  },
  primaryBtn: {
    marginLeft: 12,
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: '#1976D2',
    borderRadius: 6,
  },
  primaryBtnText: { color: '#fff', fontWeight: '700' },
  linkBtn: { alignSelf: 'flex-start', marginBottom: 8 },
  linkBtnText: { color: '#1976D2', fontWeight: '600' },
  row: { paddingVertical: 14, paddingHorizontal: 8 },
  rowText: { fontSize: 16 },
  sep: { height: 1, backgroundColor: '#eee' },
});
