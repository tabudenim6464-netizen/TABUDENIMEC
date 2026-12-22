/* =========================================================
   TABU DENIM — Catálogo
   Para editar: cambia precio (price: null = "por consulta"),
   tallas (sizes) o colores (variants: [color, archivo, vista]).
   Las fotos están en assets/img/p/ (archivo sin extensión).
   ========================================================= */
window.TABU_CATALOG = (function () {
  var SHIRT = ['S', 'M', 'L', 'XL'];
  var R = function (a, b) { var o = []; for (var i = a; i <= b; i += 2) o.push(String(i)); return o; };

  /* Color de cada muestra (círculo) */
  var HEX = {
    'Gris grafito': '#4a4d50', 'Negro': '#1b1b1b', 'Verde oliva': '#5f6449', 'Blanco': '#f4f2ee', 'Azul marino': '#1f2a4a',
    'Beige arena': '#cdbb9c', 'Celeste claro': '#b9d3ea', 'Café mocha': '#6f5141', 'Beige': '#d6c6a8', 'Verde': '#3e5a3c',
    'Camel': '#b58a5c', 'Gris claro': '#bdbdb9', 'Azul petróleo': '#2f4d5c', 'Café oscuro': '#4a3527', 'Celeste': '#a9c4e0',
    'Gris': '#8d8d8b', 'Mocha': '#7a5a45', 'Café tierra': '#7b5634', 'Azul medio': '#4f78a8', 'Gris hielo': '#d3d6d8',
    'Beige natural': '#d9cdb5', 'Azul acero': '#4f6d86', 'Celeste agua': '#9cc3c9', 'Gris Oxford': '#55585c',
    'Gris perla': '#c6c6c2', 'Marrón chocolate': '#4e3326', 'Verde oscuro': '#2f4234', 'Azul pizarra': '#5d6f8a',
    'Gris oscuro': '#545454', 'Gris cemento': '#8c8a84', 'Marrón topo': '#6b5d50', 'Camel claro': '#b88a5e',
    'Vinotinto': '#6e1b2a', 'Rosa pastel': '#f1c6d6', 'Azul': '#3f6aa3', 'Gris carbón': '#3a3a3c', 'Marrón': '#6b4a33',
    'Caqui': '#b9a986', 'Arena / camel': '#c9a77c',
    'Rojo': '#c8102e', 'Crema': '#e8dcc4', 'Negro lavado': '#2b2b2d', 'Marfil': '#efe9dc', 'Marrón tierra': '#7a5232', 'Beige arena': '#d2bf9c',
    'Marfil natural': '#ebe5d6', 'Gris piedra': '#bdb7ae',
    'Rayas negro/blanco': 'repeating-linear-gradient(90deg,#18181b 0 3px,#fff 3px 6px)', 'Rayas azul/blanco': 'repeating-linear-gradient(90deg,#3b6fd6 0 3px,#fff 3px 6px)', 'Azul denim': '#2c3e66', 'Rojo vino': '#8b1a1f', 'Verde petróleo': '#0f5c5c', 'Beige champagne': '#c3b08a', 'Beige claro': '#ddd2bd', 'Chocolate': '#4e3326', 'Vino': '#6e1b2a', 'Lino claro': '#e6dfd0', 'Verde olivo': '#5f6449', 'Arena': '#cdbb9c', 'Azul cielo': '#a9c8ec',
    'Khaki / camel': '#b39069', 'Azul claro': '#9db8d6', 'Azul grisáceo': '#7d8ea3', 'Beige / crema': '#e3d8c0', 'Café': '#6b4a33',
    'Verde salvia': '#6f8a69', 'Rosa': '#e7a9b5',
    'Azul marino ': '#1d2945', 'Oliva': '#5f6449', 'Azul petróleo ': '#1f5b70'
  };

  var P = [
    /* ---------- Más vendidos (según WhatsApp de anuncios Meta, nov. 2026) ---------- */
    { id: 'cargo', cat: 'pantalones', name: 'Pantalón táctico cargo', line: 'Línea urbana · Cargo', price: 38, sizes: R(30, 38),
      badge: 'Más pedido', best: 2,
      desc: 'Pantalón de estilo táctico cargo, con bolsillos laterales y silueta recta. Urbano y funcional para looks casuales y deportivos.',
      feats: ['Bolsillos cargo', 'Silueta recta', '10 colores'],
      variants: [['Azul marino', 'nike-cargo-azul-marino'], ['Negro', 'nike-cargo-negro'], ['Beige arena', 'nike-cargo-beige-arena'], ['Verde oliva', 'nike-cargo-verde-oliva'],
        ['Gris oscuro', 'nike-cargo-gris-oscuro'], ['Gris claro', 'nike-cargo-gris-claro'], ['Azul pizarra', 'nike-cargo-azul-pizarra'], ['Azul acero', 'nike-cargo-azul-acero'],
        ['Gris cemento', 'nike-cargo-gris-cemento'], ['Marrón topo', 'nike-cargo-marron-topo']] },

    /* ---------- Catálogo Tabu actualizado (dic. 2026) ---------- */
    { id: 'shirt-red', cat: 'camisas', name: 'Shirt top red Tabu', line: 'Colección Tabu · Camisa', price: 35, sizes: SHIRT, badge: 'Nuevo',
      desc: 'Camisa roja de estilo casual con botonadura frontal; la galería muestra modelos de manga larga y corta.',
      feats: ['Rojo intenso', 'Botonadura frontal', 'Manga larga o corta según modelo'],
      variants: [['Rojo', 'shirt-red-1'], ['Rojo', 'shirt-red-2', 'modelo 2'], ['Rojo', 'shirt-red-3', 'modelo 3'], ['Rojo', 'shirt-red-4', 'modelo 4'], ['Rojo', 'shirt-red-5', 'modelo 5'], ['Rojo', 'shirt-red-6', 'modelo 6']] },
    { id: 'essentials-tee', cat: 'camisetas', name: 'ESSENTIALS 3D Logo T-Shirt', line: 'Estilo urbano · Camiseta', price: 33, sizes: ['S', 'M', 'L', 'XL', 'XXL'], contain: true, badge: 'Nuevo',
      desc: 'Camiseta de corte relajado con logotipo ESSENTIALS al frente y cuello redondo.',
      feats: ['Corte relajado', 'Logo 3D al frente', 'Tallas S a XXL'],
      variants: [['Negro', 'essentials-1'], ['Crema', 'essentials-2'], ['Blanco', 'essentials-3']] },
    { id: 'cargo-elite', cat: 'jeans', name: 'Jean Cargo Élite', line: 'Urban denim · Cargo', price: 35, sizes: R(30, 40), badge: 'Nuevo',
      desc: 'Jean cargo de corte amplio, lavado oscuro y bolsillos laterales funcionales.',
      feats: ['Corte amplio', 'Bolsillos cargo', 'Tallas 30 a 40'],
      variants: [['Negro lavado', 'cargo-elite-1'], ['Negro lavado', 'cargo-elite-2', 'otra vista']] },
    { id: 'riviera', cat: 'camisas', name: 'Camisa Riviera Stripe', line: 'Colección elegante · Rayas', price: 35, sizes: SHIRT, badge: 'Nuevo',
      desc: 'Camisa de manga larga con rayas verticales, cuello clásico, bolsillo frontal y acabado refinado.',
      feats: ['Rayas verticales', 'Manga larga', 'Bolsillo frontal'],
      variants: [['Rayas negro/blanco', 'camisa-riviera-1'], ['Rayas negro/blanco', 'camisa-riviera-2', 'otra vista'], ['Rayas azul/blanco', 'camisa-riviera-3'], ['Rayas azul/blanco', 'camisa-riviera-4', 'otra vista']] },
    { id: 'milano', cat: 'pantalones', name: 'Pantalón Sastrero Milano', line: 'Colección elegante · 7 tonos', price: 35, sizes: R(30, 44), badge: 'Nuevo',
      desc: 'Pantalón de corte recto y acabado elegante, con pretina de pasadores, cierre frontal y bolsillos laterales y posteriores.',
      feats: ['Corte recto', 'Pretina de pasadores', 'Tallas 30 a 44'],
      variants: [['Beige', 'sastrero-milano-6'], ['Azul marino', 'sastrero-milano-7'], ['Blanco', 'sastrero-milano-4'], ['Camel', 'sastrero-milano-5'], ['Verde salvia', 'sastrero-milano-2'],
        ['Celeste', 'sastrero-milano-3'], ['Vino', 'sastrero-milano-1']] },
    { id: 'verona', cat: 'camisas', name: 'Camisa Verona Signature', line: 'Colección elegante · Manga larga', price: 35, sizes: SHIRT, badge: 'Nuevo',
      desc: 'Camisa de manga larga con textura geométrica discreta, cuello clásico, botonadura frontal y acabado elegante.',
      feats: ['Textura geométrica', 'Manga larga', 'Cuello clásico'],
      variants: [['Marfil natural', 'camisa-verona-signature-1'], ['Beige arena', 'camisa-verona-signature-4'], ['Verde salvia', 'camisa-verona-signature-3'], ['Marrón tierra', 'camisa-verona-signature-2']] },
    { id: 'urban-flex', cat: 'camisas', name: 'Camisa Táctica Urban Flex', line: 'Colección urbana · Cuello mao', price: 35, sizes: SHIRT, badge: 'Nuevo',
      desc: 'Camisa de manga corta con cuello mao, botonadura frontal y textura cuadriculada en tela táctica. Moderna, versátil y de look pulido.',
      feats: ['Cuello mao', 'Tela táctica', 'Manga corta'],
      variants: [['Negro', 'camisa-tactica-urban-flex-4'], ['Blanco', 'camisa-tactica-urban-flex-2'], ['Azul marino', 'camisa-tactica-urban-flex-3'], ['Gris carbón', 'camisa-tactica-urban-flex-1'],
        ['Verde oliva', 'camisa-tactica-urban-flex-5'], ['Gris piedra', 'camisa-tactica-urban-flex-6']] },
    { id: 'lino-evora', cat: 'camisas', name: 'Camisa Lino Évora', line: 'Linen essentials · Manga corta', price: 35, sizes: SHIRT, badge: 'Nuevo',
      desc: 'Camisa de manga corta en tela lino, con textura geométrica discreta, cuello clásico y botonadura frontal. Fresca, elegante y fácil de combinar.',
      feats: ['Tela lino', 'Manga corta', 'Textura geométrica'],
      variants: [['Marfil', 'camisa-lino-evora-1'], ['Beige arena', 'camisa-lino-evora-4'], ['Verde salvia', 'camisa-lino-evora-2'], ['Marrón tierra', 'camisa-lino-evora-3']] },

    /* ---------- Nueva colección (catálogo Old Money · Lino Aventure), en orden ---------- */
    { id: 'conjunto-lino', cat: 'conjuntos', name: 'Conjunto Lino Old Money', line: 'Elegancia relajada · Camisa + pantalón', price: 35, badge: 'Nuevo',
      sizesLabel: 'Pantalón 30–42 · Camisa S–XXXL',
      options: [
        { label: 'Conjunto camisa + pantalón', price: 75, groups: [['Pantalón', ['30', '32', '34', '38', '40', '42']], ['Camisa', ['S', 'M', 'L', 'XL', 'XXL', 'XXXL']]] },
        { label: 'Solo pantalón', price: 38, groups: [['Pantalón', ['30', '32', '34', '38', '40', '42']]] },
        { label: 'Solo camisa', price: 35, groups: [['Camisa', ['S', 'M', 'L', 'XL', 'XXL', 'XXXL']]] }
      ],
      desc: 'Conjunto de camisa de manga corta y pantalón de vestir con pinzas, en tono lino claro. Un look elegante, fresco y fácil de combinar. Llévalo completo por $75 o cada pieza por separado.',
      feats: ['Camisa manga corta + pantalón con pinzas', 'Conjunto $75 · pantalón $38 · camisa $35', 'Tono lino claro'],
      variants: [['Lino claro', 'conjunto-lino-1'], ['Lino claro', 'conjunto-lino-2', 'pose 2'], ['Lino claro', 'conjunto-lino-3', 'pose 3']] },
    { id: 'lino-aventure', cat: 'pantalones', name: 'Pantalón Lino Aventure', line: 'Elegancia cómoda · Pretina elástica', price: 35, sizes: ['30', '32', '34', '38', '40', '42', '44'], badge: 'Nuevo',
      desc: 'Pantalón de lino estilo elegante casual en tono verde olivo. Su pretina elástica brinda un ajuste cómodo, mientras que el corte recto y los pliegues delanteros mantienen una apariencia sofisticada.',
      feats: ['Pretina elástica', 'Pliegues delanteros', 'Corte recto'],
      variants: [['Verde olivo', 'aventure-frontal'], ['Verde olivo', 'aventure-look', 'look'], ['Verde olivo', 'aventure-posterior', 'posterior'], ['Verde olivo', 'aventure-pretina', 'detalle de pretina']] },
    { id: 'camisa-lino', cat: 'camisas', name: 'Camisa de lino', line: 'Colección lino · Manga corta', price: 35, sizes: SHIRT, badge: 'Nuevo',
      desc: 'Camisa de lino en tono claro, con manga corta, cuello clásico y botones frontales. Una pieza versátil para un look fresco y sofisticado.',
      feats: ['Lino', 'Manga corta', 'Cuello clásico'],
      variants: [['Lino claro', 'camisa-lino-modelo'], ['Lino claro', 'camisa-lino-textura', 'detalle']] },
    { id: 'tamiami', cat: 'camisas', name: 'Camisa Columbia PFG Tamiami II', line: 'Outdoor · Manga corta', price: 35, sizes: SHIRT, badge: 'Nuevo',
      desc: 'Camisa de manga corta estilo outdoor de la línea PFG: bolsillos frontales, parche en el pecho y ventilación posterior con el distintivo PFG. Funcional y fresca para el día a día.',
      feats: ['Manga corta', 'Bolsillos frontales', 'Ventilación posterior'],
      variants: [['Blanco', 'tamiami-blanco'], ['Blanco', 'tamiami-blanco-posterior', 'posterior'], ['Azul marino', 'tamiami-azul-marino'], ['Arena', 'tamiami-arena'],
        ['Verde oliva', 'tamiami-verde-oliva'], ['Negro', 'tamiami-negro'], ['Gris carbón', 'tamiami-gris-carbon']] },
    { id: 'polo-rl', cat: 'camisas', name: 'Camisa Polo Ralph Lauren Button-Down', line: 'Colección clásica · Manga larga', price: 35, sizes: SHIRT, badge: 'Nuevo',
      desc: 'Camisa de manga larga con cuello button-down, botonadura frontal y Pony bordado al pecho. Versátil para combinar con pantalones de vestir o looks casuales.',
      feats: ['Cuello button-down', 'Manga larga', 'Pony bordado'],
      variants: [['Azul cielo', 'polo-rl-azul-cielo'], ['Blanco', 'polo-rl-blanco'], ['Negro', 'polo-rl-negro'], ['Verde oliva', 'polo-rl-verde-oliva']] },
    { id: 'mon-jeans', cat: 'jeans', name: 'Denim Mon Jeans', line: 'Denim · Corte casual', price: 35, sizes: R(30, 44), badge: 'Nuevo',
      desc: 'Jeans de estilo casual con diseño clásico de cinco bolsillos y una silueta fácil de combinar. Un básico versátil para tus outfits de todos los días.',
      feats: ['5 bolsillos', 'Corte casual', 'Tallas 30 a 44'],
      variants: [['Negro', 'mon-negro'], ['Khaki / camel', 'mon-khaki'], ['Azul claro', 'mon-azul-claro'], ['Azul grisáceo', 'mon-azul-grisaceo'], ['Beige / crema', 'mon-beige']] },
    { id: 'bermuda-cargo-gab', cat: 'bermudas', name: 'Bermuda cargo de gabardina', line: 'Colección casual · Cargo', price: 33, sizes: ['38', '40', '42'], contain: true, badge: 'Nuevo',
      desc: 'Bermuda de gabardina con bolsillos laterales tipo cargo, trabillas para cinturón y un diseño práctico para combinar en looks casuales.',
      feats: ['Gabardina', 'Bolsillos cargo', 'Tallas 38 a 42'],
      variants: [['Camel', 'bermuda-cargo-camel'], ['Arena', 'bermuda-cargo-arena'], ['Blanco', 'bermuda-cargo-blanco'], ['Gris', 'bermuda-cargo-gris'],
        ['Negro', 'bermuda-cargo-negro'], ['Café', 'bermuda-cargo-cafe'], ['Verde oliva', 'bermuda-cargo-verde-oliva']] },
    { id: 'bermuda-cinturon', cat: 'bermudas', name: 'Bermuda de gabardina con cinturón', line: 'Colección casual · Cinturón incluido', price: 33, sizes: ['38', '40', '42'], contain: true, badge: 'Nuevo',
      desc: 'Bermuda de gabardina con bolsillos laterales, corte casual y cinturón rayado incluido. Una opción cómoda y fácil de combinar para el día a día.',
      feats: ['Cinturón rayado incluido', 'Gabardina', 'Tallas 38 a 42'],
      variants: [['Beige', 'bermuda-cinturon-beige'], ['Blanco', 'bermuda-cinturon-blanco'], ['Negro', 'bermuda-cinturon-negro'], ['Gris', 'bermuda-cinturon-gris'],
        ['Café oscuro', 'bermuda-cinturon-cafe-oscuro'], ['Verde oliva', 'bermuda-cinturon-verde-oliva']] },

    { id: 'baggy', cat: 'pantalones', name: 'Pantalón Baggy High Italiano', line: 'Estilo urbano · Italian fit', price: 39.99, sizes: R(30, 44), badge: 'Nuevo',
      desc: 'Fit amplio con caída elegante: pretina con doble botón, cinta frontal decorativa, pinzas delanteras y pretina elástica en la parte posterior.',
      feats: ['Corte baggy de pierna amplia', 'Doble botón y pinzas', 'Elástico trasero'],
      variants: [['Beige claro', 'baggy-beige-claro'], ['Beige claro', 'baggy-detalles', 'detalles'], ['Negro', 'baggy-negro'], ['Blanco', 'baggy-blanco'], ['Azul marino', 'baggy-azul-marino'],
        ['Camel', 'baggy-camel'], ['Chocolate', 'baggy-chocolate'], ['Gris claro', 'baggy-gris-claro'], ['Gris oscuro', 'baggy-gris-oscuro']] },
    { id: 'camisa-textura', cat: 'camisas', name: 'Camisa de tela con textura antiarrugas', line: 'Básicos con estilo · Manga corta', price: 35, sizes: SHIRT, badge: 'Nuevo',
      desc: 'Camisa de manga corta en tela con textura y propiedad antiarrugas. Diseño limpio y versátil para elevar cualquier outfit sin perder comodidad.',
      feats: ['Antiarrugas', 'Tela con textura', 'Manga corta'],
      variants: [['Blanco', 'camisa-textura-blanco'], ['Negro', 'camisa-textura-negro'], ['Azul cielo', 'camisa-textura-azul-cielo'], ['Verde salvia', 'camisa-textura-verde-salvia'],
        ['Rosa', 'camisa-textura-rosa'], ['Vino', 'camisa-textura-vino']] },

    { id: 'jean-v2', cat: 'jeans', name: 'Jean Tabu V2', line: 'Denim con carácter', price: null, sizes: R(30, 40), badge: 'Nuevo',
      desc: 'Jean de estilo urbano en denim azul oscuro, con textura marcada, costuras contrastantes y detalle desgastado en el frente.',
      feats: ['Detalle desgastado', 'Costuras contrastantes', 'Tallas 30 a 40'],
      variants: [['Azul denim', 'jean-v2-frontal'], ['Azul denim', 'jean-v2-posterior', 'posterior']] },
    { id: 'satinada', cat: 'camisas', name: 'Camisa satinada manga larga', line: 'Acabado satinado · Manga larga', price: 35, sizes: SHIRT, contain: true, badge: 'Nuevo',
      desc: 'Camisa de manga larga con acabado satinado y brillo sofisticado, cuello clásico y puño abotonado. Para ocasiones especiales o para elevar un look casual.',
      feats: ['Acabado satinado', 'Manga larga', 'Cuello clásico'],
      variants: [['Blanco', 'satinada-blanco'], ['Rojo vino', 'satinada-rojo-vino'], ['Verde petróleo', 'satinada-verde-petroleo'], ['Verde petróleo', 'satinada-vista-en-modelo-verde-petroleo', 'en modelo'],
        ['Beige champagne', 'satinada-beige-champagne'], ['Gris grafito', 'satinada-gris-grafito']] },

    { id: 'recto', cat: 'pantalones', name: 'Pantalón de vestir corte recto', line: 'Colección esencial · Pinzas delanteras', price: null, sizes: R(30, 42), badge: 'Nuevo',
      desc: 'Pantalón de vestir de inspiración clásica, con pinzas delanteras y silueta recta de caída elegante. Versátil para combinar con camisa, polo o prendas casuales.',
      feats: ['Corte recto', 'Pinzas delanteras', 'Look formal o casual'],
      variants: [['Beige claro', 'recto-beige'], ['Beige claro', 'recto-beige-yate', 'look'], ['Café', 'recto-colores'], ['Blanco', 'recto-colores'], ['Negro', 'recto-colores-doblados'],
        ['Arena / camel', 'recto-colores'], ['Verde oliva', 'recto-colores'], ['Marfil', 'recto-colores'], ['Azul grisáceo', 'recto-colores']] },

    /* ---------- Catálogo actualizado ---------- */
    { id: 'gurkha', cat: 'pantalones', name: 'Pantalón Gurkha', line: 'Línea luxury · Corte Gurkha', price: 38, sizes: R(30, 42),
      desc: 'Pantalón Gurkha de estilo clásico, con cintura alta, pinzas delanteras y ajuste lateral. Una pieza elegante para elevar tus combinaciones.',
      feats: ['Cintura alta', 'Pinzas delanteras', 'Ajuste lateral'],
      variants: [['Camel', 'gurkha-camel'], ['Beige', 'gurkha-beige'], ['Blanco', 'gurkha-blanco'], ['Gris claro', 'gurkha-gris-claro'], ['Negro', 'gurkha-negro'],
        ['Verde oliva', 'gurkha-verde-oliva'], ['Azul petróleo', 'gurkha-azul-petroleo']] },
    { id: 'old-money', cat: 'pantalones', name: 'Pantalón casimir Old Money', line: 'Línea premium · Pretina elástica', price: 35, sizes: R(30, 44),
      desc: 'Pantalón de tela casimir con elástico en la pretina y silueta de inspiración Old Money. Limpio y elegante para looks casuales o formales.',
      feats: ['Tela casimir', 'Pretina elástica', 'Tallas 30 a 44'],
      variants: [['Beige', 'old-money-beige'], ['Blanco', 'old-money-blanco'], ['Negro', 'old-money-negro'], ['Negro', 'old-money-negro-posterior', 'posterior'],
        ['Gris Oxford', 'old-money-gris-oxford'], ['Gris perla', 'old-money-gris-perla'], ['Marrón chocolate', 'old-money-marron-chocolate'],
        ['Azul acero', 'old-money-azul-acero'], ['Celeste agua', 'old-money-celeste-agua'], ['Verde oscuro', 'old-money-verde-oscuro']] },
    { id: 'luxury', cat: 'pantalones', name: 'Pantalón Luxury de casimir', line: 'Línea luxury · Tela casimir', price: 35, sizes: R(30, 42),
      desc: 'Pantalón de corte clásico y elegante en tela casimir, ideal para combinar con camisas y looks casuales o formales.',
      feats: ['Tela casimir', 'Corte clásico', 'Tallas 30 a 42'],
      variants: [['Café mocha', 'pantalon-cafe-mocha'], ['Beige', 'pantalon-beige'], ['Blanco', 'pantalon-blanco'], ['Negro', 'pantalon-negro'], ['Verde', 'pantalon-verde']] },
    { id: 'luxury-elastico', cat: 'pantalones', name: 'Pantalón Luxury con elástico trasero', line: 'Línea luxury · Pretina elástica', price: 35, sizes: R(30, 40),
      desc: 'Pantalón Luxury de pinzas con pretina elástica en la parte trasera: se ve de vestir por delante y se siente cómodo todo el día. Bolsillo trasero con vivo y caída recta.',
      feats: ['Elástico en la parte trasera', 'Pinzas delanteras', 'Tallas 30 a 40'],
      variants: [['Negro', 'luxury-elastico-negro'], ['Negro', 'luxury-elastico-negro-posterior', 'posterior'], ['Azul', 'luxury-elastico-azul'], ['Azul', 'luxury-elastico-azul-posterior', 'posterior'],
        ['Gris', 'luxury-elastico-gris'], ['Gris', 'luxury-elastico-gris-posterior', 'posterior'], ['Verde salvia', 'luxury-elastico-verde-salvia'], ['Verde salvia', 'luxury-elastico-verde-salvia-posterior', 'posterior'],
        ['Rosa', 'luxury-elastico-rosa'], ['Rosa', 'luxury-elastico-rosa-posterior', 'posterior']] },
    { id: 'gabardina', cat: 'pantalones', name: 'Pantalón chino de gabardina', line: 'Línea casual · Gabardina', price: 35, sizes: R(30, 46),
      desc: 'Pantalón chino en tela gabardina, de corte entallado y bota recogida. Cómodo, resistente y fácil de combinar con camisetas, polos o camisas.',
      feats: ['Tela gabardina', 'Corte chino entallado', 'Tallas 30 a 46'],
      variants: [['Beige', 'gabardina-beige-look'], ['Beige', 'gabardina-beige', 'colgado'], ['Azul marino', 'gabardina-azul-marino'], ['Blanco', 'gabardina-blanco'], ['Caqui', 'gabardina-caqui']] },
    { id: 'lino-relaxed', cat: 'pantalones', name: 'Pantalón de lino relaxed', line: 'Línea casual · Lino', price: 38, sizes: R(30, 42),
      desc: 'Pantalón de lino de caída relajada y estilo versátil. Una opción fresca para combinar con camisetas, polos o camisas.',
      feats: ['Lino', 'Caída relajada', 'Tallas 30 a 42'],
      variants: [['Beige natural', 'lino-pants-beige-natural'], ['Beige natural', 'lino-pants-beige-natural-lateral', 'lateral'], ['Azul marino', 'lino-pants-azul-marino'],
        ['Azul marino', 'lino-pants-azul-marino-lateral', 'lateral'], ['Negro', 'lino-pants-negro'], ['Negro', 'lino-pants-negro-lateral', 'lateral']] },
    { id: 'boyfriend', cat: 'jeans', name: 'Jeans Boyfriend', line: 'Línea denim · Corte boyfriend', price: 35, sizes: R(30, 38),
      desc: 'Jeans Boyfriend de silueta amplia y caída relajada. Una opción urbana y cómoda para combinar todos los días.',
      feats: ['Silueta amplia', 'Caída relajada', 'Tallas 30 a 38'],
      variants: [['Azul marino', 'boyfriend-azul-marino'], ['Negro', 'boyfriend-negro'], ['Gris', 'boyfriend-gris'], ['Celeste', 'boyfriend-celeste'],
        ['Café oscuro', 'boyfriend-cafe-oscuro'], ['Mocha', 'boyfriend-mocha'], ['Verde oliva', 'boyfriend-verde-oliva']] },
    { id: 'boyfriend-tobillo', cat: 'jeans', name: 'Jeans Boyfriend al tobillo', line: 'Línea denim · Tobillero', price: 35, sizes: R(30, 38),
      desc: 'Jeans de corte Boyfriend con silueta relajada y largo al tobillo. Un estilo casual y urbano para combinar a diario.',
      feats: ['Largo al tobillo', 'Silueta relajada', '9 colores'],
      variants: [['Azul medio', 'boyfriend-ankle-azul-medio'], ['Celeste', 'boyfriend-ankle-celeste'], ['Gris claro', 'boyfriend-ankle-gris-claro'], ['Gris hielo', 'boyfriend-ankle-gris-hielo'],
        ['Gris grafito', 'boyfriend-ankle-gris-grafito'], ['Negro', 'boyfriend-ankle-negro'], ['Café tierra', 'boyfriend-ankle-cafe-tierra'], ['Café mocha', 'boyfriend-ankle-cafe-mocha'],
        ['Verde oliva', 'boyfriend-ankle-verde-oliva']] },
    { id: 'columbia', cat: 'camisas', name: 'Camisa Columbia PFG Bahama II', line: 'Outdoor · Manga larga', price: 40, sizes: SHIRT,
      desc: 'Diseño clásico Columbia PFG con cuello camisero, cierre frontal de botones y dos bolsillos en el pecho. Funcional y versátil para un look casual.',
      feats: ['Manga larga', 'Dos bolsillos en el pecho', 'Estilo 1011621'],
      variants: [['Azul marino', 'columbia-azul-marino'], ['Blanco', 'columbia-blanco'], ['Negro', 'columbia-negro'], ['Gris grafito', 'columbia-gris-grafito'],
        ['Verde oliva', 'columbia-verde-oliva'], ['Beige arena', 'columbia-beige-arena']] },
    { id: 'lino-luxury', cat: 'camisas', name: 'Camisa de lino Luxury clásico', line: 'Colección luxury · Lino', price: 38, sizes: SHIRT,
      desc: 'Camisa de lino de estilo clásico y elegante, ideal para combinar con jeans o pantalón casual.',
      feats: ['Lino', 'Manga larga', 'Corte clásico'],
      variants: [['Blanco', 'lino-blanco-vista-completa'], ['Blanco', 'lino-blanco-detalle-detalle', 'detalle'], ['Negro', 'lino-negro'], ['Verde oliva', 'lino-verde-oliva'], ['Celeste claro', 'lino-celeste-claro']] },

  ];

  /* Orden de aparición: primero la línea de lino (pantalones y camisas), luego el resto en su orden */
  var FIRST = ['baggy', 'conjunto-lino', 'lino-aventure', 'camisa-lino', 'lino-evora', 'lino-relaxed', 'lino-luxury', 'recto',
    /* luego lo nuevo del catálogo actualizado */ 'milano', 'shirt-red', 'essentials-tee', 'cargo-elite', 'riviera', 'verona', 'urban-flex'];
  P = FIRST.map(function (id) { return P.filter(function (p) { return p.id === id; })[0]; }).filter(Boolean)
    .concat(P.filter(function (p) { return FIRST.indexOf(p.id) < 0; }));

  P.forEach(function (p) {
    p.variants = p.variants.map(function (v) { return { color: v[0], img: v[1], view: v[2] || '', hex: HEX[v[0]] || '#999' }; });
    var seen = {};
    p.colors = p.variants.filter(function (v) { if (v.view || seen[v.color]) return false; seen[v.color] = 1; return true; });
  });

  return {
    products: P,
    cats: [['todos', 'Todo'], ['best', 'Más vendidos'], ['pantalones', 'Pantalones'], ['conjuntos', 'Conjuntos'], ['jeans', 'Jeans'], ['camisas', 'Camisas'], ['camisetas', 'Camisetas'], ['bermudas', 'Bermudas']]
  };
})();
