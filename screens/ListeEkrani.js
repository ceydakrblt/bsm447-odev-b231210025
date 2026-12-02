import { View, Text, Button, StyleSheet } from 'react-native';

export default function ListeEkrani({ navigation }) {
  return (
    <View style={styles.kap}>
      <Text>Liste ekranı (diziler yakında burada)</Text>
      <Button
        title="Örnek detaya git"
        onPress={() => navigation.navigate('Detay', { id: 1, ad: 'Örnek dizi' })}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  kap: { flex: 1, justifyContent: 'center', alignItems: 'center', gap: 12 },
});
