import { StatusBar } from 'expo-status-bar';
import { StyleSheet, View } from 'react-native';
import FeaturedProducts from './screens/FeaturedProducts';

export default function App() {
  return (
    <View style={styles.container}>
      <FeaturedProducts />
      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f6f8',
  },
});
