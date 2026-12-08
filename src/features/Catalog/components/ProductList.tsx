import { FlatList, StyleSheet, View } from "react-native";
import ProductCard from "./ProductCard";
import { useProducts } from "../hooks/useProducts";
import { CategoriesButton } from "./Categories/CategoriesButton";
import { useState } from "react";

const NUM_COLUMNS = 2;

const ItemSeparatorComponent = () => {
  return <View style={styles.itemSeparator} />;
}

const ProductList = () => {
  const [selectedCategory, setSelectedCategory] = useState<number | null>(null);
  const { products } = useProducts(selectedCategory);

  return (
    <View style={styles.container}>
      <CategoriesButton onSelectCategory={setSelectedCategory} />
      <FlatList
        data={products}
        numColumns={NUM_COLUMNS}
        keyExtractor={(item) => item.id}
        renderItem={({ item, index }) => <ProductCard item={item} index={index} />}
        ItemSeparatorComponent={ItemSeparatorComponent}
      />
    </View>
  );
};

export default ProductList;

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  itemSeparator: {
    height: 12
  },
});
