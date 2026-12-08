import { StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import ProductList from '../components/ProductList';
import Container from '../../../shared/components/Container/Container';

function HomeScreen() {
  return (
    <SafeAreaView style={styles.screen}>
      <Container>
        <ProductList />
      </Container>
    </SafeAreaView>
  );
}

export default HomeScreen;

const styles = StyleSheet.create({
  screen: {
    flex: 1,
  },
});
