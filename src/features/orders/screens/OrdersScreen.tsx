import { SafeAreaView } from "react-native-safe-area-context";
import OrderList from "../components/OrderList";
import Container from "../../../shared/components/Container/Container";
import { StyleSheet } from "react-native";

const OrdersScreen = () => {
  return (
    <SafeAreaView style={styles.screen}>
      <Container>
        <OrderList />
      </Container>
    </SafeAreaView>
  );
};

export default OrdersScreen;

const styles = StyleSheet.create({
  screen : {
    flex: 1,
  },
});
