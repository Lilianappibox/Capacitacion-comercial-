export const MODULES = [
  {
    id: 'ondemand',
    titulo: 'Pibox On Demand',
    emoji: '⚡',
    color: '#FF6B35',
    descripcion: 'Servicio de mensajería exprés con asignación inteligente al driver más cercano.',
    detalle: `Pibox On Demand conecta la logística con agilidad inteligente. Utiliza georreferenciación e inteligencia artificial para localizar y asignar en tiempo real al driver más cercano al punto de recogida, garantizando el tiempo de entrega más eficiente posible.

**¿Cómo funciona?**
• El cliente solicita un servicio desde la plataforma web o app
• El sistema geolocaliza el conductor más cercano
• Se asigna automáticamente y el conductor se dirige al punto de recogida
• El cliente puede rastrear en tiempo real su envío
• El servicio puede ser moto o vehículo de carga según el peso

**Ventajas clave:**
• Asignación en tiempo real
• Trazabilidad completa del envío
• Confirmación de entrega con evidencias fotográficas
• Disponible en múltiples ciudades

**Casos de uso ideales:**
• Ecommerce con envíos del mismo día
• Restaurantes y dark kitchens
• Farmacias y tiendas de conveniencia
• Documentos y contratos urgentes`,
    puntos: 100,
  },
  {
    id: 'programado',
    titulo: 'Pibox Programado',
    emoji: '🗓️',
    color: '#4A148C',
    descripcion: 'Planificación anticipada de rutas y bloques de horas con conductor asignado.',
    detalle: `Pibox Programado permite optimizar la logística con planificación inteligente. A través de la plataforma se programa y asigna de forma anticipada un conductor con vehículo específico, transformando las solicitudes en operaciones estructuradas.

**Modalidades:**
1. **Bloque de Horas**: Reserva un conductor por un período de tiempo (4 a 12 horas). Ideal para operaciones continuas con múltiples entregas.
2. **Rutas**: Programa múltiples paradas de entrega en una ruta optimizada. El sistema calcula el orden más eficiente.

**Proceso de creación de rutas:**
• Cargar el template con todas las direcciones de entrega
• El sistema optimiza el orden de entrega
• Se asigna un conductor específico
• Seguimiento en tiempo real de cada parada

**Proceso de reserva por horas:**
• Seleccionar ciudad y tipo de vehículo
• Definir duración (4-12 horas)
• El conductor es asignado al inicio del turno
• Se pueden asignar servicios hijos durante la reserva`,
    puntos: 120,
  },
  {
    id: 'picarga',
    titulo: 'Picarga',
    emoji: '🚚',
    color: '#E53935',
    descripcion: 'Servicio de carga con vehículos tipo Carry y NHR para volúmenes mayores.',
    detalle: `Picarga es el servicio de conexión tecnológica que permite programar drivers con vehículos tipo Carry y NHR para entregas de mayor volumen y peso.

**Tipos de vehículos:**
• **Carry**: Para cargas medianas, ideal para mudanzas pequeñas y mercancía voluminosa
• **NHR**: Para cargas pesadas y grandes volúmenes de distribución

**¿Cuándo usar Picarga?**
• Cuando la carga supera la capacidad de una moto
• Distribución de inventario entre bodegas
• Entregas de muebles o electrodomésticos
• Logística de última milla para retail

**Diferencias con On Demand:**
• Vehículo de carga vs motocicleta
• Mayor capacidad de carga (peso y volumen)
• Programación anticipada recomendada
• Tarifas basadas en distancia y tipo de vehículo`,
    puntos: 100,
  },
  {
    id: 'storage',
    titulo: 'Pibox Storage',
    emoji: '📦',
    color: '#00897B',
    descripcion: 'Warehouses estratégicos para almacenamiento, distribución y cross-docking.',
    detalle: `Pibox Storage opera warehouses estratégicos que funcionan como puntos de almacenamiento, distribución y cross-docking para optimizar la cadena de suministro.

**Servicios incluidos:**
• **Almacenamiento**: Custodia segura de inventario
• **Cross-docking**: Transferencia rápida de mercancía sin almacenamiento prolongado
• **Distribución**: Desde el warehouse hacia los puntos de entrega final
• **Gestión de inventario**: Control en tiempo real del stock

**Beneficios:**
• Reducción de costos de bodegaje propio
• Optimización de la última milla desde ubicaciones estratégicas
• Flexibilidad en volumen (escala según demanda)
• Integración con el sistema de rutas y on demand

**Ideal para:**
• Ecommerce con alto volumen de pedidos
• Empresas que necesitan presencia en múltiples ciudades
• Operaciones de cross-docking`,
    puntos: 100,
  },
  {
    id: 'rent',
    titulo: 'Pibox Rent B2B',
    emoji: '🛵',
    color: '#1565C0',
    descripcion: 'Conductores dedicados a tiempo completo para operaciones corporativas.',
    detalle: `Pibox Rent B2B ofrece conductores dedicados exclusivamente a la operación de un cliente, garantizando disponibilidad y consistencia en el servicio.

**¿Qué incluye?**
• Conductor asignado en exclusiva
• Vehículo según requerimiento (moto o carga)
• Disponibilidad durante el horario acordado
• Reporte de actividad y desempeño

**Diferencias vs On Demand:**
• On Demand: conductor compartido, por servicio
• Rent B2B: conductor dedicado, por tiempo

**Casos de uso:**
• Empresas con alto volumen de envíos diarios
• Operaciones que requieren conductor fijo (uniforme, conocimiento de clientes)
• Distribución farmacéutica o alimentaria
• Mensajería corporativa recurrente

**Proceso de contratación:**
1. Análisis de necesidades operativas
2. Propuesta comercial personalizada
3. Selección y asignación del conductor
4. Período de adaptación y seguimiento`,
    puntos: 120,
  },
  {
    id: 'entregas-optimizadas',
    titulo: 'Entregas Optimizadas',
    emoji: '🗺️',
    color: '#6A1DAC',
    descripcion: 'Envíos compartidos en rutas optimizadas para reducir costos y ser más sostenibles.',
    detalle: `Las Entregas Optimizadas son una modalidad donde el paquete viaja junto con los de otros clientes en una ruta planificada, reduciendo costos y mejorando la eficiencia ambiental.

**¿Cómo funciona?**
• El paquete se agrupa con otros de la misma zona
• El sistema optimiza el orden de recolección y entrega
• El envío se realiza el mismo día
• El orden exacto puede variar según la ruta planificada

**Proceso de creación:**
1. Seleccionar ciudad
2. Ingresar dirección de recogida
3. Ingresar dirección de entrega
4. Definir información del paquete (tamaño, valor declarado)
5. Confirmar la promesa de entrega

**Beneficios:**
• Menor costo vs On Demand individual
• Más sostenible (menos vehículos por zona)
• Entrega el mismo día
• Ideal para ecommerce con múltiples envíos`,
    puntos: 80,
  },
  {
    id: 'plataforma',
    titulo: 'Plataforma & Portal',
    emoji: '💻',
    color: '#FF6B35',
    descripcion: 'Domina el portal de clientes: registro, configuración, reportes y herramientas.',
    detalle: `El portal de clientes Pibox (pibox.app) centraliza toda la gestión de envíos, configuración y reportes.

**Módulos principales del portal:**
• **Inicio**: Resumen de servicios activos y métricas
• **Servicios**: Creación de On Demand, rutas y reservas por horas
• **Entregas Optimizadas**: Módulo específico para esta modalidad
• **Reportes → Consulta de servicios**: Historial completo y seguimiento
• **Reportes → Consulta de paquetes**: Tracking por número de pedido
• **PQRs**: Creación y seguimiento de reclamaciones
• **Configuraciones**: Registro de empresa, seguridad, usuarios
• **Integraciones**: Mercado Envíos, APIs, etc.

**Funcionalidades de seguridad:**
• Restricción de horarios de solicitud
• Límite de distancia máxima de entrega
• Límite máximo de costo por servicio
• Rango de cierre hasta 500m del punto de entrega
• Código de recogida y entrega opcional

**Chatbot de soporte:**
• Soporte comercial (facturación, créditos, recargas)
• Preguntas frecuentes
• Soporte operativo (consulta y modificación de servicios)`,
    puntos: 150,
  },
]

