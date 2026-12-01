import { StyleSheet, Text, View } from "react-native";

const CartCard = ({ item }) => {
  return (
    <View style={styles.container}>
      <Text>{item?.product.name}</Text>
      <Text>productId: {item?.productId}</Text>
      <Text>quantity: {item?.quantity}</Text>
    </View>
  );
};

export default CartCard;

const styles = StyleSheet.create({
  container: {
    borderWidth: 1,
  }
});
