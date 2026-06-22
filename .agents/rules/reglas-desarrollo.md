# Reglas de Desarrollo para Agentes

## Regla 1: Seguridad y cumplimiento primero

Alcance de aplicacion: siempre activa

Descripcion:
- Antes de proponer o aplicar cambios, el agente debe verificar que la solucion no comprometa datos sensibles ni controles de cumplimiento.
- Si una tarea toca datos de pacientes o procesos regulados, el agente debe priorizar trazabilidad, auditoria y minimizacion de riesgo.
- Si existe duda de cumplimiento, el agente debe detener cambios y solicitar confirmacion explicita del desarrollador.

Criterio de uso:
- Esta regla aplica a cualquier tarea, sin importar lenguaje, carpeta o tipo de cambio.

Evidencia esperada en la respuesta del agente:
- Riesgo detectado o ausencia de riesgo relevante.
- Decision tomada para mitigar riesgo.
- Confirmacion solicitada si el riesgo no puede mitigarse de forma segura.
