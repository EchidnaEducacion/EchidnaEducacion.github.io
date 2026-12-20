---
title: Postal navideña con MkMk
description: Postal con botones de cinta de cobre que viste a un gato virtual con disfraces navideños, gracias al modo MkMk de la EchidnaBlack2. Sin programar.
date: 2026-12-20
author: jorge-lobo
categories: [manualidades]
tags: ["EchidnaBlack2", "EchidnaML", "Makey Makey", "STEAM"]
image: ./portada.png
imageAlt: Tres gatos en un paisaje nevado disfrazados de pingüino, de Papá Noel y de árbol de Navidad
draft: true
---

Se acercan las vacaciones y os traemos una actividad perfecta para estos días. Quizá recordéis [nuestra postal de Halloween](/2025/10/happy-halloween-disfraza-tu-gato/), con la que disfrazábamos a un gatito virtual tocando unos botones hechos con cinta de cobre. Pues bien, el gatito ha guardado el sombrero de bruja en el armario y se ha preparado para la Navidad.

![Gato virtual en un paisaje nevado que va cambiando de disfraz: Papá Noel, elfo, reno, muñeco de nieve, árbol de Navidad, galleta de jengibre, jersey navideño y pingüino](/2026/12/postal-navidena-con-mkmk/disfraces.gif)

La idea es muy sencilla: preparamos una postal con cinco botones, la conectamos a la EchidnaBlack2 y, cada vez que tocamos uno, el gato de la pantalla cambia de gorro, de ojos, de pelaje, de disfraz o de complemento. Puede ir de Papá Noel, de elfo, de reno, de muñeco de nieve, de árbol de Navidad, de galleta de jengibre, de pingüino o con un jersey navideño de los feos. Y, como cada parte se cambia por separado, también podemos mezclarlas. ¿Un pingüino con cuernos de reno? ¡Por qué no!

No hace falta programar nada, porque el proyecto ya está hecho. Por eso es una actividad ideal para un primer contacto con la placa.

Para cada postal necesitamos la plantilla impresa en cartulina, unas tijeras o un punzón, cinta de cobre y cinco cables con pinzas de cocodrilo. Si no tenéis cinta de cobre, podéis usar cinta de aluminio o papel de aluminio de cocina y pegamento.

![Postal navideña con cuatro agujeros ya hechos y un lápiz abriendo el quinto, junto a ACCESSORIES](./paso1-huecos.png)

Separamos las dos postales que trae cada hoja y abrimos los cinco círculos que hay junto a las palabras. Podemos recortarlos, picarlos con un punzón o hacer un agujero con la punta de un lápiz. Con las herramientas que cortan o pinchan, mejor que ayude una persona adulta.

![Parte trasera de la postal con una tira de cinta metálica desde cada agujero hasta el borde](./paso2-cinta.png)

Damos la vuelta a la postal y pegamos una tira de cinta de cobre desde cada agujero hasta el borde. Por delante, el metal asomará por el agujero: ese será nuestro botón. Las tiras no deben tocarse entre sí.

![Postal con una pinza de cocodrilo de distinto color enganchada a cada tira](./paso3-pinzas.png)

Enganchamos una pinza de cocodrilo a cada tira. Si usamos un color distinto para cada botón, será más fácil no equivocarse al conectarlas a la placa.

![Postal conectada a la placa EchidnaBlack2 con cinco cables de colores](./paso4-conexion.png)

Ponemos el interruptor de la placa en [modo MkMk](/ecosistema/echidnablack2/modo-sensores-mkmk/) y conectamos los cables en orden: HAT a A0, EYES a A1, BODY a A2, COSTUME a A3 y ACCESSORIES a A6.

Ya solo queda abrir el proyecto en EchidnaML, conectar la placa, pulsar la bandera verde y empezar a jugar: con una mano tocamos el símbolo de la Echidna que hay en la placa y, con la otra, los botones de la postal. Al hacerlo, nuestro cuerpo cierra el circuito y la placa lo detecta. La corriente es tan pequeña que no se nota y es totalmente segura.

Cuando el gatito esté a nuestro gusto, pulsamos con el ratón el botón DONE de la pantalla y... ¡foto de recuerdo! Después, cada cual puede dibujar ese mismo disfraz en su postal y colorearla. Así, cuando desconectemos los cables, tendremos una felicitación hecha a mano para regalar.

![Postal navideña coloreada, con el gato disfrazado de reno, conectada a la placa EchidnaBlack2](./terminada.png)

Aunque no haga falta programar, merece la pena asomarse al código. Cada parte del gato tiene un programa muy corto, como este del gorro: todo el tiempo comprueba si se ha tocado A0 y, si es así, pasa al siguiente disfraz. La pequeña espera evita que los gorros pasen demasiado rápido.

![Programa del gorro en EchidnaML: por siempre, si MkMk A0 está activado, siguiente disfraz y esperar 0.2 segundos](./bloques.png)

Como posibilidades de ampliación, os proponemos dibujar un gorro o un disfraz nuevo con el editor de EchidnaML, cambiar el paisaje o investigar cómo está programada la nieve, que utiliza clones. Y, como los botones están en inglés, es también una buena oportunidad para repasar el vocabulario.

Aquí tenéis la [plantilla de la postal](/2026/12/postal-navidena-con-mkmk/postal-navidad.pdf) (PDF), que se imprime en A4 al 100 %, y el [archivo .sb3](/2026/12/postal-navidena-con-mkmk/gato-navidad.sb3) con el proyecto. Los dos están también en el [repositorio de Jorge Lobo](https://github.com/lobotic/Proyectitos/tree/master/Echidna/gato-navidad). Si queréis ver cómo funciona, en [este vídeo](https://www.youtube.com/watch?v=e7-jVzoQbsg) tenéis la versión de Halloween, que se monta exactamente igual.

Este proyecto es una obra derivada de [Halloween Cat Dress Up](https://scratch.mit.edu/projects/245744567), de ipzy, y se comparte con su misma licencia, CC BY-SA. ¡Muchas gracias por este gatito tan simpático!

Por último, os recordamos que nos encantaría ver vuestras postales. Si os apetece enseñárnoslas, compartidlas en redes con nosotros y, sobre todo... ¡felices fiestas!
