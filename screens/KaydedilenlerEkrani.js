import { useCallback, useState } from 'react';
import { View, Text, Image, FlatList, Pressable, StyleSheet } from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { RENK } from '../renkler';

const ANAHTAR = 'kaydedilenler';

export default function KaydedilenlerEkrani({ navigation }) {
  const [kayitlar, setKayitlar] = useState([]);

  async function kayitlariYukle() {
    const metin = await AsyncStorage.getItem(ANAHTAR);
    // Eski biçimdeki (yalnızca id/ad içeren) kayıtları atla
    const liste = metin ? JSON.parse(metin) : [];
    setKayitlar(liste.filter((k) => k.name));
  }

  useFocusEffect(
    useCallback(() => {
      kayitlariYukle();
    }, [])
  );

  if (kayitlar.length === 0) {
    return (
      <View style={styles.orta}>
        <Ionicons name="bookmark-outline" size={48} color="#999" />
        <Text style={styles.bosYazi}>Henüz kaydedilen dizi yok</Text>
      </View>
    );
  }

  return (
    <FlatList
      style={styles.kap}
      contentContainerStyle={{ paddingTop: 12 }}
      data={kayitlar}
      keyExtractor={(kayit) => String(kayit.id)}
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
          <Text style={styles.ad}>{item.name}</Text>
        </Pressable>
      )}
    />
  );
}

const styles = StyleSheet.create({
  kap: { flex: 1, backgroundColor: RENK.arkaPlan },
  orta: { flex: 1, justifyContent: 'center', alignItems: 'center', gap: 12 },
  bosYazi: { fontSize: 16, color: RENK.griYazi },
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
  ad: { flex: 1, marginLeft: 12, fontSize: 16, fontWeight: 'bold', color: RENK.yazi },
});
