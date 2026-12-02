import { View, Text, StyleSheet } from 'react-native';

export default function DetayEkrani({ route }) {
  const { id, ad } = route.params;

  return (
    <View style={styles.kap}>
      <Text>Detay ekranı</Text>
      <Text>Gelen kayıt: {ad} (id: {id})</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  kap: { flex: 1, justifyContent: 'center', alignItems: 'center', gap: 12 },
});
