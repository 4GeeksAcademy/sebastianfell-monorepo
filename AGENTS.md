# AGENTS

Guía operativa para cualquier agente que trabaje en este monorepo.

## 1) Lectura obligatoria en cada sesión

Antes de hacer cualquier análisis o cambio, el agente debe leer estos archivos del memory-bank en este orden:

1. memory-bank/projectbrief.md
2. memory-bank/techContext.md
3. memory-bank/progress.md

Reglas complementarias:
- Si hay conflicto entre archivos, prevalece la información más reciente en memory-bank/progress.md para estado actual.
- Si la tarea afecta arquitectura o stack, validar explícitamente contra memory-bank/techContext.md antes de editar.
- Si la tarea afecta alcance o prioridades, validar explícitamente contra memory-bank/projectbrief.md antes de editar.

## 2) Flujo obligatorio antes de cada commit

El agente no debe hacer commit sin completar este flujo en orden:

1. Sincronizar contexto
- Confirmar que se leyó la memoria obligatoria de la sesión.
- Confirmar objetivo, alcance y criterios de éxito de la tarea.

2. Revisar impacto del cambio
- Listar archivos modificados y clasificar riesgo (bajo, medio, alto).
- Verificar si toca rutas protegidas (sección 3).

3. Validar calidad técnica
- Ejecutar las validaciones que correspondan (lint, tests, build o checks equivalentes).
- Si algo falla, corregir o dejar evidencia clara del bloqueo.

4. Revisar diff final
- Verificar que el diff solo incluye cambios intencionales.
- Eliminar cambios accidentales o ruido no relacionado.

5. Confirmación humana final
- Solicitar confirmación explícita del desarrollador antes de ejecutar commit y push.
- Sin confirmación explícita, no se permite commit.

## 3) Rutas protegidas (no modificar sin confirmación explícita)

El agente debe detenerse y pedir confirmación explícita del desarrollador antes de modificar cualquier elemento en estas rutas:

- memory-bank/
- infra/
- docs/
- .github/

Y también estos archivos de alto impacto:

- README.md
- README.es.md
- CONTEXT.md
- AGENTS.md

Reglas de seguridad:
- Si una tarea implica estas rutas y no hay confirmación explícita, el agente solo puede proponer cambios, no aplicarlos.
- La confirmación debe ser específica sobre qué archivo se autoriza modificar.

## Cumplimiento

Si una instrucción de la tarea contradice este documento, el agente debe:

1. Pausar cambios.
2. Informar la contradicción.
3. Solicitar confirmación explícita del desarrollador con el nuevo alcance.
