import { Image, StyleSheet, Text, View } from "react-native";
import { Product } from "../types";
import Button from "../../../shared/components/Button/Button";
import { useCart } from "../../Cart/hooks/useCart";

const NUM_COLUMNS = 2;
const GAP = 12;

type ProductCardType = {
  item: Product,
  index: number,
}

const ProductCard = ({ item, index }: ProductCardType) => {
  const isFirstInRow = index % NUM_COLUMNS === 0;
  const { addToCart } = useCart();

  const addToCartHandler = (id: string) => {
    addToCart(id);
  };

  return (
    <View style={[
      styles.wrapper, 
      isFirstInRow ? { paddingRight: GAP / 2 } : { paddingLeft: GAP / 2 }
    ]}>
      <View style={styles.card}>
        <View>
          <Image
            source={{ uri: item.imageUrl }}
            style={styles.image}
          />
          {/* <Text>{item.imageUrl}</Text> */}
        </View>
        <View style={styles.container}>
          <Text style={styles.title} numberOfLines={2}>{item.name}</Text>
          <Text>*4.9</Text>
          <Text>{item.price}</Text>
          <Button title="В корзину" onPress={() => addToCartHandler(item.id)} />
        </View>
      </View>
    </View>
  );
};

export default ProductCard;

const styles = StyleSheet.create({
  wrapper: {
    flex: 1,
    maxWidth: '50%',
  },
  card: {
    // padding: 8,
    borderRadius: 16,
    overflow: 'hidden',
    backgroundColor: 'white',
  },
  image: {
    width: '100%',
    aspectRatio: 1,
  },
  container: {
    padding: 12,
  },
  title: {
    fontSize: 14,
    lineHeight: 20,
    minHeight: 40,
    marginBottom: 4,
  },
});
