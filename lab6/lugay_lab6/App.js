import 'react-native-gesture-handler';
import React from 'react';
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import { NavigationContainer, DrawerActions } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { createDrawerNavigator } from '@react-navigation/drawer';

const Stack = createStackNavigator();
const Drawer = createDrawerNavigator();


const products = [
  {
    id: '1',
    title: 'Xbox',
    rating: '5/5',
    description: 'A home video game console made by Microsoft.',
  },
  {
    id: '2',
    title: 'PS5',
    rating: '4.5/5',
    description: 'A home video game console made by Sony.',
  },
  {
    id: '3',
    title: 'Nintendo Switch',
    rating: '4/5',
    description: 'A hybrid game console made by Nintendo that can be used at home or on the go.',
  },
];


function HomeScreen({ navigation }) {
  return (
    <View style={styles.container}>
      <FlatList
        data={products}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.item}
            onPress={() => navigation.navigate('Product', { product: item })}
          >
            <Text style={styles.itemText}>{item.title}</Text>
          </TouchableOpacity>
        )}
      />
    </View>
  );
}


function ProductScreen({ route }) {
  const { product } = route.params;

  return (
    <View style={styles.container}>
      <Text style={styles.productTitle}>{product.title}</Text>
      <Text style={styles.productText}>Rating: {product.rating}</Text>
      <Text style={styles.productText}>Description: {product.description}</Text>
      <Text style={styles.productText}>Key: {product.id}</Text>
    </View>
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
      <Stack.Screen name="Product" component={ProductScreen} />
    </Stack.Navigator>
  );
}


export default function App() {
  return (
    <NavigationContainer>
      <Drawer.Navigator screenOptions={{ headerShown: false }}>
        <Drawer.Screen name="HomeStack" component={HomeStack} options={{ drawerLabel: 'Home' }} />
      </Drawer.Navigator>
    </NavigationContainer>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f0f0f0',
    padding: 16,
  },
  item: {
    borderWidth: 1,
    borderColor: '#555',
    padding: 10,
    marginBottom: 10,
  },
  itemText: {
    fontSize: 14,
  },
  productTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  productText: {
    fontSize: 16,
    marginBottom: 4,
  },
});