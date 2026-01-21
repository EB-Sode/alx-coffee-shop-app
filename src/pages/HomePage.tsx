import { View, Text, StyleSheet, Image } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { Typography } from "../constants/typography";
import { Colors } from "../constants/colors";
import { Feather } from "@expo/vector-icons";
import { Spacing } from "../constants/spacing";
import { ScrollView } from "react-native-gesture-handler";
import { CoffeeCard } from "../components/CoffeeCard";
import { useNavigation } from "@react-navigation/native";



export default function HomeScreen() {
  const navigation = useNavigation<any>();
  return (
    <View style={styles.container}>
    {/* SCROLLABLE CONTENT */}
    <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
    >
      {/* TOP GRADIENT SECTION */}
      <LinearGradient
        colors={["#111111", "#313131"]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.header}
      >
        {/* LOCATION + PROFILE */}
        <View style={styles.topRow}>
          <View>
            <Text style={styles.locationLabel}>Location</Text>
            <Text style={styles.location}>Bilzen, Tanjungbalai</Text>
          </View>

        </View>

        {/* SEARCH BAR */}
       <View style={styles.searchRow}>
        <View style={styles.searchBar}>
            <Feather name="search" size={20} color={Colors.textMuted}
            style={styles.searchIcon}
            />

            <Text style={styles.searchPlaceholder}>
            Search coffee
            </Text>
        </View>

        <View style={styles.profileButton} >
            <Feather name="user" size={24} color={Colors.border} />
        </View>
        
        </View>

      </LinearGradient>

        {/* BANNER */}
        <Image
        source={require("../assets/images/Banner.png")}
        style={styles.banner}
        />

        <View style={styles.mainCard}>

        <View style={styles.contentCard}>
        {/* CATEGORY BAR */}
        <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.categoryBar}
        >
            {["All Coffee", "Machiato", "Latte", "Americano"].map((item, index) => (
            <View
                key={item}
                style={[
                styles.categoryItem,
                index === 0 && styles.categoryItemActive,
                ]}
            >
                <Text
                style={[
                    styles.categoryText,
                    index === 0 && styles.categoryTextActive,
                ]}
                >
                {item}
                </Text>
            </View>
            ))}
        </ScrollView>

        {/* COFFEE CARDS */}
        <View style={styles.cardsGrid}>
            <CoffeeCard
            image={require("../assets/images/coffee2.png")}
            name="Cafe Mocha"
            label="Deep Foam"
            price="4.53"
            onPress={() => navigation.navigate("ProductDetails", {
                name: "Cafe Mocha",
                label: "Deep Foam",
                price: "4.53",
                image: require("../assets/images/coffee2.png"),
            })}

            />
            <CoffeeCard
            image={require("../assets/images/coffee3.png")}
            name="Flat White"
            label="Espresso"
            price="3.53"
            onPress={() => navigation.navigate("ProductDetails", {
                name: "Flat White",
                label: "Espresso",
                price: "3.53",
                image: require("../assets/images/coffee3.png"),
            })}
            />
            <CoffeeCard
            image={require("../assets/images/coffee1.png")}
            name="Cappuccino"
            label="With Oat Milk"
            price="5.72"
            onPress={() => navigation.navigate("ProductDetails", {
                name: "Cappuccino",
                label: "With Oat Milk",
                price: "5.72",
                image: require("../assets/images/coffee1.png"),
            })}
            />            
            <CoffeeCard
            image={require("../assets/images/coffee4.png")}
            name="Latte"
            label="Low Fat Milk"
            price="3.89"
            onPress={() => navigation.navigate("ProductDetails", {
                name: "Latte",
                label: "Low Fat Milk",
                price: "3.89",
                image: require("../assets/images/coffee4.png"),
            })}
            />
        </View>
        </View>
        </View>
        </ScrollView>
            <View style={styles.footer}>
            <Feather name="home" size={24} color={Colors.primary} />
            <Feather name="heart" size={24} color={Colors.grey} />
            <Feather name="shopping-bag" size={24} color={Colors.grey} />
            <Feather name="clock" size={24} color={Colors.grey} />
            </View>
        
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.border,
  },

  scrollContent: {
  paddingBottom: 120, 
},
  /* HEADER */
  header: {
    width: "100%",
    height: 280,
    paddingHorizontal: Spacing.lg,
    paddingTop: Spacing.xxxl,
  },

  /* LOCATION */
  topRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: Spacing.lg,
  },

  locationLabel: {
    ...Typography.caption,
    color: Colors.textMuted,
  },

  location: {
    ...Typography.subheading,
    color: Colors.border,
    marginTop: Spacing.xs,
  },

  /* SEARCH + PROFILE ROW */
  searchRow: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: Spacing.lg,
    width: 327,
  },

  /* SEARCH BAR */
  searchBar: {
    flex: 1,
    height: 52,
    flexDirection: "row",          // ✅ REQUIRED
    alignItems: "center",
    backgroundColor: Colors.secondary,
    borderRadius: 16,
    paddingHorizontal: Spacing.md,
  },

  searchIcon: {
    marginRight: Spacing.sm,
  },

  searchPlaceholder: {
    ...Typography.body,
    color: Colors.grey,
  },

  /* PROFILE BUTTON */
  profileButton: {
    width: 52,
    height: 52,
    borderRadius: 12,
    backgroundColor: Colors.primary,
    marginLeft: Spacing.sm,
    padding: Spacing.md,
    justifyContent: "center",
    alignItems: "center",
  },

//   banner: {
//   position: "absolute",
//   width: 327,
//   height: 140,
//   left: Spacing.lg,      // 24
//   top: 211,
//   borderRadius: 16,
//   overflow: "hidden",    // 👈 important for rounded corners
// },

banner: {
  position: "absolute",
  top: 211,
  left: 24,
  width: 327,
  height: 140,
  borderRadius: 16,
  zIndex: 10,
},

mainCard: {
  marginTop: 60, // 👈 creates space for banner overlap
//   backgroundColor: Colors.border,
//   borderTopLeftRadius: 24,
//   borderTopRightRadius: 24,
//   paddingTop: Spacing.lg,
//   paddingHorizontal: Spacing.lg,
  flex: 1,
},

contentCard: {
  flex: 1,
  backgroundColor: Colors.white,
  paddingTop: Spacing.xl,
  paddingHorizontal: Spacing.lg,
  borderTopLeftRadius: 24,
  borderTopRightRadius: 24,
},

/* CATEGORY BAR */
categoryBar: {
  flexDirection: "row",
  gap: Spacing.md,
   height: 29, 
  marginBottom: Spacing.xl,
},

categoryItem: {
  height: 29,
  paddingVertical: Spacing.lg,
  paddingHorizontal: Spacing.lg,
  borderRadius: Spacing.s,
  backgroundColor: Colors.border,
  justifyContent: "center",
},

categoryItemActive: {
  backgroundColor: Colors.primary,
},

categoryText: {
  ...Typography.body,
  color: Colors.textPrimary,
},

categoryTextActive: {
  color: Colors.border,
},

cardsGrid: {
  flexDirection: "row",
  flexWrap: "wrap",
  gap: Spacing.lg,
},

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