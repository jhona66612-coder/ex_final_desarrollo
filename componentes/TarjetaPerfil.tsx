import { Image, Pressable, StyleSheet, View } from 'react-native';
import { Icono } from './Icono';
import { Texto } from './Texto';

type PropiedadesTarjetaPerfil = {
  nombre?: string;
  correo?: string;
  alTocarNotificaciones?: () => void;
};

export function TarjetaPerfil({
  nombre = 'Sadek Hossen',
  correo = 'sadekbranding@gmail.com',
  alTocarNotificaciones,
}: PropiedadesTarjetaPerfil) {
  return <View style={estilos.tarjeta}>
    <Image source={require('../recursos/imagenes/perfil-sadek.png')} style={estilos.foto} accessibilityLabel={`Foto de perfil de ${nombre}`} />
    <View style={estilos.datos}><Texto peso="seminegrita" style={estilos.nombre}>{nombre}</Texto><Texto style={estilos.correo}>{correo}</Texto></View>
    <Pressable onPress={alTocarNotificaciones} accessibilityRole="button" accessibilityLabel="Notificaciones" style={estilos.boton}><Icono nombre="notificacion" tamano={18} /><View style={estilos.insignia}><Texto style={estilos.numero}>2</Texto></View></Pressable>
  </View>;
}

const estilos = StyleSheet.create({
  tarjeta: { height: 72, marginHorizontal: 16, marginTop: 37, paddingHorizontal: 16, borderRadius: 12, backgroundColor: '#FFFFFF', flexDirection: 'row', alignItems: 'center', shadowColor: '#0F172A', shadowOpacity: 0.07, shadowRadius: 5, shadowOffset: { width: 0, height: 2 }, elevation: 2 },
  foto: { width: 36, height: 36, borderRadius: 18 },
  datos: { flex: 1, marginLeft: 16 },
  nombre: { fontSize: 14, lineHeight: 19, color: '#263449' },
  correo: { fontSize: 9, lineHeight: 14, color: '#64748B' },
  boton: { width: 38, height: 38, borderRadius: 19, backgroundColor: '#F8FAFC', alignItems: 'center', justifyContent: 'center' },
  insignia: { position: 'absolute', right: 1, top: 0, width: 13, height: 13, borderRadius: 7, backgroundColor: '#FF5559', alignItems: 'center', justifyContent: 'center' },
  numero: { color: '#FFFFFF', fontSize: 8, lineHeight: 10 },
});