export const GUIONES = [
  { id: 1, titulo: 'Registro de Empresa', categoria: 'Onboarding', duracion: '2 min', contenido: `Para registrar tu empresa en Pibox, sigue estos pasos:

1. En la parte superior derecha, haz clic en **"Portal Clientes"**
2. Selecciona **"Regístrate"**
3. Ingresa tus datos personales: nombre completo, correo electrónico, teléfono celular y contraseña
4. Ingresa los datos de tu empresa: país, nombre, identificación (NIT), tipo de empresa (ecommerce, flores, comida, supermercado, etc.)
5. Acepta los términos y condiciones
6. Haz clic en **"Regístrate"**

¡Tu cuenta queda activa inmediatamente!` },
  { id: 2, titulo: 'Carga de Documentos Empresa', categoria: 'Onboarding', duracion: '3 min', contenido: `Para completar el perfil y acceder a crédito:

1. Ingresa con usuario y contraseña
2. Ve a **"Configuraciones" → "Registro de la empresa"**
3. Completa información general y datos bancarios
4. Si necesitas crédito (mín. $500.000 facturación): marca la opción y carga estado financiero + declaración de impuestos
5. Sube documentos obligatorios:
   - **RUT** (Registro Único Tributario)
   - **Cédula** del representante legal
   - **Certificado de existencia** y representación legal (Cámara de Comercio)
6. Acepta términos y condiciones

**Estados de aprobación:**
- ✅ **Aprobada**: Tienes cupo de crédito
- ⏳ **Pendiente por actualizar**: Falta información
- ❌ **Rechazada**: Revisa el motivo y vuelve a intentar
- 🔄 **Pendiente por aprobar**: En revisión por equipo financiero` },
  { id: 3, titulo: 'Paquete a Bordo y Seguimiento', categoria: 'Operaciones', duracion: '2 min', contenido: `Para hacer seguimiento a tu paquete:

1. Ve a **"Reportes" → "Consulta de paquetes"**
2. Busca con el número de pedido
3. Haz clic en la dirección para ver el detalle

**Estados del servicio:**
- 🔍 **Buscando conductor**: Aún no hay conductor asignado
- 🚗 **Conductor en camino**: El driver va al punto de recogida
- 📸 **Recogiendo paquete**: El conductor toma fotos de evidencia
- 🔑 Da el **código de recogida** al conductor (si aplica)
- 📦 **Paquete en camino**: Evidencias cargadas, en ruta de entrega

**Tip de seguridad (Rol Administrador):**
Desde **"Configuraciones" → "Seguridad"** puedes:
- Restringir horarios de solicitud
- Limitar distancia máxima de entrega
- Definir límite máximo de costo
- Establecer rango de cierre (hasta 500m del punto de entrega)` },
  { id: 4, titulo: 'Crear Servicio Exprés', categoria: 'Operaciones', duracion: '3 min', contenido: `Para crear un servicio exprés paso a paso:

1. Selecciona la **ciudad** donde se realizará el servicio
2. En "Tipo de servicio": elige **"Servicio exprés"** (moto) o **"Servicio de carga"** (vehículo carry)
3. Ingresa la **dirección de recogida** (si no la reconoce, usa el PIN en el mapa)
4. Si el conductor debe pagar por el producto: activa la opción (máx. $200.000)
5. Ingresa la **dirección de entrega** con nombre y celular del receptor
6. Agrega instrucciones para el conductor
7. Selecciona el **tamaño del paquete** y **valor declarado** (siempre el valor real)
8. Ingresa el **número de pedido**
9. Para múltiples entregas: usa **"Agregar parada"** + **"Optimizar ruta"**
10. Para pagar con crédito: activa **"¿Usar billetera?"**
11. Clic en **"Confirmar servicio"** ✅` },
  { id: 5, titulo: 'Editar Horas de Reserva', categoria: 'Operaciones', duracion: '2 min', contenido: `Para editar la duración de tu reserva por horas:

1. Ve a **"Reportes" → "Consulta de servicios"**
2. Busca tu reserva y haz clic en la dirección

**Según el estado:**
- **Agendado**: Edita libremente (sin asignar ni iniciar)
- **Asignado**: Edita pero el conductor debe aceptar el cambio
- **En progreso**: Puedes editar pero el conductor debe confirmar (mín. 1 hora antes de finalizar)
- **Finalizado**: Solo puedes agregar máx. 2 horas adicionales

**Importante:** La extensión es en horas, no en minutos` },
  { id: 6, titulo: 'Chatbot de Soporte', categoria: 'Herramientas', duracion: '2 min', contenido: `El chatbot está disponible en el portal de servicios — ícono en la esquina inferior derecha.

**Tres secciones:**
1. 💼 **Soporte comercial**: Facturación, créditos, recargas, consumos, acceso a cuentas
2. ❓ **Preguntas frecuentes**: Paso a paso de los procesos más consultados
3. 🔧 **Soporte operativo**: Consultar, modificar o reportar novedades de servicios

**En Soporte Operativo puedes consultar por:**
- Booking ID
- Número de pedido
- Fecha de creación
- Ciudad` },
  { id: 7, titulo: 'Entregas Optimizadas', categoria: 'Servicios', duracion: '3 min', contenido: `Modalidad donde tu paquete viaja con otros en una ruta optimizada.

**Para crear:**
1. Ve a **"Entregas optimizadas" → "Crear promesa de entrega"**
2. Selecciona la ciudad
3. Ingresa dirección de recogida (con información adicional si aplica)
4. Ingresa dirección de entrega
5. Clic en **"Siguiente"**
6. Completa información del paquete y valor declarado

**Características clave:**
- El paquete llega el **mismo día**
- El orden de recolección/entrega puede variar según la ruta
- Menor costo vs On Demand individual
- Más sostenible ambientalmente` },
  { id: 8, titulo: 'Asignación Servicios Hijos', categoria: 'Operaciones', duracion: '2 min', contenido: `Para asignar servicios a tu reserva por horas:

**Al crear la reserva:**
1. Selecciona la opción **"¿Reserva por horas?"** al inicio
2. Programa de **4 a 12 horas**
3. Una vez iniciada por el conductor, procede con la asignación

**Asignación de servicios:**
1. Ve a la sección **"¿Conductor por horas?"**
2. Busca y selecciona el conductor asignado
3. Asigna cada servicio hijo a ese conductor
4. El sistema mantiene el tracking en tiempo real` },
  { id: 9, titulo: 'Template de Rutas', categoria: 'Operaciones', duracion: '3 min', contenido: `El template permite cargar múltiples direcciones de entrega de forma masiva.

**Dónde encontrarlo:**
- En el módulo de **"Rutas"**
- Desde **"Inicio"** al ingresar la dirección de entrega → ícono de nube (esquina superior derecha)
- También funciona para servicios exprés y tareas de reserva por horas

**Tres secciones obligatorias:**
1. **Información de entrega**: Dirección + información complementaria (conjunto, torre, apto)
2. **Información del paquete**: Indicaciones, tamaño, valor declarado
3. **Información del receptor**: Nombre, celular, número de pedido

**Beneficios:**
- Ahorro de tiempo en operaciones de alto volumen
- Reduce errores de digitación
- Compatible con Excel y CSV` },
  { id: 10, titulo: 'Envío y Seguimiento de PQR', categoria: 'Soporte', duracion: '2 min', contenido: `Para crear una PQR (Petición, Queja o Reclamo):

1. Ve a **"Reportes" → "Consulta de servicios"**
2. Busca el servicio afectado
3. Al final de la tabla (desplazando a la derecha): clic en botón **"PQR"**

**Al crear la PQR:**
1. Selecciona el **"Tipo de solicitud"** (la novedad)
2. Escribe una **descripción breve** del caso
3. Carga los documentos en PDF:
   - Carta de reclamación
   - Factura
   - Certificación bancaria

**Para hacer seguimiento:**
- Ve al menú izquierdo → **"PQRs"**
- Consulta el estado actual de tu reclamación` },
  { id: 11, titulo: 'Integración con Mercado Flex', categoria: 'Integraciones', duracion: '3 min', contenido: `Integración entre Pibox y Mercado Envíos (Mercado Libre):

1. Ve al menú **"Integraciones"**
2. Selecciona nuevamente **"Integraciones"**
3. Busca **"Mercado Envíos"** → clic en **"Activar"**
4. Inicia sesión en Mercado Libre (correo/celular + contraseña)
5. Si tienes verificación en dos pasos: escanea el código QR
6. Una vez en tu cuenta → regresa a la web Pibox
7. Clic en **"Sincronizar ventas"** para traer todas las ventas de Mercado Envíos

**Verificación:**
- Regresa a Integraciones para confirmar que está activada
- Las ventas de Mercado Libre aparecerán en tu portal Pibox` },
]

