# Requerimientos de Negocio y Producto — LokiraStore

> Documento vivo del proyecto. Centraliza todas las definiciones acordadas con el negocio para **v1 (MVP)** y deja registradas las ampliaciones previstas para **v2 / futuro**. Se actualiza a medida que surgen nuevas definiciones.

---

## 1. Identidad de Marca y Estética

- **Nombre de la tienda:** **LokiraStore** (`Lokira`).
- **Logo:** La marca ya cuenta con **logo propio** _(pendiente recibir archivo en PNG transparente / SVG para integrarlo en header, favicon y metadata Open Graph)_.
- **Dirección visual buscada:** Combinación de tres referencias clave:
  1. **Look editorial / moderno de alto contraste:** Grilla limpia tipo _lookbook_ con fotos verticales grandes donde la ropa es protagonista, títulos de impacto (ej. _NUEVA COLECCIÓN_) y botones oscuros de alto contraste.
  2. **E-commerce ágil y scaneable (100% mobile-first):** Tarjetas aireadas con bordes suaves, categorías claras, badges de novedad/destacado y un color acento puntual para llamadas a la acción o avisos.
  3. **Calidez boutique femenina:** Fondos neutros suaves (blanco hueso / crema / arena), bloques editoriales delicados y equilibrio entre tipografía con personalidad en títulos y tipografía muy legible en precios y talles.
- **Paleta base elegida:** Línea **Boutique Cálida** con giro moderno/indie — crema `#F5EFEA`, taupe `#C9BFB5`, durazno `#F5DFCE` y carbón `#2D251F` _(sujeta a ajuste fino usando los colores del logo oficial de Lokira y fotos reales una vez entregados)_.

---

## 2. Catálogo, Volumen y Variantes

- **Volumen estimado:** Menos de **50 prendas activas** en promedio al mismo tiempo; el sistema y la paginación se diseñan holgadamente para soportar **100+ prendas activas** sin perder velocidad.
- **Categorías:** _(Pendiente confirmar listado inicial con la dueña, ej. Remeras, Tops, Pantalones, Vestidos, Abrigos, Conjuntos)._
- **Talles soportados:** `XS`, `S`, `M`, `L`, `XL`, y `Único` _(permitiendo cargar variantes flexibles por si aparece un talle numérico o especial)._
- **Colores y stock:** Stock independiente por combinación `{ talle, color }` dentro de cada prenda.
- **Política de precios (v1):**
  - **Precio único por prenda** (no varía según el talle ni el color).
  - Precios en pesos argentinos (ARS) expresados en enteros.
- **Gestión de prendas discontinuadas:** Borrado lógico (`activo: false`) para ocultar prendas viejas de la tienda pública sin romper el historial ni la cancelación de pedidos anteriores.

---

## 3. Medios de Pago y Promociones

### Alcance v1 (MVP)

- **Medios de pago activos:**
  1. **Transferencia bancaria**
  2. **Efectivo**
- **Descuentos:** **Sin descuento por medio de pago** en v1 (mismo precio para transferencia y efectivo).
- **Flujo de cobro:** El pago se coordina y confirma directamente por **WhatsApp** una vez registrado el pedido en la web.

### Alcance Futuro (v2+)

- **Descuentos configurables:** Posibilidad de habilitar a futuro un porcentaje de descuento por pago en transferencia/efectivo o códigos promocionales/precios tachados por prenda.
- **Pagos online:** Integración con **MercadoPago (Checkout Pro + Webhooks)** para acreditar pagos automáticamente y pasar el pedido a `confirmado`.

---

## 4. Entregas y Envíos

### Alcance v1 (MVP)

- **Modalidades disponibles en Checkout:**
  1. **Punto de encuentro:** Coordinación de lugar y horario por WhatsApp.
  2. **Envío (Uber Envíos / mensajería a coordinar):** El costo y la dirección exacta/franja horaria se terminan de coordinar directamente por **WhatsApp** (el checkout solicita zona/barrio o dirección de referencia opcional sin cotizar envío automático).

### Alcance Futuro (v2+)

- **Integración con correo nacional** (ej. Correo Argentino / Andreani / Envíopack) con cálculo de envío y código de seguimiento.

---

## 5. Pedidos, Reservas de Stock y Notificaciones

- **Checkout sin registro obligatorio (Guest Checkout):**
  - La clienta selecciona prendas/talles/colores, completa datos mínimos (Nombre, WhatsApp, modalidad de entrega y medio de pago preferido) y confirma.
  - El backend registra el pedido en estado `pendiente` y **descuenta/reserva el stock de forma atómica**.
- **Tiempo de reserva por defecto:** **24 horas** como referencia estándar.
  - En el panel `/admin/pedidos`, los pedidos `pendiente` que superen las 24 hs se mostrarán con un **indicador visual** (sin cancelación automática agresiva, dado que algunas clientas demoran un poco más y la dueña prefiere decidir manualmente cuándo liberar el stock con 1 toque).
- **WhatsApp comercial:**
  - En producción, el botón/redirección `wa.me` envía el resumen del pedido al **WhatsApp comercial de LokiraStore**.
  - **Configuración mediante variable de entorno** (`WHATSAPP_COMERCIAL_NUMERO`): durante desarrollo y pruebas se utiliza un número de prueba propio (sin hardcodear ningún número en el código fuente) y al salir a producción se reemplaza por el número comercial real.
- **Notificaciones internas (Admin):**
  - Aviso push automático vía **Bot de Telegram** apenas entra un pedido nuevo en la web, incluyendo detalle de prendas/talles y link directo `wa.me` al número de la clienta (útil para desarrollo, pruebas y como respaldo en producción si la clienta cierra el navegador antes de mandar el mensaje por WhatsApp).

---

## 6. Pendientes por Confirmar con el Negocio

- [ ] Recibir archivo del **logo oficial de Lokira** (y confirmar si aporta un color acento propio).
- [ ] Confirmar **listado de categorías iniciales** del menú.
- [x] Confirmar propuesta estética base (**Boutique Cálida moderna**; ajuste fino de acento al recibir el logo).
- [ ] _(Al pasar a producción)_ Cargar el número de **WhatsApp comercial** real en las variables de entorno.
