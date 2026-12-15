# Dizi Kâşifi

BSM447 Mobil Programlama dönem ödevi.

| | |
|---|---|
| **Öğrenci no** | B231210025 |
| **Konu** | K21 – Dizi Kâşifi (TVMaze API) |
| **Varyant** | c – adında "space" geçen diziler: `https://api.tvmaze.com/search/shows?q=space` |
| **Ek kural** | 5 – Yükleniyor ve hata ekranı (veri gelirken gösterge, internet yokken "Bağlantı yok" mesajı ve "Tekrar dene" düğmesi) |
| **Kalıcı veri** | `@react-native-async-storage/async-storage` – kaydedilen diziler `kaydedilenler` anahtarında JSON dizisi olarak saklanır; uygulama kapatılıp açılınca kayıtlar durur. |

## Uygulama ne yapıyor?

- **Liste (Diziler sekmesi):** TVMaze'den "space" geçen diziler uygulama çalışırken çekilir ve `FlatList` ile gösterilir (`keyExtractor` = `show.id`). Her satırda poster (`show.image.medium`, yoksa yer tutucu), ad (`show.name`) ve yayın tarihi (`show.premiered`) var. Arama kutusu büyük/küçük harfe duyarsız süzer.
- **Detay:** Seçilen dizi navigasyon parametresiyle (`navigation.navigate('Detay', { dizi })`) gelir. Poster, ★ puan (`show.rating.average`, ör. ★ 7,8), türler, dil ve HTML etiketleri temizlenmiş özet (`replace(/<[^>]+>/g, "")`) gösterilir. Kaydet / Kaldır düğmesi var.
- **Kaydedilenler sekmesi:** AsyncStorage'daki diziler listelenir; dokununca aynı Detay ekranı açılır.
- **Ek kural 5:** Liste yüklenirken dönen gösterge ve "Yükleniyor…" yazısı, internet yokken "Bağlantı yok" mesajı ve "Tekrar dene" düğmesi.

Navigasyon: React Navigation – Bottom Tab (Diziler, Kaydedilenler) + Native Stack (Detay).

## Ekran görüntüleri

| Liste | Detay | Kaydedilenler |
|---|---|---|
| ![Liste](docs/liste.png) | ![Detay](docs/detay.png) | ![Kaydedilenler](docs/kaydedilenler.png) |

## Bağlantılar

- **APK (Android):** https://expo.dev/artifacts/eas/uMHieUC4o3PYvZbrrVVZD7Nrqdh5NSh5HA72-C6VOEM.apk
- **Ekran kaydı (en fazla 1 dk):** https://youtube.com/shorts/I7OBuR5xsWw

## Çalıştırma

```bash
npm install
npx expo start
```

APK üretimi:

```bash
npx eas-cli@latest build -p android --profile preview
```

## Dosyalar

- `App.js` – navigasyon (alt sekmeler + stack)
- `screens/ListeEkrani.js` – API isteği, arama, yükleniyor/hata ekranı
- `screens/DetayEkrani.js` – detay ve kaydet/kaldır
- `screens/KaydedilenlerEkrani.js` – kaydedilen diziler