export const TRIVIA_PREGUNTAS = [
  {
    id: 1,
    pregunta: '¿Cuál es la facturación mínima para acceder a crédito en Pibox?',
    opciones: ['$100.000', '$300.000', '$500.000', '$1.000.000'],
    correcta: 2,
    explicacion: 'Se requiere una facturación mínima de $500.000 para acceder al cupo de crédito de Pibox.',
    categoria: 'Procesos',
    puntos: 10,
  },
  {
    id: 2,
    pregunta: '¿Cuánto es el monto máximo que puede pagar el conductor por un producto al recogerlo?',
    opciones: ['$100.000', '$150.000', '$200.000', '$300.000'],
    correcta: 2,
    explicacion: 'El monto máximo permitido para que el conductor pague por el producto a recoger es de $200.000.',
    categoria: 'Operaciones',
    puntos: 10,
  },
  {
    id: 3,
    pregunta: '¿Cuántas horas máximo puede extenderse una reserva ya finalizada?',
    opciones: ['1 hora', '2 horas', '3 horas', '4 horas'],
    correcta: 1,
    explicacion: 'Una reserva finalizada solo puede extenderse hasta 2 horas adicionales.',
    categoria: 'Operaciones',
    puntos: 10,
  },
  {
    id: 4,
    pregunta: '¿Cuál es el rango de horas disponible para una reserva por horas?',
    opciones: ['1 a 8 horas', '2 a 10 horas', '4 a 12 horas', '6 a 24 horas'],
    correcta: 2,
    explicacion: 'Las reservas por horas de Pibox van de 4 a 12 horas.',
    categoria: 'Servicios',
    puntos: 10,
  },
  {
    id: 5,
    pregunta: '¿En qué sección del portal se crean las PQRs?',
    opciones: ['Configuraciones', 'Reportes → Consulta de servicios', 'Integraciones', 'Soporte operativo'],
    correcta: 1,
    explicacion: 'Las PQRs se crean desde Reportes → Consulta de servicios, buscando el servicio afectado.',
    categoria: 'Plataforma',
    puntos: 10,
  },
  {
    id: 6,
    pregunta: '¿Qué servicio de Pibox agrupa paquetes de varios clientes en una ruta optimizada?',
    opciones: ['On Demand', 'Programado por rutas', 'Entregas Optimizadas', 'Picarga'],
    correcta: 2,
    explicacion: 'Las Entregas Optimizadas son la modalidad donde el paquete viaja junto a los de otros clientes en una ruta planificada.',
    categoria: 'Servicios',
    puntos: 10,
  },
  {
    id: 7,
    pregunta: '¿Qué documentos son obligatorios para registrar una empresa en Pibox?',
    opciones: [
      'RUT, cédula representante legal, cámara de comercio',
      'Solo RUT y cédula',
      'RUT, cámara de comercio, estados financieros',
      'Cédula, cámara de comercio, declaración de impuestos',
    ],
    correcta: 0,
    explicacion: 'Los documentos obligatorios son: RUT, documento de identidad del representante legal y certificado de existencia y representación legal (Cámara de Comercio).',
    categoria: 'Procesos',
    puntos: 10,
  },
  {
    id: 8,
    pregunta: '¿Cuánto tiempo antes del fin de la reserva debes hacer cambios si está "En progreso"?',
    opciones: ['30 minutos', '1 hora', '2 horas', 'Cualquier momento'],
    correcta: 1,
    explicacion: 'Los cambios en una reserva "En progreso" deben realizarse al menos 1 hora antes de que finalice.',
    categoria: 'Operaciones',
    puntos: 10,
  },
  {
    id: 9,
    pregunta: '¿Qué tecnología usa Pibox On Demand para asignar el conductor más cercano?',
    opciones: ['GPS manual', 'Georreferenciación e IA', 'Llamada del despachador', 'Algoritmo de turnos'],
    correcta: 1,
    explicacion: 'Pibox On Demand utiliza georreferenciación e inteligencia artificial para localizar y asignar al driver más cercano en tiempo real.',
    categoria: 'Producto',
    puntos: 15,
  },
  {
    id: 10,
    pregunta: '¿Cuál es el rango de cierre de servicio máximo desde el punto de entrega?',
    opciones: ['100 metros', '250 metros', '500 metros', '1 kilómetro'],
    correcta: 2,
    explicacion: 'Se puede establecer un rango de cierre de servicio de hasta 500 metros del punto de entrega.',
    categoria: 'Plataforma',
    puntos: 10,
  },
  {
    id: 11,
    pregunta: '¿Qué significa que el estado de aprobación de empresa sea "Pendiente por aprobar"?',
    opciones: ['Falta documentación', 'Está siendo revisada por el equipo financiero', 'Fue rechazada', 'Ya está activa'],
    correcta: 1,
    explicacion: '"Pendiente por aprobar" significa que la solicitud está siendo revisada por el equipo financiero de Pibox.',
    categoria: 'Procesos',
    puntos: 10,
  },
  {
    id: 12,
    pregunta: '¿A través de qué integración se puede conectar Pibox con Mercado Libre?',
    opciones: ['Mercado Pago', 'Mercado Envíos (FLEX)', 'Mercado Shops', 'API REST directa'],
    correcta: 1,
    explicacion: 'La integración se realiza a través de Mercado Envíos (FLEX) desde el menú de Integraciones del portal.',
    categoria: 'Integraciones',
    puntos: 15,
  },
]

