const catalogo = [
  {
    id: 'VL-101', categoria: 'Lámparas', nombre: 'Colgante negro de metal', precio: 28,
    imagen: 'colgante', resumen: 'Acabado mate · Base E27',
    descripcion: 'Una pantalla amplia que dirige la luz hacia abajo. Úsala como punto focal sobre una mesa de comedor, una isla o una barra.',
    ficha: [['Tipo', 'Colgante para interior'], ['Base', 'E27'], ['Acabado', 'Negro mate']]
  },
  {
    id: 'VL-102', categoria: 'Paneles y spots', nombre: 'Panel LED redondo 18 W', precio: 5.60,
    imagen: 'panel', resumen: 'Empotrable · Luz fría 6500 K',
    descripcion: 'Panel de perfil delgado para empotrar en el techo. La versión blanca sirve para cocinas y áreas de trabajo, y la amarilla queda bien en salas o dormitorios.',
    ficha: [['Potencia', '18 W'], ['Temperatura de color', '6500 K'], ['Montaje', 'Empotrado']]
  },
  {
    id: 'VL-103', categoria: 'Exterior', nombre: 'Reflector LED exterior 50 W', precio: 8.10,
    imagen: 'reflector', resumen: '50 W · Luz blanca',
    descripcion: 'Reflector orientable para iluminar entradas, patios o accesos. El soporte permite dirigir el haz hacia la zona que interesa.',
    ficha: [['Potencia', '50 W'], ['Tono', 'Blanco'], ['Montaje', 'Soporte orientable']]
  },
  {
    id: 'VL-104', categoria: 'Focos', nombre: 'Foco LED E27 9 W', precio: 2.25,
    imagen: 'foco', resumen: 'Rosca E27 · Luz cálida',
    descripcion: 'Bombillo LED de uso cotidiano para luminarias compatibles con rosca E27. Puedes consultar el tono de luz que mejor se adapte a tu espacio.',
    ficha: [['Potencia', '9 W'], ['Base', 'E27'], ['Tono', 'Cálido']]
  },
  {
    id: 'VL-105', categoria: 'Exterior', nombre: 'Aplique LED bidireccional', precio: 31.50,
    imagen: 'aplique', resumen: 'Luz hacia arriba y abajo · 3000 K',
    descripcion: 'Aplique negro que proyecta luz en dos direcciones. Permite marcar accesos y resaltar texturas de muros o fachadas.',
    ficha: [['Temperatura de color', '3000 K'], ['Distribución', 'Superior e inferior'], ['Acabado', 'Negro']]
  },
  {
    id: 'VL-106', categoria: 'Emergencia', nombre: 'Lámpara LED de emergencia', precio: 23,
    imagen: 'emergencia', resumen: 'Dos cabezales · Batería recargable',
    descripcion: 'Luminaria con batería de respaldo para disponer de luz auxiliar durante un corte eléctrico. Consulta la autonomía y el montaje del modelo disponible.',
    ficha: [['Tipo', 'Luminaria de respaldo'], ['Alimentación de respaldo', 'Batería recargable'], ['Cabezales', 'Dos']]
  },
  {
    id: 'VL-107', categoria: 'Decoración LED', nombre: 'Tira LED cálida de 5 m', precio: 13.30,
    imagen: 'tira', resumen: 'Rollo de 5 m · Uso interior',
    descripcion: 'Tira flexible para iluminar detalles como muebles, repisas y nichos. Consulta la fuente compatible y si viene incluida.',
    ficha: [['Longitud', '5 m'], ['Tono', 'Cálido'], ['Uso', 'Interior']]
  },
  {
    id: 'VL-108', categoria: 'Paneles y spots', nombre: 'Spot orientable GU10', precio: 9.75,
    imagen: 'spot', resumen: 'Base GU10 · Acabado negro',
    descripcion: 'Spot orientable para destacar cuadros, vitrinas o superficies de trabajo. La base GU10 permite elegir una bombilla compatible.',
    ficha: [['Base', 'GU10'], ['Dirección', 'Orientable'], ['Acabado', 'Negro']]
  },
  {
    id: 'VL-109', categoria: 'Decoración LED', nombre: 'Árbol decorativo LED', precio: 24.90,
    imagen: 'arbol', resumen: 'Luz cálida · Decoración de interior',
    descripcion: 'Árbol luminoso de sobremesa con luces cálidas en las ramas. Úsalo como luz ambiental en recibidores, estantes o vitrinas.',
    ficha: [['Tipo', 'Decoración de sobremesa'], ['Tono', 'Cálido'], ['Uso', 'Interior']]
  }
];

const tonosCatalogo = {
  3000: 'Luz cálida',
  4000: 'Luz neutra',
  6500: 'Luz fría',
  RGB: 'Multicolor',
};

const familiasCatalogo = {
  colgante: ['Lámparas', 'La luz suspendida ayuda a definir zonas como una barra, una isla o una mesa de comedor.'],
  apoyo: ['Lámparas', 'Una lámpara auxiliar para sumar luz a un rincón, una zona de lectura o una superficie de trabajo.'],
  plafon: ['Lámparas', 'Montaje cerca del techo para iluminar pasillos, dormitorios o zonas con poca altura disponible.'],
  aplique: ['Apliques', 'Luminaria de pared para dar luz de apoyo y realzar el acabado del muro.'],
  panel: ['Paneles y spots', 'Su difusor reparte la luz en techos de viviendas, pasillos o espacios de trabajo.'],
  spot: ['Paneles y spots', 'Un punto de luz para resaltar objetos, muebles o zonas concretas del espacio.'],
  foco: ['Focos', 'Bombilla para luminarias compatibles. Revisa el tipo de base y el tono de luz antes de elegir.'],
  tubo: ['Focos', 'Formato lineal para cocinas, oficinas y zonas de trabajo. Consulta la compatibilidad con tu luminaria.'],
  exterior: ['Exterior', 'Iluminación para resaltar jardines, fachadas, senderos o accesos. Confirma el montaje y la protección del modelo.'],
  solar: ['Solar', 'Se recarga con luz solar. La duración depende de la exposición del panel y del modo de uso.'],
  respaldo: ['Emergencia', 'Iluminación auxiliar para cortes de energía. Consulta la autonomía y las opciones de montaje.'],
  salida: ['Emergencia', 'Pieza para identificar rutas de salida. Confirma la señalización y la autonomía requeridas para tu proyecto.'],
  decoracion: ['Decoración LED', 'Luz decorativa para acentuar muebles, vitrinas y rincones. Consulta los accesorios y la fuente incluidos.'],
  lineal: ['Comercial e industrial', 'Distribución lineal para iluminar superficies de trabajo, zonas de circulación o áreas comerciales.'],
  industrial: ['Comercial e industrial', 'Luminaria para proyectos de mayor escala. Consulta el montaje, la altura y la potencia apropiada para tu espacio.'],
  accesorio: ['Accesorios', 'Complemento de instalación o control. Confirma su compatibilidad con el resto del equipo antes de comprar.'],
  perfilLed: ['Perfiles para cintas LED', 'Canal de aluminio para instalar cintas LED en muebles, paredes o techos, según el montaje. Confirma el ancho de cinta compatible y los accesorios incluidos.'],
  arbol: ['Árboles decorativos', 'Árbol floral artificial de piso, con ramas amplias y tronco de aspecto natural. La imagen muestra cómo queda instalado en un ambiente interior.'],
};

