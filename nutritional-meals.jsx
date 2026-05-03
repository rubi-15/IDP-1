import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
  SafeAreaView,
} from "react-native";
import { Picker } from "@react-native-picker/picker";
import { useRouter } from "expo-router";

export default function NutritionalMeals() {
  const router = useRouter();

  const [goal, setGoal] = useState("");
  const [workout, setWorkout] = useState("");
  const [activity, setActivity] = useState("");
  const [mealTime, setMealTime] = useState("");
  const [calories, setCalories] = useState("");
  const [prefs, setPrefs] = useState([]);

  const togglePref = (item) => {
    setPrefs((prev) =>
      prev.includes(item) ? prev.filter((p) => p !== item) : [...prev, item]
    );
  };

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: "#f4f6f8" }}>
      <ScrollView contentContainerStyle={styles.wrapper}>
        <View style={styles.card}>
          <Text style={styles.header}>Nutritional Meals</Text>
          <Text style={styles.sub}>
            Answer a few questions so we can design your perfect meal plan.
          </Text>

          {/* GOAL */}
          <Text style={styles.label}>Your goal</Text>
          <View style={styles.inputBox}>
            <Picker selectedValue={goal} onValueChange={setGoal}>
              <Picker.Item label="Select your goal" value="" />
              <Picker.Item label="Weight Loss" value="loss" />
              <Picker.Item label="Muscle Gain" value="gain" />
              <Picker.Item label="Maintain Health" value="maintain" />
            </Picker>
          </View>

          {/* WORKOUT */}
          <Text style={styles.label}>Today's workout</Text>
          <View style={styles.inputBox}>
            <Picker selectedValue={workout} onValueChange={setWorkout}>
              <Picker.Item label="Select workout intensity" value="" />
              <Picker.Item label="Low" value="low" />
              <Picker.Item label="Moderate" value="moderate" />
              <Picker.Item label="High" value="high" />
            </Picker>
          </View>

          {/* ACTIVITY */}
          <Text style={styles.label}>Activity level</Text>
          <View style={styles.inputBox}>
            <Picker selectedValue={activity} onValueChange={setActivity}>
              <Picker.Item label="Select your activity level" value="" />
              <Picker.Item label="Sedentary" value="sedentary" />
              <Picker.Item label="Active" value="active" />
              <Picker.Item label="Very Active" value="very" />
            </Picker>
          </View>

          {/* MEAL TIME */}
          <Text style={styles.label}>Meal type</Text>
          <View style={styles.inputBox}>
            <Picker selectedValue={mealTime} onValueChange={setMealTime}>
              <Picker.Item label="Select meal time" value="" />
              <Picker.Item label="Breakfast" value="breakfast" />
              <Picker.Item label="Lunch" value="lunch" />
              <Picker.Item label="Dinner" value="dinner" />
              <Picker.Item label="Snacks" value="snack" />
            </Picker>
          </View>

          {/* CALORIES */}
          <Text style={styles.label}>Daily calorie target</Text>
          <TextInput
            placeholder="e.g., 2000 kcal"
            style={styles.textInput}
            keyboardType="numeric"
            value={calories}
            onChangeText={setCalories}
          />

          {/* PREFERENCES */}
          <Text style={styles.label}>Food preferences</Text>
          <View style={styles.prefGrid}>
            {[
              "Vegetarian",
              "Vegan",
              "Gluten-free",
              "Dairy-free",
              "Keto",
              "Paleo",
              "Low-carb",
              "High-protein",
            ].map((item) => (
              <TouchableOpacity
                key={item}
                style={styles.prefItem}
                onPress={() => togglePref(item)}
              >
                <View
                  style={[
                    styles.box,
                    prefs.includes(item) && styles.activeBox,
                  ]}
                />
                <Text style={styles.prefText}>{item}</Text>
              </TouchableOpacity>
            ))}
          </View>

          <TouchableOpacity
            style={styles.btn}
            onPress={() =>
              router.push({
                pathname: "/suggestions",
                params: {
                  goal,
                  workout,
                  activity,
                  mealTime,
                  calories,
                  prefs: JSON.stringify(prefs),
                },
              })
            }
          >
            <Text style={styles.btnText}>Show Suggestions</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    flexGrow: 1,
    justifyContent: "center",   // centers vertically
    padding: 20,
  },
  card: {
    backgroundColor: "#fff",
    borderRadius: 20,
    padding: 20,
    shadowColor: "#000",
    shadowOpacity: 0.08,
    shadowRadius: 12,
    elevation: 6,
  },
  header: {
    fontSize: 24,
    fontWeight: "800",
    textAlign: "center",
  },
  sub: {
    textAlign: "center",
    color: "#666",
    marginBottom: 18,
    marginTop: 6,
  },
  label: {
    fontWeight: "600",
    marginTop: 14,
  },
  inputBox: {
    borderWidth: 1,
    borderColor: "#e0e0e0",
    borderRadius: 12,
    marginTop: 6,
  },
  textInput: {
    borderWidth: 1,
    borderColor: "#e0e0e0",
    borderRadius: 12,
    padding: 12,
    marginTop: 6,
  },
  prefGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    marginVertical: 10,
  },
  prefItem: {
    flexDirection: "row",
    alignItems: "center",
    width: "50%",
    marginBottom: 10,
  },
  prefText: {
    fontSize: 14,
  },
  box: {
    width: 18,
    height: 18,
    borderWidth: 1,
    borderRadius: 4,
    marginRight: 6,
  },
  activeBox: {
    backgroundColor: "#14b8a6",
    borderColor: "#14b8a6",
  },
  btn: {
    backgroundColor: "#14b8a6",
    padding: 16,
    borderRadius: 14,
    alignItems: "center",
    marginTop: 15,
  },
  btnText: {
    color: "#fff",
    fontWeight: "700",
    fontSize: 16,
  },
});
