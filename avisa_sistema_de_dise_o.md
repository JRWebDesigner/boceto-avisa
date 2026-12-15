---
name: "AVISA — Centro Médico Integral"
description: "Sistema de diseño clínico de alta precisión para la plataforma web médica y la aplicación móvil de pacientes de AVISA."
---

## Overview

AVISA Centro Médico Integral es una plataforma clínica dual (panel web para médicos y especialistas, y aplicación móvil para pacientes) orientada al seguimiento continuo de la salud, prescripción y control de tratamientos. El sistema transmite **precisión clínica, confianza institucional y claridad humana**, evitando el ruido visual o la frialdad excesiva.

El estilo sigue un enfoque **Corporate / Modern** de alta legibilidad: superficies blancas limpias y capas tonales suaves que priorizan la lectura rápida de signos vitales, historiales de medicación y agendas médicas, acentuadas por el azul marino institucional de AVISA, el cian diagnóstico y el rojo clínico reservado para alertas críticas y cardiología.

## Colors

La paleta parte de la identidad visual de AVISA: **Azul Marino Clínico** (`#002B5C`) como ancla de autoridad y navegación, **Cian Diagnóstico** (`#00668A` / `#29ABE2`) para acciones secundarias, sincronización e indicadores activos, y **Carmesí Vital** (`#D91E2A`) reservado estrictamente para alertas de signos vitales, urgencias y trazos cardíacos. Los estados clínicos (`success`, `warning`) se mantienen neutros al modo para garantizar reconocimiento inmediato.

```yaml
colors:
  brand-navy: "#002B5C"
  brand-cyan: "#29ABE2"
  brand-crimson: "#D91E2A"
  success: "#137333"
  on-success: "#FFFFFF"
  success-container: "#E6F4EA"
  on-success-container: "#0D5224"
  warning: "#9A5B00"
  on-warning: "#FFFFFF"
  warning-container: "#FEF3C7"
  on-warning-container: "#6E4000"
  light:
    primary: "#002B5C"
    on-primary: "#FFFFFF"
    primary-container: "#D6E3FF"
    on-primary-container: "#001B3E"
    secondary: "#00668A"
    on-secondary: "#FFFFFF"
    secondary-container: "#C4E7FF"
    on-secondary-container: "#001E2C"
    tertiary: "#930013"
    on-tertiary: "#FFFFFF"
    tertiary-container: "#FFDAD7"
    on-tertiary-container: "#410004"
    error: "#BA1A1A"
    on-error: "#FFFFFF"
    error-container: "#FFDAD6"
    on-error-container: "#410002"
    background: "#FAF9FE"
    on-background: "#1A1B1F"
    surface: "#FAF9FE"
    surface-dim: "#DAD9DE"
    surface-bright: "#FFFFFF"
    surface-container-lowest: "#FFFFFF"
    surface-container-low: "#F4F3F8"
    surface-container: "#EEEDF2"
    surface-container-high: "#E8E7EC"
    surface-container-highest: "#E3E2E7"
    on-surface: "#1A1B1F"
    surface-variant: "#E0E2ED"
    on-surface-variant: "#43474F"
    outline: "#747780"
    outline-variant: "#C4C6D0"
    inverse-surface: "#2F3034"
    inverse-on-surface: "#F1F0F5"
    inverse-primary: "#AAC7FF"
  dark:
    primary: "#AAC7FF"
    on-primary: "#073061"
    primary-container: "#002B5C"
    on-primary-container: "#D6E3FF"
    secondary: "#7BD0FF"
    on-secondary: "#003549"
    secondary-container: "#004C69"
    on-secondary-container: "#C4E7FF"
    tertiary: "#FFB3AD"
    on-tertiary: "#68000A"
    tertiary-container: "#930013"
    on-tertiary-container: "#FFDAD7"
    error: "#FFB4AB"
    on-error: "#690005"
    error-container: "#93000A"
    on-error-container: "#FFDAD6"
    background: "#121317"
    on-background: "#E3E2E7"
    surface: "#121317"
    surface-dim: "#121317"
    surface-bright: "#38393D"
    surface-container-lowest: "#0D0E12"
    surface-container-low: "#1A1B1F"
    surface-container: "#1E2023"
    surface-container-high: "#292A2E"
    surface-container-highest: "#333538"
    on-surface: "#E3E2E7"
    surface-variant: "#43474F"
    on-surface-variant: "#C4C6D0"
    outline: "#8D909A"
    outline-variant: "#43474F"
    inverse-surface: "#E3E2E7"
    inverse-on-surface: "#2F3034"
    inverse-primary: "#3F5F92"
```

## Typography

La jerarquía tipográfica combina **Mulish** para titulares y métricas destacadas (en sintonía geométrica con el logotipo AVISA), **Instrument Sans** para lectura clínica continua, etiquetas de formularios y navegación, y **Spline Sans Mono** para dosis, horarios, presiones arteriales (`120/80`), saturación (`98%`) e identificadores de expediente con cifras tabulares (`tabular-nums`).

