import React from 'react';
import { View, Text, Image, StyleSheet, TouchableOpacity } from 'react-native';

export default function ProductCard({ item, onBuy, onToggleFavorite }) {
  return (
    <View style={styles.card}>
      <Image source={typeof item.image === 'number' ? item.image : { uri: item.image }} style={styles.image} resizeMode="cover" />

      <View style={styles.row}>
        <Text style={styles.title} numberOfLines={1}>{item.title}</Text>
        <Text style={styles.price}>{item.price.toFixed(2)} €</Text>
      </View>

      <Text style={styles.description} numberOfLines={2}>{item.description}</Text>

      <View style={styles.actions}>
        <TouchableOpacity style={styles.button} onPress={() => onBuy(item)}>
          <Text style={styles.buttonText}>Acheter maintenant</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.favorite} onPress={() => onToggleFavorite(item)}>
          <Text style={[styles.favoriteText, item.favorite && styles.favoriteActive]}>❤</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 12,
    marginVertical: 10,
    marginHorizontal: 16,
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowOffset: { width: 0, height: 4 },
    shadowRadius: 8,
    elevation: 3,
  },
  image: {
    width: '100%',
    height: 160,
    borderRadius: 12,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 12,
  },
  title: {
    fontSize: 16,
    fontWeight: '700',
    color: '#111',
    flex: 1,
    marginRight: 8,
  },
  price: {
    fontSize: 16,
    fontWeight: '700',
    color: '#e63e13',
  },
  description: {
    color: '#555',
    fontSize: 13,
    marginTop: 8,
  },
  actions: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 12,
  },
  button: {
    flex: 1,
    backgroundColor: '#21a365',
    paddingVertical: 12,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  buttonText: {
    color: '#fff',
    fontWeight: '700',
  },
  favorite: {
    marginLeft: 12,
  },
  favoriteText: {
    fontSize: 22,
    color: '#999',
  },
  favoriteActive: {
    color: '#e63e13',
  },
});