import { SafeAreaView } from 'react-native-safe-area-context';
import CartList from '../components/CartList';
import Container from '../../../shared/components/Container/Container';
import { StyleSheet } from 'react-native';

function CartScreen() {
  return (
    <SafeAreaView style={styles.screen}>
      <Container>
        <CartList />
      </Container>
    </SafeAreaView>
  );
}

export default CartScreen;

const styles = StyleSheet.create({
  screen: {
    flex: 1,
  },
});
