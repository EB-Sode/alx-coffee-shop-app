import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

import OnboardingPage from "../pages/OnboardingPage";
import HomePage from "../pages/HomePage";
import ProductDetailsPage from "../pages/ProductDetailsPage";
import CoffeeOrder from "../pages/CoffeeOrder";
import DeliveryPage from "../pages/DeliveryPage";

export type RootStackParamList = {
  Home: undefined;
  ProductDetailsPage: {
    name: string;
    label: string;
    price: string;
    image: any;
  };
    CoffeeOrder: {
    name: string;
    label: string;
    price: string;
    image: any;
  };
};

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function AppNavigator() {
  return (
    <NavigationContainer>
      <Stack.Navigator 
        screenOptions={{ 
          headerShown: false,
          animationEnabled: true,
          presentation: 'card',
          contentStyle: { backgroundColor: 'transparent' },
        }}
        initialRouteName="Onboarding"
      >
        <Stack.Screen name="Onboarding" component={OnboardingPage} />
        <Stack.Screen name="Home" component={HomePage} />
        <Stack.Screen name="ProductDetailsPage" component={ProductDetailsPage} />
        <Stack.Screen name="CoffeeOrder" component={CoffeeOrder} />
        <Stack.Screen name="DeliveryDetails" component={DeliveryPage} />
        
      </Stack.Navigator>
    </NavigationContainer>
  );
}
