---
title: Descarga
description: Descarga EchidnaML para GNU/Linux, Windows o macOS e instálalo paso a paso. Versión actual, 1.6.3.
template: pagina
order: 1
image: ./descarga/sistemas-operativos.svg
toc: true
---

Para usar la versión de escritorio de EchidnaML, el primer paso es descargarla e instalarla en el ordenador. Aquí la tienes para GNU/Linux, Windows y macOS, con las instrucciones de cada sistema.

Si prefieres probarlo sin instalar nada, también hay una [versión online](/ecosistema/echidnaml/version-online/), en beta, que funciona en el navegador.

**Versión actual: 1.6.3** (19 de diciembre de 2026). Las anteriores están en el [repositorio de versiones de EchidnaML](https://github.com/EchidnaEducacion/echidnaml-releases/releases).

## GNU/Linux

EchidnaML funciona en distribuciones GNU/Linux de 64 bits basadas en Debian, como Ubuntu, Linux Mint o MAX.

### Descargas

- [echidnaml_1.6.3_amd64.deb](https://github.com/EchidnaEducacion/echidnaml/releases/download/v1.6.3/echidnaml_1.6.3_amd64.deb) (294 MB): para Ubuntu 20.04 y 22.04, MAX y Linux Mint.
- [echidnaml_1.6.3-ubuntu-24.04_amd64.deb](https://github.com/EchidnaEducacion/echidnaml/releases/download/v1.6.3/echidnaml_1.6.3-ubuntu-24.04_amd64.deb) (294 MB): para Ubuntu 24.04.
- [EchidnaML-1.6.3.AppImage](https://github.com/EchidnaEducacion/echidnaml/releases/download/v1.6.3/EchidnaML-1.6.3.AppImage) (328 MB): para otras distribuciones o si prefieres una versión portátil, que no se instala.

### Instalar el paquete .deb

Con el ratón: haz doble clic sobre el archivo descargado, pulsa «Instalar» y escribe tu contraseña cuando te la pida.

Con la terminal: abre una terminal en la carpeta donde está el archivo e instálalo así (con el nombre del archivo que hayas descargado):

```sh
sudo apt install ./echidnaml_1.6.3_amd64.deb
```

### Usar la versión AppImage

La primera vez hay que dar permiso de ejecución al archivo; después basta con hacer doble clic sobre él para abrir EchidnaML.

Con el ratón: haz clic derecho sobre el archivo, elige «Propiedades», ve a la pestaña «Permisos» y marca «Permitir ejecutar el archivo como un programa» (el nombre puede cambiar según la distribución).

Con la terminal: abre una terminal en la carpeta donde está el archivo y escribe:

```sh
chmod +x EchidnaML-1.6.3.AppImage
```

### Dar permiso para usar la placa

En GNU/Linux, tu usuario necesita permiso para usar el puerto serie al que se conecta la placa. Hay que darlo una sola vez, con el .deb o con el AppImage. Abre una terminal y escribe:

```sh
sudo usermod -a -G dialout $USER
```

Después cierra la sesión y vuelve a entrar para que el permiso tenga efecto.

## Windows

EchidnaML funciona en Windows 10 y Windows 11 de 64 bits.

### Descarga

- [EchidnaML.1.6.3.msi](https://github.com/EchidnaEducacion/echidnaml/releases/download/v1.6.3/EchidnaML.1.6.3.msi) (311 MB)

### Instalación

1. Haz doble clic sobre el archivo `.msi`.
2. Sigue las instrucciones del asistente.

Puede que Windows muestre el aviso «Windows protegió su PC», porque el programa no está firmado por una gran empresa de software. Para seguir, pulsa «Más información» y después «Ejecutar de todas formas».

### Controlador de la placa

En Windows hay que instalar también el controlador [CH341](http://www.wch-ic.com/downloads/CH341SER_EXE.html), que gestiona el puerto serie de la EchidnaBlack2. Sin él, el ordenador no reconoce la placa.

## macOS

EchidnaML funciona en macOS 14 o posterior. Hay un instalador para cada tipo de procesador: elige el de Apple Silicon (M1, M2, M3 y posteriores) o el de Intel. Para saber cuál tiene tu Mac, abre el menú Apple › «Acerca de este Mac» y mira la línea «Chip» o «Procesador».

### Descargas

- [EchidnaML-1.6.3-arm64.dmg](https://github.com/EchidnaEducacion/echidnaml/releases/download/v1.6.3/EchidnaML-1.6.3-arm64.dmg) (321 MB): para procesadores Apple Silicon.
- [EchidnaML-1.6.3-x64.dmg](https://github.com/EchidnaEducacion/echidnaml/releases/download/v1.6.3/EchidnaML-1.6.3-x64.dmg) (326 MB): para procesadores Intel.

### Instalación

1. Haz doble clic sobre el archivo `.dmg` para abrirlo.
2. Arrastra EchidnaML a la carpeta Aplicaciones.
3. Expulsa la imagen de disco cuando termine la copia.

La primera vez que abras el programa, macOS puede avisar de que el desarrollador no está verificado. Para abrirlo, ve a la carpeta Aplicaciones, haz clic derecho sobre EchidnaML, elige «Abrir» y confirma con «Abrir». Solo hay que hacerlo una vez.

## Después de instalar

Ya puedes empezar a trabajar con la placa:

1. Conecta la [EchidnaBlack2](/ecosistema/echidnablack2/) al ordenador y abre EchidnaML.
2. Abre los ejemplos que trae el programa, en el menú «Archivo» › «Ejemplos», y prueba a cambiarlos.
3. Para aprender más, consulta el [manual](https://echidna.es/manual/) o los [Proyectos de inicio con EchidnaML](https://echidna.es/GuiaInicioEchidnaML/).
