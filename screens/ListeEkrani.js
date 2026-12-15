import { useEffect, useState } from 'react';
import { View, Text, Image, FlatList, Pressable, TextInput, ActivityIndicator, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { RENK } from '../renkler';
 
const API_ADRESI = 'https://api.tvmaze.com/search/shows?q=space';
 
export default function ListeEkrani({ navigation }) {
  const [diziler, setDiziler] = useState([]);
  const [arama, setArama] = useState('');
  const [yukleniyor, setYukleniyor] = useState(true);
  const [hata, setHata] = useState(false);
 
  function getir() {
    fetch(API_ADRESI)
      .then((cevap) => {
        if (!cevap.ok) {
          throw new Error('Sunucu hatası');
        }
        return cevap.json();
      })
      .then((veri) => {
        const liste = veri.map((oge) => oge.show);
        setDiziler(liste);
        setYukleniyor(false);
      })
      .catch(() => {
        setHata(true);
        setYukleniyor(false);
      });
  }
 
  // "Tekrar dene" düğmesi: durumu sıfırlayıp veriyi yeniden ister
  function veriyiGetir() {
    setYukleniyor(true);
    setHata(false);
    getir();
  }
 
  useEffect(() => {
    getir();
  }, []);
 
  if (yukleniyor) {
    return (
      <View style={styles.orta}>
        <ActivityIndicator size="large" color={RENK.lacivert} />
        <Text style={styles.durumYazi}>Yükleniyor…</Text>
      </View>
    );
  }
 
  if (hata) {
    return (
      <View style={styles.orta}>
        <Ionicons name="cloud-offline-outline" size={48} color="#999" />
        <Text style={styles.durumYazi}>Bağlantı yok</Text>
        <Pressable style={styles.dugme} onPress={veriyiGetir}>
          <Text style={styles.dugmeYazi}>Tekrar dene</Text>
        </Pressable>
      </View>
    );
  }
 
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
          onPress={() => navigation.navigate('Detay', { dizi: item })}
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
  kap: { flex: 1, backgroundColor: RENK.arkaPlan },
  orta: { flex: 1, justifyContent: 'center', alignItems: 'center', gap: 12 },
  durumYazi: { fontSize: 16, color: '#555' },
  dugme: { backgroundColor: RENK.lacivert, paddingVertical: 8, paddingHorizontal: 16, borderRadius: 8 },
  dugmeYazi: { color: 'white', fontWeight: 'bold' },
  aramaKutusu: {
    margin: 12,
    padding: 10,
    backgroundColor: RENK.kart,
    borderWidth: 1,
    borderColor: RENK.yerTutucu,
    borderRadius: 10,
    fontSize: 16,
  },
  satir: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 10,
    marginHorizontal: 12,
    marginBottom: 10,
    backgroundColor: RENK.kart,
    borderRadius: 12,
    elevation: 2,
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 2 },
  },
  poster: { width: 60, height: 85, borderRadius: 8 },
  yerTutucu: { backgroundColor: RENK.yerTutucu, justifyContent: 'center', alignItems: 'center' },
  bilgi: { flex: 1, marginLeft: 12 },
  ad: { fontSize: 16, fontWeight: 'bold', color: RENK.yazi },
  tarih: { fontSize: 13, color: RENK.griYazi, marginTop: 4 },
});
 
 
