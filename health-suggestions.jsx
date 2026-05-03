import React from "react";
import {
  View,
  Text,
  Image,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView
} from "react-native";
import { useLocalSearchParams } from "expo-router";

export default function HealthSuggestions() {
  const { conditions, allergyDetail } = useLocalSearchParams();
  const cond = conditions ? JSON.parse(conditions) : [];

  let meals = [];

  // 🩺 Diabetes
  if (cond.includes("Diabetes")) {
    meals.push({ name: "Oats + Chia Bowl", info: "Low GI | Fiber rich", img: require("../assets/nutrition.jpg"), tag:"Diabetes Friendly" });
    meals.push({ name: "Grilled Chicken Salad", info: "Low sugar | High protein", img: require("../assets/health.jpg"), tag:"Diabetes Friendly" });
  }

  // ❤️ Heart / BP
  if (cond.includes("High BP") || cond.includes("Heart Disease")) {
    meals.push({ name: "Low-Sodium Lentil Soup", info: "Heart friendly | Low sodium", img: require("../assets/nutrition.jpg"), tag:"Heart Safe" });
    meals.push({ name: "Salmon Omega Plate", info: "Rich in Omega-3 fats", img: require("../assets/salmon.jpg"), tag:"Heart Safe" });
  }

  // 🫘 Kidney
  if (cond.includes("Kidney Issues")) {
    meals.push({ name: "Kidney-Friendly Veg Bowl", info: "Low potassium | Balanced minerals", img: require("../assets/quinoa.jpg"), tag:"Kidney Care" });
  }

  // 🦴 Anemia
  if (cond.includes("Anemia")) {
    meals.push({ name: "Spinach Iron Bowl", info: "Iron rich | Vitamin C boost", img: require("../assets/health.jpg"), tag:"Iron Boost" });
  }

  // 🧠 Thyroid
  if (cond.includes("Thyroid Disorder")) {
    meals.push({ name: "Selenium Nut Mix", info: "Supports thyroid function", img: require("../assets/nutrition.jpg"), tag:"Thyroid Support" });
  }

  // 🥗 Digestive
  if (cond.includes("Digestive Issues")) {
    meals.push({ name: "Steamed Rice & Veggies", info: "Light | Easy digestion", img: require("../assets/nutrition.jpg"), tag:"Gut Friendly" });
  }

  // 🥚 PCOS
  if (cond.includes("PCOS")) {
    meals.push({ name: "High Protein Veg Bowl", info: "Hormone balancing meal", img: require("../assets/quinoa.jpg"), tag:"PCOS Support" });
  }

  // ⚠ Allergy filter
  if (allergyDetail) {
    meals = meals.filter(m =>
      !m.name.toLowerCase().includes(allergyDetail.toLowerCase())
    );
  }

  if (meals.length === 0) {
    meals = [{
      name: "Balanced Healthy Thali",
      info: "General balanced nutrition",
      img: require("../assets/health.jpg"),
      tag:"Recommended"
    }];
  }

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView contentContainerStyle={styles.wrapper}>
        
        <Text style={styles.title}>Your Personalized Meal Plan</Text>
        <Text style={styles.subtitle}>
          Based on your selected health conditions
        </Text>

        {meals.map((meal, i) => (
          <View key={i} style={styles.card}>
            
            <Image source={meal.img} style={styles.image} />

            <View style={styles.info}>
              
              <View style={styles.badge}>
                <Text style={styles.badgeText}>{meal.tag}</Text>
              </View>

              <Text style={styles.name}>{meal.name}</Text>
              <Text style={styles.details}>{meal.info}</Text>

              <TouchableOpacity style={styles.addBtn}>
                <Text style={styles.btnText}>Add to Cart</Text>
              </TouchableOpacity>

            </View>
          </View>
        ))}

      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: "#f1f5f9"
  },

  wrapper: {
    paddingHorizontal: 18,
    paddingTop: 50,  // 🔥 pushes content lower
    paddingBottom: 40
  },

  title: {
    fontSize: 24,
    fontWeight: "800",
    textAlign: "center",
    marginBottom: 6
  },

  subtitle: {
    textAlign: "center",
    color: "#64748b",
    marginBottom: 25
  },

  card: {
    backgroundColor: "#fff",
    borderRadius: 20,
    marginBottom: 22,
    overflow: "hidden",
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 10,
    elevation: 6
  },

  image: {
    width: "100%",
    height: 170
  },

  info: {
    padding: 16
  },

  badge: {
    alignSelf: "flex-start",
    backgroundColor: "#14b8a6",
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 20,
    marginBottom: 8
  },

  badgeText: {
    color: "#fff",
    fontSize: 12,
    fontWeight: "600"
  },

  name: {
    fontSize: 18,
    fontWeight: "700",
    marginBottom: 4
  },

  details: {
    color: "#64748b",
    marginBottom: 12
  },

  addBtn: {
    backgroundColor: "#0f766e",
    paddingVertical: 12,
    borderRadius: 12,
    alignItems: "center"
  },

  btnText: {
    color: "#fff",
    fontWeight: "700",
    fontSize: 14
  }
});
