import { View, Text, StyleSheet } from 'react-native';

export default function KaydedilenlerEkrani() {
  return (
    <View style={styles.kap}>
      <Text>Henüz kayıt yok</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  kap: { flex: 1, justifyContent: 'center', alignItems: 'center', gap: 12 },
});
