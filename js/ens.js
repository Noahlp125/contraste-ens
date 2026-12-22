// Utilidades y medidas del ENS (RD 311/2022, Anexo II)
const $ = (i) => document.getElementById(i),
  esc = (s) =>
    String(s ?? '').replace(
      /[&<>"']/g,
      (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c],
    );
// Anexo II, RD 311/2022: código|nombre|dimensiones (K = categoría)|bajo/básica|medio/media|alto/alta. a = aplica, - = n.a.
const M = `org.1|Política de seguridad|K|a|a|a
org.2|Normativa de seguridad|K|a|a|a
org.3|Procedimientos de seguridad|K|a|a|a
org.4|Proceso de autorización|K|a|a|a
op.pl.1|Análisis de riesgos|K|a|R1|R2
op.pl.2|Arquitectura de seguridad|K|a|R1|R1 + R2 + R3
op.pl.3|Adquisición de nuevos componentes|K|a|a|a
op.pl.4|Dimensionamiento y gestión de la capacidad|D|a|R1|R1
op.pl.5|Componentes certificados|K|-|a|a
op.acc.1|Identificación|TA|a|R1|R1
op.acc.2|Requisitos de acceso|CITA|a|a|R1
op.acc.3|Segregación de funciones y tareas|CITA|-|a|R1
op.acc.4|Proceso de gestión de derechos de acceso|CITA|a|a|a
op.acc.5|Mecanismo de autenticación (usuarios externos)|CITA|[R1 o R2 o R3 o R4]|[R2 o R3 o R4] + R5|[R2 o R3 o R4] + R5
op.acc.6|Mecanismo de autenticación (usuarios de la organización)|CITA|[R1 o R2 o R3 o R4] + R8 + R9|[R1 o R2 o R3 o R4] + R5 + R8 + R9|[R1 o R2 o R3 o R4] + R5 + R6 + R7 + R8 + R9
op.exp.1|Inventario de activos|K|a|a|a
op.exp.2|Configuración de seguridad|K|a|a|a
op.exp.3|Gestión de la configuración de seguridad|K|a|R1|R1 + R2 + R3
op.exp.4|Mantenimiento y actualizaciones de seguridad|K|a|R1|R1 + R2
op.exp.5|Gestión de cambios|K|-|a|R1
op.exp.6|Protección frente a código dañino|K|a|R1 + R2|R1 + R2 + R3 + R4
op.exp.7|Gestión de incidentes|K|a|R1 + R2|R1 + R2 + R3
op.exp.8|Registro de la actividad|T|a|R1 + R2 + R3 + R4|R1 + R2 + R3 + R4 + R5
op.exp.9|Registro de la gestión de incidentes|K|a|a|a
op.exp.10|Protección de claves criptográficas|K|a|R1|R1
op.ext.1|Contratación y acuerdos de nivel de servicio|K|-|a|a
op.ext.2|Gestión diaria|K|-|a|a
op.ext.3|Protección de la cadena de suministro|K|-|-|a
op.ext.4|Interconexión de sistemas|K|-|a|R1
op.nub.1|Protección de servicios en la nube|K|a|R1|R1 + R2
op.cont.1|Análisis de impacto|D|-|a|a
op.cont.2|Plan de continuidad|D|-|-|a
op.cont.3|Pruebas periódicas|D|-|-|a
op.cont.4|Medios alternativos|D|-|-|a
op.mon.1|Detección de intrusión|K|a|R1|R1 + R2
op.mon.2|Sistema de métricas|K|a|R1 + R2|R1 + R2
op.mon.3|Vigilancia|K|a|R1 + R2|R1 + R2 + R3 + R4 + R5 + R6
mp.if.1|Áreas separadas y con control de acceso|K|a|a|a
mp.if.2|Identificación de las personas|K|a|a|a
mp.if.3|Acondicionamiento de los locales|K|a|a|a
mp.if.4|Energía eléctrica|D|a|R1|R1
mp.if.5|Protección frente a incendios|D|a|a|a
mp.if.6|Protección frente a inundaciones|D|-|a|a
mp.if.7|Registro de entrada y salida de equipamiento|K|a|a|a
mp.per.1|Caracterización del puesto de trabajo|K|-|a|a
mp.per.2|Deberes y obligaciones|K|a|R1|R1
mp.per.3|Concienciación|K|a|a|a
mp.per.4|Formación|K|a|a|a
mp.eq.1|Puesto de trabajo despejado|K|a|R1|R1
mp.eq.2|Bloqueo de puesto de trabajo|A|-|a|R1
mp.eq.3|Protección de dispositivos portátiles|K|a|a|R1 + R2
mp.eq.4|Otros dispositivos conectados a la red|C|a|R1|R1
mp.com.1|Perímetro seguro|K|a|a|a
mp.com.2|Protección de la confidencialidad|C|a|R1|R1 + R2 + R3
mp.com.3|Protección de la integridad y de la autenticidad|IA|a|R1 + R2|R1 + R2 + R3 + R4
mp.com.4|Separación de flujos de información en la red|K|-|[R1 o R2 o R3]|[R2 o R3] + R4
mp.si.1|Marcado de soportes|C|-|a|a
mp.si.2|Criptografía|CI|-|a|R1 + R2
mp.si.3|Custodia|K|a|a|a
mp.si.4|Transporte|K|a|a|a
mp.si.5|Borrado y destrucción|C|a|R1|R1
mp.sw.1|Desarrollo de aplicaciones|K|-|R1 + R2 + R3 + R4|R1 + R2 + R3 + R4
mp.sw.2|Aceptación y puesta en servicio|K|a|R1|R1
mp.info.1|Datos personales|K|a|a|a
mp.info.2|Calificación de la información|C|-|a|a
mp.info.3|Firma electrónica|IA|a|R1 + R2 + R3|R1 + R2 + R3 + R4
mp.info.4|Sellos de tiempo|T|-|-|a
mp.info.5|Limpieza de documentos|C|a|a|a
mp.info.6|Copias de seguridad|D|a|R1|R1 + R2
mp.s.1|Protección del correo electrónico|K|a|a|a
mp.s.2|Protección de servicios y aplicaciones web|K|[R1 o R2]|[R1 o R2]|R2 + R3
mp.s.3|Protección de la navegación web|K|a|a|R1
mp.s.4|Protección frente a denegación de servicio|D|-|a|R1`
  .split('\n')
  .map((r) => {
    const [c, n, d, ...l] = r.split('|');
    return { c, n, d, l };
  });
const DIM = [
  ['D', 'Disponibilidad', 'Sin ERP no se fabrica ni se sirven pedidos a los hospitales.'],
  ['A', 'Autenticidad', 'Los pedidos públicos deben venir de quien dicen venir.'],
  ['I', 'Integridad', 'Una medida cambiada estropea una serie completa.'],
  ['C', 'Confidencialidad', 'Planos de clientes, sin datos especialmente protegidos.'],
  ['T', 'Trazabilidad', 'Hay que saber quién cambió una orden de fabricación.'],
];
const NIV = ['No afecta', 'Bajo', 'Medio', 'Alto'],
  CATS = [null, 'BÁSICA', 'MEDIA', 'ALTA'],
  D0 = { D: 2, A: 2, I: 2, C: 1, T: 1 };
const cat = (d) => Math.max(...Object.values(d));
const req = (m, d) => {
  const k = m.d === 'K' ? cat(d) : Math.max(...[...m.d].map((x) => d[x]));
  return k ? m.l[k - 1] : '-';
};
const rtx = (r) => (r === '-' ? 'No exigida' : r === 'a' ? 'Aplica' : 'Aplica + ' + r);
const med = (c) => M.find((m) => m.c === c);
