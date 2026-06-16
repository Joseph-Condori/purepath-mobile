import { AIService } from "@/utils/ai-service";
import { useTheme } from "@/utils/ThemeContext"; // Conectamos el cerebro
import { router, useLocalSearchParams } from "expo-router";
import * as Speech from "expo-speech";
import React, { useEffect, useState } from "react";
import {
  ActivityIndicator,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

export default function ReaderScreen() {
  const { targetUrl } = useLocalSearchParams();
  const [loading, setLoading] = useState(true);
  const [data, setData] = useState<{
    title: string;
    bullets: string[];
    body: string;
  } | null>(null);
  const [isSpeaking, setIsSpeaking] = useState(false);

  const {
    currentFontFamily,
    titleFontFamily,
    titleWeight,
    bgColor,
    textColor,
    cardColor,
    borderColor,
    fontSize,
    highContrast,
  } = useTheme();

  useEffect(() => {
    processData();
    return () => {
      Speech.stop();
    };
  }, []);

  const processData = async () => {
    const result = await AIService.summarizeURL(targetUrl as string);
    setData(result);
    setLoading(false);
  };

  const toggleSpeech = () => {
    if (isSpeaking) {
      Speech.stop();
      setIsSpeaking(false);
    } else if (data) {
      setIsSpeaking(true);
      const fullText = `${data.title}. Puntos clave: ${data.bullets.join(". ")}. Resumen: ${data.body}`;
      Speech.speak(fullText, {
        language: "es-PE",
        onDone: () => setIsSpeaking(false),
        onStopped: () => setIsSpeaking(false),
      });
    }
  };

  if (loading) {
    return (
      <View style={[styles.center, { backgroundColor: bgColor }]}>
        <ActivityIndicator
          size="large"
          color={highContrast ? "#00ff66" : "#1b8a5a"}
        />
        <Text
          style={[
            styles.loadingText,
            { color: textColor, fontFamily: currentFontFamily },
          ]}
        >
          Analizando y procesando con IA...
        </Text>
      </View>
    );
  }

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: bgColor }}>
      <View style={[styles.actionBar, { backgroundColor: bgColor }]}>
        <TouchableOpacity onPress={() => router.back()}>
          <Text
            style={[
              styles.btnBack,
              {
                color: highContrast ? "#00ff66" : "#1b8a5a",
                fontFamily: titleFontFamily,
                fontWeight: titleWeight,
              },
            ]}
          >
            ⬅ Volver al menú
          </Text>
        </TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={styles.container}>
        <Text
          style={[
            styles.title,
            {
              color: textColor,
              fontFamily: titleFontFamily,
              fontSize: fontSize + 8,
              fontWeight: titleWeight,
            },
          ]}
        >
          {data?.title}
        </Text>

        <TouchableOpacity style={styles.btnSpeak} onPress={toggleSpeech}>
          <Text
            style={[
              styles.btnSpeakText,
              {
                fontFamily: titleFontFamily,
                fontSize: fontSize,
                fontWeight: titleWeight,
              },
            ]}
          >
            {isSpeaking ? "🛑 Detener Audio" : "🔊 Escuchar contenido"}
          </Text>
        </TouchableOpacity>

        <View
          style={[
            styles.cognitiveSummary,
            { backgroundColor: cardColor, borderColor: borderColor },
          ]}
        >
          {data?.bullets.map((bullet, index) => (
            <View key={index} style={styles.bulletRow}>
              <Text
                style={[
                  styles.bulletPoint,
                  {
                    color: highContrast ? "#00ff66" : "#1b8a5a",
                    fontSize: fontSize + 8,
                  },
                ]}
              >
                •
              </Text>
              <Text
                style={[
                  styles.bulletText,
                  {
                    color: textColor,
                    fontFamily: currentFontFamily,
                    fontSize: fontSize,
                  },
                ]}
              >
                {bullet}
              </Text>
            </View>
          ))}
        </View>

        <Text
          style={[
            styles.body,
            {
              color: textColor,
              fontFamily: currentFontFamily,
              fontSize: fontSize + 2,
            },
          ]}
        >
          {data?.body}
        </Text>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  center: { flex: 1, justifyContent: "center", alignItems: "center" },
  loadingText: { marginTop: 16, fontSize: 18 },
  actionBar: { padding: 20, paddingTop: 60 },
  btnBack: { fontSize: 18 },
  container: { padding: 24, paddingBottom: 60 },
  title: { marginBottom: 20 },
  btnSpeak: {
    backgroundColor: "#1b8a5a",
    padding: 16,
    borderRadius: 16,
    alignItems: "center",
    marginBottom: 24,
  },
  btnSpeakText: { color: "#ffffff" },
  cognitiveSummary: {
    padding: 20,
    borderRadius: 16,
    marginBottom: 24,
    borderWidth: 1,
  },
  bulletRow: { flexDirection: "row", marginBottom: 12, paddingRight: 10 },
  bulletPoint: { marginRight: 8, lineHeight: 26 },
  bulletText: { lineHeight: 24, flexShrink: 1 },
  body: { lineHeight: 28 },
});
