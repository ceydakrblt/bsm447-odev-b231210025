import { useEffect, useState } from 'react';
import { Text, FlatList, Pressable, StyleSheet } from 'react-native';
 
const API_ADRESI = 'https://api.tvmaze.com/search/shows?q=space';
 
export default function ListeEkrani({ navigation }) {
  const [diziler, setDiziler] = useState([]);
 
  useEffect(() => {
    fetch(API_ADRESI)
      .then((cevap) => cevap.json())
      .then((veri) => {
        const liste = veri.map((oge) => oge.show);
        setDiziler(liste);
      });
  }, []);
 
  return (
    <FlatList
      data={diziler}
      keyExtractor={(dizi) => String(dizi.id)}
      renderItem={({ item }) => (
        <Pressable
          style={styles.satir}
          onPress={() => navigation.navigate('Detay', { id: item.id, ad: item.name })}
        >
          <Text style={styles.ad}>{item.name}</Text>
        </Pressable>
      )}
    />
  );
}
 
const styles = StyleSheet.create({
  satir: { padding: 16, borderBottomWidth: 1, borderBottomColor: '#ddd' },
  ad: { fontSize: 16 },
});
 
