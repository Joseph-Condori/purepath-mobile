import { useTheme } from "@/utils/ThemeContext";
import { router } from "expo-router";
import React, { useState } from "react";
import {
  SafeAreaView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

export default function Home() {
  const [url, setUrl] = useState("");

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

  const handleProcess = () => {
    if (url.trim() === "") {
      alert("Por favor ingresa un enlace o tema válido.");
      return;
    }
    router.push({ pathname: "/reader", params: { targetUrl: url } });
  };

  return (
    <SafeAreaView style={[styles.viewport, { backgroundColor: bgColor }]}>
      <View style={styles.header}>
        <Text style={styles.brandLogo}>🧠</Text>
        {/* Título principal con la fuente Bold */}
        <Text
          style={[
            styles.brandTitle,
            {
              color: textColor,
              fontFamily: titleFontFamily,
              fontWeight: titleWeight,
            },
          ]}
        >
          PurePath
        </Text>
      </View>

      <View style={styles.inputGroup}>
        <TextInput
          style={[
            styles.input,
            {
              backgroundColor: cardColor,
              borderColor: borderColor,
              color: textColor,
              fontFamily: currentFontFamily,
              fontSize: fontSize,
            },
          ]}
          placeholder="Pega un enlace o tema aquí..."
          placeholderTextColor={highContrast ? "#aaaaaa" : "#64748b"}
          value={url}
          onChangeText={setUrl}
        />
        <TouchableOpacity style={styles.btnPrimary} onPress={handleProcess}>
          {/* Texto del botón con la fuente Bold */}
          <Text
            style={[
              styles.btnText,
              {
                fontFamily: titleFontFamily,
                fontSize: fontSize,
                fontWeight: titleWeight,
              },
            ]}
          >
            ✨ Simplificar
          </Text>
        </TouchableOpacity>
      </View>

      <View style={styles.divider} />

      <TouchableOpacity
        style={[
          styles.navCard,
          { backgroundColor: cardColor, borderColor: borderColor },
        ]}
        onPress={() => router.push("/voice")}
      >
        <Text style={styles.navIcon}>🎙️</Text>
        <View style={{ flex: 1 }}>
          {/* Título de tarjeta con la fuente Bold */}
          <Text
            style={[
              styles.navCardTitle,
              {
                color: textColor,
                fontFamily: titleFontFamily,
                fontSize: fontSize,
                fontWeight: titleWeight,
              },
            ]}
          >
            Asistente de Voz
          </Text>
          {/* Descripción con la fuente Regular */}
          <Text
            style={[
              styles.navCardDesc,
              {
                color: highContrast ? "#dddddd" : "#64748b",
                fontFamily: currentFontFamily,
              },
            ]}
          >
            Díctanos lo que necesitas
          </Text>
        </View>
      </TouchableOpacity>

      <TouchableOpacity
        style={[
          styles.navCard,
          { backgroundColor: cardColor, borderColor: borderColor },
        ]}
        onPress={() => router.push("/config")}
      >
        <Text style={styles.navIcon}>⚙️</Text>
        <View style={{ flex: 1 }}>
          {/* Título de tarjeta con la fuente Bold */}
          <Text
            style={[
              styles.navCardTitle,
              {
                color: textColor,
                fontFamily: titleFontFamily,
                fontSize: fontSize,
                fontWeight: titleWeight,
              },
            ]}
          >
            Configuración
          </Text>
          {/* Descripción con la fuente Regular */}
          <Text
            style={[
              styles.navCardDesc,
              {
                color: highContrast ? "#dddddd" : "#64748b",
                fontFamily: currentFontFamily,
              },
            ]}
          >
            Ajusta el texto y contraste
          </Text>
        </View>
      </TouchableOpacity>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  viewport: { flex: 1, paddingHorizontal: 24, paddingTop: 60 },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 36,
  },
  brandLogo: { fontSize: 36, marginRight: 12 },
  brandTitle: { fontSize: 32 },
  inputGroup: { gap: 12, marginBottom: 24 },
  input: { borderWidth: 2, borderRadius: 20, padding: 20 },
  btnPrimary: {
    backgroundColor: "#1b8a5a",
    padding: 20,
    borderRadius: 20,
    alignItems: "center",
    elevation: 8,
    marginTop: 10,
  },
  btnText: { color: "#ffffff" },
  divider: { height: 1, backgroundColor: "#e2e8f0", marginVertical: 24 },
  navCard: {
    borderWidth: 2,
    borderRadius: 24,
    padding: 20,
    flexDirection: "row",
    alignItems: "center",
    gap: 16,
    marginBottom: 16,
  },
  navIcon: {
    fontSize: 32,
    backgroundColor: "transparent",
    padding: 12,
    borderRadius: 16,
  },
  navCardTitle: {},
  navCardDesc: { marginTop: 4 },
});
