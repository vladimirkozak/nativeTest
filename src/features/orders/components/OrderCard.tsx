import { StyleSheet, Text } from "react-native";
import Card from "../../../shared/components/Card/Card";
import { palette } from "../../../theme/palette";

const OrderCard = () => {
  return (
    <Card>
      <Text style={styles.title}>Заказ</Text>
    </Card>
  );
};

export default OrderCard;

const styles = StyleSheet.create({
  title: {
    fontSize: 16,
    fontWeight: "600",
    color: palette.gray900,
  },
});
