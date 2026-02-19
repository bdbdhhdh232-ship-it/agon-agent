import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { useFonts, Cairo_400Regular, Cairo_600SemiBold, Cairo_700Bold } from '@expo-google-fonts/cairo';
import { Calculator, History } from 'lucide-react-native';
import HomeScreen from './src/screens/HomeScreen';
import HistoryScreen from './src/screens/HistoryScreen';
import './src/i18n';
import { useTranslation } from 'react-i18next';
import { View, ActivityIndicator } from 'react-native';

const Tab = createBottomTabNavigator();

export default function App() {
  const [fontsLoaded] = useFonts({
    Cairo_400Regular,
    Cairo_600SemiBold,
    Cairo_700Bold,
  });

  const { t, i18n } = useTranslation();
  const isRTL = i18n.language === 'dz';

  if (!fontsLoaded) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
        <ActivityIndicator size="large" color="#3b82f6" />
      </View>
    );
  }

  return (
    <NavigationContainer>
      <Tab.Navigator
        screenOptions={({ route }) => ({
          headerShown: false,
          tabBarStyle: {
            height: 70,
            paddingBottom: 12,
            paddingTop: 8,
            borderTopLeftRadius: 25,
            borderTopRightRadius: 25,
            position: 'absolute',
            elevation: 10,
            shadowColor: '#000',
            shadowOffset: { width: 0, height: -2 },
            shadowOpacity: 0.1,
            shadowRadius: 5,
          },
          tabBarLabelStyle: {
            fontFamily: isRTL ? 'Cairo_600SemiBold' : undefined,
            fontSize: 12,
          },
          tabBarIcon: ({ color, size }) => {
            if (route.name === 'Home') return <Calculator size={size} color={color} />;
            if (route.name === 'History') return <History size={size} color={color} />;
          },
        })}
      >
        <Tab.Screen 
          name="Home" 
          component={HomeScreen} 
          options={{ title: i18n.language === 'dz' ? 'الحساب' : 'Calcul' }} 
        />
        <Tab.Screen 
          name="History" 
          component={HistoryScreen} 
          options={{ title: i18n.language === 'dz' ? 'المشاريع' : 'Projets' }} 
        />
      </Tab.Navigator>
    </NavigationContainer>
  );
}
