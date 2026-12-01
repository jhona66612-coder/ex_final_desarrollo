import { Text, TextProps, StyleSheet } from 'react-native';

type Propiedades = TextProps & { peso?: 'regular' | 'medio' | 'seminegrita' };

// Átomo tipográfico común.
export function Texto({ peso = 'regular', style, ...propiedades }: Propiedades) {
  return <Text {...propiedades} style={[estilos.texto, { fontWeight: pesos[peso] }, style]} />;
}

const pesos = { regular: '400' as const, medio: '500' as const, seminegrita: '600' as const };
const estilos = StyleSheet.create({ texto: { color: '#334155' } });