export const CAPSULAS = [
  {
    id: 1,
    titulo: '¿Sabías que...?',
    dato: 'Pibox opera como una red de crowdsourcing con miles de drivers conectados a través de su app, siendo una de las redes de vehículos más extensas del país.',
    emoji: '🌐',
    categoria: 'Empresa',
  },
  {
    id: 2,
    titulo: 'Primera y última milla',
    dato: 'La "primera milla" es la recolección del producto y la "última milla" es la entrega al cliente final. Pibox domina ambas con tecnología de trazabilidad en tiempo real.',
    emoji: '🚀',
    categoria: 'Logística',
  },
  {
    id: 3,
    titulo: 'Crowdsourcing logístico',
    dato: 'El modelo de crowdsourcing permite que cualquier conductor calificado pueda unirse a la red Pibox, garantizando disponibilidad y cobertura masiva vs. flotas propias.',
    emoji: '👥',
    categoria: 'Modelo de negocio',
  },
  {
    id: 4,
    titulo: 'Trazabilidad 360°',
    dato: 'Cada driver cuenta con una App que actualiza en tiempo real cada estado del envío, desde la recogida hasta la confirmación de entrega con evidencia fotográfica.',
    emoji: '📍',
    categoria: 'Tecnología',
  },
  {
    id: 5,
    titulo: 'Pibox = B2C → B2B',
    dato: 'Pibox nació atendiendo consumidores individuales (B2C) y evolucionó a servir empresas (B2B) con soluciones como Rent B2B, rutas programadas y Storage.',
    emoji: '🏢',
    categoria: 'Evolución',
  },
  {
    id: 6,
    titulo: 'El código de entrega',
    dato: 'El código de entrega es una capa extra de seguridad: el receptor debe proveer este código al driver para confirmar que es la persona correcta quien recibe el paquete.',
    emoji: '🔑',
    categoria: 'Seguridad',
  },
  {
    id: 7,
    titulo: 'Optimización de rutas',
    dato: 'El algoritmo de optimización de rutas de Pibox puede reducir hasta un 30% los kilómetros recorridos comparado con rutas manuales, ahorrando tiempo y combustible.',
    emoji: '🗺️',
    categoria: 'Eficiencia',
  },
  {
    id: 8,
    titulo: 'Cross-docking',
    dato: 'El cross-docking en Storage significa que la mercancía llega, se redistribuye y sale rápidamente sin almacenamiento prolongado, reduciendo costos de bodegaje.',
    emoji: '⚡',
    categoria: 'Logística',
  },
]

