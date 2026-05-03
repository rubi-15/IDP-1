import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
} from 'react-native';

export default function Cart() {
  const [cartItems, setCartItems] = useState([
    {
      id: '1',
      name: 'High Protein Chicken Bowl',
      category: 'Non-Veg',
      plan: 'Weight Gain',
      price: 250,
      quantity: 1,
    },
    {
      id: '2',
      name: 'Paneer Power Salad',
      category: 'Veg',
      plan: 'Weight Loss',
      price: 180,
      quantity: 2,
    },
  ]);

  const removeItem = (id) => {
    setCartItems(cartItems.filter(item => item.id !== id));
  };

  const getTotal = () => {
    return cartItems.reduce(
      (total, item) => total + item.price * item.quantity,
      0
    );
  };

  const renderItem = ({ item }) => (
    <View style={styles.card}>
      <Text style={styles.foodName}>{item.name}</Text>
      <Text style={styles.details}>
        {item.category} | {item.plan}
      </Text>
      <Text style={styles.price}>
        ₹{item.price} x {item.quantity}
      </Text>

      <TouchableOpacity
        style={styles.removeButton}
        onPress={() => removeItem(item.id)}
      >
        <Text style={styles.removeText}>Remove</Text>
      </TouchableOpacity>
    </View>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Your Cart</Text>

      <FlatList
        data={cartItems}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        showsVerticalScrollIndicator={false}
      />

      <View style={styles.totalContainer}>
        <Text style={styles.totalText}>Total: ₹{getTotal()}</Text>

        <TouchableOpacity style={styles.orderButton}>
          <Text style={styles.orderText}>Place Order</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#f4fff8',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
    color: '#22b573',
  },
  card: {
    backgroundColor: '#ffffff',
    padding: 15,
    borderRadius: 12,
    marginBottom: 15,
    elevation: 3,
  },
  foodName: {
    fontSize: 16,
    fontWeight: 'bold',
  },
  details: {
    color: 'gray',
    marginTop: 5,
  },
  price: {
    marginTop: 5,
    fontWeight: '600',
  },
  removeButton: {
    marginTop: 10,
    backgroundColor: '#ff4d4d',
    paddingVertical: 6,
    borderRadius: 6,
    alignItems: 'center',
  },
  removeText: {
    color: 'white',
    fontWeight: 'bold',
  },
  totalContainer: {
    marginTop: 20,
    borderTopWidth: 1,
    borderColor: '#ddd',
    paddingTop: 15,
  },
  totalText: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  orderButton: {
    backgroundColor: '#22b573',
    padding: 12,
    borderRadius: 10,
    alignItems: 'center',
  },
  orderText: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
  },
});
