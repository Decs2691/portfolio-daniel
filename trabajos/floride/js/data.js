/* FloRide demo — datos 100 % ficticios / 100% fictional data.
   Nombres, teléfonos (407) 555-01xx, placas, direcciones y códigos inventados. */
(function (g) {
  'use strict';

  var STATION = 'FRX1 — Orlando';

  var USER = {
    name: 'Taylor Brandt',
    title: 'Operations Manager',
    id: 'OM-DEMO',
    station: STATION
  };

  /* name, score, 6-week history, address (fictional) */
  var RAW = [
    ['Nora Quill',       95, [91, 92, 93, 94, 94, 95], '101 Heron Court, Orlando, FL 32800'],
    ['Thane Marlowe',     91, [86, 88, 87, 90, 90, 91], '102 Heron Court, Orlando, FL 32800'],
    ['Iris Calloway',    88, [84, 85, 85, 86, 87, 88], '103 Sample Lane, Winter Park, FL 32800'],
    ['Dario Vance',      87, [82, 85, 79, 88, 84, 87], '104 Sample Lane, Orlando, FL 32800'],
    ['Pia Lindqvist',    71, [78, 74, 72, 69, 70, 71], '105 Demo Terrace, Sanford, FL 32800'],
    ['Basil Okoro',      62, [66, 63, 61, 60, 61, 62], '106 Demo Terrace, Apopka, FL 32800'],
    ['Wren Tolliver',    84, [80, 81, 83, 82, 84, 84], '107 Palmetto Row, Kissimmee, FL 32800'],
    ['Hugo Ferrante',    90, [87, 88, 89, 90, 89, 90], '108 Palmetto Row, Orlando, FL 32800'],
    ['Selma Draycott',   79, [75, 77, 78, 76, 78, 79], '109 Magnolia Way, Orlando, FL 32800'],
    ['Rafe Ashworth',    93, [90, 91, 92, 92, 93, 93], '110 Magnolia Way, Lake Mary, FL 32800'],
    ['Lila Penhale',     86, [83, 84, 84, 85, 86, 86], '111 Osprey Circle, Oviedo, FL 32800'],
    ['Orin Beckett',     68, [72, 70, 69, 66, 67, 68], '112 Osprey Circle, Orlando, FL 32800'],
    ['Tessa Valmont',    82, [79, 80, 81, 82, 81, 82], '113 Cypress Bend, Windermere, FL 32800'],
    ['Cyrus Dunmore',    77, [74, 75, 76, 78, 77, 77], '114 Cypress Bend, Orlando, FL 32800'],
    ['Mara Linwood',     89, [85, 86, 88, 88, 89, 89], '115 Egret Place, Celebration, FL 32800'],
    ['Emil Rask',        92, [88, 90, 91, 91, 92, 92], '116 Egret Place, Orlando, FL 32800'],
    ['Odette Brisco',    74, [71, 72, 73, 75, 73, 74], '117 Bayou Street, Altamonte Springs, FL 32800'],
    ['Felix Haverly',    85, [81, 83, 84, 84, 85, 85], '118 Bayou Street, Orlando, FL 32800'],
    ['Juno Calder',      81, [78, 79, 80, 80, 82, 81], '119 Sawgrass Mews, Kissimmee, FL 32800'],
    ['Ansel Pruitt',     90, [86, 88, 88, 89, 90, 90], '120 Sawgrass Mews, Orlando, FL 32800'],
    ['Greta Holloway',   76, [73, 74, 75, 77, 76, 76], '121 Lakeview Demo Dr, Apopka, FL 32800'],
    ['Kofi Landry',      83, [80, 81, 82, 83, 82, 83], '122 Lakeview Demo Dr, Orlando, FL 32800'],
    ['Ruth Ellery',      88, [84, 86, 86, 87, 88, 88], '123 Willet Loop, Sanford, FL 32800'],
    ['Milo Trent',       80, [77, 78, 79, 79, 80, 80], '124 Willet Loop, Orlando, FL 32800']
  ];

  var OFFS = [5, 1, -7, 3, -2, -12];
  var MNAMES = [
    ['Delivered & Received', 'DNR'], ['On-Time Delivery', 'OTD'], ['Photo on Delivery', 'POD'],
    ['Customer Feedback', 'CSAT'], ['Safe Driving Score', 'SDS'], ['Proper Park Sequence', 'PPS']
  ];

  function tierOf(s) { return s >= 90 ? 'Platinum' : s >= 80 ? 'Gold' : s >= 70 ? 'Silver' : 'Bronze'; }

  var DRIVERS = RAW.map(function (r, i) {
    var n = i + 1;
    var num = (n < 10 ? '0' : '') + n;
    return {
      id: 'FD-31' + num,
      name: r[0],
      score: r[1],
      tier: tierOf(r[1]),
      hist: r[2],
      phone: '(407) 555-01' + num,
      addr: r[3],
      van: 'FR-' + (100 + n),
      wave: Math.floor(i / 6) + 1,
      pos: (i % 6) + 1,
      metrics: MNAMES.map(function (m, k) {
        var v = r[1] + OFFS[k] + ((i + k) % 3) - 1;
        return { name: m[0], abbr: m[1], score: Math.max(40, Math.min(100, v)) };
      })
    };
  });

  var STANDBY = [
    { id: 'FD-3201', name: 'Nadine Corbin',   phone: '(407) 555-0125', score: 80 },
    { id: 'FD-3202', name: 'Joel Pemberton',  phone: '(407) 555-0126', score: 78 }
  ];

  var WAVE_TIMES = ['7:00 AM', '7:45 AM', '8:30 AM', '9:15 AM'];

  /* zone, stops, status, pct */
  var ROUTE_SPEC = [
    ['Orlando Central', 148, 'Active', 62], ['Lake Nona', 132, 'Active', 74], ['Winter Park', 119, 'Active', 71],
    ['Kissimmee', 155, 'Active', 69], ['Sanford', 108, 'Delayed', 33], ['Apopka', 141, 'Active', 80],
    ['Hunter\'s Creek', 127, 'Completed', 100], ['Lake Mary', 98, 'Active', 58], ['Oviedo', 122, 'Active', 66],
    ['Windermere', 113, 'Active', 52], ['Celebration', 136, 'Active', 47], ['Altamonte Springs', 117, 'Completed', 100],
    ['Orlando East', 144, 'Active', 55], ['Dr. Phillips', 129, 'Active', 49], ['Clermont', 138, 'Active', 41],
    ['Maitland', 104, 'Completed', 100], ['Longwood', 111, 'Active', 44], ['Casselberry', 96, 'Delayed', 28],
    ['Ocoee', 125, 'Active', 36], ['Winter Garden', 133, 'Active', 31], ['Lake Buena Vista', 121, 'Active', 22],
    ['Orlando South', 150, 'Active', 18], ['Pine Hills', 118, 'Not Started', 0], ['Conway', 109, 'Not Started', 0]
  ];

  var ROUTES = ROUTE_SPEC.map(function (s, i) {
    var d = DRIVERS[i];
    return {
      id: 'RT-' + (101 + i),
      driver: d.name,
      driverId: d.id,
      zone: s[0],
      stops: s[1],
      status: s[2],
      pct: s[3],
      wave: d.wave
    };
  });
  /* una ruta sin conductor para la interacción de asignación */
  ROUTES[23].driver = null;
  ROUTES[23].driverId = null;

  var FLEET_SPEC = [
    // status, mileage, last inspection, fuel %
    ['Active', 87420, 'May 20', 78], ['Active', 62100, 'May 22', 91], ['Active', 44780, 'May 21', 65],
    ['Active', 51230, 'May 19', 70], ['Issue', 103850, 'May 18', 45], ['Active', 118200, 'May 15', 82],
    ['Active', 38900, 'May 22', 88], ['Active', 70460, 'May 21', 54], ['Active', 29810, 'May 23', 93],
    ['Active', 95440, 'May 17', 61], ['Active', 47320, 'May 20', 74], ['Active', 66780, 'May 22', 69],
    ['Active', 81150, 'May 19', 57], ['Active', 54090, 'May 21', 83], ['Active', 92310, 'May 16', 40],
    ['Active', 33670, 'May 23', 96], ['Active', 77520, 'May 18', 63], ['Active', 59840, 'May 22', 72],
    ['Active', 41200, 'May 20', 85], ['Active', 108760, 'May 14', 49], ['Active', 36450, 'May 23', 90],
    ['Active', 72980, 'May 19', 58], ['In Service', 99050, 'May 10', 100], ['Active', 28340, 'May 22', 87]
  ];
  var PLATE_L = ['DMA', 'DMB', 'DMC', 'DMD'];
  var FLEET = FLEET_SPEC.map(function (f, i) {
    return {
      id: 'FR-' + (101 + i),
      plate: PLATE_L[i % 4] + '-' + (1001 + i * 7),
      driver: DRIVERS[i].name,
      status: f[0],
      mileage: f[1],
      lastInsp: f[2],
      fuel: f[3]
    };
  });
  FLEET[22].driver = '—';

  var INCIDENTS = [
    { id: 'INC-204', date: 'May 26 · 10:14 AM', driver: DRIVERS[4].name, van: 'FR-105', type: 'Vehicle Issue',
      desc: 'Van overheating warning light. Pulled over safely at a fuel station on US-17.', status: 'Open', priority: 'high' },
    { id: 'INC-203', date: 'May 26 · 8:52 AM', driver: DRIVERS[5].name, van: 'FR-106', type: 'Customer Report',
      desc: 'Customer claims a package was delivered to the wrong address. Photo on delivery attached.', status: 'In Review', priority: 'medium' },
    { id: 'INC-202', date: 'May 25 · 3:30 PM', driver: DRIVERS[2].name, van: 'FR-103', type: 'Accident',
      desc: 'Minor parking lot contact. No injuries. Photos submitted to dispatch.', status: 'Closed', priority: 'low' },
    { id: 'INC-201', date: 'May 25 · 11:05 AM', driver: DRIVERS[11].name, van: 'FR-112', type: 'Vehicle Issue',
      desc: 'Front left tire losing pressure slowly. Replaced at the station before the PM wave.', status: 'Closed', priority: 'low' }
  ];

  var REPORT_CARDS = [
    { title: 'Weekly Performance Report', desc: 'Driver scores, tiers and improvements for May 19–25.', date: 'May 25, 2026', type: 'PDF' },
    { title: 'Monthly Operations Summary', desc: 'Route completion, incidents and fleet status for May 2026.', date: 'May 31, 2026', type: 'PDF' },
    { title: 'Attendance & Punctuality', desc: 'Check-in records and patterns for the current month.', date: 'May 26, 2026', type: 'XLSX' },
    { title: 'Incident Log', desc: 'All incidents from the past 30 days with resolutions.', date: 'May 26, 2026', type: 'PDF' },
    { title: 'Coaching Sessions Log', desc: '1-on-1 sessions completed and driver improvement tracking.', date: 'May 24, 2026', type: 'PDF' },
    { title: 'Fleet Maintenance Log', desc: 'Van mileage, inspections and service history.', date: 'May 22, 2026', type: 'XLSX' }
  ];

  var AVG = Math.round(DRIVERS.reduce(function (a, d) { return a + d.score; }, 0) / DRIVERS.length * 10) / 10;
  var WEEKS = ['Apr 14', 'Apr 21', 'Apr 28', 'May 5', 'May 12', 'May 19'];
  var TRENDS = {
    routes: [118, 121, 119, 124, 122, 126],
    otd:    [89.4, 90.1, 88.7, 91.2, 92.0, 92.8],
    score:  [80.9, 81.4, 80.2, 82.6, 82.9, AVG]
  };

  var ANNOUNCEMENTS = [
    { title: 'Extra routes available — Saturday May 30', body: '8 open routes this Saturday. Flat pay plus tips.', from: 'Riley Hartwell · Operations', urgent: true },
    { title: 'Van inspection week', body: 'All vehicles must pass inspection by Friday May 29.', from: 'Avery Lang · Leadership', urgent: false }
  ];

  g.DB = {
    STATION: STATION, USER: USER, DRIVERS: DRIVERS, STANDBY: STANDBY, WAVE_TIMES: WAVE_TIMES,
    ROUTES: ROUTES, FLEET: FLEET, INCIDENTS: INCIDENTS, REPORT_CARDS: REPORT_CARDS,
    WEEKS: WEEKS, TRENDS: TRENDS, ANNOUNCEMENTS: ANNOUNCEMENTS, tierOf: tierOf
  };
})(typeof window !== 'undefined' ? window : globalThis);
