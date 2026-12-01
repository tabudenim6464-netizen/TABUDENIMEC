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
    'Verde salvia': '#6f8a69', 'Rosa': '#e7a9b5',
    'Azul marino ': '#1d2945', 'Oliva': '#5f6449', 'Azul petróleo ': '#1f5b70'
  };

  var P = [
    /* ---------- Más vendidos (según WhatsApp de anuncios Meta, nov. 2026) ---------- */
    { id: 'sastrero-lino', cat: 'pantalones', name: 'Pantalón sastrero de lino', line: 'Old Money tailoring', price: 39.99, sizes: R(30, 44),
      badge: 'Más vendido', best: 1,
      desc: 'Pantalón sastrero en tela de lino: fresco, con pinzas y una caída elegante. El estilo perfecto a la hora de vestir.',
      feats: ['Tela de lino', 'Corte sastre con pinzas', 'Tallas 30 a 44'],
      variants: [['Beige', 'editorial-balcon'], ['Beige', 'editorial-piedra', 'look']] },
    { id: 'cargo', cat: 'pantalones', name: 'Pantalón táctico cargo', line: 'Línea urbana · Cargo', price: 38, sizes: R(30, 38),
      badge: 'Más pedido', best: 2,
      desc: 'Pantalón de estilo táctico cargo, con bolsillos laterales y silueta recta. Urbano y funcional para looks casuales y deportivos.',
      feats: ['Bolsillos cargo', 'Silueta recta', '10 colores'],
      variants: [['Azul marino', 'nike-cargo-azul-marino'], ['Negro', 'nike-cargo-negro'], ['Beige arena', 'nike-cargo-beige-arena'], ['Verde oliva', 'nike-cargo-verde-oliva'],
        ['Gris oscuro', 'nike-cargo-gris-oscuro'], ['Gris claro', 'nike-cargo-gris-claro'], ['Azul pizarra', 'nike-cargo-azul-pizarra'], ['Azul acero', 'nike-cargo-azul-acero'],
        ['Gris cemento', 'nike-cargo-gris-cemento'], ['Marrón topo', 'nike-cargo-marron-topo']] },
    { id: 'lino-elastico', cat: 'pantalones', name: 'Pantalón de lino con elástico', line: 'The linen edit', price: null, sizes: R(30, 40),
      badge: 'Top ventas', best: 3,
      desc: 'Lino fresco con ajuste elástico ultra cómodo y tonos neutros que combinan con absolutamente todo.',
      feats: ['Lino fresco', 'Cintura con elástico', 'Tonos neutros'],
      variants: [['Marrón', 'editorial-taburete']] },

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
      desc: 'Camisa de lino de estilo clásico y elegante, ideal para combinar con jeans, pantalón casual o bermudas.',
      feats: ['Lino', 'Manga larga', 'Corte clásico'],
      variants: [['Blanco', 'lino-blanco-vista-completa'], ['Blanco', 'lino-blanco-detalle-detalle', 'detalle'], ['Negro', 'lino-negro'], ['Verde oliva', 'lino-verde-oliva'], ['Celeste claro', 'lino-celeste-claro']] },

    /* ---------- Referencias anteriores ---------- */
    { id: 'lino-corta', cat: 'camisas', name: 'Camisa de lino manga corta', line: 'The linen edit', price: 35, sizes: SHIRT, contain: true,
      desc: 'Camisa de manga corta en lino con textura natural. Fresca, ligera y fácil de combinar con pantalón claro o denim.',
      feats: ['Manga corta', 'Lino texturizado', 'Corte regular'],
      variants: [['Beige', 'camisa-lino-beige'], ['Camel claro', 'camisa-lino-camel']] },
    { id: 'vestir', cat: 'camisas', name: 'Camisa de vestir', line: 'Tailored essentials', price: null, sizes: SHIRT, contain: true,
      desc: 'Camisa de manga larga para la oficina o la noche. Un básico que eleva cualquier look formal o smart-casual.',
      feats: ['Manga larga', 'Cuello clásico', 'Puño con botón'],
      variants: [['Azul marino', 'camisa-vestir-azul-marino'], ['Celeste', 'camisa-vestir-celeste'], ['Vinotinto', 'camisa-vestir-vinotinto'], ['Rosa pastel', 'camisa-vestir-rosa']] },
    { id: 'jean-premium', cat: 'jeans', name: 'Jean premium', line: 'Denim essentials', price: null, sizes: R(30, 40),
      desc: 'Jean de caída relajada y bota ligeramente recogida. Un básico que eleva cada outfit.',
      feats: ['Denim premium', 'Corte relajado', '5 bolsillos'],
      variants: [['Azul', 'jean-azul'], ['Gris', 'jean-gris'], ['Gris carbón', 'jean-carbon'], ['Mocha', 'pantalon-mocha']] },
    { id: 'bermuda-cargo', cat: 'bermudas', name: 'Bermuda cargo táctica', line: 'Utility edit', price: 30, sizes: R(30, 38), contain: true,
      desc: 'Bermuda cargo en tela táctica antifluido, cómoda y resistente para el día a día o el viaje.',
      feats: ['Antifluido', 'Bolsillos cargo', 'Corte regular'],
      variants: [['Negro', 'bermuda-cargo-negra'], ['Azul marino', 'bermuda-cargo-azul-marino'], ['Oliva', 'bermuda-cargo-oliva'], ['Azul petróleo', 'bermuda-cargo-petroleo']] }
  ];

  P.forEach(function (p) {
    p.variants = p.variants.map(function (v) { return { color: v[0], img: v[1], view: v[2] || '', hex: HEX[v[0]] || '#999' }; });
    var seen = {};
    p.colors = p.variants.filter(function (v) { if (v.view || seen[v.color]) return false; seen[v.color] = 1; return true; });
  });

  return {
    products: P,
    cats: [['todos', 'Todo'], ['best', 'Más vendidos'], ['pantalones', 'Pantalones'], ['jeans', 'Jeans'], ['camisas', 'Camisas'], ['bermudas', 'Bermudas']]
  };
})();
