import { useEffect, useState } from 'react';
import { View, Text, Image, ScrollView, ActivityIndicator, Pressable, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import AsyncStorage from '@react-native-async-storage/async-storage';

const ANAHTAR = 'kaydedilenler';

export default function DetayEkrani({ route }) {
  const { id, ad } = route.params;
  const [dizi, setDizi] = useState(null);
  const [yukleniyor, setYukleniyor] = useState(true);
  const [hata, setHata] = useState(false);
  const [kayitli, setKayitli] = useState(false);

  function veriyiGetir() {
    setYukleniyor(true);
    setHata(false);
    fetch('https://api.tvmaze.com/shows/' + id)
      .then((cevap) => cevap.json())
      .then((veri) => {
        setDizi(veri);
        setYukleniyor(false);
      })
      .catch(() => {
        setHata(true);
        setYukleniyor(false);
      });
  }

  useEffect(() => {
    veriyiGetir();
    kayitDurumunuOku();
  }, [id]);

  async function kayitlariOku() {
    const metin = await AsyncStorage.getItem(ANAHTAR);
    return metin ? JSON.parse(metin) : [];
  }

  async function kayitDurumunuOku() {
    const liste = await kayitlariOku();
    setKayitli(liste.some((k) => k.id === id));
  }

  async function kaydetVeyaKaldir() {
    const liste = await kayitlariOku();
    let yeniListe;
    if (kayitli) {
      yeniListe = liste.filter((k) => k.id !== id);
    } else {
      const poster = dizi.image ? dizi.image.medium : null;
      yeniListe = [...liste, { id: id, ad: ad, poster: poster }];
    }
    await AsyncStorage.setItem(ANAHTAR, JSON.stringify(yeniListe));
    setKayitli(!kayitli);
  }

  if (yukleniyor) {
    return (
      <View style={styles.orta}>
        <ActivityIndicator size="large" />
        <Text>Yükleniyor…</Text>
      </View>
    );
  }

  if (hata) {
    return (
      <View style={styles.orta}>
        <Text>Bağlantı yok</Text>
        <Pressable style={styles.dugme} onPress={veriyiGetir}>
          <Text style={styles.dugmeYazi}>Tekrar dene</Text>
        </Pressable>
      </View>
    );
  }

  const ozet = dizi.summary ? dizi.summary.replace(/<[^>]+>/g, '') : 'Özet yok';
  const puan = dizi.rating.average ? '★ ' + String(dizi.rating.average).replace('.', ',') : 'Puan yok';
  const turler = dizi.genres.length > 0 ? dizi.genres.join(', ') : 'Tür bilinmiyor';

  return (
    <ScrollView contentContainerStyle={styles.kap}>
      {dizi.image ? (
        <Image source={{ uri: dizi.image.original }} style={styles.poster} />
      ) : (
        <View style={[styles.poster, styles.yerTutucu]}>
          <Ionicons name="tv-outline" size={64} color="#999" />
        </View>
      )}
      <Text style={styles.baslik}>{ad}</Text>
      <Text style={styles.puan}>{puan}</Text>
      <Pressable style={styles.kaydetDugme} onPress={kaydetVeyaKaldir}>
        <Ionicons name={kayitli ? 'bookmark' : 'bookmark-outline'} size={18} color="white" />
        <Text style={styles.dugmeYazi}>{kayitli ? 'Kaldır' : 'Kaydet'}</Text>
      </Pressable>
      <Text style={styles.bilgi}>Türler: {turler}</Text>
      <Text style={styles.bilgi}>Dil: {dizi.language}</Text>
      <Text style={styles.ozet}>{ozet}</Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  kap: { padding: 16, alignItems: 'center' },
  orta: { flex: 1, justifyContent: 'center', alignItems: 'center', gap: 12 },
  poster: { width: 210, height: 295, borderRadius: 8 },
  yerTutucu: { backgroundColor: '#eee', justifyContent: 'center', alignItems: 'center' },
  baslik: { fontSize: 22, fontWeight: 'bold', marginTop: 12, textAlign: 'center' },
  puan: { fontSize: 18, color: '#e6a100', marginTop: 6 },
  bilgi: { fontSize: 15, marginTop: 6 },
  ozet: { fontSize: 15, lineHeight: 22, marginTop: 12 },
  dugme: { backgroundColor: '#2f80ed', paddingVertical: 8, paddingHorizontal: 16, borderRadius: 8 },
  kaydetDugme: { flexDirection: 'row', alignItems: 'center', gap: 6, backgroundColor: '#2f80ed', paddingVertical: 8, paddingHorizontal: 16, borderRadius: 8, marginTop: 10 },
  dugmeYazi: { color: 'white', fontWeight: 'bold' },
});
