import React, { useState, useMemo } from "react";
import {
  View,
  Text,
  Image,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  SafeAreaView
} from "react-native";
import { useLocalSearchParams } from "expo-router";

export default function Suggestions() {
  const { mealTime, diet, goal, protein, carb } = useLocalSearchParams();
  const [cart, setCart] = useState({});

  /* ================= FOOD DATABASE ================= */
  const FOODS = [

    // 🥞 BREAKFAST
    {id:1,name:"Veg Protein Oats Bowl",type:"breakfast",diet:"Vegetarian",goal:["gain","balanced"],cal:420,p:26,c:55,f:12,tags:["high-protein"],img:require("../assets/nutrition.jpg")},
    {id:2,name:"Avocado Toast",type:"breakfast",diet:"Vegan",goal:["loss"],cal:300,p:12,c:30,f:14,tags:["low-carb"],img:require("../assets/quinoa.jpg")},
    {id:3,name:"Egg White Omelette",type:"breakfast",diet:"Non-Veg",goal:["gain","loss"],cal:350,p:30,c:10,f:18,tags:["high-protein","low-carb"],img:require("../assets/health.jpg")},
    {id:4,name:"Chicken Breakfast Wrap",type:"breakfast",diet:"Non-Veg",goal:["gain"],cal:480,p:38,c:40,f:15,tags:["high-protein"],img:require("../assets/health.jpg")},

    // 🍛 LUNCH
    {id:5,name:"Paneer Power Bowl",type:"lunch",diet:"Vegetarian",goal:["gain"],cal:640,p:42,c:48,f:25,tags:["high-protein"],img:require("../assets/nutrition.jpg")},
    {id:6,name:"Grilled Chicken Rice Bowl",type:"lunch",diet:"Non-Veg",goal:["gain"],cal:620,p:48,c:50,f:18,tags:["high-protein"],img:require("../assets/health.jpg")},
    {id:7,name:"Vegan Macro Buddha Bowl",type:"lunch",diet:"Vegan",goal:["balanced"],cal:520,p:20,c:70,f:16,tags:[],img:require("../assets/quinoa.jpg")},
    {id:8,name:"Salmon Brown Rice Plate",type:"lunch",diet:"Non-Veg",goal:["loss"],cal:540,p:42,c:45,f:18,tags:["low-carb"],img:require("../assets/salmon.jpg")},

    // 🍽 DINNER
    {id:9,name:"Lentil Protein Soup",type:"dinner",diet:"Vegetarian",goal:["loss","balanced"],cal:410,p:26,c:50,f:8,tags:[],img:require("../assets/nutrition.jpg")},
    {id:10,name:"Grilled Fish & Veggies",type:"dinner",diet:"Non-Veg",goal:["loss"],cal:480,p:42,c:18,f:20,tags:["low-carb"],img:require("../assets/salmon.jpg")},
    {id:11,name:"Tofu Stir Fry",type:"dinner",diet:"Vegan",goal:["balanced"],cal:350,p:20,c:30,f:12,tags:["high-protein"],img:require("../assets/quinoa.jpg")},
    {id:12,name:"Chicken Sweet Potato Plate",type:"dinner",diet:"Non-Veg",goal:["gain"],cal:520,p:50,c:40,f:14,tags:["high-protein"],img:require("../assets/health.jpg")},

    // 🍎 SNACKS
    {id:13,name:"Protein Bar",type:"snack",diet:"Vegetarian",goal:["gain"],cal:220,p:20,c:20,f:8,tags:["high-protein"],img:require("../assets/nutrition.jpg")},
    {id:14,name:"Boiled Egg Snack",type:"snack",diet:"Non-Veg",goal:["gain","loss"],cal:160,p:14,c:2,f:11,tags:["high-protein","low-carb"],img:require("../assets/health.jpg")},
    {id:15,name:"Vegan Smoothie",type:"snack",diet:"Vegan",goal:["loss"],cal:150,p:8,c:25,f:2,tags:[],img:require("../assets/quinoa.jpg")},

    /* ================= EXTRA BREAKFAST ================= */

{id:16,name:"Peanut Butter Banana Toast",type:"breakfast",diet:"Vegetarian",goal:["gain"],cal:450,p:18,c:60,f:18,tags:["high-protein"],img:require("../assets/nutrition.jpg")},
{id:17,name:"Greek Yogurt Parfait",type:"breakfast",diet:"Vegetarian",goal:["loss","balanced"],cal:280,p:20,c:30,f:6,tags:["high-protein"],img:require("../assets/nutrition.jpg")},
{id:18,name:"Scrambled Eggs & Toast",type:"breakfast",diet:"Non-Veg",goal:["balanced"],cal:400,p:28,c:35,f:18,tags:["high-protein"],img:require("../assets/health.jpg")},
{id:19,name:"Oats with Almond Butter",type:"breakfast",diet:"Vegan",goal:["gain"],cal:420,p:16,c:55,f:14,tags:[],img:require("../assets/quinoa.jpg")},

/* ================= EXTRA LUNCH ================= */

{id:20,name:"Rajma Brown Rice Bowl",type:"lunch",diet:"Vegetarian",goal:["balanced"],cal:560,p:22,c:78,f:12,tags:[],img:require("../assets/nutrition.jpg")},
{id:21,name:"Chicken Quinoa Power Bowl",type:"lunch",diet:"Non-Veg",goal:["gain","balanced"],cal:650,p:50,c:55,f:18,tags:["high-protein"],img:require("../assets/health.jpg")},
{id:22,name:"Tofu & Veggie Rice Plate",type:"lunch",diet:"Vegan",goal:["loss"],cal:480,p:22,c:60,f:10,tags:["low-carb"],img:require("../assets/quinoa.jpg")},
{id:23,name:"Egg Curry & Chapati",type:"lunch",diet:"Non-Veg",goal:["balanced"],cal:580,p:32,c:45,f:22,tags:["high-protein"],img:require("../assets/health.jpg")},

/* ================= EXTRA DINNER ================= */

{id:24,name:"Paneer Bhurji & Roti",type:"dinner",diet:"Vegetarian",goal:["gain"],cal:520,p:35,c:35,f:22,tags:["high-protein"],img:require("../assets/nutrition.jpg")},
{id:25,name:"Grilled Chicken Salad",type:"dinner",diet:"Non-Veg",goal:["loss"],cal:350,p:40,c:12,f:12,tags:["low-carb","high-protein"],img:require("../assets/health.jpg")},
{id:26,name:"Vegan Lentil Bowl",type:"dinner",diet:"Vegan",goal:["balanced"],cal:400,p:24,c:55,f:8,tags:[],img:require("../assets/quinoa.jpg")},
{id:27,name:"Fish Curry & Veggies",type:"dinner",diet:"Non-Veg",goal:["balanced"],cal:480,p:38,c:25,f:18,tags:["high-protein"],img:require("../assets/salmon.jpg")},

/* ================= EXTRA SNACKS ================= */

{id:28,name:"Mixed Nuts Bowl",type:"snack",diet:"Vegetarian",goal:["gain"],cal:300,p:12,c:15,f:24,tags:["high-protein"],img:require("../assets/nutrition.jpg")},
{id:29,name:"Apple & Peanut Butter",type:"snack",diet:"Vegan",goal:["balanced"],cal:220,p:6,c:28,f:10,tags:[],img:require("../assets/quinoa.jpg")},
{id:30,name:"Chicken Protein Bites",type:"snack",diet:"Non-Veg",goal:["gain"],cal:260,p:30,c:5,f:12,tags:["high-protein","low-carb"],img:require("../assets/health.jpg")},
{id:31,name:"Cottage Cheese Bowl",type:"snack",diet:"Vegetarian",goal:["loss"],cal:180,p:20,c:8,f:5,tags:["high-protein","low-carb"],img:require("../assets/nutrition.jpg")},

  ];

  /* ================= SMART FILTER ================= */
  const foods = useMemo(() => {
    return FOODS.filter(food => {
      const mealMatch = mealTime ? food.type === mealTime : true;
      const dietMatch =
        diet && diet !== "All"
          ? food.diet === diet
          : true;
      const goalMatch = goal ? food.goal.includes(goal) : true;
      const proteinMatch = protein === "high" ? food.tags.includes("high-protein") : true;
      const carbMatch = carb === "low" ? food.tags.includes("low-carb") : true;

      return mealMatch && dietMatch && goalMatch && proteinMatch && carbMatch;
    });
  }, [mealTime, diet, goal, protein, carb]);

  const addToCart = id => {
    setCart(prev => ({ ...prev, [id]: (prev[id] || 0) + 1 }));
  };

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView contentContainerStyle={styles.container}>
        <Text style={styles.header}>Smart Meal Suggestions</Text>
        <Text style={styles.sub}>
          Showing {diet || "All"} • {mealTime || "All Meals"}
        </Text>

        {foods.map(food => (
          <View key={food.id} style={styles.card}>
            <Image source={food.img} style={styles.image} />

            <View style={styles.badgeContainer}>
              <Text style={[
                styles.badge,
                food.diet === "Vegetarian" && styles.veg,
                food.diet === "Non-Veg" && styles.nonveg,
                food.diet === "Vegan" && styles.vegan
              ]}>
                {food.diet}
              </Text>
            </View>

            <Text style={styles.title}>{food.name}</Text>

            <View style={styles.macros}>
              <Macro label="Cal" value={food.cal} />
              <Macro label="Protein" value={food.p+"g"} />
              <Macro label="Carbs" value={food.c+"g"} />
              <Macro label="Fats" value={food.f+"g"} />
            </View>

            <TouchableOpacity style={styles.btn} onPress={() => addToCart(food.id)}>
              <Text style={styles.btnText}>
                Add to Cart ({cart[food.id] || 0})
              </Text>
            </TouchableOpacity>
          </View>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
}

const Macro = ({label,value}) => (
  <View style={styles.macroBox}>
    <Text style={styles.macroValue}>{value}</Text>
    <Text style={styles.macroLabel}>{label}</Text>
  </View>
);

/* ================= STYLES ================= */

const styles = StyleSheet.create({
  safe:{flex:1,backgroundColor:"#f4f6f8"},
  container:{padding:18,paddingTop:40,paddingBottom:60}, // 👈 pushes content down
  header:{fontSize:24,fontWeight:"800",textAlign:"center"},
  sub:{textAlign:"center",color:"#777",marginBottom:20},

  card:{
    backgroundColor:"#fff",
    borderRadius:20,
    padding:16,
    marginBottom:22,
    elevation:6
  },

  image:{width:"100%",height:180,borderRadius:16},

  badgeContainer:{alignItems:"center",marginTop:8},
  badge:{paddingHorizontal:12,paddingVertical:4,borderRadius:20,color:"#fff",fontWeight:"600"},
  veg:{backgroundColor:"#16a34a"},
  nonveg:{backgroundColor:"#dc2626"},
  vegan:{backgroundColor:"#0ea5e9"},

  title:{fontSize:18,fontWeight:"700",textAlign:"center",marginTop:10},

  macros:{flexDirection:"row",justifyContent:"space-between",marginVertical:14},
  macroBox:{alignItems:"center",backgroundColor:"#f1f5f9",padding:8,borderRadius:12,width:"23%"},
  macroValue:{fontWeight:"700"},
  macroLabel:{fontSize:11,color:"#666"},

  btn:{backgroundColor:"#14b8a6",padding:14,borderRadius:14,alignItems:"center"},
  btnText:{color:"#fff",fontWeight:"700"}
});
