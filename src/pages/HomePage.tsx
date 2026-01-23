import { View, Text, StyleSheet, Image, ScrollView } from "react-native";
import { LinearGradient } from "expo-linear-gradient";

import { Typography } from "../constants/typography";
import { Colors } from "../constants/colors";
import { Spacing } from "../constants/spacing";

import { Feather } from "@expo/vector-icons";
import Fontisto from '@expo/vector-icons/Fontisto';
import AntDesign from '@expo/vector-icons/AntDesign';
import Iconis from "../assets/icons/Iconis.svg";
import Home from "../assets/icons/Home.svg";



import { CoffeeCard } from "../components/CoffeeCard";

import { useNavigation } from "@react-navigation/native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { RootStackParamList } from "../navigation/AppNavigator";






type HomeScreenNavigationProp = NativeStackNavigationProp<
  RootStackParamList,
  "Home"
>;

export default function HomePage() {
  const navigation = useNavigation<HomeScreenNavigationProp>();

  const categories = ["All Coffee", "Machiato", "Latte", "Americano"];
  const coffees = [
    {
      name: "Caffe Mocha",
      label: "Deep Foam",
      price: "4.53",
      image: require("../assets/images/coffee6a.png"),
    },
    {
      name: "Flat White",
      label: "Espresso",
      price: "3.53",
      image: require("../assets/images/coffee3.png"),
    },
    {
      name: "Cappuccino",
      label: "With Oat Milk",
      price: "5.72",
      image: require("../assets/images/coffee1.png"),
    },
    {
      name: "Latte",
      label: "Low Fat Milk",
      price: "3.89",
      image: require("../assets/images/coffee4.png"),
    },
  ];

  return (
    <View style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        {/* 1️⃣ TOP HEADER */}
        <LinearGradient
          colors={["#111111", "#313131"]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.header}
        >
          <View style={styles.topRow}>
            <View>
              <Text style={styles.locationLabel}>Location</Text>

              <View style={{ flexDirection: "row", alignItems: "center", gap: 4 }}>
                <Text style={styles.location}>Bilzen, Tanjungbalai</Text>
                <AntDesign name="down" size={16} color={Colors.grey} marginLeft={4} />
              </View>
            </View>
            
          </View>

          {/* SEARCH BAR */}
          <View style={styles.searchRow}>
            <View style={styles.searchBar}>
              <Feather name="search" size={20} color={Colors.textMuted} style={styles.searchIcon} />
              <Text style={styles.searchPlaceholder}>Search coffee</Text>
            </View>
            <View style={styles.profileButton}>
              <Iconis width={20} height={20} />
            </View>
          </View>
        </LinearGradient>

        {/* 2️⃣ BANNER */}
        <Image source={require("../assets/images/Banner.png")} style={styles.banner} />

        {/* 3️⃣ MAIN CONTENT */}
        <View style={styles.mainCard}>
          <View style={styles.contentCard}>
            {/* CATEGORY BAR */}
            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles.categoryBar}
            >
              {categories.map((cat, idx) => (
                <View
                  key={cat}
                  style={[styles.categoryItem, idx === 0 && styles.categoryItemActive]}
                >
                  <Text
                    style={[styles.categoryText, idx === 0 && styles.categoryTextActive]}
                  >
                    {cat}
                  </Text>
                </View>
              ))}
            </ScrollView>

            {/* COFFEE CARDS GRID */}
            <View style={styles.cardsGrid}>
              {coffees.map((coffee) => (
                <CoffeeCard
                  key={coffee.name}
                  image={coffee.image}
                  name={coffee.name}
                  label={coffee.label}
                  price={coffee.price}
                  onPress={() =>
                    navigation.navigate("ProductDetailsPage", {
                      name: coffee.name,
                      label: coffee.label,
                      price: coffee.price,
                      image: coffee.image,
                    })
                  }
                />
              ))}
            </View>
          </View>
        </View>
      </ScrollView>

      {/* 4️⃣ FOOTER */}
      <View style={styles.footer}>
        <View>
          <Home width={30} height={30} />
        </View>
        <Feather name="heart" size={24} color={Colors.grey} />
        <Feather name="shopping-bag" size={24} color={Colors.grey} />
        <Fontisto name="bell" size={24} color="grey" />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.border },
  scrollContent: { paddingBottom: 120 },

  /* HEADER */
  header: {
    width: "100%",
    height: 280,
    paddingHorizontal: Spacing.lg,
    paddingTop: Spacing.xxxl,
  },
  topRow: { flexDirection: "row", alignItems: "center", justifyContent: "space-between", marginBottom: Spacing.lg },
  locationLabel: { ...Typography.caption, color: Colors.textMuted },
  location: { ...Typography.subheading, color: Colors.border, marginTop: Spacing.xs },
  profileButton: { width: 52, height: 52, borderRadius: 12, backgroundColor: Colors.primary, justifyContent: "center", alignItems: "center" },
  

  searchRow: { flexDirection: "row", alignItems: "center" },
  searchBar: { flex: 1, height: 52, width: 259, flexDirection: "row", alignItems: "center", backgroundColor: Colors.secondary, borderRadius: 16, paddingHorizontal: Spacing.md },
  searchIcon: { marginRight: Spacing.sm },
  searchPlaceholder: { ...Typography.body, color: Colors.grey },

  /* BANNER */
  banner: { position: "absolute", top: 211, left: 24, width: 327, height: 140, borderRadius: 16, zIndex: 10 },

  /* MAIN CARD */
  mainCard: { marginTop: 60, flex: 1 },
  contentCard: { flex: 1, backgroundColor: Colors.white, paddingTop: Spacing.xl, paddingHorizontal: Spacing.lg, borderTopLeftRadius: 24, borderTopRightRadius: 24 },

  /* CATEGORY BAR */
  categoryBar: { flexDirection: "row", gap: Spacing.md, height: 29, marginBottom: Spacing.xl },
  categoryItem: { height: 29, paddingVertical: Spacing.lg, paddingHorizontal: Spacing.lg, borderRadius: Spacing.s, backgroundColor: Colors.white, justifyContent: "center" },
  categoryItemActive: { backgroundColor: Colors.primary },
  categoryText: { ...Typography.body, color: Colors.textPrimary },
  categoryTextActive: { color: Colors.border },

  /* COFFEE CARDS GRID */
  cardsGrid: { flexDirection: "row", flexWrap: "wrap", gap: Spacing.lg },

  /* FOOTER */
  footer: {
    position: "absolute",
    bottom: 0,
    width: "100%",
    height: 99,
    backgroundColor: "#FFFFFF",
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    padding: Spacing.lg,
    flexDirection: "row",
    justifyContent: "space-around",
    alignItems: "center",
  },
});
