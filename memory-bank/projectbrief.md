// descripción del negocio, objetivos del proyecto y el problema que resuelve

> Este documento describe tu empresa y la situación específica para la que estás construyendo este hito. Léelo completo antes de escribir cualquier código. Todo lo que construyas debe reflejar este contexto.

# HealthCore — Contexto del Proyecto

## Quiénes somos

**HealthCore** es una empresa sanitaria de atención ambulatoria fundada en 2011 en Austin, Texas. Opera una red de **12 clínicas** — 9 en Estados Unidos (Texas, Florida y Georgia) y 3 en el Reino Unido (Londres y Mánchester) — con una facturación anual de aproximadamente **28 millones de dólares** y una plantilla de unas **200 personas**.

Los servicios que ofrecemos cubren atención primaria, consultas con especialistas, gestión de enfermedades crónicas y programas de salud preventiva. La marca se construyó sobre citas en el mismo día, horarios ampliados y personal bilingüe — un modelo que ganó una base de pacientes fiel en dos países.

**La Dra. Sandra Okonkwo** fundó HealthCore frustrada por el tiempo que los clínicos dedicaban a tareas administrativas en lugar de a los pacientes. Es precisa, orientada a la evidencia y escéptica con la tecnología que no resuelve problemas reales. Ha llegado a entender que sin sistemas modernos, HealthCore no puede gestionar lo que ya ha construido — y mucho menos crecer.

---

## Por qué existe HealthCore Digital

HealthCore ha construido algo genuinamente valioso: clínicas en las que los pacientes confían y el personal clínico quiere trabajar. Pero la infraestructura que sostiene ese trabajo no ha crecido al mismo ritmo que la empresa.

Las consecuencias son concretas:

- Los pacientes reservan por teléfono. No existe ningún sistema de reservas online compartido.
- El **22% de los pacientes no acude a sus citas** — aproximadamente **1,8 millones de dólares al año** en huecos perdidos.
- El personal clínico dedica **35 minutos al día** a documentación que la IA podría asistir.
- La tasa de rechazo de reclamaciones en EE.UU. es del **14%** — más del doble de la media del sector.
- La formación obligatoria de los clínicos (CME) se sigue registrando en una hoja de cálculo.
- La Dra. Okonkwo no puede responder "¿cuál es nuestra tasa de no-shows esta semana?" sin hacer llamadas.

**HealthCore Digital** es la unidad interna creada para construir los sistemas, flujos de trabajo y herramientas inteligentes que permitan a la empresa operar como un proveedor sanitario moderno — seguro, eficiente y genuinamente centrado en el paciente.

Tú eres parte de esa unidad.

---

## El contexto en el que trabajamos

Operar en el sector sanitario añade una capa de responsabilidad que no existe en otras industrias:

- **HIPAA** rige en Estados Unidos: regula cómo se almacenan, acceden y comparten los datos de los pacientes.
- **UK GDPR** rige en el Reino Unido: con reglas distintas sobre los mismos temas.
- Cualquier sistema que construyamos o adoptemos debe ser evaluado bajo ambos marcos antes de tocar datos de pacientes.
- Los errores no son solo ineficiencias. En el ámbito sanitario, pueden tener consecuencias para pacientes reales.

**Claire Whitfield** (Cumplimiento y Gobierno del Dato) evalúa todos los sistemas. Su equipo es pequeño, pero su autoridad dentro de la organización es considerable. Nada llega a producción sin pasar por su criterio.

---

## La arquitectura actual (y sus problemas)

El patrimonio tecnológico de HealthCore es un mosaico de sistemas construidos o adquiridos a lo largo de una década para resolver un problema concreto cada uno — y que nunca se integraron correctamente.

| Sistema | Estado |
|---|---|
| EHR EE.UU. | Plataforma propia, funcional, no integrada con Reino Unido |
| EHR Reino Unido | Plataforma distinta, no integrada con EE.UU. |
| Facturación EE.UU. | Sistema propio |
| Facturación Reino Unido | Hoja de cálculo |
| Reservas EE.UU. | Sistema por teléfono |
| Reservas Reino Unido | Agenda manual en recepción |
| Capa de datos compartida | No existe |
| Telemetría / monitorización | No existe |
| Registro centralizado | No existe |

Cuando un sistema falla, el equipo de **James Osei** (CTO, 6 personas en Austin) se entera cuando una clínica llama para reportarlo.

---

## Los departamentos y lo que necesitan

### 🏥 Operaciones Clínicas
**Director: Dr. Marcus Reid** (~120 personas clínicas en 12 sedes)

Cada clínica opera con sus propios procesos y su propio EHR. Los sistemas de EE.UU. y Reino Unido no se comunican. Cuando un paciente se mueve entre sedes o cruza la frontera, su historia no le sigue. El personal clínico dedica 35 minutos al día a documentación administrativa.

**Necesidades:**
- API unificada de historia clínica que exponga datos de ambos EHR
- Documentación clínica asistida por IA
- Visibilidad del historial del paciente entre sedes
- Dashboard de operaciones: volumen de citas, flujo de pacientes, tiempo de documentación por sede

---

### 🗓️ Experiencia del Paciente y Acceso
**Responsable: Priya Nair** (Londres)

No existe sistema de reservas online compartido. La tasa de no-shows es del 22% — 1,8 millones de dólares anuales en huecos perdidos. No hay contacto proactivo con pacientes en riesgo de no acudir.

**Necesidades:**
- Plataforma de reservas online unificada para EE.UU. y Reino Unido
- Sistema de recordatorios inteligentes por SMS, email y app
- Modelo de predicción de no-shows para marcar citas de alto riesgo
- Dashboard de experiencia del paciente: tasas de reserva, no-shows y satisfacción por sede

