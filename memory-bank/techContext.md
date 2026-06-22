## Contexto Técnico

HealthCore Digital se construye como un monorepo con una API central, capas de datos y componentes de IA reutilizables. El objetivo técnico es integrar sistemas heredados de EE.UU. y Reino Unido sin reemplazos bruscos, habilitando operación segura, trazable y escalable.

## Stack Tecnológico

- Backend: Python 3.12 con FastAPI y contratos OpenAPI.
- Datos: PostgreSQL para operación transaccional y pipelines ETL/ELT en `data/`.
- IA: agentes en `agents/`, skills en `skills/` y conectores externos en `mcps/`.
- Frontend: interfaces en `uis/` consumiendo servicios en `services/`.
- Infra: Docker y orquestación local con `docker-compose`; despliegue y config en `infra/`.

## Decisiones de Arquitectura

- Monorepo por dominios para separar responsabilidades y facilitar mantenimiento.
- API única primero en lugar de microservicios tempranos para reducir complejidad.
- Integrar antes que reemplazar: coexistencia con EHR y facturación heredados.
- Tipos y contratos compartidos para evitar desalineación entre frontend, backend y agentes.
- Observabilidad y seguridad incorporadas desde el diseño.

## Restricciones Técnicas

- Cumplimiento obligatorio de HIPAA y UK GDPR.
- Protección estricta de PHI/PII con trazabilidad de accesos y auditoría.
- Posible heterogeneidad de datos entre países y sistemas legacy.
- Equipo técnico pequeño: priorizar soluciones simples, mantenibles y reversibles.
- Ninguna automatización crítica sin control humano y registro auditable.

## Próximos Pasos Técnicos

- Definir modelo de datos canónico (pacientes, citas, facturación, personal).
- Implementar base de API con autenticación, autorización y auditoría.
- Activar telemetría mínima: logs estructurados, métricas y alertas.
- Construir pipeline de KPIs clave: no-shows, rechazos y rendimiento operativo.