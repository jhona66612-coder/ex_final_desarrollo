import { Alert, StyleSheet, View } from 'react-native';
import { OpcionAjuste } from './OpcionAjuste';

const avisar = (texto: string) => () => Alert.alert(texto, 'Esta opción está lista para conectarse con su función correspondiente.');

export function PanelOpciones() {
  return <View style={estilos.panel}>
    <OpcionAjuste icono="cuenta" etiqueta="Account setting" edicion accion={avisar('Account setting')} separador={false} />
    <View style={estilos.lista}>
      <OpcionAjuste icono="idioma" etiqueta="Language" accion={avisar('Language')} />
      <OpcionAjuste icono="comentario" etiqueta="Feedback" accion={avisar('Feedback')} />
      <OpcionAjuste icono="estrella" etiqueta="Rate us" accion={avisar('Rate us')} />
      <OpcionAjuste icono="version" etiqueta="New Version" accion={avisar('New Version')} separador={false} />
    </View>
  </View>;
}

const estilos = StyleSheet.create({
  panel: { marginTop: 41 },
  lista: { marginTop: 12, paddingVertical: 6, borderRadius: 12, backgroundColor: '#FFFFFF', shadowColor: '#0F172A', shadowOpacity: 0.06, shadowRadius: 4, shadowOffset: { width: 0, height: 2 }, elevation: 2 },
});
