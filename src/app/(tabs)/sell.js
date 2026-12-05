import { View, Text, StyleSheet } from 'react-native';

export default function SellScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Sell Your Items</Text>
      <Text>Sell Screen</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5EFE6',
    justifyContent: 'center',
    alignItems: 'center',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#722F37',
  },
});