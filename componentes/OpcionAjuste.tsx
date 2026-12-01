import { Pressable, StyleSheet, View } from 'react-native';
import { Icono, NombreIcono } from './Icono';
import { Texto } from './Texto';

type Propiedades = { icono: NombreIcono; etiqueta: string; accion?: () => void; separador?: boolean; edicion?: boolean };

export function OpcionAjuste({ icono, etiqueta, accion, separador = true, edicion = false }: Propiedades) {
  return <Pressable onPress={accion} accessibilityRole="button" style={estilos.pulsable}>
    <View style={[estilos.fila, !separador && estilos.sinBorde]}>
      <Icono nombre={icono} tamano={18} />
      <Texto style={estilos.etiqueta}>{etiqueta}</Texto>
      <Icono nombre={edicion ? 'editar' : 'flecha'} tamano={16} />
    </View>
  </Pressable>;
}

const estilos = StyleSheet.create({
  pulsable: { height: 45 },
  fila: { flex: 1, marginHorizontal: 16, flexDirection: 'row', alignItems: 'center', borderBottomWidth: StyleSheet.hairlineWidth, borderBottomColor: '#F1F3F6' },
  sinBorde: { borderBottomWidth: 0 },
  etiqueta: { flex: 1, marginLeft: 16, fontSize: 14, color: '#3B475C' },
});
