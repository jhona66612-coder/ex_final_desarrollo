import { Alert, SafeAreaView, StyleSheet, View, useWindowDimensions } from 'react-native';
import { TarjetaPerfil } from '../componentes/TarjetaPerfil';
import { PanelOpciones } from '../componentes/PanelOpciones';
import { BotonCerrarSesion } from '../componentes/BotonCerrarSesion';
import { BarraNavegacion } from '../componentes/BarraNavegacion';

// Página que compone los organismos de perfil en el lienzo de referencia.
export function PaginaPerfil() {
  const { width } = useWindowDimensions();
  const escala = Math.min(width / 375, 1);
  const mostrarOpcion = (opcion: string) => Alert.alert(opcion, 'Esta opción está lista para conectarse con su función correspondiente.');
  return <SafeAreaView style={estilos.areaSegura}>
    <View style={estilos.contenedor}>
      <View style={{ width: 375 * escala, flex: 1 }}>
        <View style={[estilos.lienzo, { transform: [{ scale: escala }] }]}>
          <TarjetaPerfil alTocarNotificaciones={() => Alert.alert('Notificaciones', 'Tienes 2 notificaciones nuevas.')} />
          <PanelOpciones alSeleccionarOpcion={mostrarOpcion} />
          <BotonCerrarSesion accion={() => Alert.alert('Logout', 'Sesión cerrada.')} />
        </View>
      </View>
      <BarraNavegacion />
    </View>
  </SafeAreaView>;
}

const estilos = StyleSheet.create({
  areaSegura: { flex: 1, backgroundColor: '#F6F6F6' },
  contenedor: { flex: 1, justifyContent: 'space-between' },
  lienzo: { width: 375, flex: 1, backgroundColor: '#F6F6F6', transformOrigin: 'top left' },
});

