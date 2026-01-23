import React from "react";
import { View, Text, StyleSheet } from "react-native";
import MapView, { Marker, Polyline } from "react-native-maps";

type Props = {
  deliveryLocation: any;
  courierLocation: any;
  routeCoordinates: any[];
};

export default function DeliveryMap({
  deliveryLocation,
  courierLocation,
  routeCoordinates,
}: Props) {
  return (
    <MapView
      style={StyleSheet.absoluteFill}
      initialRegion={deliveryLocation}
    >
      <Marker coordinate={deliveryLocation}>
        <View style={styles.destinationMarker}>
          <View style={styles.markerDot} />
        </View>
      </Marker>

      <Marker coordinate={courierLocation}>
        <View style={styles.courierMarker}>
          <Text style={styles.courierIcon}>🛵</Text>
        </View>
      </Marker>

      <Polyline
        coordinates={routeCoordinates}
        strokeColor="#C67C4E"
        strokeWidth={4}
      />
    </MapView>
  );
}

const styles = StyleSheet.create({
  destinationMarker: {
    width: 40,
    height: 40,
    alignItems: "center",
    justifyContent: "center",
  },
  markerDot: {
    width: 16,
    height: 16,
    borderRadius: 8,
    backgroundColor: "#C67C4E",
    borderWidth: 3,
    borderColor: "#FFF",
  },
  courierMarker: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: "#FFF",
    alignItems: "center",
    justifyContent: "center",
    elevation: 5,
  },
  courierIcon: {
    fontSize: 24,
  },
});