const adicionales = {
  colgante: [
    [110, 'Colgante cónico dorado', 36.90, 'colgante-dorado', null, { Base: 'E27', Acabado: 'Dorado cepillado' }],
    [111, 'Colgante globo de vidrio ahumado', 42.90, 'colgante-globo', null, { Base: 'E27', Pantalla: 'Vidrio ahumado' }],
    [112, 'Colgante lineal LED negro 24 W', 68.00, 'colgante-lineal', 3000, { Potencia: '24 W', Montaje: 'Suspendido' }],
    [113, 'Colgante de tela tipo tambor', 39.90, 'colgante-tela', null, { Base: 'E27', Pantalla: 'Tela beige' }],
    [114, 'Colgante negro compacto E27', 22.50, 'colgante', null, { Base: 'E27', Pantalla: 'Domo metálico', Acabado: 'Negro' }],
    [115, 'Colgante lineal LED negro 36 W', 89.90, 'colgante-lineal', 4000, { Potencia: '36 W', Montaje: 'Suspendido' }],
  ],
  apoyo: [
    [116, 'Lámpara de pie trípode de madera', 74.90, 'lampara-pie', null, { Base: 'E27', Pantalla: 'Tela beige' }],
    [117, 'Lámpara de escritorio articulada', 24.90, 'escritorio', null, { Base: 'E27', Brazo: 'Articulado' }],
  ],
  plafon: [
    [118, 'Plafón LED redondo 18 W', 14.50, 'plafon', 4000, { Potencia: '18 W', Montaje: 'Sobrepuesto' }],
    [119, 'Plafón LED redondo 24 W', 19.90, 'plafon', 3000, { Potencia: '24 W', Montaje: 'Sobrepuesto' }],
  ],
  aplique: [
    [120, 'Aplique dorado con globo opal', 32.90, 'aplique-globo', null, { Base: 'E27', Difusor: 'Vidrio opal' }],
    [121, 'Aplique LED blanco bidireccional 6 W', 21.90, 'aplique-blanco', 3000, { Potencia: '6 W', Distribución: 'Superior e inferior' }],
    [122, 'Aplique LED negro bidireccional 12 W', 34.90, 'aplique', 3000, { Potencia: '12 W', Distribución: 'Superior e inferior' }],
    [123, 'Farol exterior de pared E27', 24.50, 'farol-pared', null, { Base: 'E27', Acabado: 'Negro' }],
    [124, 'Luz LED para cuadros 8 W', 27.90, 'luz-cuadro', 3000, { Potencia: '8 W', Montaje: 'Pared' }],
    [125, 'Aplique LED para espejo 12 W', 24.90, 'luz-espejo', 4000, { Potencia: '12 W', Montaje: 'Pared' }],
    [126, 'Aplique LED para espejo 18 W', 34.90, 'luz-espejo', 6500, { Potencia: '18 W', Montaje: 'Pared' }],
  ],
  panel: [
    [127, 'Panel LED redondo empotrable 3 W', 1.50, 'panel', 3000, { Potencia: '3 W', Montaje: 'Empotrado' }],
    [128, 'Panel LED redondo empotrable 6 W', 2.60, 'panel', 6500, { Potencia: '6 W', Montaje: 'Empotrado' }],
    [129, 'Panel LED redondo empotrable 12 W', 3.75, 'panel', 4000, { Potencia: '12 W', Montaje: 'Empotrado' }],
    [130, 'Panel LED redondo empotrable 24 W', 7.50, 'panel', 6500, { Potencia: '24 W', Montaje: 'Empotrado' }],
    [131, 'Panel LED cuadrado empotrable 6 W', 2.40, 'panel-cuadrado', 3000, { Potencia: '6 W', Montaje: 'Empotrado' }],
    [132, 'Panel LED cuadrado empotrable 12 W', 3.50, 'panel-cuadrado', 6500, { Potencia: '12 W', Montaje: 'Empotrado' }],
    [133, 'Panel LED cuadrado empotrable 18 W', 5.75, 'panel-cuadrado', 4000, { Potencia: '18 W', Montaje: 'Empotrado' }],
    [134, 'Panel LED cuadrado empotrable 24 W', 8.20, 'panel-cuadrado', 3000, { Potencia: '24 W', Montaje: 'Empotrado' }],
    [135, 'Downlight LED sobrepuesto 12 W', 7.20, 'downlight', 3000, { Potencia: '12 W', Montaje: 'Sobrepuesto' }, 'ojo de buey'],
    [136, 'Downlight LED sobrepuesto 18 W', 9.50, 'downlight', 4000, { Potencia: '18 W', Montaje: 'Sobrepuesto' }, 'ojo de buey'],
  ],
  spot: [
    [137, 'Ojo de buey LED orientable 5 W', 5.20, 'spot-empotrado', 3000, { Potencia: '5 W', Montaje: 'Empotrado' }, 'downlight'],
    [138, 'Ojo de buey LED orientable 7 W', 6.80, 'spot-empotrado', 4000, { Potencia: '7 W', Montaje: 'Empotrado' }, 'downlight'],
    [139, 'Spot LED de riel negro 10 W', 13.90, 'spot-riel-10', 3000, { Potencia: '10 W', Montaje: 'Riel' }],
    [140, 'Spot LED de riel negro 20 W', 22.90, 'spot-riel-20', 4000, { Potencia: '20 W', Montaje: 'Riel' }],
    [141, 'Kit de riel negro con 3 spots GU10', 34.90, 'riel', null, { Base: 'GU10', Cabezales: '3' }],
  ],
  foco: [
    [142, 'Foco LED E27 7 W', 1.80, 'foco', 6500, { Potencia: '7 W', Base: 'E27' }, 'bombillo a60'],
    [143, 'Foco LED E27 12 W', 2.70, 'foco', 4000, { Potencia: '12 W', Base: 'E27' }, 'bombillo a60'],
    [144, 'Foco LED E27 15 W', 3.40, 'foco', 6500, { Potencia: '15 W', Base: 'E27' }, 'bombillo a60'],
    [145, 'Foco LED E27 18 W', 4.50, 'foco', 3000, { Potencia: '18 W', Base: 'E27' }, 'bombillo a60'],
    [146, 'Foco LED E27 alta potencia 30 W', 6.40, 'foco-potente', 6500, { Potencia: '30 W', Base: 'E27' }],
    [147, 'Foco vintage de filamento E27 4 W', 4.90, 'filamento', 3000, { Potencia: '4 W', Base: 'E27' }, 'edison'],
    [148, 'Foco vintage de filamento E27 6 W', 5.80, 'filamento', 3000, { Potencia: '6 W', Base: 'E27' }, 'edison'],
    [149, 'Foco vela LED E14 5 W', 2.90, 'vela', 3000, { Potencia: '5 W', Base: 'E14' }],
    [150, 'Foco dicroico LED GU10 5 W', 2.50, 'gu10', 3000, { Potencia: '5 W', Base: 'GU10' }, 'par16'],
    [151, 'Foco dicroico LED GU10 7 W', 3.30, 'gu10', 6500, { Potencia: '7 W', Base: 'GU10' }, 'par16'],
  ],
  tubo: [
    [152, 'Tubo LED T8 60 cm', 4.60, 'tubo', 4000, { Longitud: '60 cm', Base: 'G13' }],
    [153, 'Tubo LED T8 120 cm', 6.90, 'tubo', 6500, { Longitud: '120 cm', Base: 'G13' }],
  ],
  exterior: [
    [154, 'Reflector LED exterior 10 W', 4.40, 'reflector', 6500, { Potencia: '10 W', Montaje: 'Soporte orientable' }, 'proyector exterior'],
    [155, 'Reflector LED exterior 30 W', 9.50, 'reflector', 6500, { Potencia: '30 W', Montaje: 'Soporte orientable' }, 'proyector exterior'],
    [156, 'Reflector LED exterior 100 W', 21.90, 'reflector-grande', 6500, { Potencia: '100 W', Montaje: 'Soporte orientable' }],
    [157, 'Reflector LED exterior 200 W', 42.90, 'reflector-grande', 6500, { Potencia: '200 W', Montaje: 'Soporte orientable' }],
    [158, 'Reflector LED 20 W con sensor', 18.90, 'reflector-sensor', 6500, { Potencia: '20 W', Encendido: 'Sensor de movimiento' }, 'pir'],
    [159, 'Spot LED de jardín con estaca', 17.90, 'estaca', 3000, { Montaje: 'Estaca', Uso: 'Jardín' }],
    [160, 'Baliza LED para senderos', 28.90, 'baliza', 3000, { Montaje: 'Sobre el piso', Uso: 'Senderos' }],
    [161, 'Luz LED empotrable de piso', 24.50, 'empotrable-piso', 3000, { Montaje: 'Empotrado en piso', Uso: 'Senderos y fachadas' }],
    [162, 'Luminaria oval exterior con rejilla', 16.90, 'oval-exterior', null, { Base: 'E27', Montaje: 'Pared' }],
  ],
  solar: [
    [163, 'Reflector solar LED 30 W', 39.90, 'reflector-solar', 6500, { 'Potencia nominal': '30 W', Alimentación: 'Panel solar' }],
    [164, 'Reflector solar LED 60 W', 59.90, 'reflector-solar', 6500, { 'Potencia nominal': '60 W', Alimentación: 'Panel solar' }],
    [165, 'Aplique solar con sensor', 23.90, 'solar-pared', 6500, { Alimentación: 'Solar', Encendido: 'Sensor de movimiento' }, 'pir'],
    [166, 'Lámpara solar tipo estaca', 7.90, 'estaca-solar', 3000, { Montaje: 'Estaca', Uso: 'Jardín' }],
    [167, 'Set de 4 estacas solares LED', 24.90, 'estaca-solar', 3000, { Contenido: '4 estacas', Uso: 'Jardín' }],
    [168, 'Farol solar portátil', 19.90, 'farol-solar', 3000, { Alimentación: 'Solar', Montaje: 'Sobremesa o suspendido' }],
    [169, 'Luminaria solar de brazo', 89.90, 'vial-solar', 6500, { Alimentación: 'Solar', Montaje: 'Brazo' }],
    [170, 'Aplique solar cálido para jardín', 19.90, 'solar-pared', 3000, { Alimentación: 'Solar', Montaje: 'Pared' }],
  ],
  respaldo: [
    [171, 'Barra LED de emergencia recargable', 15.90, 'emergencia-lineal', 6500, { Formato: 'Barra', Alimentación: 'Batería recargable' }],
    [172, 'Lámpara de emergencia de 48 LED', 22.90, 'emergencia-lineal', 6500, { Formato: 'Barra', LEDs: '48' }],
    [173, 'Luminaria de emergencia de doble faro', 34.90, 'emergencia-doble', 6500, { Cabezales: '2 orientables', Montaje: 'Pared' }],
    [174, 'Foco LED de emergencia E27 12 W', 5.50, 'foco-respaldo', 6500, { Potencia: '12 W', Base: 'E27', Respaldo: 'Batería' }],
    [175, 'Linterna LED recargable con base', 21.90, 'linterna', null, { Alimentación: 'Batería recargable', Formato: 'Portátil' }],
  ],
  salida: [
    [176, 'Señal LED de salida con respaldo', 29.90, 'salida', null, { Tipo: 'Señal luminosa', Respaldo: 'Batería recargable' }],
  ],
  decoracion: [
    [177, 'Tira LED fría de 5 m', 13.30, 'tira-fria', 6500, { Longitud: '5 m', Uso: 'Interior' }],
    [178, 'Tira LED RGB 5 m con control', 18.90, 'tira-rgb', 'RGB', { Longitud: '5 m', Control: 'Mando remoto' }],
    [179, 'Tira LED COB cálida 5 m', 22.90, 'tira-cob', 3000, { Longitud: '5 m', Efecto: 'Línea de luz continua' }],
    [180, 'Manguera LED neón flexible 5 m', 29.90, 'neon', 3000, { Longitud: '5 m', Difusor: 'Flexible' }],
    [181, 'Guirnalda de globos LED 10 m', 39.90, 'guirnalda', 3000, { Longitud: '10 m', Formato: 'Globos colgantes' }],
    [182, 'Microguirnalda LED cálida 5 m', 7.90, 'microguirnalda', 3000, { Longitud: '5 m', Formato: 'Hilo de luces' }],
    [183, 'Árbol luminoso decorativo 60 cm', 36.90, 'arbol', 3000, { Altura: '60 cm', Uso: 'Interior' }],
  ],
  lineal: [
    [184, 'Panel LED 60 × 60 cm 40 W', 22.90, 'panel-oficina', 6500, { Potencia: '40 W', Medidas: '60 × 60 cm' }, 'oficina 60x60'],
    [185, 'Panel LED 60 × 60 cm 48 W', 32.90, 'panel-oficina', 4000, { Potencia: '48 W', Medidas: '60 × 60 cm' }, 'oficina 60x60'],
    [186, 'Regleta LED lineal 18 W', 14.90, 'regleta', 6500, { Potencia: '18 W', Montaje: 'Sobrepuesto' }],
    [187, 'Regleta LED lineal 36 W', 22.90, 'regleta', 4000, { Potencia: '36 W', Montaje: 'Sobrepuesto' }],
    [188, 'Luminaria LED hermética 36 W', 35.90, 'hermetica', 6500, { Potencia: '36 W', Carcasa: 'Hermética' }],
  ],
  industrial: [
    [189, 'Campana LED industrial 100 W', 64.90, 'campana', 6500, { Potencia: '100 W', Montaje: 'Suspendido' }, 'high bay ufo bodega'],
    [190, 'Campana LED industrial 150 W', 82.90, 'campana', 6500, { Potencia: '150 W', Montaje: 'Suspendido' }, 'high bay ufo bodega'],
    [191, 'Campana LED industrial 200 W', 109.90, 'campana', 6500, { Potencia: '200 W', Montaje: 'Suspendido' }, 'high bay ufo bodega'],
    [192, 'Bañador LED de fachada 24 W', 46.90, 'banador', 3000, { Potencia: '24 W', Tipo: 'Proyección lineal' }, 'wall washer'],
  ],
  accesorio: [
    [193, 'Fuente LED 12 V 36 W', 9.90, 'fuente', null, { Salida: '12 V CC', Potencia: '36 W' }, 'transformador driver'],
    [194, 'Fuente LED 12 V 60 W', 14.90, 'fuente', null, { Salida: '12 V CC', Potencia: '60 W' }, 'transformador driver'],
    [195, 'Fuente LED 24 V 100 W', 26.90, 'fuente', null, { Salida: '24 V CC', Potencia: '100 W' }, 'transformador driver'],
    [198, 'Boquilla cerámica E27', 1.60, 'boquilla', null, { Base: 'E27', Material: 'Cerámica' }, 'portalámparas socket'],
    [199, 'Sensor de movimiento de techo', 12.90, 'sensor', null, { Detección: 'Infrarroja pasiva', Montaje: 'Techo' }, 'pir presencia'],
    [200, 'Riel monofásico negro de 1 m', 11.90, 'riel-solo', null, { Longitud: '1 m', Sistema: 'Monofásico' }, 'carril carrillera'],
  ],
  perfilLed: [
    [196, 'Perfil de aluminio LED sobrepuesto 2 m', 10.90, 'perfil', null, { Longitud: '2 m', Montaje: 'Sobrepuesto', Acabado: 'Aluminio natural' }],
    [197, 'Perfil de aluminio LED angular 2 m', 12.90, 'perfil-angular', null, { Longitud: '2 m', Montaje: 'Angular', Acabado: 'Aluminio natural' }],
    [201, 'Perfil sobrepuesto slim de aluminio 1 m', 6.90, 'perfil-slim-plata', null, { Longitud: '1 m', Montaje: 'Sobrepuesto', Acabado: 'Aluminio natural', 'Ancho de cinta de referencia': 'Hasta 8 mm' }],
    [202, 'Perfil sobrepuesto slim de aluminio 2 m', 11.50, 'perfil-slim-plata', null, { Longitud: '2 m', Montaje: 'Sobrepuesto', Acabado: 'Aluminio natural', 'Ancho de cinta de referencia': 'Hasta 8 mm' }],
    [203, 'Perfil sobrepuesto negro 1 m', 8.90, 'perfil-slim-negro', null, { Longitud: '1 m', Montaje: 'Sobrepuesto', Acabado: 'Negro', 'Ancho de cinta de referencia': 'Hasta 10 mm' }],
    [204, 'Perfil sobrepuesto negro 2 m', 14.90, 'perfil-slim-negro', null, { Longitud: '2 m', Montaje: 'Sobrepuesto', Acabado: 'Negro', 'Ancho de cinta de referencia': 'Hasta 10 mm' }],
    [205, 'Perfil sobrepuesto blanco 2 m', 13.90, 'perfil-slim-blanco', null, { Longitud: '2 m', Montaje: 'Sobrepuesto', Acabado: 'Blanco', 'Ancho de cinta de referencia': 'Hasta 10 mm' }],
    [206, 'Perfil empotrable de aluminio con aletas 2 m', 15.90, 'perfil-empotrado-plata', null, { Longitud: '2 m', Montaje: 'Empotrado', Acabado: 'Aluminio natural', 'Ancho de cinta de referencia': 'Hasta 12 mm' }],
    [207, 'Perfil empotrable negro con aletas 2 m', 17.90, 'perfil-empotrado-negro', null, { Longitud: '2 m', Montaje: 'Empotrado', Acabado: 'Negro', 'Ancho de cinta de referencia': 'Hasta 12 mm' }],
    [208, 'Perfil empotrable ancho 3 m', 26.90, 'perfil-empotrado-plata', null, { Longitud: '3 m', Montaje: 'Empotrado', Acabado: 'Aluminio natural', 'Ancho de cinta de referencia': 'Hasta 16 mm' }],
    [209, 'Perfil angular de aluminio 45° de 1 m', 7.90, 'perfil-angular', null, { Longitud: '1 m', Montaje: 'Angular', Acabado: 'Aluminio natural', Ángulo: '45°' }, 'esquinero 45 grados'],
    [210, 'Perfil angular negro 45° de 2 m', 15.90, 'perfil-angular-negro', null, { Longitud: '2 m', Montaje: 'Angular', Acabado: 'Negro', Ángulo: '45°' }, 'esquinero 45 grados'],
    [211, 'Perfil sin marco para gypsum 2 m', 21.90, 'perfil-gypsum', null, { Longitud: '2 m', Montaje: 'Sin marco para gypsum', Acabado: 'Aluminio natural', 'Ancho de cinta de referencia': 'Hasta 12 mm' }, 'trimless yeso pladur drywall empotrado'],
    [212, 'Perfil suspendido de aluminio 2 m', 29.90, 'perfil-colgante', null, { Longitud: '2 m', Montaje: 'Suspendido', Acabado: 'Aluminio natural', 'Ancho de cinta de referencia': 'Hasta 16 mm' }, 'colgante'],
    [213, 'Perfil de aluminio con difusor curvo 2 m', 18.90, 'perfil-curvo', null, { Longitud: '2 m', Montaje: 'Sobrepuesto', Difusor: 'Curvo opal', 'Ancho de cinta de referencia': 'Hasta 12 mm' }],
    [214, 'Perfil profundo con difusor opal 2 m', 19.90, 'perfil-curvo', null, { Longitud: '2 m', Montaje: 'Sobrepuesto', Difusor: 'Opal', 'Ancho de cinta de referencia': 'Hasta 16 mm' }],
  ],
  arbol: [
    [217, 'Árbol floral blanco de copa redonda 150 cm', 119.90, 'floral-forma-redonda', null, { Altura: '150 cm', Color: 'Blanco', Forma: 'Copa redonda', Ambiente: 'Hogar', Formato: 'De piso' }, 'esférico topiario comedor'],
    [218, 'Árbol floral rosado columnar 150 cm', 119.90, 'floral-forma-columnar', null, { Altura: '150 cm', Color: 'Rosado', Forma: 'Columnar', Ambiente: 'Hogar', Formato: 'De piso' }, 'estrecho esbelto vertical pasillo'],
    [219, 'Árbol floral marfil de copa escalonada 160 cm', 139.90, 'floral-forma-escalonada', null, { Altura: '160 cm', Color: 'Marfil', Forma: 'Copa escalonada', Ambiente: 'Hogar', Formato: 'De piso' }, 'crema nubes capas sala'],
    [220, 'Árbol floral lavanda multitronco 180 cm', 169.90, 'floral-forma-multitronco', null, { Altura: '180 cm', Color: 'Lavanda', Forma: 'Multitronco', Ambiente: 'Eventos', Formato: 'De piso' }, 'lila morado ramas en abanico recepción boda'],
    [221, 'Árbol floral durazno de copa inclinada 180 cm', 164.90, 'floral-forma-inclinada', null, { Altura: '180 cm', Color: 'Durazno', Forma: 'Copa inclinada', Ambiente: 'Hogar', Formato: 'De piso' }, 'melocotón coral asimétrico diagonal comedor'],
    [222, 'Árbol floral fucsia en cascada 200 cm', 199.90, 'floral-forma-cascada', null, { Altura: '200 cm', Color: 'Fucsia', Forma: 'Cascada', Ambiente: 'Eventos', Formato: 'De piso' }, 'magenta rosado intenso llorón ramas caídas recepción boda'],
    [223, 'Árbol floral bicolor de doble copa 210 cm', 219.90, 'floral-forma-doble-copa', null, { Altura: '210 cm', Color: 'Blanco y rosado', Forma: 'Doble copa', Ambiente: 'Eventos', Formato: 'De piso' }, 'mixto bicolor bifurcado recepción boda'],
    [224, 'Árbol floral blanco de copa paraguas 240 cm', 279.90, 'floral-forma-paraguas', null, { Altura: '240 cm', Color: 'Blanco', Forma: 'Copa paraguas', Ambiente: 'Eventos', Formato: 'De piso' }, 'grande copa amplia horizontal recepción boda'],
    [225, 'Árbol floral rosado en arco lateral 240 cm', 279.90, 'floral-forma-arco', null, { Altura: '240 cm', Color: 'Rosado', Forma: 'Arco lateral', Ambiente: 'Eventos', Formato: 'De piso' }, 'grande entrada arco recepción boda'],
    [215, 'Árbol floral blanco clásico 180 cm', 159.90, 'floral-blanco-clasico', null, { Altura: '180 cm', Color: 'Blanco', Forma: 'Copa abierta', Ambiente: 'Hogar', Formato: 'De piso' }, 'sala recibidor'],
    [216, 'Árbol floral rosado clásico 180 cm', 159.90, 'floral-rosado-clasico', null, { Altura: '180 cm', Color: 'Rosado', Forma: 'Copa abierta', Ambiente: 'Hogar', Formato: 'De piso' }, 'sala recibidor'],
  ],
};

