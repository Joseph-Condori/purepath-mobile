import { useTheme } from "@/utils/ThemeContext";
import { AIService } from "@/utils/ai-service";
import { Audio } from "expo-av";
import * as FileSystem from "expo-file-system/legacy";
import { router } from "expo-router";
import React, { useState } from "react";
import {
  ActivityIndicator,
  SafeAreaView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

export default function VoiceScreen() {
  const [isListening, setIsListening] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [transcript, setTranscript] = useState("Toca el micrófono y habla...");
  const [recording, setRecording] = useState<Audio.Recording | null>(null);

  const {
    currentFontFamily,
    titleFontFamily,
    titleWeight,
    bgColor,
    textColor,
    highContrast,
  } = useTheme();

  const handleMicPress = async () => {
    // SI ESTÁ GRABANDO -> DETENER Y PROCESAR
    if (isListening) {
      setIsListening(false);
      setIsProcessing(true);
      setTranscript("Analizando tu voz con Inteligencia Artificial...");

      try {
        if (!recording) return;
        await recording.stopAndUnloadAsync();
        const uri = recording.getURI();

        if (uri) {
          // Convertimos el audio a formato Base64 para Gemini usando el string directo
          const base64Audio = await FileSystem.readAsStringAsync(uri, {
            encoding: "base64",
          });

          // Enviamos a Gemini
          const aiText = await AIService.transcribeAudio(base64Audio);
          setTranscript(`Entendido: "${aiText}"`);

          // Viajamos a la pantalla de lectura con lo que entendió
          setTimeout(() => {
            router.push({ pathname: "/reader", params: { targetUrl: aiText } });
          }, 1500);
        }
      } catch (error: any) {
        // Muestra el error real en pantalla si algo falla
        setTranscript(`Error real: ${error.message || error}`);
        console.error("Error en procesamiento de audio:", error);
      } finally {
        setIsProcessing(false);
        setRecording(null);
      }
    }
    // SI NO ESTÁ GRABANDO -> INICIAR GRABACIÓN
    else {
      try {
        await Audio.requestPermissionsAsync();
        await Audio.setAudioModeAsync({
          allowsRecordingIOS: true,
          playsInSilentModeIOS: true,
        });

        // Usamos LOW_QUALITY para máxima compatibilidad y velocidad
        const { recording: newRecording } = await Audio.Recording.createAsync(
          Audio.RecordingOptionsPresets.LOW_QUALITY,
        );
        setRecording(newRecording);
        setIsListening(true);
        setTranscript("Escuchando... Toca de nuevo para detener.");
      } catch (err) {
        setTranscript("Error: No se tienen permisos de micrófono.");
      }
    }
  };

  return (
    <SafeAreaView style={[styles.viewport, { backgroundColor: bgColor }]}>
      <View style={styles.actionBar}>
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

      <View style={styles.voiceCenterpiece}>
        <TouchableOpacity
          style={[
            styles.btnMic,
            isListening && styles.btnMicActive,
            isProcessing && styles.btnMicProcessing,
          ]}
          onPress={handleMicPress}
          activeOpacity={0.7}
          disabled={isProcessing}
        >
          {isProcessing ? (
            <ActivityIndicator size="large" color="#ffffff" />
          ) : (
            <Text style={styles.micIcon}>🎙️</Text>
          )}
        </TouchableOpacity>

        <Text
          style={[
            styles.voicePrompt,
            {
              color: textColor,
              fontFamily: titleFontFamily,
              fontWeight: titleWeight,
            },
          ]}
        >
          {isListening
            ? "Grabando..."
            : isProcessing
              ? "Procesando..."
              : "Asistente PurePath"}
        </Text>
        <Text
          style={[
            styles.voiceTranscriptBox,
            {
              color: highContrast ? "#dddddd" : "#64748b",
              fontFamily: currentFontFamily,
            },
          ]}
        >
          {transcript}
        </Text>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  viewport: { flex: 1 },
  actionBar: { padding: 20, paddingTop: 60 },
  btnBack: { fontSize: 18 },
  voiceCenterpiece: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingBottom: 100,
  },
  btnMic: {
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: "#1b8a5a",
    justifyContent: "center",
    alignItems: "center",
    shadowColor: "#1b8a5a",
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.4,
    shadowRadius: 16,
    elevation: 10,
  },
  btnMicActive: { backgroundColor: "#ef4444" },
  btnMicProcessing: { backgroundColor: "#f59e0b" },
  micIcon: { fontSize: 48 },
  voicePrompt: { fontSize: 24, marginTop: 40 },
  voiceTranscriptBox: {
    fontSize: 18,
    fontStyle: "italic",
    marginTop: 16,
    textAlign: "center",
    paddingHorizontal: 40,
    lineHeight: 28,
  },
});
