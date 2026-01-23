import React, { useState } from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  ScrollView, 
  TouchableOpacity, 
  Image,
  Pressable 
} from 'react-native';

import { PrimaryButton } from '../components/PrimaryButton';

// Mock navigation prop type - replace with your actual navigation type
type NavigationProp = {
  goBack: () => void;
  navigate: (screen: string) => void;
};

type CoffeeOrderPageProps = {
  navigation?: NavigationProp;
  route?: {
    params: {
      name: string;
      label: string;
      price: string;
      image: any;
    };
  };
};

export default function CoffeeOrderPage({ navigation, route }: CoffeeOrderPageProps) {
  const [deliveryType, setDeliveryType] = useState<'deliver' | 'pickup'>('deliver');
  const [quantity, setQuantity] = useState(1);

  // Get product details from route params or use defaults
  const productName = route?.params?.name || 'Caffe Mocha';
  const productLabel = route?.params?.label || 'Deep Foam';
  const productPrice = parseFloat(route?.params?.price || '4.53');
  const productImage = route?.params?.image || require('../assets/images/coffee6.png');

  const deliveryFee = 1.0;
  const originalDeliveryFee = 2.0;
  const totalPrice = (productPrice * quantity) + deliveryFee;

  const handleIncrement = () => setQuantity(prev => prev + 1);
  const handleDecrement = () => setQuantity(prev => Math.max(1, prev - 1));

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity 
          style={styles.backButton}
          onPress={() => navigation?.goBack()}
        >
          <Text style={styles.backIcon}>←</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Order</Text>
        <View style={styles.placeholder} />
      </View>

      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {/* Delivery Type Selector */}
        <View style={styles.deliverySelector}>
          <Pressable
            style={[
              styles.deliveryButton,
              deliveryType === 'deliver' && styles.deliveryButtonActive
            ]}
            onPress={() => setDeliveryType('deliver')}
          >
            <Text
              style={[
                styles.deliveryButtonText,
                deliveryType === 'deliver' && styles.deliveryButtonTextActive
              ]}
            >
              Deliver
            </Text>
          </Pressable>

          <Pressable
            style={[
              styles.deliveryButton,
              deliveryType === 'pickup' && styles.deliveryButtonActive
            ]}
            onPress={() => setDeliveryType('pickup')}
          >
            <Text
              style={[
                styles.deliveryButtonText,
                deliveryType === 'pickup' && styles.deliveryButtonTextActive
              ]}
            >
              Pick Up
            </Text>
          </Pressable>
        </View>

        {/* Delivery Address */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Delivery Address</Text>
          
          <Text style={styles.addressTitle}>Jl. Kpg Sutoyo</Text>
          <Text style={styles.addressSubtitle}>
            Kpg. Sutoyo No. 620, Bilzen, Tanjungbalai.
          </Text>

          <View style={styles.addressActions}>
            <TouchableOpacity style={styles.actionButton}>
              <Text style={styles.actionIcon}>✎</Text>
              <Text style={styles.actionText}>Edit Address</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.actionButton}>
              <Text style={styles.actionIcon}>☰</Text>
              <Text style={styles.actionText}>Add Note</Text>
            </TouchableOpacity>
          </View>
        </View>

        <View style={styles.divider} />

        {/* Order Item */}
        <View style={styles.orderItem}>
          <Image source={productImage} style={styles.productImage} />
          
          <View style={styles.productInfo}>
            <Text style={styles.productName}>{productName}</Text>
            <Text style={styles.productLabel}>{productLabel}</Text>
          </View>

          <View style={styles.quantityControls}>
            <TouchableOpacity 
              style={styles.quantityButton}
              onPress={handleDecrement}
            >
              <Text style={styles.quantityButtonText}>−</Text>
            </TouchableOpacity>

            <Text style={styles.quantity}>{quantity}</Text>

            <TouchableOpacity 
              style={styles.quantityButton}
              onPress={handleIncrement}
            >
              <Text style={styles.quantityButtonText}>+</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Discount Banner */}
        <TouchableOpacity style={styles.discountBanner}>
          <View style={styles.discountIcon}>
            <Text style={styles.discountIconText}>%</Text>
          </View>
          <Text style={styles.discountText}>1 Discount is Applies</Text>
          <Text style={styles.chevron}>›</Text>
        </TouchableOpacity>

        {/* Payment Summary */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Payment Summary</Text>

          <View style={styles.summaryRow}>
            <Text style={styles.summaryLabel}>Price</Text>
            <Text style={styles.summaryValue}>$ {(productPrice * quantity).toFixed(2)}</Text>
          </View>

          <View style={styles.summaryRow}>
            <Text style={styles.summaryLabel}>Delivery Fee</Text>
            <View style={styles.feeContainer}>
              <Text style={styles.originalFee}>$ {originalDeliveryFee.toFixed(1)}</Text>
              <Text style={styles.summaryValue}>$ {deliveryFee.toFixed(1)}</Text>
            </View>
          </View>
        </View>

        {/* Payment Method */}
        <TouchableOpacity style={styles.paymentMethod}>
          <View style={styles.paymentInfo}>
            <View style={styles.walletIcon}>
              <Text style={styles.walletIconText}>⚏</Text>
            </View>
            <View>
              <Text style={styles.paymentLabel}>Cash/Wallet</Text>
              <Text style={styles.paymentAmount}>$ {totalPrice.toFixed(2)}</Text>
            </View>
          </View>
          <Text style={styles.chevronDown}>⌄</Text>
        </TouchableOpacity>
      </ScrollView>

      {/* Order Button */}
      <View style={styles.footer}>
        <TouchableOpacity >
                <PrimaryButton
                  style={styles.buyButton} 
                  title="Order"
                  onPress={() => navigation?.navigate("DeliveryDetails")}
                />
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F9F9F9',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingTop: 60,
    paddingBottom: 20,
    backgroundColor: '#FFFFFF',
  },
  backButton: {
    width: 40,
    height: 40,
    alignItems: 'center',
    justifyContent: 'center',
  },
  backIcon: {
    fontSize: 24,
    color: '#000000',
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#000000',
  },
  placeholder: {
    width: 40,
  },
  scrollView: {
    flex: 1,
    paddingHorizontal: 24,
  },
  deliverySelector: {
    flexDirection: 'row',
    backgroundColor: '#F2F2F2',
    borderRadius: 12,
    padding: 4,
    marginTop: 24,
    marginBottom: 24,
  },
  deliveryButton: {
    flex: 1,
    paddingVertical: 12,
    alignItems: 'center',
    borderRadius: 10,
  },
  deliveryButtonActive: {
    backgroundColor: '#C67C4E',
  },
  deliveryButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#2F2D2C',
  },
  deliveryButtonTextActive: {
    color: '#FFFFFF',
  },
  section: {
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#2F2D2C',
    marginBottom: 16,
  },
  addressTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#2F2D2C',
    marginBottom: 8,
  },
  addressSubtitle: {
    fontSize: 12,
    color: '#808080',
    lineHeight: 18,
    marginBottom: 16,
  },
  addressActions: {
    flexDirection: 'row',
    gap: 12,
  },
  actionButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#DEDEDE',
    gap: 8,
  },
  actionIcon: {
    fontSize: 14,
    color: '#2F2D2C',
  },
  actionText: {
    fontSize: 12,
    color: '#2F2D2C',
  },

  buyButton: {
    height: 56,
    width: '100%',
    marginBottom: 20,
    borderRadius: 16,
    backgroundColor: '#C67C4E',
    justifyContent: 'center',
    alignItems: 'center',
  },
  divider: {
    height: 4,
    backgroundColor: '#F4F4F4',
    marginVertical: 24,
    marginHorizontal: -24,
  },
  orderItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 24,
    gap: 12,
  },
  productImage: {
    width: 54,
    height: 54,
    borderRadius: 12,
    backgroundColor: '#E8E8E8',
  },
  productInfo: {
    flex: 1,
  },
  productName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#2F2D2C',
    marginBottom: 4,
  },
  productLabel: {
    fontSize: 12,
    color: '#9B9B9B',
  },
  quantityControls: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
  },
  quantityButton: {
    width: 28,
    height: 28,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: '#DEDEDE',
    alignItems: 'center',
    justifyContent: 'center',
  },
  quantityButtonText: {
    fontSize: 18,
    color: '#2F2D2C',
    fontWeight: '400',
  },
  quantity: {
    fontSize: 14,
    fontWeight: '600',
    color: '#2F2D2C',
    minWidth: 20,
    textAlign: 'center',
  },
  discountBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    paddingVertical: 16,
    paddingHorizontal: 20,
    borderRadius: 12,
    marginBottom: 24,
    borderWidth: 1,
    borderColor: '#EAEAEA',
    gap: 12,
  },
  discountIcon: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: '#C67C4E',
    alignItems: 'center',
    justifyContent: 'center',
  },
  discountIconText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '600',
  },
  discountText: {
    flex: 1,
    fontSize: 14,
    fontWeight: '600',
    color: '#2F2D2C',
  },
  chevron: {
    fontSize: 20,
    color: '#2F2D2C',
  },
  summaryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  summaryLabel: {
    fontSize: 14,
    color: '#2F2D2C',
  },
  summaryValue: {
    fontSize: 14,
    fontWeight: '600',
    color: '#2F2D2C',
  },
  feeContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  originalFee: {
    fontSize: 14,
    color: '#2F2D2C',
    textDecorationLine: 'line-through',
  },
  paymentMethod: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#FFFFFF',
    paddingVertical: 16,
    paddingHorizontal: 20,
    borderRadius: 12,
    marginBottom: 24,
    borderWidth: 1,
    borderColor: '#EAEAEA',
  },
  paymentInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  walletIcon: {
    width: 24,
    height: 24,
    backgroundColor: '#C67C4E',
    borderRadius: 6,
    alignItems: 'center',
    justifyContent: 'center',
  },
  walletIconText: {
    color: '#FFFFFF',
    fontSize: 14,
  },
  paymentLabel: {
    fontSize: 12,
    fontWeight: '600',
    color: '#2F2D2C',
    marginBottom: 2,
  },
  paymentAmount: {
    fontSize: 12,
    color: '#C67C4E',
    fontWeight: '600',
  },
  chevronDown: {
    fontSize: 20,
    color: '#2F2D2C',
  },
  footer: {
    paddingHorizontal: 24,
    paddingVertical: 24,
    backgroundColor: '#FFFFFF',
    borderTopWidth: 1,
    borderTopColor: '#F1F1F1',
  },
 
});