const descripcionesFlorales = {
  'Copa abierta': 'Árbol artificial de piso con un tronco curvo y una copa que se abre hacia los lados. Úsalo como punto focal en una sala o un recibidor.',
  'Copa redonda': 'Un tronco recto y visible sostiene una copa redonda y compacta. Su forma simétrica funciona junto a un sofá o una consola.',
  Columnar: 'Las ramas crecen junto al tronco y forman una copa alta y angosta, pensada para entradas y rincones con poco espacio lateral.',
  'Copa escalonada': 'Tres grupos de flores a distintas alturas dejan espacios abiertos entre las ramas y dan profundidad a la silueta.',
  Multitronco: 'Varios troncos se abren desde la base y llevan las flores hacia arriba en abanico. Su silueta luce en un recibidor o una zona de bienvenida.',
  'Copa inclinada': 'El tronco se inclina y la floración se concentra hacia un lado. La copa asimétrica permite enmarcar visualmente un comedor o una butaca.',
  Cascada: 'Las ramas floridas se curvan hacia abajo en forma de cortina. La copa envolvente enmarca una mesa principal o un espacio para fotos.',
  'Doble copa': 'Un tronco bifurcado sostiene dos copas visibles, una blanca y una rosada, con un espacio abierto entre ambas.',
  'Copa paraguas': 'La copa blanca se extiende en horizontal sobre un tronco central. Su amplitud destaca en salones y recepciones con techos altos.',
  'Arco lateral': 'Un solo tronco curvo proyecta la copa rosada hacia un lado y dibuja un medio arco sobre una entrada o un espacio para fotos.',
};

