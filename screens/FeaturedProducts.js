import React, { useMemo, useState, useCallback, useRef } from 'react';
import { View, Text, StyleSheet, FlatList, ScrollView, Alert } from 'react-native';
import ProductCard from '../components/ProductCard';

const initialProducts = [
  {
    id: 'b1',
    title: 'DISTURB Black Leather Boots',
    price: 349.0,
    image: require('../assets/DISTURB-BLACKLEATHER.png'),
    description: 'Bottes montantes en cuir noir, silhouette audacieuse et semelle plateforme. Idéales pour affirmer un style fort en ville.',
  },
  {
    id: 'b2',
    title: 'Sloane Black Leather',
    price: 299.0,
    image: require('../assets/Sloane_black_leather.png'),
    description: 'Bottes minimalistes en cuir premium. Tige épurée, confort quotidien, finitions soignées et allure intemporelle.',
  },
  {
    id: 'b3',
    title: 'Secret Boot – Black (Nordstrom)',
    price: 389.0,
    image: require('../assets/naked_wolf_secret_boot_in_black_at_nordstrom.jpg'),
    description: 'Design secret-zip, forme élégante, talon affirmé. Parfaites pour les soirées et tenues chic.',
  },
  {
    id: 'b4',
    title: 'Sugar Black Stretch Hell',
    price: 329.0,
    image: require('../assets/nakedwolfe_sugar_black_stretch_hell.jpg'),
    description: 'Bottes stretch en noir, confort et maintien, silhouette moderne avec hauteur de talon équilibrée.',
  },
];

export default function FeaturedProducts() {
  const [products, setProducts] = useState(initialProducts);
  const [cartCount, setCartCount] = useState(0);
  const [cartTotal, setCartTotal] = useState(0);
  const viewabilityConfig = useRef({ itemVisiblePercentThreshold: 50 }).current;

  const onBuy = useCallback((item) => {
    setCartCount((c) => c + 1);
    setCartTotal((t) => +(t + item.price).toFixed(2));
    Alert.alert('Ajouté au panier', `${item.title} ajouté. Panier: ${cartCount + 1}`);
  }, [cartCount]);

  const onToggleFavorite = useCallback((item) => {
    setProducts((prev) => prev.map(p => p.id === item.id ? { ...p, favorite: !p.favorite } : p));
  }, []);

  const renderItem = useCallback(({ item }) => (
    <ProductCard item={item} onBuy={onBuy} onToggleFavorite={onToggleFavorite} />
  ), [onBuy, onToggleFavorite]);

  const keyExtractor = useCallback((item) => item.id, []);

  const onViewableItemsChanged = useRef(({ viewableItems }) => {
    // analytics hook or lazy operations
  }).current;

  const categories = useMemo(() => ['Bottes', 'Cuir', 'Stretch', 'Élégance'], []);

  const ListFooter = useMemo(() => (
    <View style={styles.footerCard}>
      <View style={styles.footerRow}>
        <Text style={styles.footerLabel}>Articles</Text>
        <Text style={styles.footerValue}>{cartCount}</Text>
      </View>
      <View style={styles.footerRow}>
        <Text style={styles.footerLabel}>Total</Text>
        <Text style={styles.footerTotal}>{cartTotal.toFixed(2)} €</Text>
      </View>
      <Text style={styles.footerHint}>Cliquez sur "Acheter maintenant" pour ajouter au total.</Text>
    </View>
  ), [cartCount, cartTotal]);

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.heading}>Produits Phares</Text>
        <Text style={styles.cart}>Panier: {cartCount}</Text>
      </View>

      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.categoryBar}>
        {categories.map((c) => (
          <View key={c} style={styles.chip}><Text style={styles.chipText}>{c}</Text></View>
        ))}
      </ScrollView>

      <FlatList
        data={products}
        renderItem={renderItem}
        keyExtractor={keyExtractor}
        onViewableItemsChanged={onViewableItemsChanged}
        viewabilityConfig={viewabilityConfig}
        contentContainerStyle={styles.listContent}
        ListFooterComponent={ListFooter}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f6f8',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingTop: 14,
    paddingBottom: 8,
  },
  heading: {
    fontSize: 22,
    fontWeight: '800',
    color: '#111',
  },
  cart: {
    fontSize: 14,
    fontWeight: '700',
    color: '#21a365',
  },
  categoryBar: {
    paddingHorizontal: 8,
    paddingVertical: 6,
  },
  chip: {
    backgroundColor: '#e9eef3',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 20,
    marginHorizontal: 8,
  },
  chipText: {
    fontWeight: '600',
    color: '#333',
  },
  listContent: {
    paddingVertical: 8,
    paddingBottom: 24,
  },
  footerCard: {
    backgroundColor: '#fff',
    marginHorizontal: 16,
    marginTop: 8,
    marginBottom: 20,
    borderRadius: 12,
    padding: 16,
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowOffset: { width: 0, height: 4 },
    shadowRadius: 8,
    elevation: 3,
  },
  footerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  footerLabel: {
    fontWeight: '700',
    color: '#222',
    fontSize: 16,
  },
  footerValue: {
    fontWeight: '700',
    color: '#444',
    fontSize: 16,
  },
  footerTotal: {
    fontWeight: '800',
    color: '#e63e13',
    fontSize: 18,
  },
  footerHint: {
    marginTop: 6,
    color: '#666',
    fontSize: 12,
  },
});