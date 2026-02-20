import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import HomeScreen from '../screens/HomeScreen'; 
import TeleprompterScreen from '../screens/TeleprompterScreen';
import CreateScriptScreen from '../screens/CreateScriptScreen';

export type RootStackParamList = {
  Home: undefined;
  CreateScript: undefined;
  Teleprompter: { script: any };
};

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function AppNavigator() {
  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        <Stack.Screen name="Home" component={HomeScreen} />
        <Stack.Screen name="CreateScript" component={CreateScriptScreen} />
        <Stack.Screen name="Teleprompter" component={TeleprompterScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
