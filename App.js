
import React, { useEffect, useState, useMemo } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  ActivityIndicator,
  TouchableOpacity,
  FlatList,
  Image,
  TextInput,
  Modal,
  ScrollView,
} from 'react-native';
import axios from 'axios';

export default function App() {
  // ===== STATE UTAMA (LEVEL 1) =====
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [refreshing, setRefreshing] = useState(false);

  // ===== STATE PENGEMBANGAN (LEVEL 2 & 3) =====
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [sortBy, setSortBy] = useState('default'); // 'default' | 'asc' | 'desc'
  const [selectedProduct, setSelectedProduct] = useState(null);

  // ===== FUNGSI FETCH DATA (axios + try/catch/finally) =====
  async function fetchProducts() {
    try {
      setLoading(true);
      setError(null);

      const response = await axios.get('https://fakestoreapi.com/products');
      setProducts(response.data);
    } catch (err) {
      setError('Gagal memuat produk. Periksa koneksi internetmu.');
    } finally {
      setLoading(false);
    }
  }

  // ===== HANDLER PULL-TO-REFRESH =====
  async function onRefresh() {
    setRefreshing(true);
    await fetchProducts();
    setRefreshing(false);
  }

  // ===== FETCH SEKALI SAAT MOUNT =====
  useEffect(() => {
    fetchProducts();
  }, []);

  // ===== AMBIL DAFTAR KATEGORI UNIK =====
  const categories = useMemo(() => {
    const unique = new Set(products.map((item) => item.category));
    return ['All', ...Array.from(unique)];
  }, [products]);

  // ===== FILTER (SEARCH + KATEGORI) & SORTING =====
  const filteredProducts = useMemo(() => {
    let result = products.filter((item) => {
      const matchCategory =
        selectedCategory === 'All' || item.category === selectedCategory;
      const matchSearch = item.title
        .toLowerCase()
        .includes(searchQuery.toLowerCase());
      return matchCategory && matchSearch;
    });

    if (sortBy === 'asc') {
      result = [...result].sort((a, b) => a.price - b.price);
    } else if (sortBy === 'desc') {
      result = [...result].sort((a, b) => b.price - a.price);
    }

    return result;
  }, [products, selectedCategory, searchQuery, sortBy]);

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>🛒 ShopCatalog</Text>

      {/* KONDISI 1: LOADING */}
      {loading && !refreshing && (
        <View style={styles.center}>
          <ActivityIndicator size="large" color="#00b894" />
          <Text style={styles.infoText}>Memuat produk...</Text>
        </View>
      )}

      {/* KONDISI 2: ERROR + RETRY */}
      {!loading && error && (
        <View style={styles.center}>
          <Text style={styles.errorText}>😢 {error}</Text>
          <TouchableOpacity style={styles.retryBtn} onPress={fetchProducts}>
            <Text style={styles.retryText}>🔄 Coba Lagi</Text>
          </TouchableOpacity>
        </View>
      )}

      {/* KONDISI 3: SUCCESS */}
      {!loading && !error && (
        <>
          {/* SEARCH BAR */}
          <View style={styles.searchContainer}>
            <TextInput
              style={styles.searchInput}
              placeholder="🔎 Cari nama produk..."
              placeholderTextColor="#888"
              value={searchQuery}
              onChangeText={setSearchQuery}
            />
            {searchQuery.length > 0 && (
              <TouchableOpacity onPress={() => setSearchQuery('')}>
                <Text style={styles.clearText}>✕</Text>
              </TouchableOpacity>
            )}
          </View>

          {/* FILTER KATEGORI */}
          <View>
            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles.categoryScroll}
            >
              {categories.map((cat) => {
                const isActive = selectedCategory === cat;
                return (
                  <TouchableOpacity
                    key={cat}
                    style={[styles.chip, isActive && styles.chipActive]}
                    onPress={() => setSelectedCategory(cat)}
                  >
                    <Text
                      style={[
                        styles.chipText,
                        isActive && styles.chipTextActive,
                      ]}
                    >
                      {cat}
                    </Text>
                  </TouchableOpacity>
                );
              })}
            </ScrollView>
          </View>

          {/* SORTING HARGA */}
          <View style={styles.sortRow}>
            <Text style={styles.resultCount}>
              {filteredProducts.length} Produk
            </Text>
            <View style={styles.sortButtons}>
              {[
                { key: 'default', label: 'Default' },
                { key: 'asc', label: 'Termurah ↑' },
                { key: 'desc', label: 'Termahal ↓' },
              ].map((btn) => (
                <TouchableOpacity
                  key={btn.key}
                  style={[
                    styles.sortBtn,
                    sortBy === btn.key && styles.sortBtnActive,
                  ]}
                  onPress={() => setSortBy(btn.key)}
                >
                  <Text
                    style={[
                      styles.sortBtnText,
                      sortBy === btn.key && styles.sortBtnTextActive,
                    ]}
                  >
                    {btn.label}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>

          {/* FLATLIST PRODUK */}
          <FlatList
            data={filteredProducts}
            keyExtractor={(item) => item.id.toString()}
            contentContainerStyle={{ padding: 12, paddingTop: 4, flexGrow: 1 }}
            refreshing={refreshing}
            onRefresh={onRefresh}
            ListEmptyComponent={
              <View style={styles.emptyBox}>
                <Text style={styles.emptyEmoji}>🔍</Text>
                <Text style={styles.emptyTitle}>Produk tidak ditemukan</Text>
                <Text style={styles.emptySub}>
                  Coba kata kunci atau kategori lain.
                </Text>
              </View>
            }
            renderItem={({ item }) => (
              <TouchableOpacity
                style={styles.card}
                activeOpacity={0.8}
                onPress={() => setSelectedProduct(item)}
              >
                <Image
                  source={{ uri: item.image }}
                  style={styles.cardImage}
                  resizeMode="contain"
                />
                <View style={styles.cardInfo}>
                  <Text style={styles.cardCategory}>{item.category}</Text>
                  <Text style={styles.cardTitle} numberOfLines={2}>
                    {item.title}
                  </Text>
                  <Text style={styles.cardPrice}>${item.price}</Text>
                  <Text style={styles.cardRating}>
                    ⭐ {item.rating.rate} ({item.rating.count} ulasan)
                  </Text>
                </View>
              </TouchableOpacity>
            )}
          />
        </>
      )}

      {/* MODAL DETAIL PRODUK (FULL SCREEN, TIDAK TEMBUS) */}
      <Modal
        visible={selectedProduct !== null}
        animationType="slide"
        transparent={false}
        onRequestClose={() => setSelectedProduct(null)}
      >
        <SafeAreaView style={styles.modalFullScreen}>
          <View style={styles.modalCard}>
            {selectedProduct && (
              <ScrollView
                showsVerticalScrollIndicator={false}
                contentContainerStyle={{ paddingBottom: 20 }}
              >
                <Image
                  source={{ uri: selectedProduct.image }}
                  style={styles.modalImage}
                  resizeMode="contain"
                />
                <Text style={styles.modalCategory}>
                  {selectedProduct.category}
                </Text>
                <Text style={styles.modalTitle}>{selectedProduct.title}</Text>
                <Text style={styles.modalPrice}>${selectedProduct.price}</Text>
                <Text style={styles.modalRating}>
                  ⭐ {selectedProduct.rating.rate} ({selectedProduct.rating.count}{' '}
                  ulasan)
                </Text>
                <Text style={styles.modalDescLabel}>Deskripsi:</Text>
                <Text style={styles.modalDesc}>
                  {selectedProduct.description}
                </Text>
              </ScrollView>
            )}
            <TouchableOpacity
              style={styles.closeBtn}
              onPress={() => setSelectedProduct(null)}
            >
              <Text style={styles.closeBtnText}>Tutup</Text>
            </TouchableOpacity>
          </View>
        </SafeAreaView>
      </Modal>
    </SafeAreaView>
  );
}

// ===== STYLES =====
const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f5f5f5', paddingTop: 40 },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    textAlign: 'center',
    color: '#0a2e0a',
    marginBottom: 10,
  },
  center: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 20 },
  infoText: { fontSize: 15, color: '#555', marginTop: 12, textAlign: 'center' },
  errorText: { fontSize: 16, color: '#e74c3c', textAlign: 'center', marginBottom: 16 },
  retryBtn: {
    backgroundColor: '#00b894',
    paddingVertical: 12,
    paddingHorizontal: 28,
    borderRadius: 8,
  },
  retryText: { color: '#fff', fontWeight: 'bold', fontSize: 15 },

  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    marginHorizontal: 12,
    marginBottom: 8,
    paddingHorizontal: 12,
    borderRadius: 10,
    elevation: 1,
  },
  searchInput: { flex: 1, paddingVertical: 10, fontSize: 14, color: '#222' },
  clearText: { fontSize: 16, color: '#888', paddingLeft: 8 },

  categoryScroll: { paddingHorizontal: 12, paddingBottom: 8, gap: 8 },
  chip: {
    backgroundColor: '#e2e8f0',
    paddingVertical: 6,
    paddingHorizontal: 14,
    borderRadius: 20,
    marginRight: 6,
  },
  chipActive: { backgroundColor: '#00b894' },
  chipText: { fontSize: 12, color: '#334155', textTransform: 'capitalize' },
  chipTextActive: { color: '#fff', fontWeight: 'bold' },

  sortRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingBottom: 6,
  },
  resultCount: { fontSize: 13, fontWeight: 'bold', color: '#475569' },
  sortButtons: { flexDirection: 'row', gap: 6 },
  sortBtn: {
    paddingVertical: 4,
    paddingHorizontal: 8,
    borderRadius: 6,
    backgroundColor: '#e2e8f0',
  },
  sortBtnActive: { backgroundColor: '#0a2e0a' },
  sortBtnText: { fontSize: 11, color: '#334155' },
  sortBtnTextActive: { color: '#fff', fontWeight: 'bold' },

  card: {
    flexDirection: 'row',
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 12,
    marginBottom: 10,
    elevation: 2,
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 4,
  },
  cardImage: { width: 80, height: 80, marginRight: 12 },
  cardInfo: { flex: 1, justifyContent: 'center' },
  cardCategory: {
    fontSize: 10,
    color: '#00b894',
    fontWeight: 'bold',
    textTransform: 'uppercase',
    marginBottom: 2,
  },
  cardTitle: { fontSize: 14, fontWeight: '600', color: '#0a2e0a' },
  cardPrice: { fontSize: 16, fontWeight: 'bold', color: '#00b894', marginTop: 4 },
  cardRating: { fontSize: 12, color: '#888', marginTop: 2 },

  emptyBox: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 40 },
  emptyEmoji: { fontSize: 40, marginBottom: 8 },
  emptyTitle: { fontSize: 16, fontWeight: 'bold', color: '#334155' },
  emptySub: { fontSize: 13, color: '#64748b', marginTop: 4, textAlign: 'center' },

  // Modal Full Screen (Solid Putih)
  modalFullScreen: {
    flex: 1,
    backgroundColor: '#fff',
  },
  modalCard: {
    flex: 1,
    backgroundColor: '#fff',
    padding: 20,
    paddingTop: 40,
    paddingBottom: 32,
  },
  modalImage: { width: '100%', height: 260, marginBottom: 16 },
  modalCategory: {
    fontSize: 12,
    color: '#00b894',
    fontWeight: 'bold',
    textTransform: 'uppercase',
  },
  modalTitle: { fontSize: 20, fontWeight: 'bold', color: '#0a2e0a', marginTop: 4 },
  modalPrice: { fontSize: 24, fontWeight: 'bold', color: '#00b894', marginTop: 8 },
  modalRating: { fontSize: 14, color: '#64748b', marginTop: 6 },
  modalDescLabel: {
    fontSize: 15,
    fontWeight: 'bold',
    color: '#0a2e0a',
    marginTop: 18,
    marginBottom: 6,
  },
  modalDesc: { fontSize: 15, color: '#475569', lineHeight: 22 },
  closeBtn: {
    backgroundColor: '#0a2e0a',
    paddingVertical: 14,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 12,
  },
  closeBtnText: { color: '#fff', fontWeight: 'bold', fontSize: 16 },
});