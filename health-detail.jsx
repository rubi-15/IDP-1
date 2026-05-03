import React, { useState } from "react";
import { View, Text, TextInput, StyleSheet, TouchableOpacity, ScrollView, Alert } from "react-native";
import { useRouter } from "expo-router";
import * as SecureStore from "expo-secure-store";

export default function HealthDetails() {
  const router = useRouter();

  const [age, setAge] = useState("");
  const [weight, setWeight] = useState("");
  const [height, setHeight] = useState("");
  const [gender, setGender] = useState("male");
  const [activity, setActivity] = useState(1.2);

  const [bmi, setBmi] = useState(null);
  const [bmiStatus, setBmiStatus] = useState("");
  const [foodSuggestion, setFoodSuggestion] = useState("");

  const calculateBMI = (w, h) => {
    const m = h / 100;
    return (w / (m * m)).toFixed(1);
  };

  const getBMIStatus = (bmi) => {
    if (bmi < 18.5) return "Underweight";
    if (bmi < 25) return "Normal";
    if (bmi < 30) return "Overweight";
    return "Obese";
  };

  const getFoodSuggestion = (status) => {
    if (status === "Underweight") return "Milk, Nuts, Rice, Banana";
    if (status === "Normal") return "Vegetables, Fruits, Eggs, Dal";
    if (status === "Overweight") return "Salad, Soup, Steamed Veggies";
    return "Low-carb Veggies, Fruits, Herbal Tea";
  };

  const calculate = async () => {
    if (!age || !weight || !height) {
      Alert.alert("Error", "Please fill all fields");
      return;
    }

    const w = parseFloat(weight);
    const h = parseFloat(height);
    const a = parseFloat(age);

    let bmr =
      gender === "male"
        ? 10 * w + 6.25 * h - 5 * a + 5
        : 10 * w + 6.25 * h - 5 * a - 161;

    const calories = Math.round(bmr * activity);
    const bmiVal = calculateBMI(w, h);
    const status = getBMIStatus(bmiVal);
    const food = getFoodSuggestion(status);

    setBmi(bmiVal);
    setBmiStatus(status);
    setFoodSuggestion(food);

    await SecureStore.setItemAsync("dailyCalories", calories.toString());
    await SecureStore.setItemAsync("bmi", bmiVal.toString());
    await SecureStore.setItemAsync("bmiStatus", status);
    await SecureStore.setItemAsync("foodSuggestion", food);

    Alert.alert("Saved", "Health data saved successfully");
    router.back();
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.header}>Health Details</Text>

      <View style={styles.card}>
        <TextInput placeholder="Age" style={styles.input} keyboardType="numeric" value={age} onChangeText={setAge} />
        <TextInput placeholder="Weight (kg)" style={styles.input} keyboardType="numeric" value={weight} onChangeText={setWeight} />
        <TextInput placeholder="Height (cm)" style={styles.input} keyboardType="numeric" value={height} onChangeText={setHeight} />

        <View style={styles.row}>
          <TouchableOpacity onPress={() => setGender("male")} style={[styles.genderBtn, gender==="male" && styles.active]}>
            <Text>Male</Text>
          </TouchableOpacity>
          <TouchableOpacity onPress={() => setGender("female")} style={[styles.genderBtn, gender==="female" && styles.active]}>
            <Text>Female</Text>
          </TouchableOpacity>
        </View>
      </View>

      <View style={styles.card}>
        {[
          { label: "Sedentary", val: 1.2 },
          { label: "Light", val: 1.375 },
          { label: "Moderate", val: 1.55 },
          { label: "Active", val: 1.725 },
        ].map((item) => (
          <TouchableOpacity
            key={item.label}
            style={[styles.activityBtn, activity === item.val && styles.active]}
            onPress={() => setActivity(item.val)}
          >
            <Text>{item.label}</Text>
          </TouchableOpacity>
        ))}
      </View>

      {bmi && (
        <View style={styles.resultCard}>
          <Text>BMI: {bmi}</Text>
          <Text>Status: {bmiStatus}</Text>
          <Text>Suggested Food: {foodSuggestion}</Text>
        </View>
      )}

      <TouchableOpacity style={styles.saveBtn} onPress={calculate}>
        <Text style={styles.saveText}>Calculate & Save</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container:{padding:20,backgroundColor:"#f7f9fc",flexGrow:1,justifyContent:"center"},
  header:{fontSize:22,fontWeight:"700",marginBottom:20,alignSelf:"center"},
  card:{backgroundColor:"#fff",padding:16,borderRadius:14,marginBottom:14},
  input:{backgroundColor:"#f1f1f1",borderRadius:12,padding:12,marginBottom:10},
  row:{flexDirection:"row",gap:10},
  genderBtn:{flex:1,padding:12,borderRadius:12,backgroundColor:"#eee",alignItems:"center"},
  activityBtn:{padding:12,borderRadius:12,backgroundColor:"#eee",marginBottom:8},
  active:{backgroundColor:"#22b573"},
  resultCard:{backgroundColor:"#e9f9f2",padding:16,borderRadius:14},
  saveBtn:{backgroundColor:"#22b573",padding:16,borderRadius:16,alignItems:"center",marginTop:20},
  saveText:{color:"#fff",fontWeight:"700"}
});
