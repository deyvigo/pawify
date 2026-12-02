import React, { useRef, useState } from "react";
import {
  ActivityIndicator,
  Image,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import { api } from "../services/api";
import { colors } from "../theme/colors";
import { ProductResponseDTO } from "../types";
import { Product } from "../types/product";
import { mapProduct } from "../utils/mapProduct";

interface AssistantScreenProps {
  onProductPress: (product: Product) => void;
}

interface AssistantReply {
  message: string;
  products: ProductResponseDTO[];
  categories: string[];
}

interface Exchange {
  question: string;
  reply?: AssistantReply;
  failed?: boolean;
}

const MAX_MESSAGE_LENGTH = 240;

export function AssistantScreen({ onProductPress }: AssistantScreenProps) {
  const [draft, setDraft] = useState("");
  const [exchanges, setExchanges] = useState<Exchange[]>([]);
  const [sending, setSending] = useState(false);
  const requestPending = useRef(false);
  const conversation = useRef<ScrollView>(null);

  async function send() {
    const question = draft.trim();
    if (!question || requestPending.current) return;

    requestPending.current = true;
    setSending(true);
    setDraft("");
    setExchanges((current) => [...current, { question }]);

    let result: Exchange;
    try {
      const reply = await api.post<AssistantReply>("/assistant/recommendations", {
        message: question,
      });
      result = { question, reply };
    } catch {
      result = { question, failed: true };
      setDraft((current) => current || question);
    }
    setExchanges((current) => [...current.slice(0, -1), result]);
    requestPending.current = false;
    setSending(false);
  }

  const sendDisabled = sending || !draft.trim();

  return (
    <KeyboardAvoidingView
      style={styles.screen}
      behavior={Platform.OS === "ios" ? "padding" : undefined}
    >
      <Text accessibilityRole="header" style={styles.title}>Asistente</Text>
      <ScrollView
        ref={conversation}
        contentContainerStyle={styles.conversation}
        keyboardShouldPersistTaps="handled"
        onContentSizeChange={() => conversation.current?.scrollToEnd()}
      >
        <Text style={styles.reply}>
          ¿Qué necesita tu mascota? Prueba con «alimento para cachorro».
        </Text>
        {exchanges.map(({ question, reply, failed }, index) => (
          <View key={index} style={styles.exchange}>
            <Text style={styles.question}>{question}</Text>
            {reply ? (
              <View style={styles.reply} accessibilityLiveRegion="polite">
                <Text style={styles.text}>{reply.message}</Text>
                {reply.products.map((product) => (
                  <Pressable
                    key={product.id}
                    accessibilityRole="button"
                    accessibilityLabel={`Ver detalle de ${product.name}`}
                    onPress={() => onProductPress(mapProduct(product))}
                    style={styles.product}
                  >
                    {!!product.images?.[0]?.url && (
                      <Image source={{ uri: product.images[0].url }} style={styles.image} />
                    )}
                    <View style={styles.productInfo}>
                      <Text style={styles.productName}>{product.name}</Text>
                      <Text style={styles.text}>S/ {Number(product.price).toFixed(2)}</Text>
                    </View>
                  </Pressable>
                ))}
                {reply.categories.length > 0 && (
                  <Text style={styles.categories}>{reply.categories.join(" · ")}</Text>
                )}
              </View>
            ) : failed ? (
              <Text style={styles.reply} accessibilityLiveRegion="polite">
                No pude consultar el catálogo. Intenta enviar tu mensaje de nuevo.
              </Text>
            ) : (
              <ActivityIndicator color={colors.primary} accessibilityLabel="Buscando productos" />
            )}
          </View>
        ))}
      </ScrollView>
      <View style={styles.composer}>
        <TextInput
          style={styles.input}
          value={draft}
          onChangeText={setDraft}
          maxLength={MAX_MESSAGE_LENGTH}
          placeholder="Escribe tu consulta"
          accessibilityLabel="Consulta para el asistente"
          returnKeyType="send"
          onSubmitEditing={send}
        />
        <Pressable
          accessibilityRole="button"
          accessibilityState={{ disabled: sendDisabled }}
          disabled={sendDisabled}
          onPress={send}
          style={[styles.button, sendDisabled && styles.disabledButton]}
        >
          <Text style={styles.buttonText}>Enviar</Text>
        </Pressable>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.white },
  title: { fontSize: 24, fontWeight: "700", color: colors.black, padding: 16 },
  conversation: { paddingHorizontal: 16, paddingBottom: 16, gap: 12 },
  exchange: { gap: 8 },
  question: {
    alignSelf: "flex-end",
    maxWidth: "88%",
    padding: 12,
    borderRadius: 12,
    backgroundColor: colors.primary,
    color: colors.white,
  },
  reply: {
    alignSelf: "flex-start",
    width: "88%",
    padding: 12,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 12,
    color: colors.black,
    gap: 8,
  },
  text: { color: colors.black },
  product: { flexDirection: "row", alignItems: "center", gap: 10, paddingVertical: 6 },
  image: { width: 48, height: 48, borderRadius: 6 },
  productInfo: { flex: 1, gap: 4 },
  productName: { color: colors.black, fontWeight: "600" },
  categories: { color: colors.black, fontWeight: "600" },
  composer: { flexDirection: "row", padding: 12, gap: 8 },
  input: {
    flex: 1,
    minHeight: 48,
    borderColor: colors.border,
    borderWidth: 1,
    borderRadius: 10,
    paddingHorizontal: 12,
    color: colors.black,
  },
  button: { justifyContent: "center", borderRadius: 10, paddingHorizontal: 14, backgroundColor: colors.primary },
  disabledButton: { opacity: 0.5 },
  buttonText: { color: colors.white, fontWeight: "600" },
});
