import { StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import CartList from '../components/CartList';

function CartScreen() {
  return (
    <SafeAreaView style={styles.screen}>
      <CartList />
    </SafeAreaView>
  );
}

export default CartScreen;

const styles = StyleSheet.create({
  screen: {
    flex: 1,
  },
});