const novedades = {
  colgante: [
    [226, 'Colgante lineal LED negro 48 W', 108.50, 'colgante-lineal', 4000, { Potencia: '48 W', Montaje: 'Suspendido' }, 'isla comedor barra'],
    [242, 'Colgante cónico dorado compacto', 31.00, 'colgante-dorado', null, { Base: 'E27', Acabado: 'Dorado cepillado', Formato: 'Compacto' }, 'barra isla'],
    [243, 'Colgante globo ahumado compacto E27', 36.00, 'colgante-globo', null, { Base: 'E27', Pantalla: 'Vidrio ahumado', Formato: 'Compacto' }, 'mesa barra'],
    [244, 'Colgante tipo tambor de tela grande', 44.50, 'colgante-tela', null, { Base: 'E27', Pantalla: 'Tela beige', Formato: 'Grande' }, 'comedor pantalla'],
    [245, 'Colgante lineal LED negro 60 W', 125.50, 'colgante-lineal', 4000, { Potencia: '60 W', Montaje: 'Suspendido' }, 'mesa larga oficina'],
  ],
  apoyo: [
    [246, 'Lámpara de pie trípode compacta', 62.50, 'lampara-pie', null, { Base: 'E27', Pantalla: 'Tela beige', Formato: 'Compacto' }, 'sala lectura'],
    [247, 'Lámpara de escritorio articulada compacta', 21.00, 'escritorio', null, { Base: 'E27', Brazo: 'Articulado', Formato: 'Compacto' }, 'estudio lectura'],
  ],
  plafon: [
    [227, 'Plafón LED redondo 12 W', 11.25, 'plafon', 3000, { Potencia: '12 W', Montaje: 'Sobrepuesto' }],
    [248, 'Plafón LED redondo 30 W', 23.00, 'plafon', 6500, { Potencia: '30 W', Montaje: 'Sobrepuesto' }, 'techo'],
    [249, 'Plafón LED redondo 36 W', 26.00, 'plafon', 4000, { Potencia: '36 W', Montaje: 'Sobrepuesto' }, 'techo'],
  ],
  aplique: [
    [228, 'Aplique LED cálido para espejo 10 W', 22.00, 'luz-espejo', 3000, { Potencia: '10 W', Montaje: 'Pared' }, 'tocador'],
    [250, 'Aplique LED negro bidireccional 6 W', 26.00, 'aplique', 3000, { Potencia: '6 W', Distribución: 'Superior e inferior' }, 'pared up down'],
    [251, 'Aplique LED blanco bidireccional 12 W', 34.50, 'aplique-blanco', 4000, { Potencia: '12 W', Distribución: 'Superior e inferior' }, 'pared up down'],
    [252, 'Aplique LED para espejo 24 W', 42.00, 'luz-espejo', 4000, { Potencia: '24 W', Montaje: 'Pared' }, 'tocador'],
    [253, 'Luz LED cálida para cuadros 12 W', 36.50, 'luz-cuadro', 3000, { Potencia: '12 W', Montaje: 'Pared' }, 'galería arte'],
  ],
  panel: [
    [229, 'Panel LED redondo empotrable 18 W cálido', 5.50, 'panel', 3000, { Potencia: '18 W', Montaje: 'Empotrado' }, 'slim techo'],
    [230, 'Panel LED cuadrado empotrable 18 W frío', 5.75, 'panel-cuadrado', 6500, { Potencia: '18 W', Montaje: 'Empotrado' }, 'slim techo'],
    [254, 'Panel LED redondo empotrable 9 W', 3.25, 'panel', 4000, { Potencia: '9 W', Montaje: 'Empotrado' }, 'slim techo'],
    [255, 'Panel LED redondo empotrable 15 W', 4.75, 'panel', 6500, { Potencia: '15 W', Montaje: 'Empotrado' }, 'slim techo'],
    [256, 'Panel LED cuadrado empotrable 3 W', 1.50, 'panel-cuadrado', 3000, { Potencia: '3 W', Montaje: 'Empotrado' }, 'slim techo'],
    [257, 'Panel LED cuadrado empotrable 9 W', 3.00, 'panel-cuadrado', 4000, { Potencia: '9 W', Montaje: 'Empotrado' }, 'slim techo'],
    [258, 'Downlight LED sobrepuesto 24 W', 11.50, 'downlight', 4000, { Potencia: '24 W', Montaje: 'Sobrepuesto' }, 'ojo de buey techo'],
  ],
  spot: [
    [231, 'Spot LED de riel negro 15 W', 18.50, 'spot-riel-20', 3000, { Potencia: '15 W', Montaje: 'Riel' }, 'dirigible vitrina'],
    [259, 'Ojo de buey LED orientable 9 W', 8.00, 'spot-empotrado', 3000, { Potencia: '9 W', Montaje: 'Empotrado' }, 'dirigible downlight'],
    [260, 'Spot LED de riel negro 30 W', 30.00, 'spot-riel-20', 4000, { Potencia: '30 W', Montaje: 'Riel' }, 'vitrina dirigible'],
    [261, 'Spot LED de riel negro 7 W', 11.00, 'spot-riel-10', 3000, { Potencia: '7 W', Montaje: 'Riel' }, 'vitrina dirigible'],
  ],
  foco: [
    [232, 'Foco LED E27 9 W neutro', 2.25, 'foco', 4000, { Potencia: '9 W', Base: 'E27' }, 'bombillo a60'],
    [233, 'Foco dicroico LED GU10 6 W neutro', 3.00, 'gu10', 4000, { Potencia: '6 W', Base: 'GU10' }, 'par16'],
    [262, 'Foco LED E27 5 W cálido', 1.50, 'foco', 3000, { Potencia: '5 W', Base: 'E27' }, 'bombillo a60'],
    [263, 'Foco LED E27 alta potencia 24 W', 5.50, 'foco-potente', 4000, { Potencia: '24 W', Base: 'E27' }, 'bombillo'],
    [264, 'Foco vela LED E14 7 W', 3.50, 'vela', 4000, { Potencia: '7 W', Base: 'E14' }, 'lámpara decorativa'],
    [265, 'Foco dicroico LED GU10 4 W cálido', 2.25, 'gu10', 3000, { Potencia: '4 W', Base: 'GU10' }, 'par16'],
  ],
  tubo: [
    [266, 'Tubo LED T8 150 cm', 8.00, 'tubo', 6500, { Longitud: '150 cm', Base: 'G13' }, 'taller oficina'],
  ],
  exterior: [
    [234, 'Reflector LED exterior 50 W con sensor', 30.00, 'reflector-sensor', 6500, { Potencia: '50 W', Encendido: 'Sensor de movimiento' }, 'proyector pir'],
    [235, 'Baliza LED neutra para senderos', 29.00, 'baliza', 4000, { Uso: 'Senderos', Montaje: 'Sobre el piso' }, 'jardín exterior'],
    [267, 'Reflector LED exterior 20 W cálido', 6.75, 'reflector', 3000, { Potencia: '20 W', Montaje: 'Soporte orientable' }, 'proyector jardín'],
    [268, 'Reflector LED exterior 150 W', 33.00, 'reflector-grande', 6500, { Potencia: '150 W', Montaje: 'Soporte orientable' }, 'proyector'],
    [269, 'Set de 2 spots LED de jardín con estaca', 32.00, 'estaca', 3000, { Contenido: '2 spots', Montaje: 'Estaca' }, 'jardín sendero'],
    [270, 'Luz LED neutra empotrable de piso', 24.50, 'empotrable-piso', 4000, { Montaje: 'Empotrado en piso', Uso: 'Senderos y fachadas' }, 'baliza'],
    [271, 'Reflector LED exterior 70 W', 17.75, 'reflector-grande', 6500, { Potencia: '70 W', Montaje: 'Soporte orientable' }, 'proyector'],
  ],
  solar: [
    [236, 'Reflector solar LED 100 W', 70.00, 'reflector-solar', 6500, { 'Potencia nominal': '100 W', Alimentación: 'Panel solar' }, 'proyector'],
    [272, 'Reflector solar LED 20 W', 30.00, 'reflector-solar', 6500, { 'Potencia nominal': '20 W', Alimentación: 'Panel solar' }, 'proyector'],
    [273, 'Aplique solar cálido con sensor', 22.00, 'solar-pared', 3000, { Alimentación: 'Solar', Encendido: 'Sensor de movimiento' }, 'pir acceso pared'],
    [274, 'Set de 2 estacas solares LED', 14.25, 'estaca-solar', 3000, { Contenido: '2 estacas', Uso: 'Jardín' }, 'sendero'],
  ],
  respaldo: [
    [275, 'Foco LED de emergencia E27 9 W', 5.50, 'foco-respaldo', 6500, { Potencia: '9 W', Base: 'E27', Respaldo: 'Batería' }, 'apagón recargable'],
    [276, 'Barra compacta de emergencia de 24 LED', 13.75, 'emergencia-lineal', 6500, { Formato: 'Barra compacta', LEDs: '24' }, 'apagón recargable'],
  ],
  decoracion: [
    [237, 'Tira LED COB neutra 5 m', 15.00, 'tira-cob', 4000, { Longitud: '5 m', Efecto: 'Línea de luz continua' }, 'cinta muebles vitrinas'],
    [277, 'Guirnalda de globos LED 5 m', 25.50, 'guirnalda', 3000, { Longitud: '5 m', Formato: 'Globos colgantes' }, 'eventos ambiente'],
    [278, 'Microguirnalda LED cálida 10 m', 12.50, 'microguirnalda', 3000, { Longitud: '10 m', Formato: 'Hilo de luces' }, 'eventos ambiente'],
    [279, 'Manguera LED neón flexible 3 m', 18.00, 'neon', 4000, { Longitud: '3 m', Difusor: 'Flexible' }, 'línea luminosa'],
  ],
  perfilLed: [
    [238, 'Perfil empotrable negro con aletas 1 m', 10.25, 'perfil-empotrado-negro', null, { Longitud: '1 m', Montaje: 'Empotrado', Acabado: 'Negro' }],
    [239, 'Perfil angular negro 45° de 1 m', 9.25, 'perfil-angular-negro', null, { Longitud: '1 m', Montaje: 'Angular', Acabado: 'Negro', Ángulo: '45°' }, 'esquinero 45 grados'],
    [280, 'Perfil sobrepuesto blanco 1 m', 8.00, 'perfil-slim-blanco', null, { Longitud: '1 m', Montaje: 'Sobrepuesto', Acabado: 'Blanco' }],
    [281, 'Perfil profundo con difusor opal 1 m', 11.25, 'perfil-curvo', null, { Longitud: '1 m', Montaje: 'Sobrepuesto', Difusor: 'Opal' }],
    [282, 'Perfil sin marco para gypsum 1 m', 12.50, 'perfil-gypsum', null, { Longitud: '1 m', Montaje: 'Sin marco para gypsum', Acabado: 'Aluminio natural' }, 'trimless yeso pladur drywall'],
  ],
  arbol: [
    [240, 'Árbol floral blanco de copa redonda 120 cm', 100.50, 'floral-forma-redonda', null, { Altura: '120 cm', Color: 'Blanco', Forma: 'Copa redonda', Ambiente: 'Hogar', Formato: 'De piso' }, 'esférico topiario recibidor'],
    [283, 'Árbol floral rosado columnar 120 cm', 100.50, 'floral-forma-columnar', null, { Altura: '120 cm', Color: 'Rosado', Forma: 'Columnar', Ambiente: 'Hogar', Formato: 'De piso' }, 'estrecho recibidor'],
    [284, 'Árbol floral lavanda multitronco 150 cm', 147.00, 'floral-forma-multitronco', null, { Altura: '150 cm', Color: 'Lavanda', Forma: 'Multitronco', Ambiente: 'Eventos', Formato: 'De piso' }, 'lila morado recepción'],
    [285, 'Árbol floral fucsia en cascada 160 cm', 167.00, 'floral-forma-cascada', null, { Altura: '160 cm', Color: 'Fucsia', Forma: 'Cascada', Ambiente: 'Eventos', Formato: 'De piso' }, 'magenta rosado intenso boda'],
  ],
  lineal: [
    [241, 'Regleta LED lineal 24 W', 17.50, 'regleta', 4000, { Potencia: '24 W', Montaje: 'Sobrepuesto' }, 'oficina taller'],
    [286, 'Luminaria LED hermética 18 W', 23.00, 'hermetica', 6500, { Potencia: '18 W', Carcasa: 'Hermética' }, 'taller bodega'],
  ],
  industrial: [
    [287, 'Campana LED industrial 75 W', 54.00, 'campana', 6500, { Potencia: '75 W', Montaje: 'Suspendido' }, 'high bay ufo bodega'],
  ],
  accesorio: [
    [288, 'Fuente LED 24 V 60 W', 12.00, 'fuente', null, { Salida: '24 V CC', Potencia: '60 W' }, 'transformador driver'],
    [289, 'Riel monofásico negro de 2 m', 18.75, 'riel-solo', null, { Longitud: '2 m', Sistema: 'Monofásico' }, 'carril spots'],
  ],
};

