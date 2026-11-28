import 'react-native-gesture-handler';
import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  Image,
  Button,
  ScrollView,
  ActivityIndicator,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import { NavigationContainer, DrawerActions } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { createDrawerNavigator } from '@react-navigation/drawer';

const Stack = createStackNavigator();
const Drawer = createDrawerNavigator();


function HomeScreen({ navigation }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const fetchUser = async () => {
    setLoading(true);
    setError('');
    try {
      const response = await fetch('https://randomuser.me/api');
      const json = await response.json();
      setUser(json.results[0]);
    } catch (e) {
      setError('Could not load user. Check your internet and try again.');
    }
    setLoading(false);
  };

 
  useEffect(() => {
    fetchUser();
  }, []);

  return (
    <View style={styles.homeContainer}>
      {loading && <ActivityIndicator size="large" />}

      {!loading && error !== '' && <Text style={styles.error}>{error}</Text>}

      {!loading && user && (
        <>
          <TouchableOpacity
            onPress={() => navigation.navigate('Profile', { user: user })}
          >
            <Image source={{ uri: user.picture.large }} style={styles.homeImage} />
          </TouchableOpacity>
          <Text style={styles.homeName}>
            {user.name.first} {user.name.last}
          </Text>
        </>
      )}

      <View style={styles.buttonWrapper}>
        <Button title="RANDOM USER" onPress={fetchUser} />
      </View>
    </View>
  );
}


function ProfileScreen({ route }) {
  const { user } = route.params;
  const address =
    user.location.street.number +
    ' ' +
    user.location.street.name +
    ', ' +
    user.location.city +
    ', ' +
    user.location.state +
    ', ' +
    user.location.country +
    ' ' +
    user.location.postcode;

  return (
    <ScrollView contentContainerStyle={styles.profileContainer}>
      <Image source={{ uri: user.picture.large }} style={styles.profileImage} />
      <Text style={styles.profileName}>
        {user.name.title} {user.name.first} {user.name.last}
      </Text>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>About</Text>
        <Text style={styles.detail}>Age: {user.dob.age}</Text>
        <Text style={styles.detail}>Birthday: {user.dob.date}</Text>
        <Text style={styles.detail}>Gender: {user.gender}</Text>
        <Text style={styles.detail}>Address: {address}</Text>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Contact</Text>
        <Text style={styles.detail}>Email: {user.email}</Text>
        <Text style={styles.detail}>Phone: {user.phone}</Text>
        <Text style={styles.detail}>Cell: {user.cell}</Text>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Other</Text>
        <Text style={styles.detail}>Date registered: {user.registered.date}</Text>
      </View>
    </ScrollView>
  );
}


function HomeStack() {
  return (
    <Stack.Navigator>
      <Stack.Screen
        name="Home"
        component={HomeScreen}
        options={({ navigation }) => ({
          headerLeft: () => (
            <TouchableOpacity
              style={{ marginLeft: 15 }}
              onPress={() => navigation.dispatch(DrawerActions.toggleDrawer())}
            >
              <Text style={{ fontSize: 24 }}>☰</Text>
            </TouchableOpacity>
          ),
        })}
      />
      <Stack.Screen name="Profile" component={ProfileScreen} />
    </Stack.Navigator>
  );
}


export default function App() {
  return (
    <NavigationContainer>
      <Drawer.Navigator screenOptions={{ headerShown: false }}>
        <Drawer.Screen
          name="HomeStack"
          component={HomeStack}
          options={{ drawerLabel: 'Home' }}
        />
      </Drawer.Navigator>
    </NavigationContainer>
  );
}

const styles = StyleSheet.create({
  homeContainer: {
    flex: 1,
    backgroundColor: '#f0f0f0',
    justifyContent: 'center',
    alignItems: 'center',
  },
  homeImage: {
    width: 150,
    height: 150,
  },
  homeName: {
    fontSize: 16,
    fontWeight: 'bold',
    marginTop: 8,
    marginBottom: 16,
  },
  buttonWrapper: {
    width: 140,
  },
  error: {
    color: 'red',
    marginBottom: 16,
    textAlign: 'center',
    paddingHorizontal: 20,
  },
  profileContainer: {
    alignItems: 'center',
    padding: 20,
    backgroundColor: '#f0f0f0',
  },
  profileImage: {
    width: 120,
    height: 120,
    marginBottom: 10,
  },
  profileName: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 16,
  },
  section: {
    width: '100%',
    marginBottom: 14,
  },
  sectionTitle: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#555',
    borderBottomWidth: 1,
    borderBottomColor: '#ccc',
    paddingBottom: 4,
    marginBottom: 6,
  },
  detail: {
    fontSize: 13,
    color: '#222',
    marginBottom: 3,
  },
});