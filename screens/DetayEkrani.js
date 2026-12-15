import { useEffect, useState } from 'react';
import { View, Text, Image, ScrollView, Pressable, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { RENK } from '../renkler';

const ANAHTAR = 'kaydedilenler';

export default function DetayEkrani({ route }) {
  // Kayıt, listeden navigasyon parametresiyle gelir (yeniden API isteği yok)
  const { dizi } = route.params;
  const [kayitli, setKayitli] = useState(false);

  useEffect(() => {
    kayitDurumunuOku();
  }, [dizi.id]);

  async function kayitlariOku() {
    const metin = await AsyncStorage.getItem(ANAHTAR);
    return metin ? JSON.parse(metin) : [];
  }

  async function kayitDurumunuOku() {
    const liste = await kayitlariOku();
    setKayitli(liste.some((k) => k.id === dizi.id));
  }

  async function kaydetVeyaKaldir() {
    const liste = await kayitlariOku();
    let yeniListe;
    if (kayitli) {
      yeniListe = liste.filter((k) => k.id !== dizi.id);
    } else {
      yeniListe = [...liste, dizi];
    }
    await AsyncStorage.setItem(ANAHTAR, JSON.stringify(yeniListe));
    setKayitli(!kayitli);
  }

  const ozet = dizi.summary ? dizi.summary.replace(/<[^>]+>/g, '') : 'Özet yok';
  const puan = dizi.rating && dizi.rating.average ? '★ ' + String(dizi.rating.average).replace('.', ',') : 'Puan yok';
  const turler = dizi.genres && dizi.genres.length > 0 ? dizi.genres.join(', ') : 'Tür bilinmiyor';

  return (
    <ScrollView style={styles.ekran} contentContainerStyle={styles.kap}>
      {dizi.image ? (
        <Image source={{ uri: dizi.image.original || dizi.image.medium }} style={styles.poster} />
      ) : (
        <View style={[styles.poster, styles.yerTutucu]}>
          <Ionicons name="tv-outline" size={64} color={RENK.griYazi} />
        </View>
      )}
      <Text style={styles.baslik}>{dizi.name}</Text>
      <Text style={styles.puan}>{puan}</Text>
      <Pressable
        style={[styles.kaydetDugme, kayitli && styles.kayitliDugme]}
        onPress={kaydetVeyaKaldir}
      >
        <Ionicons name={kayitli ? 'bookmark' : 'bookmark-outline'} size={18} color="white" />
        <Text style={styles.dugmeYazi}>{kayitli ? 'Kaldır' : 'Kaydet'}</Text>
      </Pressable>

      <View style={styles.kart}>
        <Text style={styles.etiket}>Türler</Text>
        <Text style={styles.deger}>{turler}</Text>
        <Text style={styles.etiket}>Dil</Text>
        <Text style={styles.deger}>{dizi.language || 'Bilinmiyor'}</Text>
        <Text style={styles.etiket}>Özet</Text>
        <Text style={styles.ozet}>{ozet}</Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  ekran: { flex: 1, backgroundColor: RENK.arkaPlan },
  kap: { padding: 16, alignItems: 'center' },
  poster: { width: 210, height: 295, borderRadius: 12 },
  yerTutucu: { backgroundColor: RENK.yerTutucu, justifyContent: 'center', alignItems: 'center' },
  baslik: { fontSize: 22, fontWeight: 'bold', marginTop: 12, textAlign: 'center', color: RENK.yazi },
  puan: { fontSize: 18, color: '#e6a100', marginTop: 6 },
  kaydetDugme: { flexDirection: 'row', alignItems: 'center', gap: 6, backgroundColor: RENK.lacivert, paddingVertical: 10, paddingHorizontal: 20, borderRadius: 20, marginTop: 10 },
  kayitliDugme: { backgroundColor: RENK.griYazi },
  dugmeYazi: { color: 'white', fontWeight: 'bold' },
  kart: {
    alignSelf: 'stretch',
    backgroundColor: RENK.kart,
    borderRadius: 12,
    padding: 16,
    marginTop: 16,
    elevation: 2,
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 2 },
  },
  etiket: { fontSize: 13, color: RENK.griYazi, marginTop: 8 },
  deger: { fontSize: 15, color: RENK.yazi, marginTop: 2 },
  ozet: { fontSize: 15, lineHeight: 22, color: RENK.yazi, marginTop: 2 },
});
