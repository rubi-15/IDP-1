import React, { useState, useCallback } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Image,
} from "react-native";
import * as SecureStore from "expo-secure-store";
import { Ionicons } from "@expo/vector-icons";
import { useRouter, useFocusEffect } from "expo-router";

export default function Home() {
  const router = useRouter();

  const [name, setName] = useState("");
  const [goalCalories, setGoalCalories] = useState(1800);
  const [consumedCalories, setConsumedCalories] = useState(0);
  const [bmiStatus, setBmiStatus] = useState("Normal");
  const [meals, setMeals] = useState([]);

  useFocusEffect(
    useCallback(() => {
      const loadData = async () => {
        const storedName = await SecureStore.getItemAsync("username");
        const storedCalories = await SecureStore.getItemAsync("dailyCalories");
        const storedBmiStatus = await SecureStore.getItemAsync("bmiStatus");

        if (storedName) setName(storedName);
        if (storedCalories) setGoalCalories(parseInt(storedCalories));
        if (storedBmiStatus) {
          setBmiStatus(storedBmiStatus);
          setMeals(getMealsByBMI(storedBmiStatus));
        } else {
          setMeals(getMealsByBMI("Normal"));
        }
      };
      loadData();
    }, [])
  );

  const progress =
    goalCalories > 0 ? (consumedCalories / goalCalories) * 100 : 0;

  const addMealCalories = (kcal) => {
    setConsumedCalories((prev) => prev + kcal);
  };

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      
      {/* HEADER */}
      <View style={styles.header}>
        <View style={styles.logoContainer}>
          <Image
            source={require("../../assets/logo.jpeg")}  // 👈 Make sure logo exists
            style={styles.logo}
          />
          <Text style={styles.brandName}>Gastro Pulse</Text>
        </View>

        <View style={styles.headerRight}>
          <Ionicons name="notifications-outline" size={22} color="#555" />
          <Image
            source={require("../../assets/profile.jpg")}
            style={styles.avatar}
          />
        </View>
      </View>

      <Text style={styles.welcome}>Welcome back</Text>
      <Text style={styles.username}>{name || "User"} 👋</Text>

      {/* PROGRESS CARD */}
      <View style={styles.progressCard}>
        <View style={styles.progressLeft}>
          <Text style={styles.progressTitle}>Daily Health Progress</Text>

          <Text style={styles.calorie}>
            {consumedCalories}
            <Text style={styles.kcal}> / {goalCalories} kcal</Text>
          </Text>

          <View style={styles.progressBarBg}>
            <View
              style={[
                styles.progressBarFill,
                { width: `${Math.min(progress, 100)}%` },
              ]}
            />
          </View>

          <Text style={styles.bmiText}>BMI Status: {bmiStatus}</Text>
        </View>

        <TouchableOpacity onPress={() => router.push("/health-detail")}>
          <View style={styles.detailsBtn}>
            <Text style={styles.viewDetails}>View</Text>
            <Ionicons name="chevron-forward" size={16} color="#22b573" />
          </View>
        </TouchableOpacity>
      </View>

      {/* SUGGESTED MEALS */}
      <Text style={styles.section}>Suggested Meals</Text>

      <ScrollView horizontal showsHorizontalScrollIndicator={false}>
        {meals.map((meal, index) => (
          <View key={index} style={styles.mealCard}>
            <Image source={meal.image} style={styles.mealImg} />
            <Text style={styles.mealTitle}>{meal.title}</Text>
            <Text style={styles.mealDesc}>{meal.desc}</Text>

            <View style={styles.rowBetween}>
              <Text style={styles.kcalGreen}>{meal.kcal} kcal</Text>
              <TouchableOpacity
                style={styles.addBtn}
                onPress={() => addMealCalories(meal.kcal)}
              >
                <Ionicons name="add" size={16} color="#fff" />
              </TouchableOpacity>
            </View>
          </View>
        ))}
      </ScrollView>

      {/* EXPLORE */}
      <Text style={styles.section}>Explore Meals</Text>

      <ExploreCard
        title="Casual Cravings"
        sub="Indulge in your favorites"
        img={require("../../assets/casual.jpg")}
        onPress={() => router.push("../../casual-cravings")}
      />

      <ExploreCard
        title="Nutritional Meals"
        sub="Personalized healthy meals"
        img={require("../../assets/nutrition.jpg")}
        onPress={() => router.push("../../nutritional-meals")}
      />

      <ExploreCard
        title="Health Centric"
        sub="Condition specific meals"
        img={require("../../assets/health.jpg")}
        onPress={() => router.push("../../health-centric")}
      />

      <View style={{ height: 120 }} />
    </ScrollView>
  );
}

