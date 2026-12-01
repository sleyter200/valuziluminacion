const modelosPorImagen = {
  'colgante': ['Colgante negro de metal', 'Pantalla metálica'],
  'colgante-dorado': ['Colgante cónico dorado', 'Metal dorado cepillado'],
  'colgante-globo': ['Colgante globo de vidrio ahumado', 'Pantalla de vidrio ahumado · Base E27'],
  'colgante-lineal': ['Colgante lineal LED negro', 'Luminaria suspendida'],
  'colgante-tela': ['Colgante de tela tipo tambor', 'Pantalla de tela · Base E27'],
  'escritorio': ['Lámpara de escritorio articulada', 'Brazo articulado · Base E27'],
  'lampara-pie': ['Lámpara de pie trípode de madera', 'Pantalla de tela · Base E27'],
  'plafon': ['Plafón LED redondo', 'Montaje sobrepuesto'],
  'aplique': ['Aplique LED negro bidireccional', 'Luz hacia arriba y abajo'],
  'aplique-blanco': ['Aplique LED blanco bidireccional', 'Luz hacia arriba y abajo'],
  'aplique-globo': ['Aplique dorado con globo opal', 'Pantalla de vidrio opal · Base E27'],
  'luz-cuadro': ['Luz LED para cuadros', 'Iluminación de pared para arte'],
  'luz-espejo': ['Aplique LED para espejo', 'Iluminación para tocador'],
  'downlight': ['Downlight LED sobrepuesto', 'Montaje sobrepuesto'],
  'panel': ['Panel LED redondo empotrable', 'Difusor redondo'],
  'panel-cuadrado': ['Panel LED cuadrado empotrable', 'Difusor cuadrado'],
  'spot-empotrado': ['Ojo de buey LED orientable', 'Montaje empotrado'],
  'spot-riel-10': ['Spot LED de riel negro', 'Cabezal orientable'],
  'foco': ['Foco LED E27', 'Bombillo de rosca estándar'],
  'foco-potente': ['Foco LED E27 de alta potencia', 'Bombillo de rosca E27'],
  'gu10': ['Foco dicroico LED GU10', 'Base GU10'],
  'filamento': ['Foco vintage de filamento E27', 'Filamento decorativo'],
  'vela': ['Foco vela LED E14', 'Bombillo de forma alargada'],
  'tubo': ['Tubo LED T8', 'Formato lineal · Base G13'],
  'reflector': ['Reflector LED exterior', 'Soporte orientable'],
  'reflector-sensor': ['Reflector LED con sensor', 'Encendido por movimiento'],
  'estaca': ['Spot LED de jardín con estaca', 'Montaje con estaca'],
  'baliza': ['Baliza LED para senderos', 'Montaje sobre el piso'],
  'empotrable-piso': ['Luz LED empotrable de piso', 'Para senderos y fachadas'],
  'oval-exterior': ['Luminaria oval exterior con rejilla', 'Montaje de pared · Base E27'],
  'reflector-solar': ['Reflector solar LED', 'Alimentación con panel solar'],
  'solar-pared': ['Aplique solar de pared', 'Para accesos y jardines'],
  'estaca-solar': ['Estaca solar LED de jardín', 'Montaje con estaca'],
  'farol-solar': ['Farol solar portátil', 'Para sobremesa o suspendido'],
  'vial-solar': ['Luminaria solar de brazo', 'Montaje en brazo'],
  'emergencia-doble': ['Luminaria de emergencia de doble faro', 'Cabezales orientables'],
  'emergencia-lineal': ['Barra LED de emergencia recargable', 'Iluminación auxiliar lineal'],
  'foco-respaldo': ['Foco LED de emergencia E27', 'Respaldo con batería'],
  'linterna': ['Linterna LED recargable con base', 'Iluminación auxiliar portátil'],
  'salida': ['Señal LED de salida con respaldo', 'Señalización luminosa'],
  'arbol': ['Árbol luminoso decorativo LED', 'Decoración de interior'],
  'tira': ['Tira LED para interior', 'Cinta flexible para luz ambiental'],
  'tira-cob': ['Tira LED COB', 'Línea de luz continua'],
  'neon': ['Manguera LED neón flexible', 'Difusor flexible'],
  'guirnalda': ['Guirnalda de globos LED', 'Globos colgantes'],
  'microguirnalda': ['Microguirnalda LED cálida', 'Hilo de luces'],
  'panel-oficina': ['Panel LED de oficina 60 × 60 cm', 'Luminaria de techo para oficinas'],
  'regleta': ['Regleta LED lineal', 'Montaje sobrepuesto'],
  'hermetica': ['Luminaria LED hermética', 'Carcasa hermética'],
  'campana': ['Campana LED industrial', 'Montaje suspendido'],
  'banador': ['Bañador LED de fachada', 'Proyección lineal'],
  'boquilla': ['Boquilla cerámica E27', 'Portalámparas de cerámica'],
  'fuente': ['Fuente LED', 'Fuentes de alimentación de corriente continua'],
  'sensor': ['Sensor de movimiento de techo', 'Detección infrarroja pasiva'],
  'riel-solo': ['Riel monofásico negro', 'Riel para spots compatibles'],
  'perfil-angular': ['Perfil angular de aluminio 45°', 'Aluminio natural · Montaje angular'],
  'perfil-angular-negro': ['Perfil angular negro 45°', 'Acabado negro · Montaje angular'],
  'perfil-colgante': ['Perfil suspendido de aluminio', 'Montaje suspendido'],
  'perfil-curvo': ['Perfil de aluminio con difusor opal', 'Versiones curva y profunda'],
  'perfil-empotrado-negro': ['Perfil empotrable negro con aletas', 'Acabado negro · Montaje empotrado'],
  'perfil-empotrado-plata': ['Perfil empotrable de aluminio con aletas', 'Versiones estándar y ancha'],
  'perfil-gypsum': ['Perfil sin marco para gypsum', 'Montaje sin marco'],
  'perfil-slim-blanco': ['Perfil sobrepuesto blanco', 'Acabado blanco'],
  'perfil-slim-negro': ['Perfil sobrepuesto negro', 'Acabado negro'],
  'perfil-slim-plata': ['Perfil sobrepuesto slim de aluminio', 'Aluminio natural'],
  'floral-forma-cascada': ['Árbol floral fucsia en cascada', 'Fucsia · Copa en cascada'],
  'floral-forma-columnar': ['Árbol floral rosado columnar', 'Rosado · Copa estrecha'],
  'floral-forma-doble-copa': ['Árbol floral bicolor de doble copa', 'Blanco y rosado'],
  'floral-forma-escalonada': ['Árbol floral marfil de copa escalonada', 'Marfil · Copa en niveles'],
  'floral-forma-inclinada': ['Árbol floral durazno de copa inclinada', 'Durazno · Copa asimétrica'],
  'floral-forma-multitronco': ['Árbol floral lavanda multitronco', 'Lavanda · Ramas en abanico'],
  'floral-forma-redonda': ['Árbol floral blanco de copa redonda', 'Blanco · Copa simétrica'],
};

const imagenesDelMismoModelo = {
  'reflector-grande': 'reflector',
  'spot-riel-20': 'spot-riel-10',
  'tira-fria': 'tira',
};

const variantesPorModelo = new Map();
for (const producto of catalogo) {
  if (producto.esVarianteAgrupada) continue;
  const clave = producto.origen ? producto.id : (imagenesDelMismoModelo[producto.imagen] ?? producto.imagen);
  const variantes = variantesPorModelo.get(clave) ?? [];
  variantes.push(producto);
  variantesPorModelo.set(clave, variantes);
}

const ordenVariantes = new Intl.Collator('es', { numeric: true });
const modelosCatalogo = Array.from(variantesPorModelo, ([clave, variantes]) => {
  const principal = variantes[0];
  if (variantes.length === 1) return principal;
  const [nombre, resumen] = modelosPorImagen[clave];
  const opciones = [...variantes].sort((a, b) => ordenVariantes.compare(a.nombre, b.nombre));
  const referenciaReciente = Math.max(0, ...variantes.filter(variante => variante.esNovedad)
    .map(variante => Number(variante.id.slice(3))));
  return { ...principal, nombre, resumen, opciones, referenciaReciente };
});
