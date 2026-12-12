/* Datos 100 % ficticios para la demo. Dinero en centavos. */
window.DEMO_SEED = {
  month: "Diciembre",
  todayDay: 11,
  incomeCents: 684000,
  people: { ana: "Ana", leo: "Leo" },
  categories: [
    { id: "vivienda", name: "Vivienda", color: "var(--c1)", budget: 170000 },
    { id: "comida", name: "Comida", color: "var(--c2)", budget: 72000 },
    { id: "transporte", name: "Transporte", color: "var(--c3)", budget: 36000 },
    { id: "servicios", name: "Servicios", color: "var(--c4)", budget: 28000 },
    { id: "salud", name: "Salud", color: "var(--c5)", budget: 12000 },
    { id: "ocio", name: "Ocio", color: "var(--c6)", budget: 15000 },
    { id: "hogar", name: "Hogar", color: "var(--c7)", budget: 10000 }
  ],
  tx: [
    { id: 1, day: 1, desc: "Renta mensual", cat: "vivienda", amt: 165000, who: "ana" },
    { id: 2, day: 2, desc: "Compra grande, Súper Verde", cat: "comida", amt: 21840, who: "leo" },
    { id: 3, day: 3, desc: "Gasolina, Estación Norte", cat: "transporte", amt: 4520, who: "ana" },
    { id: 4, day: 4, desc: "Internet y teléfono", cat: "servicios", amt: 11900, who: "leo" },
    { id: 5, day: 5, desc: "Electricidad", cat: "servicios", amt: 9480, who: "ana" },
    { id: 6, day: 6, desc: "Almuerzo en Café Lúpulo", cat: "comida", amt: 2860, who: "leo" },
    { id: 7, day: 7, desc: "Farmacia Central", cat: "salud", amt: 3790, who: "ana" },
    { id: 8, day: 8, desc: "Cine y palomitas", cat: "ocio", amt: 4600, who: "leo" },
    { id: 9, day: 9, desc: "Frutas y verduras, mercado local", cat: "comida", amt: 7310, who: "ana" },
    { id: 10, day: 9, desc: "Gasolina, Estación Norte", cat: "transporte", amt: 4180, who: "leo" },
    { id: 11, day: 10, desc: "Lámparas y bombillos", cat: "hogar", amt: 3850, who: "ana" },
    { id: 12, day: 10, desc: "Cena con amigos", cat: "comida", amt: 6240, who: "leo" },
    { id: 13, day: 11, desc: "Peaje y parqueo", cat: "transporte", amt: 1150, who: "ana" }
  ],
  spark: [4200, 9800, 3100, 15600, 2400, 6100, 12800, 3300, 7900, 21800, 5600, 8700, 10400, 2300],
  bills: [
    { id: 1, name: "Seguro vehicular", day: 8, amt: 8900, paid: false },
    { id: 2, name: "Agua y alcantarillado", day: 10, amt: 5400, paid: false },
    { id: 3, name: "Gimnasio", day: 11, amt: 3500, paid: false },
    { id: 4, name: "Suscripción de streaming", day: 14, amt: 1599, paid: false },
    { id: 5, name: "Cuota del préstamo de muebles", day: 18, amt: 7500, paid: false },
    { id: 6, name: "Aseo del edificio", day: 20, amt: 4000, paid: true }
  ],
  cards: [
    { id: 1, name: "Tarjeta Aurora", issuer: "Banco Ejemplo", holder: "Ana", last: "", limit: 500000, bal: 118000, dueDay: 19 },
    { id: 2, name: "Tarjeta Cobalto", issuer: "Banco Ejemplo", holder: "Leo", last: "", limit: 300000, bal: 189000, dueDay: 22 },
    { id: 3, name: "Tarjeta Brisa", issuer: "Cooperativa Demo", holder: "Compartida", last: "", limit: 200000, bal: 21000, dueDay: 27 }
  ],
  items: [
    { id: 1, name: "Leche", qty: "2 L", aisle: "Lácteos", price: 750, status: "needed" },
    { id: 2, name: "Huevos", qty: "1 docena", aisle: "Lácteos", price: 520, status: "needed" },
    { id: 3, name: "Queso fresco", qty: "400 g", aisle: "Lácteos", price: 980, status: "in_cart" },
    { id: 4, name: "Tomates", qty: "1 kg", aisle: "Frutas y verduras", price: 460, status: "needed" },
    { id: 5, name: "Aguacates", qty: "4", aisle: "Frutas y verduras", price: 680, status: "in_cart" },
    { id: 6, name: "Bananos", qty: "1 racimo", aisle: "Frutas y verduras", price: 310, status: "needed" },
    { id: 7, name: "Pechuga de pollo", qty: "1 kg", aisle: "Carnes", price: 1190, status: "needed" },
    { id: 8, name: "Arroz", qty: "2 kg", aisle: "Despensa", price: 640, status: "needed" },
    { id: 9, name: "Café molido", qty: "500 g", aisle: "Despensa", price: 1150, status: "needed" },
    { id: 10, name: "Papel higiénico", qty: "12 rollos", aisle: "Hogar", price: 1390, status: "needed" }
  ],
  activity: [
    { who: "leo", text: "marcó la lista del mercado: Queso fresco", when: "hace 12 min" },
    { who: "ana", text: "anotó un gasto de $11.50, Peaje y parqueo", when: "hace 1 h" },
    { who: "leo", text: "pagó la cena con amigos ($62.40)", when: "ayer" },
    { who: "ana", text: "pagó la electricidad ($94.80)", when: "hace 6 días" }
  ]
};
