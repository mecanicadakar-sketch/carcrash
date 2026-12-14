# Plano por tipo de vehículo — Car Crash

Archivos (copiar juntos al sitio):
- `plano-vehiculo.js` + `plano-vehiculo.css` — componente sin dependencias
- `planos-data.js` — zonas tocables de los 4 planos (Sedán, SUV, Minivan, Pickup)
- `planos/*.jpg` — los dibujos
- `demo.html` — ejemplo funcionando (abrir en el navegador)

Uso:
    var plano = PlanoVehiculo.crear(document.getElementById('plano'), {
      tipo: 'sedan',
      alTocar: function (panel) { /* abrir el box de trabajos/precios de panel.id */ },
      alCambiarTipo: function (tipo, descartadas) { /* piezas que no existen en el nuevo tipo */ }
    });
    plano.marcar('capo', true);        // pieza con trabajo cargado (rojo)
    var e = plano.estado();            // {tipo, marcadas:[...]}  -> guardar con el presupuesto
    plano.cargar(e);                   // en la orden de trabajo: mismo vehículo y mismas piezas

Convención: izquierda del dibujo = lado DERECHO del vehículo (frente hacia abajo). Para invertir: `invertirLados: true`.
