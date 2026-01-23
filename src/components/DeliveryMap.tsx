// components/DeliveryMap.tsx
import React from 'react';
import { View, Image, StyleSheet, ImageSourcePropType, Text, ViewStyle } from 'react-native';

interface Marker {
  position?: Partial<Pick<ViewStyle, 'top' | 'bottom' | 'left' | 'right'>>;
  type: 'destination' | 'courier';
}

interface DeliveryMapProps {
  mapImage?: ImageSourcePropType;
  destinationMarker?: Marker['position'];
  courierMarker?: Marker['position'];
  showRoute?: boolean;
}

export default function DeliveryMap({ 
  mapImage,
  destinationMarker = { bottom: '45%', right: '30%' },
  courierMarker = { top: '28%', right: '45%' },
  showRoute = true 

}: DeliveryMapProps) {
  
  // Default map image - you can replace this with your own
  const defaultMapSource = mapImage || {
    uri: 'https://tile.openstreetmap.org/14/8239/5757.png'
  };

  return (
    <View style={styles.mapWrapper}>
      {/* Map Image */}
      <Image 
        source={defaultMapSource}
        style={styles.mapImage}
        resizeMode="cover"
      />
      
      {/* Courier Marker */}
      <View style={[styles.courierMarker, courierMarker as ViewStyle]}>
        <View style={styles.courierIcon}>
          <Text style={styles.courierEmoji}>🛵</Text>
        </View>
        <View style={styles.courierShadow} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  mapWrapper: {
    width: '100%',
    height: '100%',
    position: 'relative',
    backgroundColor: '#F0F0F0',
    overflow: 'hidden',
  },
  mapImage: {
    width: '100%',
    height: '100%',
  },
  routeContainer: {
    position: 'absolute',
    top: '28%',
    right: '35%',
    width: 120,
    height: 180,
  },

  markerPulse: {
    position: 'absolute',
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#C67C4E',
    opacity: 0.2,
  },
  markerDot: {
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: '#C67C4E',
    borderWidth: 3,
    borderColor: '#FFFFFF',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 5,
  },
  markerLabel: {
    position: 'absolute',
    top: 28,
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  markerText: {
    fontSize: 12,
  },
  courierMarker: {
    position: 'absolute',
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 10,
  },
  courierIcon: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.25,
    shadowRadius: 6,
    elevation: 8,
  },
  courierEmoji: {
    fontSize: 28,
  },
  courierShadow: {
    position: 'absolute',
    bottom: -8,
    width: 32,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#000',
    opacity: 0.15,
  },
});
// ```

// ## Step 2: Get a Map Image

// **Option A: Use Google Maps Screenshot**
// 1. Go to [Google Maps](https://www.google.com/maps)
// 2. Navigate to the area you want (e.g., Manhattan)
// 3. Take a screenshot
// 4. Save it as `map-area.png` in your `assets/images` folder

// **Option B: Use Google Maps Static API (requires API key)**
// ```
// https://maps.googleapis.com/maps/api/staticmap?center=40.7589,-73.9851&zoom=14&size=600x800&maptype=roadmap&key=YOUR_API_KEY
// ```

// **Option C: Use OpenStreetMap Static (free, no API key)**
// ```
// https://staticmap.openstreetmap.de/staticmap.php?center=40.7589,-73.9851&zoom=14&size=600x800&maptype=mapnik