---

### 💰 Ciclo de Ingresos y Facturación
**Responsable: Tom Callahan**

La tasa de rechazo de reclamaciones en EE.UU. es del 14% (media del sector: 5–8%). Las reclamaciones se envían manualmente con codificación inconsistente entre sedes. La facturación de Reino Unido (privado + NHS) se gestiona sin visión unificada. Tom no puede responder "¿cuál es nuestra tasa de cobro este mes?" sin hacer llamadas.

**Necesidades:**
- Revisión de reclamaciones asistida por IA antes del envío
- Sugerencias automáticas de codificación basadas en notas clínicas
- Dashboard de facturación unificado con corrientes EE.UU. y Reino Unido en tiempo real
- Análisis de patrones de rechazo
- Flujos automatizados de seguimiento para reclamaciones rechazadas o impagadas

---

### 🔒 Cumplimiento y Gobierno del Dato
**Responsable: Claire Whitfield**

HealthCore opera bajo HIPAA (EE.UU.) y UK GDPR (Reino Unido) — dos marcos con reglas distintas. Los registros de acceso están separados por sistema EHR. Las pistas de auditoría son incompletas. Compilar los datos de un paciente ante una solicitud GDPR o HIPAA requiere trabajo manual en múltiples sistemas.

**Necesidades:**
- Dashboard centralizado de monitorización de cumplimiento en ambas jurisdicciones
- Consolidación automática de pistas de auditoría
- Herramienta de automatización para solicitudes de datos de pacientes (DSAR)
- Sistema de puntuación de riesgo que marque posibles violaciones antes de que se conviertan en infracciones

---

### 👥 Personas y Fuerza Laboral
**Responsable: Diane Foster**

200 personas en 12 sedes de dos países, cada uno con su propio marco de derecho laboral. Los perfiles clínicos tardan una media de **47 días en cerrarse** (casi 20 más que el estándar del sector). El onboarding es manual. Las horas de CME — obligatorias por ley para mantener licencias — se registran en una hoja de cálculo.

**Necesidades:**
- Portal interno de RR.HH. para vacaciones, ausencias y consultas de políticas
- Flujo de onboarding clínico automatizado con checklist de credenciales
- Sistema de seguimiento de CME con alertas automáticas de caducidad
- Dashboard de KPIs de RR.HH.: tiempo de contratación, rotación y absentismo por sede y perfil
- Chatbot de RR.HH. para preguntas frecuentes de la plantilla

---

### 💻 Tecnología
**CTO: James Osei** (6 personas en Austin)

El equipo mantiene el mosaico descrito arriba. Sin telemetría. Sin registro centralizado. Sin capa de datos compartida entre ninguno de los sistemas.

**Necesidades:**
- API central de HealthCore que unifique datos de pacientes, citas, facturación y personal
- Telemetría y monitorización en tiempo real desde las 12 sedes
- Pipeline de datos que alimente dashboards clínicos, operacionales y financieros
- Alertas automáticas de salud del sistema
- Documentación técnica indexada para búsqueda semántica

---

### 📊 Dirección Ejecutiva
**CEO: Dra. Sandra Okonkwo**

Gestiona una red de 28 millones de dólares en dos países con informes semanales en formatos distintos, a veces contradictorios y siempre con días de retraso. No puede responder preguntas operacionales básicas sin llamadas.

**Necesidades:**
- Dashboard ejecutivo unificado con KPIs en tiempo real: volumen de citas, tasa de no-shows, rechazo de reclamaciones, ingresos por sede, satisfacción del paciente
- Informe semanal generado automáticamente — entregado cada lunes a las 7am
- Alertas de umbral para métricas críticas
- Asistente de IA en lenguaje natural para consulta directa

---

## Las personas con las que trabajarás

| Nombre | Rol | Sede |
|---|---|---|
| Dra. Sandra Okonkwo | CEO y fundadora | Austin |
| Dr. Marcus Reid | Director de Operaciones Clínicas | Austin |
| Priya Nair | Responsable de Experiencia del Paciente | Londres |
| Tom Callahan | Responsable de Ciclo de Ingresos | Austin |
| Claire Whitfield | Responsable de Cumplimiento y Dato | Austin |
| Diane Foster | Responsable de Personas | Austin |
| James Osei | CTO | Austin |

---

## Principios de trabajo en HealthCore Digital

**Primero el paciente.** Toda decisión técnica tiene una consecuencia clínica potencial. Si algo afecta a los datos o la experiencia de un paciente, tratarlo con esa seriedad.

**Cumplimiento no es negociable.** Cualquier sistema que toque datos de pacientes pasa por Claire antes de llegar a producción. No es un trámite — es una obligación legal en dos jurisdicciones.

**Construir para los que operan, no para los que aprueban.** Los usuarios reales son clínicos, recepcionistas y gestores. Si el sistema es difícil de usar en una clínica en Texas a las 8 de la mañana, no está terminado.

**Datos antes que presentaciones.** La Dra. Okonkwo es orientada a la evidencia. Lo que construyamos debe producir datos reales — no dashboards bonitos sin fondo.

**Integrar, no reemplazar.** Los sistemas heredados tienen datos de años y procesos incrustados en el trabajo diario. El objetivo es conectarlos y mejorarlos, no hacer tabla rasa.

**El equipo es pequeño. Las decisiones deben ser reversibles.** Seis personas de tecnología para 12 clínicas en dos países. Priorizar arquitecturas que puedan corregirse cuando — no si — algo no funciona como se esperaba.