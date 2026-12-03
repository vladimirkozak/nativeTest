import { FlatList } from "react-native";
import CartCard from "./CartCard";
import { useCart } from "../hooks/useCart";
import { useEffect } from "react";

const CartList = () => {
  const { products, getProducts } = useCart();

  useEffect(() => {
    getProducts();
  }, [getProducts]);

  return (
    <FlatList
      data={products}
      renderItem={({ item }) => <CartCard item={item} />}
    />
  );
};

export default CartList;
