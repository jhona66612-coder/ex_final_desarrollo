import { Pressable, StyleSheet } from 'react-native';
import { Texto } from './Texto';

export function BotonCerrarSesion({ accion }: { accion: () => void }) {
  return <Pressable onPress={accion} accessibilityRole="button" style={({ pressed }) => [estilos.boton, pressed && { opacity: 0.8 }]}><Texto peso="seminegrita" style={estilos.texto}>Logout</Texto></Pressable>;
}

const estilos = StyleSheet.create({ boton: { width: 112, height: 38, marginTop: 26, alignSelf: 'center', alignItems: 'center', justifyContent: 'center', borderRadius: 11, backgroundColor: '#F34B4F', elevation: 2 }, texto: { color: '#FFFFFF', fontSize: 13 } });
