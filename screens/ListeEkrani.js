import { useEffect, useState } from 'react';
import { View, Text, Image, FlatList, Pressable, TextInput, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
 
const API_ADRESI = 'https://api.tvmaze.com/search/shows?q=space';
 
export default function ListeEkrani({ navigation }) {
  const [diziler, setDiziler] = useState([]);
  const [arama, setArama] = useState('');
 
  useEffect(() => {
    fetch(API_ADRESI)
      .then((cevap) => cevap.json())
      .then((veri) => {
        const liste = veri.map((oge) => oge.show);
        setDiziler(liste);
      });
  }, []);
 
  const filtrelenmis = diziler.filter((dizi) =>
    dizi.name.toLowerCase().includes(arama.toLowerCase())
  );
 
  return (
    <View style={styles.kap}>
      <TextInput
        style={styles.aramaKutusu}
        placeholder="Dizi ara..."
        value={arama}
        onChangeText={setArama}
      />
      <FlatList
      data={filtrelenmis}
      keyExtractor={(dizi) => String(dizi.id)}
      renderItem={({ item }) => (
        <Pressable
          style={styles.satir}
          onPress={() => navigation.navigate('Detay', { id: item.id, ad: item.name })}
        >
          {item.image ? (
            <Image source={{ uri: item.image.medium }} style={styles.poster} />
          ) : (
            <View style={[styles.poster, styles.yerTutucu]}>
              <Ionicons name="tv-outline" size={28} color="#999" />
            </View>
          )}
          <View style={styles.bilgi}>
            <Text style={styles.ad}>{item.name}</Text>
            <Text style={styles.tarih}>
              {item.premiered ? item.premiered : 'Tarih bilinmiyor'}
            </Text>
          </View>
        </Pressable>
      )}
      />
    </View>
  );
}
 
const styles = StyleSheet.create({
  kap: { flex: 1 },
  aramaKutusu: {
    margin: 12,
    padding: 10,
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    fontSize: 16,
  },
  satir: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#ddd',
  },
  poster: { width: 60, height: 85, borderRadius: 4 },
  yerTutucu: { backgroundColor: '#eee', justifyContent: 'center', alignItems: 'center' },
  bilgi: { flex: 1, marginLeft: 12 },
  ad: { fontSize: 16, fontWeight: 'bold' },
  tarih: { fontSize: 13, color: 'gray', marginTop: 4 },
});
 
 
