import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { useAuth } from '../../lib/auth';
import { useNavigation } from '@react-navigation/native';

const NavigationBar = () => {
  const { user, signOut } = useAuth();
  const navigation = useNavigation();

  return (
    <View style={styles.navBar}>
      <Text style={styles.logo}>Gather Up</Text>
      
      <View style={styles.navLinks}>
        {user ? (
          <>
            <TouchableOpacity onPress={() => navigation.navigate('Home' as never)}>
              <Text style={styles.navLink}>Home</Text>
            </TouchableOpacity>
            <TouchableOpacity onPress={() => navigation.navigate('Blog' as never)}>
              <Text style={styles.navLink}>Blog</Text>
            </TouchableOpacity>
            <TouchableOpacity onPress={() => navigation.navigate('Posts' as never)}>
              <Text style={styles.navLink}>Posts</Text>
            </TouchableOpacity>
            <TouchableOpacity onPress={() => navigation.navigate('About' as never)}>
              <Text style={styles.navLink}>About</Text>
            </TouchableOpacity>
            <TouchableOpacity onPress={() => navigation.navigate('Profile' as never)}>
              <Text style={styles.navLink}>Profile</Text>
            </TouchableOpacity>
            <TouchableOpacity onPress={signOut}>
              <Text style={styles.navLink}>Sign Out</Text>
            </TouchableOpacity>
          </>
        ) : (
          <>
            <TouchableOpacity onPress={() => navigation.navigate('SignIn' as never)}>
              <Text style={styles.navLink}>Sign In</Text>
            </TouchableOpacity>
            <TouchableOpacity onPress={() => navigation.navigate('SignUp' as never)}>
              <Text style={styles.navLink}>Sign Up</Text>
            </TouchableOpacity>
          </>
        )}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  navBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 16,
    backgroundColor: '#f8f9fa',
    borderBottomWidth: 1,
    borderBottomColor: '#dee2e6',
  },
  logo: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#007bff',
  },
  navLinks: {
    flexDirection: 'row',
    gap: 16,
  },
  navLink: {
    fontSize: 16,
    color: '#007bff',
    fontWeight: '500',
  },
});

export default NavigationBar;