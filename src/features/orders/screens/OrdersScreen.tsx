import { StyleSheet } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import OrderList from "../components/OrderList";

const OrdersScreen = () => {
  return (
    <SafeAreaView style={styles.screen}>
      <OrderList />
    </SafeAreaView>
  );
};

export default OrdersScreen;

const styles = StyleSheet.create({
  screen: {
    flex: 1,
  },
});
