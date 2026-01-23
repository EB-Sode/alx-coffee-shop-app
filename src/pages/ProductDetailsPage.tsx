import { View, Text, StyleSheet, ScrollView, ImageBackground } from "react-native";
import { Feather, Ionicons } from "@expo/vector-icons";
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
        <ImageBackground
          source={image}
          style={styles.imageCard}
          imageStyle={styles.imageBackground}
        >
        </ImageBackground>

        <View style={styles.infoContainer}>
          <View style={styles.titleRow}>
        {/* 1️⃣ NAME + SUBTITLE */}
        <View style={styles.infoBlock}>
          <Text style={styles.name}>{name}</Text>
          <Text style={styles.subtitle}>{label}</Text>
        </View>

        <View style={styles.iconGroup}>
            <View style={styles.iconBox}>
              <Ionicons name="bicycle-outline" size={18} color="#C67C4E" />
            </View>
            <View style={styles.iconBox}>
              <Ionicons name="cafe-outline" size={18} color="#C67C4E" />
            </View>
            <View style={styles.iconBox}>
              <Ionicons name="wine-outline" size={18} color="#C67C4E" />
            </View>
          </View>
          </View>
        </View>

        {/* 2️⃣ RATING */}
        <View style={styles.ratingRow}>
          <View style={styles.ratingLeft}>
            <Ionicons name="star" size={16} color={Colors.primary} />
            <Text style={styles.ratingText}>4.8</Text>
            <Text style={styles.reviewText}>(230)</Text>
          </View>
        </View>

        {/* 4️⃣ DESCRIPTION */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Description</Text>
          <Text style={styles.description}>
            A cappuccino is an approximately 150 ml (5 oz){'\n'} beverage, with 25 ml of espresso coffee and{'\n'} 85ml of fresh milk the fo.. 
            <Text style={styles.readMore}>Read More</Text>
          </Text>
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

      </ScrollView>

      {/* 5️⃣ PRICE + BUY */}
      <View style={styles.footer}>
        <View style={styles.priceBlock}>
          <Text style={styles.priceLabel}>Price</Text>
          <Text style={styles.price}>${price}</Text>
        </View>

        <PrimaryButton
          title="Buy Now"
          style={styles.buyButton}
          onPress={() => navigation.navigate("CoffeeOrder")}
        />
      </View>

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.white,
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
  infoContainer: {
    paddingBottom: 30,
  },

 iconGroup: {
    flexDirection: "row",
  },

  titleRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  iconBox: {
    width: 36,
    height: 36,
    borderRadius: 10,
    backgroundColor: "#F7F7F7",
    alignItems: "center",
    justifyContent: "center",
    marginLeft: 8,
  },

imageCard: {
  height: 202,
  width: "100%",
  borderRadius: 16,
  overflow: "hidden",
  justifyContent: "center",
  alignItems: "center",
  marginTop: Spacing.lg,
},

imageBackground: {
  resizeMode: "cover",
  opacity: 0.9, 
},

cupImage: {
  width: "50%",
  height: "100%",
},


  /* INFO */
  infoBlock: {
    marginTop: Spacing.lg,
  },

  name: {
    ...Typography.subheading,
    color: Colors.textPrimary,
  },

  subtitle: {
    ...Typography.body,
    color: Colors.grey,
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
    ...Typography.button,
  },
  readMore: {
    ...Typography.button,
    color: Colors.primary,
  },
  reviewText: {
    marginLeft: 4,
    ...Typography.caption,
    color: Colors.grey,
  },

  /* SECTIONS */
  section: {
    marginTop: Spacing.xl,
    width: 327
  },

  sectionTitle: {
    ...Typography.subheading,
    marginBottom: Spacing.md,
  },

  /* SIZE */
  sizeRow: {
    flexDirection: "row",
    gap: Spacing.md,
    width: 320,
    height: 41,
  },

  sizeItem: {
    width: 96,
    height: 40,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: Colors.textMuted,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#FFFFFF",
  },

  sizeItemActive: {
    backgroundColor: Colors.border,
    borderColor: Colors.primary,
  },

  sizeText: {
    ...Typography.body,
    color: Colors.textPrimary,
  },

  sizeTextActive: {
    color: Colors.primary,
  },

  /* DESCRIPTION */
  description: {
    ...Typography.tag,
    color: Colors.grey,
    lineHeight: 22,
  },

  /* FOOTER */
  footer: {
  position: "absolute",
  bottom: 0,
  width: "100%",
  backgroundColor: "#FFFFFF",
  borderTopLeftRadius: 24,
  borderTopRightRadius: 24,
  paddingHorizontal: Spacing.lg,
  paddingVertical: Spacing.md,
  flexDirection: "row",
  alignItems: "center",
  marginBottom: 30,
  gap: Spacing.lg,
},

priceBlock: {
  width: 80,
},

priceLabel: {
  ...Typography.body,
  color: Colors.grey,
},

price: {
  ...Typography.heading,
  color: Colors.primary,
},

buyButton: {
  // flex: 1,          // 🔥 THIS IS THE KEY
  height: 56,
  borderRadius: 16,
  width: 217,
  marginLeft: 20,
  },

  buyText: {
    ...Typography.button,
    color: "#FFFFFF",
  },
});
