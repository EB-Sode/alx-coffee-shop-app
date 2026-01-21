import { View, Text, StyleSheet, ImageBackground } from "react-native";
import { Typography } from "../constants/typography";
import { PrimaryButton } from "../components/PrimaryButton";
import { StatusBar } from "expo-status-bar";

export default function OnboardingPage() {
  return (
    <>
    <StatusBar style="light" translucent backgroundColor="transparent" />
    <View style={styles.container}>
  {/* HERO IMAGE */}
  <View style={styles.hero}>
    <ImageBackground
      source={require("../assets/images/coffee6.png")}
      style={styles.heroImage}
      resizeMode="cover"
    >
    </ImageBackground>
  </View>

  {/* CONTENT */}
  <View style={styles.content}>
    <View style={styles.textBlock}>
      <Text style={styles.heading}>
        Fall in Love with{`\n`}Coffee in Blissful{`\n`}Delight!
      </Text>

      <Text style={styles.body}>
        Welcome to our cozy coffee corner, where every cup is delightful for you.
      </Text>
    </View>
    <PrimaryButton title="Get Started" />
  </View>
</View>
    </>
    );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#000",
  },

  /* HERO IMAGE AREA */
  hero: {
    width: "100%",
    height: 536,
  },

  heroImage: {
    width: "100%",
    height: "100%",
    justifyContent: "flex-end",
  },


  /* CONTENT BELOW IMAGE */
  content: {
    flex: 1,
    paddingHorizontal: 24,
    paddingTop: 32,
    alignItems: "center",
  },

  textBlock: {
    marginBottom: 32,
    gap: 12,
  },

  heading: {
    ...Typography.heading,
    color: "#FFFFFF",
    textAlign: "center",
    fontSize: 32,
    lineHeight: 40,
  },

  body: {
    ...Typography.body,
    color: "rgba(255,255,255,0.7)",
    textAlign: "center",
    fontSize: 14,
    lineHeight: 20,
  },

});