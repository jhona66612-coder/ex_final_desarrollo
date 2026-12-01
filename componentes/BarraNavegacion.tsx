import { Pressable, StyleSheet, View } from 'react-native';
import { Icono } from './Icono';

export function BarraNavegacion() {
  return <View style={estilos.barra}>
    <Pressable accessibilityRole="button" accessibilityLabel="Inicio" onPress={() => {}}><Icono nombre="inicio" tamano={23} /></Pressable>
    <Pressable accessibilityRole="button" accessibilityLabel="Historial de reservas" onPress={() => {}}><Icono nombre="historial" tamano={23} /></Pressable>
    <Pressable accessibilityRole="button" accessibilityLabel="Perfil" onPress={() => {}}><Icono nombre="perfil" color="#20B96A" tamano={23} /></Pressable>
  </View>;
}

const estilos = StyleSheet.create({ barra: { height: 64, paddingHorizontal: 48, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', borderTopLeftRadius: 18, borderTopRightRadius: 18, backgroundColor: '#FFFFFF', shadowColor: '#0F172A', shadowOpacity: 0.12, shadowRadius: 8, shadowOffset: { width: 0, height: -2 }, elevation: 8 } });
