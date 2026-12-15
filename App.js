import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';
import { RENK } from './renkler';

import ListeEkrani from './screens/ListeEkrani';
import DetayEkrani from './screens/DetayEkrani';
import KaydedilenlerEkrani from './screens/KaydedilenlerEkrani';

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

// Üst başlık için ortak görünüm
const baslikStili = {
  headerStyle: { backgroundColor: RENK.lacivert },
  headerTintColor: 'white',
};

function Sekmeler() {
  return (
    <Tab.Navigator
      screenOptions={{
        ...baslikStili,
        tabBarActiveTintColor: RENK.lacivert,
        tabBarInactiveTintColor: RENK.griYazi,
      }}
    >
      <Tab.Screen
        name="Liste"
        component={ListeEkrani}
        options={{
          title: 'Diziler',
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="tv-outline" size={size} color={color} />
          ),
        }}
      />
      <Tab.Screen
        name="Kaydedilenler"
        component={KaydedilenlerEkrani}
        options={{
          title: 'Kaydedilenler',
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="bookmark-outline" size={size} color={color} />
          ),
        }}
      />
    </Tab.Navigator>
  );
}

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={baslikStili}>
        <Stack.Screen
          name="Sekmeler"
          component={Sekmeler}
          options={{ headerShown: false }}
        />
        <Stack.Screen
          name="Detay"
          component={DetayEkrani}
          options={({ route }) => ({ title: route.params.dizi.name, headerBackTitle: 'Geri' })}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
