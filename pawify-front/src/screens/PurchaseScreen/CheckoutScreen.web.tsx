import React from "react";
import { Button, StyleSheet, Text, View } from "react-native";

export function CheckoutScreen({ onBack }: { onBack: () => void; onSuccess: () => void }) {
  return (
    <View style={styles.container}>
      <Text>Para completar el pago, abre Pawify en tu celular.</Text>
      <Button title="Volver al carrito" onPress={onBack} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", alignItems: "center", gap: 16, padding: 24 },
});
