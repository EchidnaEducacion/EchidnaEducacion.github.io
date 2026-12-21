---
title: EchidnaML online (beta)
description: Usa EchidnaML en el navegador, sin instalarlo. Qué necesitas, cómo conectar la placa y en qué se diferencia de la versión de escritorio.
template: pagina
order: 2
image: ./version-online/echidnaml-online.png
toc: true
---

**EchidnaML online** es EchidnaML en una página web: EchidnaBlocks y LearningML funcionan en el navegador, sin instalar el programa.

<p class="btn-row"><a class="btn" href="https://echidna.es/echidnaml/" target="_blank" rel="noopener">Abrir EchidnaML online</a></p>

**Está en beta**: todavía la estamos probando, sobre todo con la placa, y puede tener fallos. Para trabajar en clase, recomendamos la [versión de escritorio](/ecosistema/echidnaml/descarga/).

![EchidnaML online en el navegador: arriba, el botón «Selecciona un puerto» y el de «Ir a LearningML»; debajo, EchidnaBlocks con sus bloques y el erizo en el escenario.](./version-online/echidnaml-online.png)

## Qué necesitas

- **Un ordenador con Chrome o Chromium**. Son los navegadores con los que se puede conectar la placa. Si el botón «Selecciona un puerto» sale desactivado, tu navegador no lo permite.
- **Una buena conexión la primera vez**. Al entrar, el navegador descarga el programa completo, **unos 200 MB**, y lo guarda para las siguientes veces. Cuando sale una versión nueva, lo vuelve a descargar.

**Atención**: si vas a usarlo en el aula, ten en cuenta que cada ordenador hace su propia descarga: con 25 ordenadores son unos 5 GB. Es mejor abrirlo en cada uno antes de la clase.

## Conectar la placa

También puedes usar EchidnaML online sin la placa. Para usarla, el ordenador necesita lo mismo que con la versión de escritorio:

- en Windows, el [controlador CH341](/ecosistema/echidnaml/descarga/#controlador-de-la-placa);
- en GNU/Linux, el [permiso para usar el puerto](/ecosistema/echidnaml/descarga/#dar-permiso-para-usar-la-placa).

La placa no se detecta sola la primera vez: hay que elegirla.

1. Cierra los demás programas que usen la placa, como EchidnaML de escritorio o Arduino IDE.
2. Conecta la placa al ordenador con el cable USB-C.
3. Pulsa **Selecciona un puerto**, arriba a la izquierda.
4. Elige la placa en la ventana que abre el navegador y pulsa **Conectar**.

Si aparece «sin Firmata», la placa no tiene cargado el programa que necesita. La versión online no puede cargarlo: sigue los pasos de [Instalar StandardFirmata](/ecosistema/echidnaml/instalar-standardfirmata/).

En un **Chromebook** también funciona: lo hemos probado con la placa. Si es del centro, puede que quien lo administra tenga que permitir el acceso a los puertos USB.

## Guardar tu trabajo

Los proyectos no se guardan solos ni se suben a internet. Antes de cerrar la pestaña, usa **Archivo** › **Guardar en tu ordenador**, tanto en EchidnaBlocks como en LearningML. Para seguir otro día, ábrelos con **Archivo** › **Cargar desde tu ordenador**.

Los textos y las imágenes con los que entrenas los modelos tampoco salen de tu ordenador.

## ¿Online o de escritorio?

| | Online (beta) | Escritorio |
|---|---|---|
| Instalación | No hace falta | [Descargar e instalar](/ecosistema/echidnaml/descarga/) |
| Dónde funciona | Chrome o Chromium | GNU/Linux, Windows y macOS |
| Conectar la placa | Se elige en el navegador | La detecta sola |
| Sin conexión a internet | Después de la primera descarga completa | Siempre |
| Para clase | Para probar | Recomendada |

## Cuéntanos cómo te va

Si encuentras un fallo, [escríbenos](/contacta/) o abre una incidencia en el [repositorio de EchidnaML](https://github.com/EchidnaEducacion/echidnaml/issues). Dinos qué sistema operativo y qué navegador usas, qué placa tienes y qué estabas haciendo.
