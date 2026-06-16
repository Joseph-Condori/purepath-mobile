import { useTheme } from "@/utils/ThemeContext";
import Slider from "@react-native-community/slider";
import { router } from "expo-router";
import React from "react";
import {
  SafeAreaView,
  StyleSheet,
  Switch,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

export default function ConfigScreen() {
  const {
    fontSize,
    setFontSize,
    highContrast,
    setHighContrast,
    dyslexicFont,
    setDyslexicFont,
    currentFontFamily,
    titleFontFamily,
    titleWeight,
    bgColor,
    textColor,
    cardColor,
    borderColor,
  } = useTheme();

  return (
    <SafeAreaView style={[styles.viewport, { backgroundColor: bgColor }]}>
      <View style={styles.actionBar}>
        <TouchableOpacity onPress={() => router.back()}>
          {/* El botón de volver sí lleva Bold */}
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

      <View style={styles.container}>
        {/* El título principal lleva Bold */}
        <Text
          style={[
            styles.sectionHeading,
            {
              color: textColor,
              fontFamily: titleFontFamily,
              fontSize: fontSize + 8,
              fontWeight: titleWeight,
            },
          ]}
        >
          Parámetros de Accesibilidad
        </Text>

        <View
          style={[
            styles.configTileColumn,
            { backgroundColor: cardColor, borderColor: borderColor },
          ]}
        >
          <View style={styles.configMetaColumn}>
            {/* El título de la tarjeta lleva Bold */}
            <Text
              style={[
                styles.configTitle,
                {
                  color: textColor,
                  fontFamily: titleFontFamily,
                  fontSize: fontSize,
                  fontWeight: titleWeight,
                },
              ]}
            >
              Escala Tipográfica
            </Text>
            {/* La descripción lleva la fuente Regular normal */}
            <Text
              style={[
                styles.configDescription,
                {
                  color: highContrast ? "#dddddd" : "#64748b",
                  fontFamily: currentFontFamily,
                },
              ]}
            >
              Ajusta el tamaño de toda la interfaz.
            </Text>
          </View>
          <Slider
            style={{ width: "100%", height: 40, marginTop: 12 }}
            minimumValue={14}
            maximumValue={26}
            step={2}
            value={fontSize}
            onValueChange={setFontSize}
            minimumTrackTintColor={highContrast ? "#00ff66" : "#1b8a5a"}
            maximumTrackTintColor={highContrast ? "#444444" : "#e2e8f0"}
            thumbTintColor={highContrast ? "#00ff66" : "#1b8a5a"}
          />
        </View>

        <View
          style={[
            styles.configTileRow,
            { backgroundColor: cardColor, borderColor: borderColor },
          ]}
        >
          <View style={styles.configMetaRow}>
            <Text
              style={[
                styles.configTitle,
                {
                  color: textColor,
                  fontFamily: titleFontFamily,
                  fontSize: fontSize,
                  fontWeight: titleWeight,
                },
              ]}
            >
              Alto Contraste
            </Text>
            <Text
              style={[
                styles.configDescription,
                {
                  color: highContrast ? "#dddddd" : "#64748b",
                  fontFamily: currentFontFamily,
                },
              ]}
            >
              Optimizado para discapacidad visual.
            </Text>
          </View>
          <Switch
            trackColor={{
              false: "#e2e8f0",
              true: highContrast ? "#00ff66" : "#1b8a5a",
            }}
            thumbColor={"#ffffff"}
            onValueChange={setHighContrast}
            value={highContrast}
          />
        </View>

        <View
          style={[
            styles.configTileRow,
            { backgroundColor: cardColor, borderColor: borderColor },
          ]}
        >
          <View style={styles.configMetaRow}>
            <Text
              style={[
                styles.configTitle,
                {
                  color: textColor,
                  fontFamily: titleFontFamily,
                  fontSize: fontSize,
                  fontWeight: titleWeight,
                },
              ]}
            >
              Fuente OpenDyslexic
            </Text>
            <Text
              style={[
                styles.configDescription,
                {
                  color: highContrast ? "#dddddd" : "#64748b",
                  fontFamily: currentFontFamily,
                },
              ]}
            >
              Tipografía adaptada.
            </Text>
          </View>
          <Switch
            trackColor={{
              false: "#e2e8f0",
              true: highContrast ? "#00ff66" : "#1b8a5a",
            }}
            thumbColor={"#ffffff"}
            onValueChange={setDyslexicFont}
            value={dyslexicFont}
          />
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  viewport: { flex: 1 },
  actionBar: { padding: 20, paddingTop: 60 },
  btnBack: { fontSize: 18 },
  container: { paddingHorizontal: 24, paddingTop: 20 },
  sectionHeading: { marginBottom: 24 },
  configTileColumn: {
    padding: 20,
    borderRadius: 20,
    borderWidth: 2,
    flexDirection: "column",
    marginBottom: 16,
  },
  configMetaColumn: { width: "100%" },
  configTileRow: {
    padding: 20,
    borderRadius: 20,
    borderWidth: 2,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 16,
  },
  configMetaRow: { flex: 1, paddingRight: 16 },
  configTitle: { marginBottom: 6 },
  configDescription: { fontSize: 14 },
});
