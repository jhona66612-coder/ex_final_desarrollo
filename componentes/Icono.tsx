import Svg, { Circle, Path, Rect } from 'react-native-svg';

export type NombreIcono = 'notificacion' | 'cuenta' | 'editar' | 'idioma' | 'comentario' | 'estrella' | 'version' | 'inicio' | 'historial' | 'perfil' | 'flecha';

export function Icono({ nombre, color = '#475569', tamano = 20 }: { nombre: NombreIcono; color?: string; tamano?: number }) {
  const comunes = { stroke: color, strokeWidth: 1.5, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const, fill: 'none' };
  const dibujo = {
    notificacion: <><Path {...comunes} d="M18 9a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9"/><Path {...comunes} d="M10 21h4"/></>,
    cuenta: <><Circle {...comunes} cx="12" cy="12" r="9"/><Circle {...comunes} cx="12" cy="9" r="3"/><Path {...comunes} d="M6.5 18c1-2.2 3-3.3 5.5-3.3s4.5 1.1 5.5 3.3"/></>,
    editar: <><Path {...comunes} d="M12 20H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h10"/><Path {...comunes} d="m13 15 7-7-3-3-7 7-1 4z"/></>,
    idioma: <><Rect {...comunes} x="3" y="4" width="18" height="14" rx="2"/><Path {...comunes} d="m8 14 2-5 2 5m-3.4-1h2.8M15 10c1 2 2 3 4 4m-4 0c1.8-1.2 2.8-2.5 3.5-4M14 9h6"/></>,
    comentario: <><Path {...comunes} d="M20 11.5a7.5 7.5 0 0 1-8 7.5 9 9 0 0 1-4-.9L4 20l1.2-3.5A7.2 7.2 0 0 1 4 12c0-4 3.6-7 8-7s8 2.5 8 6.5z"/><Path {...comunes} d="M8 12h.1m3.9 0h.1m3.9 0h.1"/></>,
    estrella: <Path {...comunes} d="m12 3 2.7 5.5 6.1.9-4.4 4.3 1 6.1-5.4-2.9-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z"/>,
    version: <><Circle {...comunes} cx="12" cy="12" r="9"/><Path {...comunes} d="M12 8v8m-4-4h8"/></>,
    inicio: <><Path {...comunes} d="m3 10 9-7 9 7v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><Path {...comunes} d="M9 21v-8h6v8"/></>,
    historial: <><Rect {...comunes} x="5" y="4" width="14" height="17" rx="2"/><Path {...comunes} d="M9 2v4m6-4v4M8 10h8m-8 4h8m-8 4h5"/></>,
    perfil: <><Circle cx="12" cy="7" r="4" fill={color}/><Path d="M4 21a8 8 0 0 1 16 0z" fill={color}/></>,
    flecha: <Path {...comunes} d="m9 18 6-6-6-6"/>,
  }[nombre];
  return <Svg width={tamano} height={tamano} viewBox="0 0 24 24">{dibujo}</Svg>;
}
