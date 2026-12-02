# Matrícula Fácil - Sistema de Matrícula UTP

Proyecto final del curso **Diseño de Patrones (100000SI49)** - Universidad Tecnológica del Perú (Ciclo 2026-2).

## Arquitectura del Proyecto
- **Interfaz Web (`index.html`, `css/`, `js/`):** Simulador interactivo inspirado en el portal UTP que ejecuta en vivo los tres patrones de diseño.
- **Módulos Java (`java/`):** Implementación independiente en Java puro organizada por categoría de patrón (`creacional`, `estructural` y `comportamiento`).

## Patrones Implementados
1. **Creacional - Factory (`FabricaMatricula`):** Instancia dinámicamente matrículas Regular, Beca e Intercambio.
2. **Estructural - Adapter (`AdaptadorBanco`):** Compatibiliza la interfaz interna `ServicioPago` con el método `cobrar()` de `BancoExterno`.
3. **Comportamiento - Observer (`Curso`):** Notifica en tiempo real a `AlumnoObservador` y `CoordinadorObservador` cuando se libera un cupo.

## Ejecución en Java desde Terminal
```bash
cd java
javac creacional/*.java && java creacional.Main
javac estructural/*.java && java estructural.Main
javac comportamiento/*.java && java comportamiento.Main
```

## Integrantes
- Lima Vicente Marcos Jhair (`u23215970`)
- Aaron Jose Miranda Lucana (`u23259701`)
- Saldaña Panduro César Augusto (`U24203465`)
- Medina Levano Franchesco Alonso (`U24223768`)

