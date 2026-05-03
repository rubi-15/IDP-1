import React, { useState, useMemo } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  FlatList,
  Image,
  StyleSheet,
  SafeAreaView,
  ScrollView,
} from "react-native";

export default function SouthIndianMenu() {
  const [search, setSearch] = useState("");
  const [cart, setCart] = useState({});

  const FOOD_DATA = [
    // BREAKFAST - VEG
    { id: 1, name: "Masala Dosa", price: 80, category: "Breakfast", veg: true, img: "https://upload.wikimedia.org/wikipedia/commons/1/1b/Masala_Dosa.JPG" },
    { id: 2, name: "Idli Sambar", price: 60, category: "Breakfast", veg: true, img: "https://upload.wikimedia.org/wikipedia/commons/4/4c/Idli_Sambar.jpg" },
    { id: 3, name: "Pongal", price: 90, category: "Breakfast", veg: true, img: "https://upload.wikimedia.org/wikipedia/commons/3/3e/Ven_Pongal.jpg" },

    // LUNCH - VEG
    { id: 4, name: "Meals (Veg)", price: 150, category: "Lunch", veg: true, img: "https://upload.wikimedia.org/wikipedia/commons/6/6f/South_Indian_Meals.jpg" },
    { id: 5, name: "Curd Rice", price: 70, category: "Lunch", veg: true, img: "https://upload.wikimedia.org/wikipedia/commons/8/8c/Curd_Rice.jpg" },

    // LUNCH - NON VEG
    { id: 6, name: "Chicken Biryani", price: 220, category: "Lunch", veg: false, img: "https://upload.wikimedia.org/wikipedia/commons/3/35/Hyderabadi_Chicken_Biryani.jpg" },
    { id: 7, name: "Mutton Curry", price: 280, category: "Lunch", veg: false, img: "https://upload.wikimedia.org/wikipedia/commons/7/7b/Mutton_Curry.jpg" },

    // DINNER
    { id: 8, name: "Parotta & Salna", price: 120, category: "Dinner", veg: false, img: "https://upload.wikimedia.org/wikipedia/commons/0/0e/Parotta-Salna.jpg" },
    { id: 9, name: "Chapati & Kurma", price: 110, category: "Dinner", veg: true, img: "https://upload.wikimedia.org/wikipedia/commons/3/3b/Chapati_with_curry.jpg" },

    // SNACKS
    { id: 10, name: "Medu Vada", price: 40, category: "Snacks", veg: true, img: "https://upload.wikimedia.org/wikipedia/commons/2/2d/Medu_Vada.JPG" },
    { id: 11, name: "Chicken 65", price: 180, category: "Snacks", veg: false, img: "https://upload.wikimedia.org/wikipedia/commons/3/3b/Chicken_65.jpg" },
  ];

  const addToCart = (item) => {
    setCart((prev) => ({
      ...prev,
      [item.id]: prev[item.id]
        ? { ...prev[item.id], qty: prev[item.id].qty + 1 }
        : { ...item, qty: 1 },
    }));
  };

  const changeQty = (id, type) => {
    setCart((prev) => {
      const updated = { ...prev };
      if (updated[id].qty === 1 && type === "dec") delete updated[id];
      else updated[id].qty += type === "inc" ? 1 : -1;
      return updated;
    });
  };

  const total = Object.values(cart).reduce(
    (sum, item) => sum + item.price * item.qty,
    0
  );

  const filteredData = FOOD_DATA.filter((item) =>
    item.name.toLowerCase().includes(search.toLowerCase())
  );

  const categories = ["Breakfast", "Lunch", "Dinner", "Snacks"];

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.container}>

        <Text style={styles.header}>South Indian Specials 🍛</Text>

        <TextInput
          placeholder="Search food..."
          style={styles.search}
          value={search}
          onChangeText={setSearch}
        />

        <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 120 }}>

          {categories.map((cat) => (
            <View key={cat}>
              <Text style={styles.categoryTitle}>{cat}</Text>

              {filteredData
                .filter((item) => item.category === cat)
                .map((item) => (
                  <View key={item.id} style={styles.card}>
                    <Image source={{ uri: item.img }} style={styles.image} />

                    <View style={styles.content}>
                      <View style={styles.row}>
                        <View
                          style={[
                            styles.dot,
                            { backgroundColor: item.veg ? "green" : "red" },
                          ]}
                        />
                        <Text style={styles.name}>{item.name}</Text>
                      </View>

                      <Text style={styles.price}>₹{item.price}</Text>

                      {cart[item.id] ? (
                        <View style={styles.qtyRow}>
                          <QtyBtn text="-" onPress={() => changeQty(item.id, "dec")} />
                          <Text>{cart[item.id].qty}</Text>
                          <QtyBtn text="+" onPress={() => changeQty(item.id, "inc")} />
                        </View>
                      ) : (
                        <TouchableOpacity
                          style={styles.addBtn}
                          onPress={() => addToCart(item)}
                        >
                          <Text style={{ color: "#fff" }}>ADD</Text>
                        </TouchableOpacity>
                      )}
                    </View>
                  </View>
                ))}
            </View>
          ))}
        </ScrollView>

        {total > 0 && (
          <View style={styles.cartBar}>
            <Text style={{ color: "#fff" }}>
              {Object.keys(cart).length} items
            </Text>
            <Text style={{ color: "#fff", fontWeight: "700" }}>₹{total}</Text>
          </View>
        )}
      </View>
    </SafeAreaView>
  );
}

const QtyBtn = ({ text, onPress }) => (
  <TouchableOpacity style={styles.qtyBtn} onPress={onPress}>
    <Text>{text}</Text>
  </TouchableOpacity>
);

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: "#f2f3f5" },

  container: {
    flex: 1,
    padding: 16,
    marginTop: 20, // 👈 pushes content down
  },

  header: {
    fontSize: 22,
    fontWeight: "700",
    marginBottom: 15,
  },

  search: {
    backgroundColor: "#fff",
    padding: 12,
    borderRadius: 10,
    marginBottom: 15,
  },

  categoryTitle: {
    fontSize: 18,
    fontWeight: "700",
    marginVertical: 10,
  },

  card: {
    flexDirection: "row",
    backgroundColor: "#fff",
    borderRadius: 14,
    marginBottom: 12,
    overflow: "hidden",
    elevation: 4,
  },

  image: { width: 100, height: 100 },

  content: {
    flex: 1,
    padding: 10,
    justifyContent: "space-between",
  },

  row: { flexDirection: "row", alignItems: "center", gap: 6 },

  dot: { width: 10, height: 10, borderRadius: 5 },

  name: { fontWeight: "700" },

  price: { fontWeight: "600", marginTop: 5 },

  addBtn: {
    backgroundColor: "#14b8a6",
    padding: 6,
    borderRadius: 6,
    alignItems: "center",
    marginTop: 6,
  },

  qtyRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    marginTop: 6,
  },

  qtyBtn: {
    backgroundColor: "#eee",
    padding: 6,
    borderRadius: 6,
  },

  cartBar: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: "#14b8a6",
    flexDirection: "row",
    justifyContent: "space-between",
    padding: 14,
  },
});