```yaml
typography:
  display-lg:
    fontFamily: "Mulish"
    fontSize: 36px
    fontWeight: 700
    lineHeight: 44px
    letterSpacing: -0.5px
  display-lg-mobile:
    fontFamily: "Mulish"
    fontSize: 28px
    fontWeight: 700
    lineHeight: 34px
    letterSpacing: -0.25px
  headline-lg:
    fontFamily: "Mulish"
    fontSize: 28px
    fontWeight: 700
    lineHeight: 36px
    letterSpacing: -0.25px
  headline-md:
    fontFamily: "Mulish"
    fontSize: 22px
    fontWeight: 700
    lineHeight: 28px
    letterSpacing: -0.15px
  headline-sm:
    fontFamily: "Mulish"
    fontSize: 18px
    fontWeight: 600
    lineHeight: 24px
    letterSpacing: 0px
  title-md:
    fontFamily: "Instrument Sans"
    fontSize: 16px
    fontWeight: 600
    lineHeight: 22px
    letterSpacing: 0px
  body-lg:
    fontFamily: "Instrument Sans"
    fontSize: 16px
    fontWeight: 400
    lineHeight: 24px
    letterSpacing: 0px
  body-md:
    fontFamily: "Instrument Sans"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 20px
    letterSpacing: 0px
  body-sm:
    fontFamily: "Instrument Sans"
    fontSize: 12px
    fontWeight: 400
    lineHeight: 16px
    letterSpacing: 0.1px
  label-lg:
    fontFamily: "Instrument Sans"
    fontSize: 14px
    fontWeight: 600
    lineHeight: 20px
    letterSpacing: 0.1px
  label-md:
    fontFamily: "Instrument Sans"
    fontSize: 12px
    fontWeight: 600
    lineHeight: 16px
    letterSpacing: 0.25px
  label-sm:
    fontFamily: "Instrument Sans"
    fontSize: 11px
    fontWeight: 600
    lineHeight: 14px
    letterSpacing: 0.3px
  mono-md:
    fontFamily: "Spline Sans Mono"
    fontSize: 14px
    fontWeight: 500
    lineHeight: 20px
    letterSpacing: 0px
  mono-sm:
    fontFamily: "Spline Sans Mono"
    fontSize: 12px
    fontWeight: 500
    lineHeight: 16px
    letterSpacing: 0px
```

## Layout & Spacing

La plataforma web médica utiliza una retícula fluida de **12 columnas** con barra lateral fija (`256px` en escritorio, colapsable en móvil) y área de trabajo con relleno de `24px` (`gutter-lg`), manteniendo una escala estricta de **8px** (con paso medio de `4px`). La aplicación móvil de pacientes adopta una retícula fluida de **4 columnas** con márgenes laterales de `16px`.

```yaml
spacing:
  gutter-xs: 4px
  gutter-sm: 8px
  gutter-md: 16px
  gutter-lg: 24px
  gutter-xl: 32px
  section: 48px
  page-margin: 24px
```

## Elevation & Depth

La jerarquía visual se construye mediante **capas tonales y contornos de bajo contraste** (`surface-container-low` como fondo de lienzo, `surface-container-lowest` `#FFFFFF` para tarjetas clínicas y tablas, con bordes de `1px` en `outline-variant`). Se evitan sombras pesadas y efectos de desenfoque (`backdrop-blur`), reservando una sombra ambiental mínima únicamente para menús desplegables o modales activos.

## Shapes

Geometría limpia y precisa con radios moderados que equilibran formalidad médica y calidez tecnológica. Las tarjetas clínicas usan `12px` (`md`), los botones e inputs usan `8px` (`DEFAULT`), y las etiquetas de estado o avatares usan `9999px` (`full`).

```yaml
rounded:
  sm: 4px
  DEFAULT: 8px
  md: 12px
  lg: 16px
  xl: 24px
  full: 9999px
```

## Motion & Micro-interaction

Las transiciones son rápidas, sobrias y funcionales: los cambios de estado en botones y filas ocurren de inmediato, mientras que paneles o modales desaceleran suavemente al entrar. No existen animaciones decorativas en bucle.

```yaml
motion:
  state-change:
    duration: 120ms
    delay: 0ms
    timingFunction: ease-out
  surface-enter:
    duration: 220ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
  surface-exit:
    duration: 150ms
    delay: 0ms
    timingFunction: cubic-bezier(0.3, 0, 1, 1)
```

## Voice & Content Strategy

- **Tono:** Claro, empático, riguroso y directo. En la web médica prioriza la precisión clínica; en la app del paciente traduce términos técnicos a lenguaje cotidiano.
- **Capitalización:** Tipo oración (*Sentence case*) en títulos, botones, pestañas y etiquetas.
- **Acciones:** Verbos específicos orientados a la tarea (`Registrar consulta`, `Prescribir receta`, `Confirmar toma`, `Transferir paciente`).
- **Cifras y fechas:** Formato 24h o `HH:MM`, fechas `DD MMM YYYY`, y signos vitales con unidad explícita (`128/82 mmHg`, `98% SpO₂`) en tipografía monoespaciada tabular.

## Components

Component implementations live as individual HTML sticker sheet files in
`components/`. Each file contains the canonical, styled HTML components with
`<!-- COMPONENT: name -->` comment markers. Read each file before use.

- **Badge** → `@components/badge.html`: `badge-numeric`, `badge-dot`
- **Button** → `@components/button.html`: `button-primary`, `button-icon`, `button-with-icon`
- **Card** → `@components/card.html`: `card-elevated`, `card-action`, `card-interactive`, `card-interactive-2`
- **Table** → `@components/table.html`: `table-standard`, `table-interactive`, `table-selectable`
- **Typography** → `@components/typography.html`: `typography-display`, `typography-body`, `typography-label`
