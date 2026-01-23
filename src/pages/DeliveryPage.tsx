import React, { useEffect, useState } from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  TouchableOpacity, 
  Image,
  Dimensions,
  ScrollView,
} from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '../navigation/AppNavigator';
import { StatusBar } from 'expo-status-bar';

import { Colors } from '../constants/colors';
import { Spacing } from '../constants/spacing';
import { Typography } from '../constants/typography';

import DeliveryMap from '../components/DeliveryMap';

import { Feather, AntDesign } from '@expo/vector-icons';

type Props = NativeStackScreenProps<RootStackParamList, 'DeliveryDetails'>;

// eslint-disable-next-line @typescript-eslint/no-unused-vars
const { width, height } = Dimensions.get('window');

export default function DeliveryDetailsPage({ navigation }: Props) {
  const [timeLeft, setTimeLeft] = useState(10);

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => (prev > 0 ? prev - 1 : 0));
    }, 60000);

    return () => clearInterval(timer);
  }, []);

  return (
    <>
      <StatusBar style="dark" />
      <View style={styles.container}>
        {/* Map View */}
        <View style={styles.mapContainer}>
          <DeliveryMap 
            
            mapImage={require('../assets/images/map-area.png')}

            destinationMarker={{ bottom: '42%', right: '30%' }}
            courierMarker={{ top: '25%', right: '42%' }}
            showRoute={true}
          />

            {/* Buildings/Blocks
            <View style={[styles.buildingBlock, { top: '20%', left: '15%', width: 60, height: 50 }]} />
            <View style={[styles.buildingBlock, { top: '20%', right: '20%', width: 70, height: 45 }]} />
            <View style={[styles.buildingBlock, { top: '45%', left: '25%', width: 55, height: 60 }]} />
            <View style={[styles.buildingBlock, { top: '45%', right: '15%', width: 65, height: 55 }]} />
            <View style={[styles.buildingBlock, { bottom: '25%', left: '20%', width: 50, height: 50 }]} />
            <View style={[styles.buildingBlock, { bottom: '25%', right: '25%', width: 60, height: 45 }]} /> */}

            {/* Route Line */}
            <View style={styles.routePath}>
              <View style={styles.routeSegment1} />
              <View style={styles.routeSegment2} />
              <View style={styles.routeSegment3} />
            </View>
            
            {/* Destination Marker */}
            <View style={styles.destinationMarkerWrapper}>
              <View style={styles.markerPulse} />
              <View style={styles.markerDot} />
              <View style={styles.markerLabel}>
                <Text style={styles.markerText}>Delivery</Text>
              </View>
            </View>
            
            {/* Courier Marker */}
            <View style={styles.courierMarkerWrapper}>
              <View style={styles.courierMarkerInner}>
                <Text style={styles.courierIcon}>🛵</Text>
              </View>
              <View style={styles.courierShadow} />
            </View>
          </View>

          <TouchableOpacity 
            style={styles.backButton}
            onPress={() => navigation.goBack()}
          >
            <Text style={styles.backIcon}>←</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.locationButton}>
            <AntDesign name="aim" size={24} color="black" />
          </TouchableOpacity>
        </View>
        {/* Bottom Sheet */}
        <View style={styles.bottomSheet}>
          <View style={styles.handle} />

          <ScrollView showsVerticalScrollIndicator={false}>
            <View style={styles.timeSection}>
              <Text style={styles.timeLeft}>{timeLeft} minutes left</Text>
              <Text style={styles.deliveryAddress}>
                Delivery to <Text style={styles.addressBold}>Jl. Kpg Sutoyo</Text>
              </Text>
            </View>

              {/* Progress Indicator */}
            <View style={styles.progressContainer}>
              <View style={[styles.progressStep, styles.progressStepActive]} />
              <View style={[styles.progressStep, styles.progressStepActive]} />
              <View style={[styles.progressStep, styles.progressStepActive]} />
              <View style={styles.progressStep} />
            </View>

            <View style={styles.statusCard}>
              <View style={styles.statusIcon}>
                <Text style={styles.statusIconText}>🛵</Text>
              </View>
              
              <View style={styles.statusContent}>
                <Text style={styles.statusTitle}>Delivered your order</Text>
                <Text style={styles.statusDescription}>
                  We will deliver your goods to you in the shortest possible time.
                </Text>
              </View>
            </View>

            <View style={styles.courierCard}>
              <Image 
                source={require('../assets/images/Image.png')}
                style={styles.courierAvatar}
              />
              
              <View style={styles.courierInfo}>
                <Text style={styles.courierName}>Brooklyn Simmons</Text>
                <Text style={styles.courierRole}>Personal Courier</Text>
              </View>

              <TouchableOpacity style={styles.callButton}>
                <Feather name="phone-call" size={24} color={Colors.black} />
              </TouchableOpacity>

            </View>
          </ScrollView>
        </View>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },

  mapContainer: {
    flex: 1,
    position: "relative",
  },

  /* ---------- WEB PLACEHOLDER MAP ---------- */

  customMap: {
    width: "100%",
    height: "100%",
    backgroundColor: Colors.border,
    position: "relative",
  },

  streetsContainer: {
    width: "100%",
    height: "100%",
    position: "absolute",
  },

  horizontalStreet: {
    position: "absolute",
    width: "100%",
    height: 3,
    backgroundColor: Colors.grey,
  },

  verticalStreet: {
    position: "absolute",
    width: 3,
    height: "100%",
    backgroundColor: Colors.grey,
  },

  buildingBlock: {
    position: "absolute",
    backgroundColor: Colors.textMuted,
    borderRadius: Spacing.xs,
    borderWidth: 1,
    borderColor: Colors.grey,
  },

  /* ---------- ROUTE ---------- */

  routePath: {
    position: "absolute",
    width: "100%",
    height: "100%",
  },

  routeSegment1: {
    position: "absolute",
    top: "25%",
    right: "42%",
    width: 4,
    height: "15%",
    backgroundColor: Colors.primary,
    borderRadius: 2,
  },

  routeSegment2: {
    position: "absolute",
    top: "40%",
    right: "30%",
    width: "12%",
    height: 4,
    backgroundColor: Colors.primary,
    borderRadius: 2,
  },

  routeSegment3: {
    position: "absolute",
    top: "40%",
    right: "30%",
    width: 4,
    height: "15%",
    backgroundColor: Colors.primary,
    borderRadius: 2,
  },

  /* ---------- DESTINATION MARKER ---------- */

  destinationMarkerWrapper: {
    position: "absolute",
    bottom: "45%",
    right: "28%",
    alignItems: "center",
    justifyContent: "center",
  },

  markerPulse: {
    position: "absolute",
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: Colors.primary,
    opacity: 0.2,
  },

  markerDot: {
    width: 16,
    height: 16,
    borderRadius: 8,
    backgroundColor: Colors.primary,
    borderWidth: 3,
    borderColor: Colors.white,
    zIndex: 10,
  },

  markerLabel: {
    position: "absolute",
    top: 25,
    backgroundColor: Colors.white,
    paddingHorizontal: Spacing.sm,
    paddingVertical: Spacing.xs,
    borderRadius: Spacing.sm,
    borderWidth: 1,
    borderColor: Colors.border,
  },

  markerText: {
    fontFamily: Typography.caption.fontFamily,
    fontSize: Typography.caption.fontSize,
    lineHeight: Typography.caption.lineHeight,
    color: Colors.primary,
  },

  /* ---------- COURIER MARKER ---------- */

  courierMarkerWrapper: {
    position: "absolute",
    top: "25%",
    right: "42%",
    alignItems: "center",
    justifyContent: "center",
  },

  courierMarkerInner: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: Colors.white,
    alignItems: "center",
    justifyContent: "center",
    zIndex: 10,
  },

  courierMarkerAbsolute: {
    position: "absolute",
    width: 50,
    height: 50,
    alignItems: "center",
    justifyContent: "center",
  },

  courierShadow: {
    position: "absolute",
    bottom: -8,
    width: 30,
    height: 8,
    borderRadius: 4,
    backgroundColor: Colors.black,
    opacity: 0.15,
  },

  courierIcon: {
    fontSize: 24,
  },

  /* ---------- MAP CONTROLS ---------- */

  backButton: {
    position: "absolute",
    top: Spacing.xxxl,
    left: Spacing.md,
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: Colors.white,
    alignItems: "center",
    justifyContent: "center",
  },

  backIcon: {
    fontSize: 24,
    color: Colors.textPrimary,
  },

  locationButton: {
    position: "absolute",
    top: Spacing.xxxl,
    right: Spacing.md,
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: Colors.white,
    alignItems: "center",
    justifyContent: "center",
  },

  locationIcon: {
    fontSize: 20,
    color: Colors.secondary,
  },

  /* ---------- BOTTOM SHEET ---------- */

  bottomSheet: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: Colors.white,
    borderTopLeftRadius: Spacing.lg,
    borderTopRightRadius: Spacing.lg,
    paddingTop: Spacing.sm,
    paddingHorizontal: Spacing.lg,
    paddingBottom: Spacing.xl,
    maxHeight: height * 0.5,
  },

  handle: {
    width: 60,
    height: 4,
    backgroundColor: Colors.grey,
    borderRadius: 2,
    alignSelf: "center",
    marginBottom: Spacing.lg,
  },

  timeSection: {
    marginBottom: Spacing.md,
  },

  timeLeft: {
    fontFamily: Typography.subheading.fontFamily,
    fontSize: Typography.subheading.fontSize,
    lineHeight: Typography.subheading.lineHeight,
    color: Colors.textPrimary,
    marginBottom: Spacing.sm,
    textAlign: "center",
  },

  deliveryAddress: {
    fontFamily: Typography.body.fontFamily,
    fontSize: Typography.body.fontSize,
    lineHeight: Typography.body.lineHeight,
    color: Colors.grey,
    textAlign: "center",
  },

  addressBold: {
    fontFamily: Typography.subheading2.fontFamily,
    color: Colors.textPrimary,
  },

  /* ---------- PROGRESS ---------- */

  progressContainer: {
    flexDirection: "row",
    gap: Spacing.sm,
    marginBottom: Spacing.lg,
  },

  progressStep: {
    flex: 1,
    height: 4,
    backgroundColor: Colors.border,
    borderRadius: 2,
  },

  progressStepActive: {
    backgroundColor: Colors.primary,
  },

  /* ---------- STATUS CARD ---------- */

  statusCard: {
    flexDirection: "row",
    padding: Spacing.md,
    backgroundColor: Colors.border,
    borderRadius: Spacing.md,
    marginBottom: Spacing.md,
  },

  statusIcon: {
    width: 56,
    height: 56,
    borderRadius: Spacing.sm,
    backgroundColor: Colors.white,
    alignItems: "center",
    justifyContent: "center",
    marginRight: Spacing.sm,
  },

  statusIconText: {
    fontSize: 28,
  },

  statusContent: {
    flex: 1,
  },

  statusTitle: {
    fontFamily: Typography.subheading2.fontFamily,
    fontSize: Typography.subheading2.fontSize,
    lineHeight: Typography.subheading2.lineHeight,
    color: Colors.textPrimary,
    marginBottom: Spacing.xs,
  },

  statusDescription: {
    fontFamily: Typography.caption.fontFamily,
    fontSize: Typography.caption.fontSize,
    lineHeight: Typography.caption.lineHeight,
    color: Colors.grey,
  },

  /* ---------- COURIER CARD ---------- */

  courierCard: {
    flexDirection: "row",
    alignItems: "center",
    padding: Spacing.sm,
    backgroundColor: Colors.white,
    borderRadius: Spacing.md,
    borderWidth: 1,
    borderColor: Colors.border,
  },

  courierAvatar: {
    width: 56,
    height: 56,
    borderRadius: Spacing.sm,
    backgroundColor: Colors.border,
    marginRight: Spacing.sm,
  },

  courierInfo: {
    flex: 1,
  },

  courierName: {
    fontFamily: Typography.subheading2.fontFamily,
    fontSize: Typography.subheading2.fontSize,
    color: Colors.textPrimary,
    marginBottom: Spacing.xs,
  },

  courierRole: {
    fontFamily: Typography.caption.fontFamily,
    fontSize: Typography.caption.fontSize,
    color: Colors.grey,
  },

  callButton: {
    width: 48,
    height: 48,
    borderRadius: Spacing.sm,
    backgroundColor: Colors.white,
    borderWidth: 1,
    borderColor: Colors.border,
    alignItems: "center",
    justifyContent: "center",
  },

  callIcon: {
    fontSize: 24,
  },
});