import * as React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { TimesTableProvider } from './src/context/TimesTableContext';
import MainScreen from './src/screens/MainScreen';
import HistoryScreen from './src/screens/HistoryScreen';
import type { RootStackParamList } from './src/types/navigation';

const Stack = createStackNavigator<RootStackParamList>();

export default function App() {
  return (
    <TimesTableProvider>
      <NavigationContainer>
        <Stack.Navigator>
          <Stack.Screen name="Main" component={MainScreen} options={{ title: 'Times Table' }} />
          <Stack.Screen name="History" component={HistoryScreen} options={{ title: 'History' }} />
        </Stack.Navigator>
      </NavigationContainer>
    </TimesTableProvider>
  );
}
