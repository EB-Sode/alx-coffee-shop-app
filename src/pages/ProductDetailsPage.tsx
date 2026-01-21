import { View, Text, StyleSheet, Image, ScrollView } from "react-native";
import { Feather } from "@expo/vector-icons";
import { Colors } from "../constants/colors";
import { Typography } from "../constants/typography";
import { Spacing } from "../constants/spacing";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { RootStackParamList } from "../navigation/AppNavigator";
import { PrimaryButton } from "../components/PrimaryButton";

type Props = NativeStackScreenProps<RootStackParamList, "ProductDetailsPage">;

export default function ProductDetailsPage({ route, navigation }: Props) {
  const { name, label, price, image } = route.params;

  return (
    <View style={styles.container}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* TOP BAR */}
        <View style={styles.topBar}>
          <Feather
            name="arrow-left"
            size={24}
            color={Colors.textPrimary}
            onPress={() => navigation.goBack()}
          />
          <Text style={styles.topTitle}>Details</Text>
          <Feather name="heart" size={24} color={Colors.textPrimary} />
        </View>

        {/* IMAGE CARD */}
        <View style={styles.imageCard}>
          <Image source={image} style={styles.image} resizeMode="contain" />
        </View>

        {/* 1️⃣ NAME + SUBTITLE */}
        <View style={styles.infoBlock}>
          <Text style={styles.name}>{name}</Text>
          <Text style={styles.subtitle}>{label}</Text>
        </View>


        {/* 2️⃣ RATING */}
        <View style={styles.ratingRow}>
          <View style={styles.ratingLeft}>
            <Feather name="star" size={16} color={Colors.primary} />
            <Text style={styles.ratingText}>4.8</Text>
            <Text style={styles.reviewText}>(230)</Text>
          </View>
        </View>

        {/* 3️⃣ SIZE SELECTOR */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Size</Text>

          <View style={styles.sizeRow}>
            {["S", "M", "L"].map((size, index) => (
              <View
                key={size}
                style={[
                  styles.sizeItem,
                  index === 1 && styles.sizeItemActive,
                ]}
              >
                <Text
                  style={[
                    styles.sizeText,
                    index === 1 && styles.sizeTextActive,
                  ]}
                >
                  {size}
                </Text>
              </View>
            ))}
          </View>
        </View>

        {/* 4️⃣ DESCRIPTION */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Description</Text>
          <Text style={styles.description}>
            A cappuccino is an approximately 150 ml beverage, with 25 ml of espresso
            coffee and 85ml of fresh milk foam.
          </Text>
        </View>

      </ScrollView>

      {/* 5️⃣ PRICE + BUY */}
      <View style={styles.footer}>
        <View>
          <Text style={styles.priceLabel}>Price</Text>
          <Text style={styles.price}>${price}</Text>
        </View>

      <PrimaryButton
        style={styles.buyButton} 
        title="Buy Now"
        onPress={() => navigation.navigate("CoffeeOrder")}
      />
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
    paddingHorizontal: Spacing.lg,
    paddingBottom: 140,
  },

  /* TOP BAR */
  topBar: {
    height: 44,
    marginTop: Spacing.xxxl,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },

  topTitle: {
    ...Typography.subheading,
    color: Colors.textPrimary,
  },

  buyButton: {
    height: 56,
    width: 217,
  },


  /* IMAGE */
  imageCard: {
    height: 202,
    backgroundColor: "#FFFFFF",
    borderRadius: 16,
    marginTop: Spacing.xl,
    justifyContent: "center",
    alignItems: "center",
  },

  image: {
    width: "80%",
    height: "80%",
  },

  /* INFO */
  infoBlock: {
    marginTop: Spacing.lg,
  },

  name: {
    ...Typography.title,
    color: Colors.textPrimary,
  },

  subtitle: {
    ...Typography.body,
    color: Colors.textMuted,
    marginTop: 4,
  },

  /* RATING */
  ratingRow: {
    marginTop: Spacing.md,
    flexDirection: "row",
    alignItems: "center",
  },

  ratingLeft: {
    flexDirection: "row",
    alignItems: "center",
  },

  ratingText: {
    marginLeft: 4,
    ...Typography.body,
  },

  reviewText: {
    marginLeft: 4,
    ...Typography.caption,
    color: Colors.textMuted,
  },

  /* SECTIONS */
  section: {
    marginTop: Spacing.xl,
  },

  sectionTitle: {
    ...Typography.subheading,
    marginBottom: Spacing.md,
  },

  /* SIZE */
  sizeRow: {
    flexDirection: "row",
    gap: Spacing.md,
  },

  sizeItem: {
    width: 56,
    height: 40,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: Colors.border,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#FFFFFF",
  },

  sizeItemActive: {
    backgroundColor: Colors.primary,
    borderColor: Colors.primary,
  },

  sizeText: {
    ...Typography.body,
    color: Colors.textPrimary,
  },

  sizeTextActive: {
    color: "#FFFFFF",
  },

  /* DESCRIPTION */
  description: {
    ...Typography.body,
    color: Colors.textMuted,
    lineHeight: 22,
  },

  /* FOOTER */
  footer: {
    position: "absolute",
    bottom: 0,
    width: "100%",
    height: 120,
    backgroundColor: "#FFFFFF",
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    padding: Spacing.lg,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  priceLabel: {
    ...Typography.caption,
    color: Colors.textMuted,
  },

  price: {
    ...Typography.title,
    color: Colors.primary,
  },

  buyButton: {
    height: 56,
    width: 180,
    borderRadius: 16,
    backgroundColor: Colors.primary,
    justifyContent: "center",
    alignItems: "center",
  },

  buyText: {
    ...Typography.button,
    color: "#FFFFFF",
  },
});
