import { StatusBar } from 'expo-status-bar';
import { StyleSheet, View } from 'react-native';
import { PaginaPerfil } from './paginas/PaginaPerfil';

export default function App() {
  return <View style={estilos.aplicacion}><StatusBar style="dark" /><PaginaPerfil /></View>;
}

const estilos = StyleSheet.create({
  aplicacion: { flex: 1, backgroundColor: '#F6F6F6' },
});