/* Explore Card */
const ExploreCard = ({ title, sub, img, onPress }) => (
  <TouchableOpacity style={styles.exploreCard} onPress={onPress}>
    <Image source={img} style={styles.exploreImg} />
    <View style={styles.overlay}>
      <Text style={styles.exploreTitle}>{title}</Text>
      <Text style={styles.exploreSub}>{sub}</Text>
    </View>
  </TouchableOpacity>
);

/* BMI Meals */
const getMealsByBMI = (status) => {
  if (status === "Underweight") {
    return [
      { title: "Peanut Butter Toast", desc: "High calorie breakfast", kcal: 420, image: require("../../assets/quinoa.jpg") },
      { title: "Banana Milkshake", desc: "Energy boosting drink", kcal: 350, image: require("../../assets/salmon.jpg") },
    ];
  }

  if (status === "Overweight") {
    return [
      { title: "Vegetable Soup", desc: "Low calorie & filling", kcal: 180, image: require("../../assets/quinoa.jpg") },
      { title: "Grilled Fish", desc: "Protein rich", kcal: 260, image: require("../../assets/salmon.jpg") },
    ];
  }

  if (status === "Obese") {
    return [
      { title: "Green Salad", desc: "Fiber rich detox meal", kcal: 120, image: require("../../assets/quinoa.jpg") },
      { title: "Steamed Veggies", desc: "Light & healthy", kcal: 150, image: require("../../assets/salmon.jpg") },
    ];
  }

  return [
    { title: "Balanced Thali", desc: "Healthy mixed meal", kcal: 350, image: require("../../assets/quinoa.jpg") },
    { title: "Grilled Chicken", desc: "Lean protein", kcal: 300, image: require("../../assets/salmon.jpg") },
  ];
};

/* STYLES */
const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#f5f9f8", padding: 16, paddingTop: 60 },

  header: { flexDirection: "row", justifyContent: "space-between", alignItems: "center" },

  logoContainer: { flexDirection: "row", alignItems: "center", gap: 8 },

  logo: { width: 32, height: 32, resizeMode: "contain" },

  brandName: { fontSize: 20, fontWeight: "800", color: "#000" },

  headerRight: { flexDirection: "row", alignItems: "center", gap: 14 },

  avatar: { width: 38, height: 38, borderRadius: 19 },

  welcome: { fontSize: 14, color: "#888", marginTop: 10 },

  username: { fontSize: 24, fontWeight: "700", marginBottom: 16 },

  progressCard: { backgroundColor: "#dff7f2", padding: 18, borderRadius: 20, flexDirection: "row", justifyContent: "space-between", marginBottom: 22 },

  progressLeft: { flex: 1, marginRight: 12 },

  progressTitle: { fontSize: 14, color: "#444" },

  calorie: { fontSize: 24, fontWeight: "700", marginVertical: 6 },

  kcal: { fontSize: 13, color: "#777" },

  progressBarBg: { height: 8, backgroundColor: "#bdebe0", borderRadius: 10, marginTop: 8, overflow: "hidden" },

  progressBarFill: { height: 8, backgroundColor: "#22b573" },

  bmiText: { fontSize: 12, color: "#444", marginTop: 8 },

  detailsBtn: { flexDirection: "row", alignItems: "center", gap: 4 },

  viewDetails: { color: "#22b573", fontWeight: "700" },

  section: { fontSize: 18, fontWeight: "700", marginBottom: 12, marginTop: 20 },

  mealCard: { backgroundColor: "#ffffff", padding: 14, borderRadius: 20, width: 190, marginRight: 16 },

  mealImg: { width: "100%", height: 100, borderRadius: 14, marginBottom: 8 },

  mealTitle: { fontSize: 14, fontWeight: "700" },

  mealDesc: { fontSize: 12, color: "#777", marginBottom: 10 },

  rowBetween: { flexDirection: "row", justifyContent: "space-between", alignItems: "center" },

  kcalGreen: { color: "#22b573", fontWeight: "700" },

  addBtn: { backgroundColor: "#22b573", padding: 8, borderRadius: 20 },

  exploreCard: { borderRadius: 20, overflow: "hidden", marginBottom: 18 },

  exploreImg: { width: "100%", height: 150 },

  overlay: { position: "absolute", bottom: 0, left: 0, right: 0, padding: 16, backgroundColor: "rgba(0,0,0,0.4)" },

  exploreTitle: { color: "#fff", fontSize: 18, fontWeight: "700" },

  exploreSub: { color: "#fff", fontSize: 13 },
});
