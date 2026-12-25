/* Datos de la web de la Liga Interclub. Edita aquí y vuelve a generar la web. */
window.LIGA = {
  temporada: 2027,
  contacto: { email: 'ligainterclubcr@gmail.com', instagram: 'https://www.instagram.com/ligainterclub.cr/', oficina: 'Centro Comercial Campo Real, local 14, Alajuela' },

  clubes: [
    // División, nombre, ubicación, búsqueda para Google Maps, enlace de Waze (si se conoce)
    { d: 'DAVIBANK', n: 'Volea Escazú', u: 'Guachipelín, Escazú', q: 'Volea Padel & Pickleball Club Guachipelín Escazú', camp: 'Campeón 2025', w: 'https://waze.com/ul?ll=9.920695,-84.1461519&navigate=yes', logo: 'https://feriadelpadel2026.github.io/feria/liga-recursos/img/clubes/volea.png' },
    { d: 'DAVIBANK', n: 'Art Padel', u: 'Heredia, 300 m del cruce de La Valencia', q: 'Art Padel Club Heredia', camp: 'Campeón 2026', w: 'https://waze.com/ul/hd1u0tzq46', logo: 'https://feriadelpadel2026.github.io/feria/liga-recursos/img/clubes/art.png' },
    { d: 'DAVIBANK', n: 'X3 Padel Belén', u: 'La Ribera, Belén', q: 'X3 Padel Belén', w: 'https://waze.com/ul?ll=9.98642505,-84.1853229&navigate=yes', logo: 'https://feriadelpadel2026.github.io/feria/liga-recursos/img/clubes/x3.png' },
    { d: 'DAVIBANK', n: 'Padel Haus', u: 'Curridabat', q: 'Padel Haus Curridabat', w: 'https://waze.com/ul?ll=9.92061134,-84.03624828&navigate=yes', logo: 'https://feriadelpadel2026.github.io/feria/liga-recursos/img/clubes/haus.png' },
    { d: 'DAVIBANK', n: 'Puro Padel Aleste', u: 'Aleste, Curridabat', q: 'Puro Padel Aleste Curridabat', w: 'https://waze.com/ul?ll=9.92184316,-84.01867507&navigate=yes', logo: 'https://feriadelpadel2026.github.io/feria/liga-recursos/img/clubes/aleste.png' },
    { d: 'DAVIBANK', n: 'Concasa Padel Club', u: 'Centro Comercial Campo Real, Alajuela', q: 'Concasa Padel Club Campo Real Alajuela', w: 'https://waze.com/ul/hd1u0e78jg', logo: 'https://feriadelpadel2026.github.io/feria/liga-recursos/img/clubes/concasa.png' },
    { d: 'DAVIBANK', n: 'Volea Ciudad del Este', u: 'Ciudad del Este, Curridabat', q: 'Volea Ciudad del Este Curridabat', w: 'https://waze.com/ul?ll=9.90847093,-84.01730771&navigate=yes', logo: 'https://feriadelpadel2026.github.io/feria/liga-recursos/img/clubes/voleace.png' },
    { d: 'DAVIBANK', n: '+Padel', u: 'Lindora, Santa Ana', q: '+PADEL Lindora Santa Ana', w: 'https://waze.com/ul?ll=9.963157,-84.19737486&navigate=yes', logo: 'https://feriadelpadel2026.github.io/feria/liga-recursos/img/clubes/maspadel.png' },

    { d: 'VIVE+', n: 'Padel Zone', u: 'Guachipelín, Escazú', q: 'Padel Zone Guachipelín Escazú', w: 'https://waze.com/ul?ll=9.9172645,-84.1308277&navigate=yes', logo: 'https://feriadelpadel2026.github.io/feria/liga-recursos/img/clubes/zone.png' },
    { d: 'VIVE+', n: 'Reserva Escazú', u: 'San Antonio de Escazú', q: 'Reserva Sports & Social Club Escazú', w: 'https://waze.com/ul?ll=9.93362421,-84.14184805&navigate=yes', logo: 'https://feriadelpadel2026.github.io/feria/liga-recursos/img/clubes/reserva.png' },
    { d: 'VIVE+', n: 'Distrito Padel', u: 'Altos de Montenegro, Alajuela', q: 'Academia de Pádel Conejo Alajuela', w: 'https://waze.com/ul/hd1u15cfeu', logo: 'https://feriadelpadel2026.github.io/feria/liga-recursos/img/clubes/distrito.png' },
    { d: 'VIVE+', n: 'Padel Arena', u: 'Plaza Magnolia, carretera vieja a Tres Ríos', q: 'Padel Arena Plaza Magnolia Curridabat', w: 'https://waze.com/ul?ll=9.90948721,-84.00679766&navigate=yes', logo: 'https://feriadelpadel2026.github.io/feria/liga-recursos/img/clubes/arena.png' },
    { d: 'VIVE+', n: 'Puro Padel Furati', u: 'Complejo Furati, Pozos de Santa Ana', q: 'Puro Pádel Furati Santa Ana', w: 'https://waze.com/ul/hd1u0s3508', logo: 'https://feriadelpadel2026.github.io/feria/liga-recursos/img/clubes/furati.png' },
    { d: 'VIVE+', n: "D'Oly", u: 'Pozos de Santa Ana', q: "D'OLI PADEL Santa Ana", w: 'https://waze.com/ul?ll=9.94811124,-84.18378777&navigate=yes' },
    { d: 'VIVE+', n: 'Park Padel', u: 'San Francisco de Heredia, frente a Mall Oxígeno (apertura próxima)', q: 'Mall Oxígeno Heredia', w: 'https://waze.com/ul?q=Mall%20Oxigeno%20Heredia&navigate=yes', logo: 'https://feriadelpadel2026.github.io/feria/liga-recursos/img/clubes/park.png' },
    { d: 'VIVE+', n: 'Estación & PA', u: 'Plaza Diagonal, Alajuela · Las Canchas del Pa, San Joaquín de Flores', q: 'Estación Pádel Plaza Diagonal Alajuela', w: 'https://waze.com/ul?ll=10.00928196,-84.20751225&navigate=yes' },

    { d: 'Oeste', n: 'Tribu Padel', u: 'Parque Estrella de Paraíso, Curime (Liberia)', q: 'Tribu Pádel CR Curime Liberia', w: 'https://waze.com/ul?q=Tribu%20Padel%20Curime%20Liberia&navigate=yes' },
    { d: 'Oeste', n: 'Playa del Coco', u: 'Playas del Coco, Sardinal', q: 'Padel Now Playas del Coco', w: 'https://waze.com/ul?q=Padel%20Now%20Playas%20del%20Coco&navigate=yes' },
    { d: 'Oeste', n: 'Tamarindo', u: 'Tamarindo, Guanacaste', q: 'Play Padel Tamarindo', w: 'https://waze.com/ul?ll=10.31923798,-85.8117619&navigate=yes' }
  ],

  divisiones: [
    { id: 'DAVIBANK', nombre: 'Liga DAVIBANK', nivel: 'Primera división', cats: '2ª, 3ª, 4ª y 5ª', txt: '8 clubes a ida y vuelta: 7 jornadas en casa y 7 fuera. Los 8 juegan el Play-Off (cuartos, semis y final). El último de la fase regular desciende.' },
    { id: 'VIVE+', nombre: 'Liga VIVE+', nivel: 'Segunda división', cats: '3ª, 4ª, 5ª y 6ª', txt: '8 clubes a ida y vuelta. Los 7 primeros y el campeón de la División Oeste juegan el Play-Off. El campeón asciende.' },
    { id: 'Oeste', nombre: 'División Oeste', nivel: 'Regional', cats: '3ª, 4ª, 5ª y 6ª', txt: '3 clubes de Guanacaste a doble ida y vuelta: 4 jornadas en casa y 4 fuera. El campeón entra al Play-Off de la Liga VIVE+.' }
  ],

  // Calendario nacional 2027 (fechas de la presentación de temporada, 22 dic 2026)
  calendario: [
    { f: '2027-01-23', t: 'La Fiesta del Padel', s: 'Premiación 2026, Feria del Padel, exhibición de Sanyo Gutiérrez y presentación de la temporada 2027 · Volea Escazú, 4:00 p.m.', tipo: 'evento', url: 'fiesta.html' },
    { f: '2027-02-10', fin: '2027-02-13', t: 'Curso de árbitros', s: '20 plazas · Colegio de Árbitros de la Liga', tipo: 'formacion' },
    { f: '2027-03-20', t: 'Liga · Jornada 1', tipo: 'liga' },
    { f: '2027-04-17', t: 'Liga · Jornada 2', tipo: 'liga' },
    { f: '2027-04-24', t: 'Liga · Jornada 3', s: 'La División Oeste descansa', tipo: 'liga' },
    { f: '2027-05-08', t: 'Liga · Jornada 4', tipo: 'liga' },
    { f: '2027-05-22', t: 'Liga · Jornada 5', tipo: 'liga' },
    { f: '2027-05-23', t: 'Series Nacionales · Fecha 1', tipo: 'series' },
    { f: '2027-06-12', t: 'Liga · Jornada 6', tipo: 'liga' },
    { f: '2027-06-13', t: 'Series Nacionales · Fecha 2', tipo: 'series' },
    { f: '2027-06-19', t: 'Liga · Jornada 7', tipo: 'liga' },
    { f: '2027-06-20', t: 'Series Nacionales · Fecha 3', tipo: 'series' },
    { f: '2027-07-03', t: 'Liga · Jornada 8', tipo: 'liga' },
    { f: '2027-07-04', t: 'Series Nacionales · Fecha 4', tipo: 'series' },
    { f: '2027-07-17', t: 'Liga · Jornada 9', tipo: 'liga' },
    { f: '2027-07-18', t: 'Series Nacionales · Fecha 5', tipo: 'series' },
    { f: '2027-07-30', fin: '2027-08-08', t: 'Curso de técnicos', tipo: 'formacion' },
    { f: '2027-07-31', t: 'Liga · Jornada 10', tipo: 'liga' },
    { f: '2027-08-01', t: 'Series Nacionales · Fecha 6', tipo: 'series' },
    { f: '2027-08-07', t: 'Liga · Jornada 11', s: 'La División Oeste descansa', tipo: 'liga' },
    { f: '2027-08-14', t: 'Liga · Jornada 12', tipo: 'liga' },
    { f: '2027-09-04', t: 'Liga · Jornada 13', tipo: 'liga' },
    { f: '2027-09-10', fin: '2027-09-12', t: 'Series Nacionales · Torneo final', tipo: 'series' },
    { f: '2027-09-18', t: 'Liga · Jornada 14', s: 'Fin de la fase regular', tipo: 'liga' },
    { f: '2027-10-23', t: 'Play-Off · Cuartos de final', s: 'En el club del mejor clasificado', tipo: 'playoff' },
    { f: '2027-11-06', t: 'Play-Off · Semifinales', s: 'En el club del mejor clasificado', tipo: 'playoff' },
    { f: '2027-11-20', t: 'Play-Off · Finales DAVIBANK y VIVE+', s: 'Sedes elegidas por candidatura', tipo: 'playoff' }
  ],

  patrocinadores: [
    { n: 'DAVIbank', logo: 'https://feriadelpadel2026.github.io/feria/liga-recursos/img/icono.png', r: 'Patrocinador principal · da nombre a la Primera división', url: '' },
    { n: 'VIVE+', r: 'Da nombre a la Segunda división', url: '' },
    { n: 'HEAD', r: 'Pelota oficial de la Liga y de las Series Nacionales', url: '' },
    { n: 'Padel Flow', r: 'App oficial de la Liga y de las Series Nacionales', url: 'https://thepadelflow.com/' }
  ],

  padelflow: {
    web: 'https://thepadelflow.com/',
    ios: 'https://apps.apple.com/cr/app/padelflow/id6762641305',
    android: '' // pendiente: enlace de Google Play
  },

  // Backend de Apps Script (mismo que la feria)
  api: 'https://script.google.com/macros/s/AKfycbwkk3zo0yavWLoektsBCOvCFVWp6XISPHTYYReiTYn5uhiq8i1CI4m5vRBt3vf3Krx-RQ/exec'
};