export const HERRAMIENTAS_COMERCIALES = {
  emails: [
    {
      id: 1,
      titulo: 'Email de prospección inicial',
      asunto: 'Optimiza tu logística de última milla con Pibox | [Nombre Empresa]',
      cuerpo: `Hola [Nombre],

Espero que tu semana esté marchando muy bien.

Me pongo en contacto porque en Pibox hemos ayudado a empresas como [referencia del mismo sector] a reducir sus costos logísticos hasta un 25% mientras mejoran la experiencia de entrega de sus clientes.

Somos Digital Platforms Colombia, administramos la marca Pibox — una de las redes de conductores más extensas del país, con tecnología de trazabilidad en tiempo real.

Ofrecemos soluciones para tu operación:
⚡ On Demand: Entregas exprés en minutos
🗓️ Programado: Rutas y bloques de horas planificados
📦 Storage: Warehouses estratégicos para tu inventario
🛵 Rent B2B: Conductor dedicado exclusivo para tu empresa

¿Tienes 20 minutos esta semana para explorar cómo podemos ser aliados estratégicos de tu operación?

Quedo atento a tu respuesta.

Saludos,
[Tu nombre]
KAM | Pibox Colombia
[Teléfono] | [Email]`,
    },
    {
      id: 2,
      titulo: 'Email de seguimiento post-reunión',
      asunto: 'Propuesta personalizada Pibox para [Nombre Empresa]',
      cuerpo: `Hola [Nombre],

Fue un gusto reunirnos hoy. Como te comenté, aquí te envío la propuesta personalizada basada en las necesidades que me compartiste:

📌 **Resumen de lo acordado:**
• Volumen estimado: [X envíos/mes]
• Servicio principal: [On Demand / Programado / Storage]
• Ciudades de operación: [ciudades]

📋 **Adjunto encontrarás:**
• Propuesta comercial con tarifas personalizadas
• Brochure de servicios Pibox
• Términos y condiciones

**Próximos pasos:**
1. Revisas la propuesta (te doy 3 días hábiles)
2. Me confirmas si tienes preguntas o ajustes
3. Agendamos una llamada de cierre

Recuerda que el proceso de onboarding es muy sencillo: solo necesitas registrarte en pibox.app y cargar 3 documentos básicos. En menos de 48 horas tu empresa está operativa.

¿Tienes disponibilidad el [día] para conversar los detalles finales?

Saludos,
[Tu nombre]`,
    },
    {
      id: 3,
      titulo: 'Email de reactivación de cliente inactivo',
      asunto: '¿Cómo van tus envíos, [Nombre]? Tenemos algo nuevo para ti 🚀',
      cuerpo: `Hola [Nombre],

Han pasado [X semanas/meses] desde que no hemos tenido contacto y quería checar cómo van tus operaciones.

En Pibox hemos lanzado mejoras que creo pueden impactar positivamente tu operación:

✨ **Novedades recientes:**
• Entregas Optimizadas: Menor costo agrupando envíos por zona
• Integración con Mercado Envíos (FLEX): Sincroniza automáticamente tus ventas
• Nuevo chatbot de soporte 24/7 en el portal

Además, si tu volumen ha crecido, podríamos estar perdiendo una oportunidad de mejorar tus condiciones comerciales.

¿Me permites contarte en 15 minutos lo que hay nuevo?

Saludos,
[Tu nombre]
KAM | Pibox Colombia`,
    },
    {
      id: 4,
      titulo: 'Email de manejo de objeción (precio)',
      asunto: 'Re: Propuesta Pibox - Aclarando el valor real de la inversión',
      cuerpo: `Hola [Nombre],

Entiendo completamente tu preocupación sobre el precio. Es una pregunta válida que muchos de nuestros clientes tuvieron antes de trabajar con nosotros.

Permíteme reencuadrar la inversión:

💡 **Lo que nuestros clientes han logrado:**
• Reducción del 15-25% en costos de logística propia
• 0 inversión en vehículo, conductor o mantenimiento
• Escalabilidad instantánea (más demanda = más drivers disponibles)
• Trazabilidad en tiempo real sin sistemas adicionales

📊 **Calculemos juntos:**
Si hoy tienes [X mensajeros propios] × $[salario promedio] = $[costo mensual]
Con Pibox, solo pagas por los servicios realmente utilizados.

La pregunta no es "¿cuánto cuesta Pibox?" sino "¿cuánto me está costando no tener Pibox?"

¿Te parece si hacemos un piloto de [15 días / 30 días] y medimos los resultados juntos?

Saludos,
[Tu nombre]`,
    },
  ],
  pitches: [
    {
      id: 1,
      titulo: 'Pitch de apertura (llamada en frío)',
      duracion: '60 segundos',
      guion: `"Buenos [días/tardes], hablo con [Nombre]?

Perfecto, [Nombre] — soy [Tu nombre], KAM de Pibox, la plataforma de logística de última milla más grande de Colombia.

Te llamo porque trabajamos con empresas de [sector del prospecto] como [empresa referencia] y hemos logrado reducir sus costos de entrega hasta un 25%.

Tengo una pregunta rápida: ¿actualmente cómo están manejando la logística de sus envíos — tienen mensajería propia, empresa tercera, o una combinación?

[Escuchar respuesta]

Perfecto — justamente eso es lo que nosotros resolvemos. ¿Tendrías 20 minutos esta semana para que te muestre cómo podría aplicar a tu operación?"`,
    },
    {
      id: 2,
      titulo: 'Pitch de valor por servicio - On Demand',
      duracion: '2 minutos',
      guion: `"[Nombre], déjame contarte exactamente qué hace nuestro servicio On Demand diferente:

Cuando tu cliente necesita un envío urgente, nuestra IA localiza al driver más cercano — en promedio tenemos conductores a menos de 5 minutos de cualquier punto en [ciudad].

El proceso es completamente digital: tu equipo crea el servicio en la plataforma, el driver recibe la alerta, recoge el paquete y tu cliente recibe notificaciones automáticas en tiempo real.

Al llegar, el driver toma evidencia fotográfica de la entrega — eso resuelve el 90% de las disputas con clientes.

Y si necesitas que el driver pague por el producto al recogerlo — lo hacemos, hasta $200.000.

¿Cuál es el tiempo de entrega que actualmente le prometes a tus clientes? [escuchar] Con Pibox lo que prometemos es lo que cumplimos — y lo tienes en reportes."`,
    },
    {
      id: 3,
      titulo: 'Manejo de objeción: "Ya tengo un proveedor"',
      duracion: '90 segundos',
      guion: `"Me alegra que me lo cuentes, eso me dice que ya valoras la logística profesional — eso facilita nuestra conversación.

Una pregunta: con ese proveedor, ¿tienes visibilidad en tiempo real de dónde está cada paquete en este momento? [escuchar]

[Si dice no]: "Eso es exactamente lo que Pibox resuelve — trazabilidad completa, en tiempo real, para ti y tu cliente."

[Si dice sí]: "Excelente. Y ¿puedes escalar en picos de demanda sin costos adicionales de nómina?"

No te pido que cambies ya — te propongo hacer un piloto paralelo con el 20% de tus envíos durante un mes. Comparamos resultados: tiempo de entrega, costo, satisfacción del cliente.

Después tú decides con datos, no con promesas. ¿Te parece justo?"`,
    },
    {
      id: 4,
      titulo: 'Cierre de negociación',
      duracion: '2 minutos',
      guion: `"[Nombre], llevamos [X reuniones/semanas] explorando esta posibilidad y creo que ya tienes suficiente información para tomar una decisión.

Déjame resumir lo que acordamos:
• Servicio: [servicio principal]
• Tarifa: [tarifa acordada]
• Ciudades: [ciudades]
• Inicio: [fecha propuesta]

El proceso de activación es muy simple: registras tu empresa en pibox.app — son 5 minutos — cargas 3 documentos y en 48 horas estás operativo. Yo acompaño todo el proceso.

Tengo disponibilidad para ayudarte a hacer el registro ahora mismo en esta llamada, si quieres. ¿Lo hacemos?"`,
    },
  ],
  objeciones: [
    {
      objecion: 'Es muy caro comparado con lo que pago ahora',
      respuesta: 'Entiendo. ¿Me permite preguntarle qué está incluyendo en ese costo actual? Muchos clientes olvidan sumar el costo de nómina del mensajero, prestaciones, seguridad social, moto, mantenimiento y gasolina. Con Pibox solo pagas por lo que usas, sin costos fijos. ¿Hacemos el cálculo juntos?',
    },
    {
      objecion: 'No tenemos tiempo para implementar algo nuevo',
      respuesta: 'Entiendo perfectamente — por eso diseñamos el onboarding para que tome menos de 48 horas. El registro es en línea, los documentos se cargan digitalmente, y yo los acompaño en los primeros servicios. ¿Qué necesitarían para que esto no les tome más de 2 horas de su tiempo?',
    },
    {
      objecion: 'Tuvimos una mala experiencia con mensajería en el pasado',
      respuesta: 'Lamento escuchar eso — es muy frustrante cuando la logística falla porque afecta directamente la experiencia de sus clientes. Cuénteme qué pasó: ¿fue un tema de tiempo, de daños, de comunicación? Quiero entender exactamente qué necesitan para que esto no vuelva a ocurrir, y le muestro cómo Pibox lo resuelve específicamente.',
    },
    {
      objecion: 'Necesito pensarlo y consultarlo con mi socio',
      respuesta: 'Por supuesto, es una decisión importante y está bien tomarla con su equipo. Para facilitarles la conversación, ¿le parece si agendo una llamada con los dos esta semana? Así resuelvo las dudas en tiempo real y no se queda información incompleta. ¿Cuándo tienen los dos disponibilidad?',
    },
  ],
}

export const RANKING_INICIAL = [
  { nombre: 'Johana Navarrete', puntos: 450, nivel: 'Experta', completados: 9 },
  { nombre: 'Juliana Rojas', puntos: 380, nivel: 'Avanzada', completados: 8 },
  { nombre: 'Natalia Olivera', puntos: 310, nivel: 'Avanzada', completados: 6 },
  { nombre: 'Angélica López', puntos: 240, nivel: 'Intermedia', completados: 5 },
  { nombre: 'Jaime Mora', puntos: 190, nivel: 'Básica', completados: 4 },
]

export const NIVELES = [
  { nombre: 'Básica', min: 0, color: '#9CA3AF', emoji: '🌱' },
  { nombre: 'Intermedia', min: 200, color: '#60A5FA', emoji: '📘' },
  { nombre: 'Avanzada', min: 350, color: '#A78BFA', emoji: '🚀' },
  { nombre: 'Experta', min: 500, color: '#FF6B35', emoji: '🏆' },
  { nombre: 'Embajadora', min: 750, color: '#FFD600', emoji: '⭐' },
]

export const getNivel = (puntos) => {
  return [...NIVELES].reverse().find(n => puntos >= n.min) || NIVELES[0]
}
