import React, { useState, useEffect } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { supabase } from './lib/supabase';
import { AuthProvider, useAuth } from './lib/auth';
// Import screens
import HomeScreen from './src/pages/Home';
import AboutScreen from './src/pages/AboutUs';
import BlogScreen from './src/pages/Blog';
import PostScreen from './src/pages/Posts';
import ProfileScreen from './src/pages/Profile';
import SignInScreen from './src/pages/SignIn';
import SignUpScreen from './src/pages/SignUp';
import NavigationBar from './src/components/NavigationBar';
import { View ,Text} from 'react-native';

const Stack = createStackNavigator();
const Tab = createBottomTabNavigator();

// Tab navigator for authenticated users
function AuthenticatedTabs() {
  return (
    <Tab.Navigator
      screenOptions={{
        header: () => <NavigationBar />,
      }}
    >
      <Tab.Screen name="Home" component={HomeScreen} />
      <Tab.Screen name="Blog" component={BlogScreen} />
      <Tab.Screen name="Posts" component={PostScreen} />
      <Tab.Screen name="About" component={AboutScreen} />
      <Tab.Screen name="Profile" component={ProfileScreen} />
    </Tab.Navigator>
  );
}

// Stack navigator for the app
function AppNavigator() {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <View style={styles.container}>
        <Text>Loading...</Text>
      </View>
    );
  }

  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      {user ? (
        <Stack.Screen name="Main" component={AuthenticatedTabs} />
      ) : (
        <>
          <Stack.Screen name="SignIn" component={SignInScreen} />
          <Stack.Screen name="SignUp" component={SignUpScreen} />
        </>
      )}
    </Stack.Navigator>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <NavigationContainer>
        <AppNavigator />
      </NavigationContainer>
    </AuthProvider>
  );
}

const styles = {
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center' as const,
    justifyContent: 'center' as const,
  },
};