const catalogoOriginal = {
  'VL-101': { tipo: 'colgante', palabras: 'colgante suspendido domo' },
  'VL-102': { tipo: 'panel', tono: 6500, palabras: 'slim panel downlight' },
  'VL-103': { tipo: 'exterior', tono: 6500, palabras: 'reflector proyector blanco' },
  'VL-104': { tipo: 'foco', tono: 3000, palabras: 'bombillo a60' },
  'VL-105': { tipo: 'aplique', tono: 3000, categoria: 'Apliques', palabras: 'exterior up down fachada' },
  'VL-106': { tipo: 'respaldo', palabras: 'doble cabezal apagón' },
  'VL-107': { tipo: 'decoracion', tono: 3000, palabras: 'cinta tira flexible' },
  'VL-108': { tipo: 'spot', palabras: 'dirigible orientable' },
  'VL-109': { tipo: 'decoracion', tono: 3000, palabras: 'arbolito mesa' },
};
for (const product of catalogo) Object.assign(product, catalogoOriginal[product.id]);

function agregarProductos(grupos, esNovedad = false) {
  for (const [tipo, filas] of Object.entries(grupos)) {
    const [categoria, descripcion] = familiasCatalogo[tipo];
    for (const [numero, nombre, precio, imagen, tono, datos, palabras = ''] of filas) {
      const [primero, segundo] = Object.values(datos);
      const tonoTexto = tonosCatalogo[tono];
      const ficha = Object.entries(datos);
      if (tonoTexto) ficha.push(['Tono de luz', tono === 'RGB' ? tonoTexto : `${tonoTexto} · ${tono} K`]);
      catalogo.push({
        id: `VL-${numero}`,
        categoria, tipo, nombre, precio, imagen, tono, palabras, ficha, esNovedad,
        descripcion: descripcionesFlorales[datos.Forma] ?? descripcion,
        resumen: [primero, tonoTexto || segundo, tipo === 'arbol' ? datos.Ambiente : null].filter(Boolean).join(' · '),
      });
    }
  }
}
agregarProductos(adicionales);
agregarProductos(novedades, true);
agregarProductos(ampliacionCatalogo, true);

