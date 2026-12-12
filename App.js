import React, { useEffect, useState } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createDrawerNavigator } from '@react-navigation/drawer';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { Platform, StatusBar, Text } from 'react-native';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import NetInfo from '@react-native-community/netinfo';
import Planets from './Planets';
import Films from './Films';
import Spaceships from './Spaceships';
import PlanetDetails from './PlanetDetails';
import styles from './styles';

const Tab = createBottomTabNavigator();
const Drawer = createDrawerNavigator();
const Stack = createNativeStackNavigator();

function CatalogScreens() {
  return Platform.OS === 'android' ? (
    <Drawer.Navigator>
      <Drawer.Screen name="Planets" component={Planets} />
      <Drawer.Screen name="Films" component={Films} />
      <Drawer.Screen name="Spaceships" component={Spaceships} />
    </Drawer.Navigator>
  ) : (
    <Tab.Navigator>
      <Tab.Screen name="Planets" component={Planets} />
      <Tab.Screen name="Films" component={Films} />
      <Tab.Screen name="Spaceships" component={Spaceships} />
    </Tab.Navigator>
  );
}

export default function App() {
  const [connected, setConnected] = useState(null);

  useEffect(() => {
    function onNetworkChange(connection) {
      if (connection.isConnected === false || connection.isInternetReachable === false) {
        setConnected(false);
      } else if (connection.isConnected === true && connection.isInternetReachable === true) {
        setConnected(true);
      } else {
        setConnected(null);
      }
    }

    const unsubscribe = NetInfo.addEventListener(onNetworkChange);

    return () => {
      unsubscribe();
    };
  }, []);

  return (
    <GestureHandlerRootView style={styles.root}>
      <StatusBar barStyle="dark-content" />
      <SafeAreaProvider>
        {connected === false && (
          <SafeAreaView style={styles.offlineContainer} edges={['top', 'left', 'right']}>
            <Text style={styles.offlineMessage} accessibilityRole="alert">
              No internet connection. Connect to Wi-Fi or cellular data to load Star Wars content.
            </Text>
          </SafeAreaView>
        )}
        <NavigationContainer>
          <Stack.Navigator>
            <Stack.Screen name="Catalog" component={CatalogScreens} options={{ headerShown: false }} />
            <Stack.Screen
              name="PlanetDetails"
              component={PlanetDetails}
              options={({ route }) => ({ title: route.params.name, headerBackTitle: 'Planets' })}
            />
          </Stack.Navigator>
        </NavigationContainer>
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
}
