/*!
 * Plano interactivo de vehículo — Car Crash Chapa y Pintura
 * Sin dependencias. Requiere planos-data.js (window.PLANOS_VEHICULO) y plano-vehiculo.css.
 *
 *   var plano = PlanoVehiculo.crear(document.getElementById('plano'), {
 *     tipo: 'sedan',                         // 'sedan' | 'suv' | 'minivan' | 'pickup'
 *     alTocar:  function (panel) {...},      // el usuario tocó una pieza  -> abrir el box de trabajos
 *     alCambiarTipo: function (tipo, descartadas) {...}   // se eligió otro tipo de vehículo
 *   });
 *   plano.marcar('capo', true);              // pinta la pieza como "con trabajo cargado"
 *   plano.setTipo('suv');                    // cambia el plano (las piezas que no existan se descartan)
 *   plano.marcadas();                        // ['capo','puerta_del_d', ...]
 *   plano.estado() / plano.cargar(estado)    // guardar en el presupuesto y reabrir en la orden de trabajo
 *
 * Cada panel: { id, base, lado:'der'|'izq'|'', nombre, grupo, num }
 * Convención del dibujo (frente hacia abajo): izquierda de la imagen = lado DERECHO del vehículo.
 * Si en tu taller se usa al revés, pasá { invertirLados: true }.
 */
