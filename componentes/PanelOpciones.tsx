import { Alert, StyleSheet, View } from 'react-native';
import { OpcionAjuste } from './OpcionAjuste';

type PropiedadesPanelOpciones = {
  alSeleccionarOpcion?: (opcion: string) => void;
};

const crearAccion = (etiqueta: string, alSeleccionarOpcion?: PropiedadesPanelOpciones['alSeleccionarOpcion']) => () => {
  if (alSeleccionarOpcion) {
    alSeleccionarOpcion(etiqueta);
    return;
  }
  Alert.alert(etiqueta, 'Esta opción está lista para conectarse con su función correspondiente.');
};

export function PanelOpciones({ alSeleccionarOpcion }: PropiedadesPanelOpciones) {
  return <View style={estilos.panel}>
    <OpcionAjuste icono="cuenta" etiqueta="Account setting" edicion accion={crearAccion('Account setting', alSeleccionarOpcion)} separador={false} />
    <View style={estilos.lista}>
      <OpcionAjuste icono="idioma" etiqueta="Language" accion={crearAccion('Language', alSeleccionarOpcion)} />
      <OpcionAjuste icono="comentario" etiqueta="Feedback" accion={crearAccion('Feedback', alSeleccionarOpcion)} />
      <OpcionAjuste icono="estrella" etiqueta="Rate us" accion={crearAccion('Rate us', alSeleccionarOpcion)} />
      <OpcionAjuste icono="version" etiqueta="New Version" accion={crearAccion('New Version', alSeleccionarOpcion)} separador={false} />
    </View>
  </View>;
}

const estilos = StyleSheet.create({
  panel: { marginTop: 41 },
  lista: { marginTop: 12, paddingVertical: 6, borderRadius: 12, backgroundColor: '#FFFFFF', shadowColor: '#0F172A', shadowOpacity: 0.06, shadowRadius: 4, shadowOffset: { width: 0, height: 2 }, elevation: 2 },
});

