import { View, Text, StyleSheet, Image, Pressable } from "react-native";
import { Feather } from "@expo/vector-icons";
import { Colors } from "../constants/colors";
import { Spacing } from "../constants/spacing";
import { Typography } from "../constants/typography";
import { useNavigation } from "@react-navigation/native";


export function CoffeeCard({ image, name, label, price, onPress }: any) {
  return (
    <Pressable onPress={onPress} style={styles.card}>
      <Image source={image} style={styles.image} />

      <Text style={styles.name}>{name}</Text>
      <Text style={styles.label}>{label}</Text>

      <View style={styles.priceRow}>
        <Text style={styles.price}>${price}</Text>

        <View style={styles.addButton}>
          <Feather name="plus" size={16} color={Colors.border} />
        </View>
      </View>
    </Pressable>
  );
}


const styles = StyleSheet.create({
    card: {
  width: 156,
  height: 238,
  borderRadius: 16,
  backgroundColor: Colors.white,
  paddingTop: Spacing.sm,
  paddingHorizontal: Spacing.sm,
  paddingBottom: Spacing.md,
},

image: {
  width: "100%",
  height: 120,
  borderRadius: 12,
  resizeMode: "cover",
  marginBottom: Spacing.sm,
},

name: {
  ...Typography.subheading,
  color: Colors.textPrimary,
},

label: {
  ...Typography.body,
  color: "#A2A2A2",
  marginBottom: Spacing.sm,
},

priceRow: {
  flexDirection: "row",
  alignItems: "center",
  justifyContent: "space-between",
},

price: {
  ...Typography.subheading,
  color: Colors.textPrimary,
},

addButton: {
  width: 32,
  height: 32,
  borderRadius: 8,
  backgroundColor: Colors.primary,
  justifyContent: "center",
  alignItems: "center",
},

});