(function (global) {
  'use strict';
  var NS = 'http://www.w3.org/2000/svg';
  function h(tag, attrs, parent, text) {
    var e = document.createElement(tag);
    for (var k in (attrs || {})) e.setAttribute(k, attrs[k]);
    if (text != null) e.textContent = text;
    if (parent) parent.appendChild(e);
    return e;
  }
  function s(tag, attrs, parent) {
    var e = document.createElementNS(NS, tag);
    for (var k in (attrs || {})) e.setAttribute(k, attrs[k]);
    if (parent) parent.appendChild(e);
    return e;
  }

  function crear(raiz, opts) {
    opts = opts || {};
    var DATA = global.PLANOS_VEHICULO;
    if (!DATA) throw new Error('Falta planos-data.js');
    var base = opts.rutaImagenes || '';
    var st = { tipo: null, marcadas: {}, activa: null };
    raiz.classList.add('pv');
    raiz.innerHTML = '';

    var cont = h('div', { 'class': 'pv-tipos', role: 'group', 'aria-label': 'Tipo de vehículo' }, raiz);
    var tipoBtns = {};
    DATA.tipos.forEach(function (t) {
      var b = h('button', { type: 'button', 'class': 'pv-tipo', 'aria-pressed': 'false', 'data-tipo': t.id }, cont);
      h('img', { src: base + DATA.planos[t.id].img, alt: '', loading: 'lazy' }, b);
      h('span', {}, b, t.nombre);
      b.addEventListener('click', function () { setTipo(t.id); });
      tipoBtns[t.id] = b;
    });

    var lienzo = h('div', { 'class': 'pv-lienzo' }, raiz);
    var izq = opts.invertirLados ? 'Izquierdo' : 'Derecho', der = opts.invertirLados ? 'Derecho' : 'Izquierdo';
    h('span', { 'class': 'pv-lado pv-lado-sup' }, lienzo, 'Trasera');
    h('span', { 'class': 'pv-lado pv-lado-inf' }, lienzo, 'Frente');
    h('span', { 'class': 'pv-lado pv-lado-izq' }, lienzo, izq);
    h('span', { 'class': 'pv-lado pv-lado-der' }, lienzo, der);
    var escena = h('div', { 'class': 'pv-escena' }, lienzo);
    var aviso = h('div', { 'class': 'pv-aviso', 'aria-live': 'polite' }, raiz);
    var leyenda = opts.leyenda === false ? null : h('ul', { 'class': 'pv-leyenda' }, raiz);

    var zonas = {}, nums = {}, items = {}, panelesActual = [];

    function lado(p) {
      if (!opts.invertirLados) return p.nombre;
      return p.nombre.replace(/ der\.$/, ' §').replace(/ izq\.$/, ' der.').replace(/ §$/, ' izq.');
    }

    function pintar() {
      Object.keys(zonas).forEach(function (id) {
        var m = !!st.marcadas[id];
        zonas[id].classList.toggle('pv-marcada', m);
        zonas[id].setAttribute('aria-pressed', m ? 'true' : 'false');
        zonas[id].classList.toggle('pv-activa', st.activa === id);
        nums[id].classList.toggle('pv-marcada', m);
        if (items[id]) items[id].classList.toggle('pv-marcada', m);
      });
    }

    function tocar(p) {
      st.activa = p.id; pintar();
      aviso.innerHTML = 'Zona: <b></b>'; aviso.querySelector('b').textContent = lado(p);
      if (opts.autoMarcar) st.marcadas[p.id] = !st.marcadas[p.id], pintar();
      if (opts.alTocar) opts.alTocar(p, api);
    }

    function dibujar(tid) {
      var pl = DATA.planos[tid];
      escena.innerHTML = '';
      var img = h('img', { src: base + pl.img, alt: 'Plano de inspección ' + tid, width: pl.w, height: pl.h, draggable: 'false' }, escena);
      var svg = s('svg', { 'class': 'pv-svg', viewBox: '0 0 ' + pl.w + ' ' + pl.h, role: 'group', 'aria-label': 'Piezas del vehículo' }, escena);
      var gz = s('g', {}, svg), gn = s('g', {}, svg);
      zonas = {}; nums = {}; items = {}; panelesActual = pl.paneles;
      var r = pl.w * 0.0165, fs = r * 1.15;
      pl.paneles.forEach(function (p) {
        var z = s('path', { d: p.d, 'class': 'pv-zona', 'fill-rule': 'evenodd', tabindex: '0', role: 'button', 'aria-label': lado(p), 'aria-pressed': 'false', 'data-id': p.id }, gz);
        z.addEventListener('click', function () { tocar(p); });
        z.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); tocar(p); } });
        zonas[p.id] = z;
        var g = s('g', { 'class': 'pv-num', 'pointer-events': 'none' }, gn);
        s('circle', { cx: p.c[0], cy: p.c[1], r: r }, g);
        var t = s('text', { x: p.c[0], y: p.c[1] + 0.5, 'font-size': fs }, g); t.textContent = p.num;
        nums[p.id] = g;
      });
      if (leyenda) {
        leyenda.innerHTML = '';
        var grupo = null;
        pl.paneles.slice().sort(function (a, b) { return grp(a) - grp(b) || a.num - b.num; }).forEach(function (p) {
          if (p.grupo !== grupo) { grupo = p.grupo; h('h4', {}, leyenda, grupo); }
          var li = h('li', {}, leyenda), b = h('button', { type: 'button' }, li);
          h('span', { 'class': 'pv-n' }, b, String(p.num)); h('span', {}, b, lado(p));
          b.addEventListener('click', function () { tocar(p); });
          items[p.id] = b;
        });
      }
      pintar();
    }
    var ORD = ['Carrocería', 'Puertas', 'Vidrios y espejos', 'Paragolpes y luces', 'Ruedas', 'Otros'];
    function grp(p) { var i = ORD.indexOf(p.grupo); return i < 0 ? 99 : i; }

    function setTipo(tid, silencioso) {
      if (!DATA.planos[tid] || tid === st.tipo) return;
      var previo = st.tipo;
      st.tipo = tid; st.activa = null;
      Object.keys(tipoBtns).forEach(function (k) { tipoBtns[k].setAttribute('aria-pressed', k === tid ? 'true' : 'false'); });
      dibujar(tid);
      var existen = {}; panelesActual.forEach(function (p) { existen[p.id] = 1; });
      var descartadas = Object.keys(st.marcadas).filter(function (id) { return st.marcadas[id] && !existen[id]; });
      descartadas.forEach(function (id) { delete st.marcadas[id]; });
      pintar();
      aviso.textContent = 'Tocá la pieza dañada para cargar los trabajos.';
      if (!silencioso && previo && opts.alCambiarTipo) opts.alCambiarTipo(tid, descartadas, api);
    }

    function marcar(id, v) { if (v === undefined) v = true; if (v) st.marcadas[id] = true; else delete st.marcadas[id]; pintar(); }
    function limpiar() { st.marcadas = {}; st.activa = null; pintar(); }
    function panel(id) { for (var i = 0; i < panelesActual.length; i++) if (panelesActual[i].id === id) return panelesActual[i]; return null; }

    var api = {
      setTipo: setTipo,
      getTipo: function () { return st.tipo; },
      marcar: marcar,
      marcadas: function () { return Object.keys(st.marcadas).filter(function (k) { return st.marcadas[k]; }); },
      activar: function (id) { st.activa = id; pintar(); },
      desactivar: function () { st.activa = null; pintar(); },
      panel: panel,
      paneles: function () { return panelesActual.slice(); },
      limpiar: limpiar,
      // Para guardar en el presupuesto y volver a cargar el mismo plano en la orden de trabajo:
      estado: function () { return { tipo: st.tipo, marcadas: api.marcadas() }; },
      cargar: function (e) {
        if (!e) return; if (e.tipo) setTipo(e.tipo, true); st.marcadas = {};
        (e.marcadas || []).forEach(function (id) { if (panel(id)) st.marcadas[id] = true; }); st.activa = null; pintar();
      },
      nombre: function (id) { var p = panel(id); return p ? lado(p) : id; },
      destruir: function () { raiz.innerHTML = ''; raiz.classList.remove('pv'); }
    };
    setTipo(opts.tipo || DATA.tipos[0].id, true);
    return api;
  }
  global.PlanoVehiculo = { crear: crear };
})(window);
