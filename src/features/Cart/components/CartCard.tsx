import { StyleSheet, Text } from "react-native";
import Card from "../../../shared/components/Card/Card";
import { palette } from "../../../theme/palette";

const CartCard = ({ item }: { item: any }) => {
  return (
    <Card>
      <Text style={styles.title}>{item?.product.name}</Text>
      <Text style={styles.meta}>Кол-во: {item?.quantity}</Text>
    </Card>
  );
};

export default CartCard;

const styles = StyleSheet.create({
  title: {
    fontSize: 16,
    fontWeight: "600",
    color: palette.gray900,
    marginBottom: 4,
  },
  meta: {
    fontSize: 14,
    color: palette.gray500,
  },
});