for (const producto of catalogoEcuador) {
  catalogo.push({
    ...producto,
    categoria: familiasCatalogo[producto.tipo][0],
    esNovedad: true,
    ficha: [...producto.ficha, ['Referencia', producto.origen.referencia]],
  });
}

const fotosDeReferencia = {
  'VL-215': 'floral-blanco-referencia',
  'VL-216': 'floral-rosado-referencia',
};

const tonosParaCotizar = {
  2700: 'Amarilla cálida · 2700 K',
  3000: 'Amarilla cálida · 3000 K',
  4000: 'Blanca neutra · 4000 K',
  5000: 'Blanca · 5000 K',
  6000: 'Blanca fría · 6000 K',
  6500: 'Blanca fría · 6500 K',
  RGB: 'Multicolor RGB',
};

const tonosDeBombillo = ['3000', '4000', '6500'];
const familiasConOpcionesDeTono = new Set(['colgante', 'plafon', 'aplique', 'panel', 'spot', 'foco', 'tubo', 'exterior', 'lineal', 'industrial']);
const familiasConBombilloIntercambiable = new Set(['colgante', 'apoyo', 'aplique', 'spot', 'exterior']);
const modelosDeTonoFijo = new Set(['VL-147', 'VL-148']);

for (const producto of catalogo) {
  const tono = producto.tono ? String(producto.tono) : '';
  producto.consultaBombillo = !tono && familiasConBombilloIntercambiable.has(producto.tipo)
    && producto.ficha.some(([atributo, valor]) => atributo === 'Base' && ['E27', 'GU10'].includes(valor));
  producto.tonos = [];
  if (producto.consultaBombillo || (tono && tono !== 'RGB' && !producto.esNovedad && familiasConOpcionesDeTono.has(producto.tipo) && !modelosDeTonoFijo.has(producto.id))) {
    producto.tonos = tonosDeBombillo;
  } else if (tono) {
    producto.tonos = [tono];
  }
  if (producto.tonos.length) {
    producto.resumen = producto.resumen.split(' · ')
      .filter(fragmento => !/^(?:luz (?:fría|cálida|neutra|blanca)|multicolor|[346][05]00 k)/i.test(fragmento))
      .join(' · ');
  }
}

const tiraDeCincoMetros = catalogo.find(producto => producto.id === 'VL-107');
tiraDeCincoMetros.nombre = 'Tira LED para interior de 5 m';
tiraDeCincoMetros.tonos = ['3000', '6500'];
tiraDeCincoMetros.variantes = {
  3000: { referencia: 'VL-107', imagen: 'tira' },
  6500: { referencia: 'VL-177', imagen: 'tira-fria' },
};
catalogo.find(producto => producto.id === 'VL-177').esVarianteAgrupada = true;
