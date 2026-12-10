---
title: Guitarra de papel con MkMk
description: Guitarra de papel con un mosaico de polígonos y trastes de cinta de cobre que suena al tocarla, gracias al modo MkMk de la EchidnaBlack2.
date: 2026-12-10
author: jorge-lobo
categories: [manualidades]
tags: ["EchidnaBlack2", "EchidnaML", "Makey Makey", "Música", "STEAM"]
image: ./portada.png
imageAlt: "Guitarra de papel con un mosaico naranja, gris y blanco y cuatro tiras de cobre, conectada a la placa EchidnaBlack2 con pinzas de cocodrilo: tres trastes a A0, A1 y A2, y la tira del cuerpo a MkMk I/O."
---

Estos días estoy revisando las actividades de manualidades para darles un repaso y un nuevo formato. Y, al hacerlo, me he llevado una sorpresa: la [guitarra de papel](https://github.com/lobotic/Proyectitos/tree/master/Echidna/Guitarra). Lleva tiempo publicada en mi GitHub, con su vídeo, su presentación y su plantilla; la he llevado a talleres con la asociación Echidna; la he hecho con mi alumnado en muchas ocasiones; ¡incluso una vez mis alumnos y alumnas enseñaron a construirla a quienes visitaban nuestro stand en una feria de ciencias! Pero, por lo visto, nunca le había dedicado una entrada, ni en el blog de Echidna ni en el mío. Así que voy a aprovechar el descubrimiento para presentárosla y, de paso, enseñaros el aspecto provisional que tendrán estas actividades.

La idea es convertir un dibujo en un instrumento musical. Decoramos una guitarra de papel con un mosaico de colores, le ponemos unos trastes de cinta de cobre y la conectamos a la EchidnaBlack2. Cada vez que tocamos un traste… ¡suena una nota!

Hasta ahora, nuestras actividades se apoyaban en fotografías del proceso. En el nuevo formato las hemos sustituido por ilustraciones, numeradas y todas con el mismo estilo, y cada paso tiene una explicación breve, pensada para que la puedan seguir tanto las familias como el alumnado.

![Paso 1: una hoja A4 con dos guitarras dibujadas que se separan cortando con unas tijeras.](./paso1-plantilla.png)

Lo primero es imprimir la [plantilla](/2026/12/guitarra-de-papel-con-mkmk/plantilla-guitarra.png) y separar las dos guitarras que trae cada hoja. Si usáis cartulina fina o papel grueso, la guitarra aguantará mejor.

![Paso 2: la guitarra dividida en polígonos con líneas rectas trazadas con regla y lápiz.](./paso2-poligonos.png)

Después, con una regla, trazamos líneas rectas de un borde a otro, cruzándolas entre sí, hasta llenar la guitarra de triángulos y otros polígonos.

![Paso 3: la guitarra coloreada como un mosaico en gris, naranja, blanco y negro.](./paso3-colorear.png)

Llega el momento de colorear el mosaico, con una única regla: dos polígonos que se tocan por un lado nunca pueden tener el mismo color.

![Paso 4: la guitarra coloreada, recortándose por el contorno con unas tijeras.](./paso4-recortar.png)

Recortamos la guitarra por la línea negra del contorno, despacio en las curvas y en la pala.

![Paso 5: la guitarra recortada con tres tiras de cinta metálica en el mástil y una en el cuerpo; un detalle ampliado muestra cómo se dobla la tira por detrás del papel.](./paso5-cobre.png)

Y le ponemos cuatro tiras de cinta de cobre: tres en el mástil, que serán los trastes, y una en el cuerpo, donde apoyaremos la otra mano al tocar. Un truco: dejad que cada tira sobresalga un poco y dobladla por detrás del papel; así la pinza de cocodrilo morderá bien el metal. Si no tenéis cinta de cobre, la cinta adhesiva de aluminio o incluso tiras de papel de aluminio de cocina funcionan igual de bien. Lo importante es que el material sea conductor.

![Paso 6: la guitarra conectada a la EchidnaBlack2 con cuatro pinzas de cocodrilo: los trastes a A0, A1 y A2, y la tira del cuerpo a MkMk I/O.](./paso6-conectar.png)

Para conectarla, ponemos el selector de la placa en [modo MkMk](/ecosistema/echidnablack2/modo-sensores-mkmk/) y unimos con pinzas de cocodrilo el primer traste a A0 (Do), el segundo a A1 (Mi), el tercero a A2 (Sol) y la tira del cuerpo al pin MkMk I/O.

Volviendo al mosaico del paso 3: ¿cuántos colores hacen falta como mínimo? Por complicado que sea el mosaico, siempre bastan cuatro. Es el famoso teorema de los cuatro colores, que se demostró en 1976 y fue uno de los primeros teoremas comprobados con ayuda de un ordenador. Si buscáis inspiración, os recomendamos echar un vistazo a los murales de Okuda San Miguel, que divide animales y rostros en polígonos de colores muy parecidos a nuestro mosaico.

¿Cómo funciona? Nuestro cuerpo conduce la electricidad, aunque muy poquito. Cuando con una mano tocamos la tira del cuerpo y con la otra un traste, cerramos un circuito, y la Echidna lo detecta como si hubiéramos pulsado un botón. ¡Nosotros somos el cable que falta! La corriente es tan pequeña que no se nota y es totalmente segura. Es una ocasión estupenda para preguntar al alumnado: ¿sonará si tocamos el traste con un lápiz de madera? ¿Y con una cuchara de metal?

Aquí vemos el programa en EchidnaML. Al pulsar la bandera verde, elige la guitarra eléctrica como instrumento y, dentro de un bucle, comprueba cada traste: si se activa A0 toca la nota 60 (Do), si se activa A1 la 64 (Mi) y si se activa A2 la 67 (Sol). El bloque MkMk está en la extensión Echidna y los de música, en la extensión Música.

![Programa de la guitarra en EchidnaML: al hacer clic en la bandera, fija el instrumento a guitarra eléctrica y, por siempre, si MkMk A0 está activado toca la nota 60 durante 0,5 tiempos, si lo está A1 la nota 64 y si lo está A2 la nota 67.](./programa-guitarra.png)

Como posibilidades de ampliación, os proponemos añadir más trastes hasta completar la escala (la placa tiene ocho [entradas MkMk](/ecosistema/echidnablack2/conexiones-mkmk/): A0, A1, A2, A3, A6, A7, D2 y D3), tocar una canción sencilla, probar otros instrumentos o programar un traste que toque un acorde. Y si se juntan varias guitarras… ¡ya tenéis una banda!

Aquí os dejamos la [plantilla de la guitarra](/2026/12/guitarra-de-papel-con-mkmk/plantilla-guitarra.png) y también la [presentación original](https://github.com/lobotic/Proyectitos/blob/master/Echidna/Guitarra/Guitarra.pdf) con fotografías de la construcción.

Y, como siempre, un vídeo en el que podéis ver la guitarra en funcionamiento:

[Guitarra de papel con la EchidnaBlack2](https://www.youtube.com/watch?v=eJZJxQZQ-qY)

Este es el aspecto que tendrán, de momento, nuestras actividades de manualidades. Todavía es provisional y seguimos dándole vueltas, así que nos encantaría conocer vuestra opinión. ¿Qué os parece el nuevo estilo? ¿Os resultan más claras las ilustraciones que las fotos? ¡Contádnoslo en [X](https://x.com/EchidnaSTEAM) o en [Instagram](https://www.instagram.com/echidnaeducacion)!
