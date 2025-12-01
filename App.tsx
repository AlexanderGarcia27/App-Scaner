import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';
import Buscar from './screens/Buscar';
import Crear from './screens/Crear';


const Tab = createBottomTabNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Tab.Navigator screenOptions={{ headerShown: false }}>
        <Tab.Screen name="Crear" options={{
          title: "Registrar", tabBarIcon: ({color, size}) => <Ionicons name="document-text-outline" color={color} size={size} />}}>
          {() => <Crear />}
        </Tab.Screen>
        <Tab.Screen name="Registros" options={{title: "Buscar", tabBarIcon: ({color, size}) => <Ionicons name="search" color={color} size={size} />}}>
          {() => <Buscar />}
        </Tab.Screen>
      </Tab.Navigator>
    </NavigationContainer>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
