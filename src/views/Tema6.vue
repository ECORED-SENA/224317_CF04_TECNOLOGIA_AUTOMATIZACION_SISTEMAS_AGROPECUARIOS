<template lang="pug">
  .curso-main-container.pb-3
    BannerInterno
    .container.tarjeta.tarjeta--blanca.p-4.p-md-5.mb-5
      .titulo-principal.color-acento-contenido(data-aos="flip-up")
        .titulo-principal__numero
          span 6
        h1 Información y documentación de costos
      p.mb-5 La información de costos debe registrarse para incorporarse al análisis y a la toma de decisiones. Su calidad depende de la recolección de datos en campo, del registro oportuno y de la conservación de los documentos de soporte. Las transacciones en efectivo o los acuerdos verbales requieren documentación suficiente para mantener la trazabilidad.
      #t_6_1.titulo-segundo.color-acento-contenido(data-aos="fade-right")
        h2 6.1 Información: concepto y tipos
      p.mb-5 La información es un conjunto de datos organizados que permite interpretar una situación y sustentar decisiones. Los datos aislados, como 500 kg, $70.000 u 8 jornales, adquieren significado al relacionarse; por ejemplo, un lote produjo 500 kg con 8 jornales de $70.000. Los tipos de información de costos se explican a continuación:
      .bg___slider.mb-0
        .px-5
          .ajuste-slider(data-aos="zoom-in")
            SlyderA(tipo="b")
              .row.justify-content-center.align-items-center
                .col-xl-6.mb-4
                  h4 Interna
                  p.mb-0 Se origina en la propia unidad productiva, como los registros de la finca, las planillas de labores, los vales de bodega y las mediciones de los sensores y controladores. Es la base del cálculo de costos, y su calidad depende de la disciplina en el registro diario.
                .col-xl-6
                  figure
                    img(src='@/assets/curso/temas/t6/img1.png', alt='' style="max-width: 500px").m-auto
              .row.justify-content-center.align-items-center
                .col-xl-6.mb-4
                  h4 Externa
                  p.mb-0 Proviene de fuentes ajenas a la empresa, como los precios de insumos, las tarifas de energía y agua, y las referencias sectoriales de la Unidad de Planificación Rural Agropecuaria (UPRA). Permite comparar los costos propios con los del sector y actualizar los estándares.
                .col-xl-6
                  figure
                    img(src='@/assets/curso/temas/t6/img2.png', alt='' style="max-width: 500px").m-auto
              .row.justify-content-center.align-items-center
                .col-xl-6.mb-4
                  h4 Cuantitativa
                  p.mb-0 Expresa cantidades y valores, como kilogramos cosechados, horas de bombeo, jornales o pesos invertidos. Es la información que alimenta las fórmulas de costo unitario, depreciación e indicadores.
                .col-xl-6
                  figure
                    img(src='@/assets/curso/temas/t6/img3.png', alt='' style="max-width: 500px").m-auto
              .row.justify-content-center.align-items-center
                .col-xl-6.mb-4
                  h4 Cualitativa
                  p.mb-0 Describe la calidad de los productos, las condiciones de operación o los incidentes, como una falla del controlador o una helada. Explica las causas de las variaciones que la información cuantitativa registra.
                .col-xl-6
                  figure
                    img(src='@/assets/curso/temas/t6/img4.png', alt='' style="max-width: 500px").m-auto
      Separador
      #t_6_2.titulo-segundo.color-acento-contenido(data-aos="fade-right")
        h2 6.2 Técnicas de recolección y registro de información
      .box___style_1(data-aos="zoom-in").mb-3
        p.mb-0 Las #[b técnicas de recolección de información] incluyen el seguimiento directo de las labores, el #[b registro diario] en planillas de campo, la #[b revisión] de facturas y recibos, las #[b entrevistas] a trabajadores y proveedores, y la #[b captura automática] mediante contadores, medidores de energía y sensores. Los datos deben #[b registrarse] de manera oportuna, completa y clara, con unidades de medida definidas.
      p.mb-5  Cada técnica de recolección utiliza un instrumento y aporta un dato de costo, como se resume a continuación:
      .bg___carrusel
        .px-5
          .row.align-items-center.mb-0
            .col-xl-4(data-aos="fade-right")
              figure.d-none.d-xl-block
                img(src='@/assets/curso/temas/t6/img5.png', alt='' style="max-width: 400px").m-auto
            .col-xl-8(data-aos="fade-left")
              SlyderF(columnas="col-lg-6 col-xl-6").mb-5
                .tarjeta.color-acento-botones
                  .row.justify-content-center.mb-3
                    .col-12
                      img(src='@/assets/curso/temas/t6/img6.png' ).m-auto
                  .box___card_sinbordes_p
                    h4.mb-3.estilo-text Seguimiento directo
                    p.mb-0.text-center Con una lista de chequeo, se obtiene el tiempo real de cada labor.
                .tarjeta.color-acento-botones
                  .row.justify-content-center.mb-3
                    .col-12
                      img(src='@/assets/curso/temas/t6/img7.png' ).m-auto
                  .box___card_sinbordes_p
                    h4.mb-3.estilo-text Registro diario
                    p.mb-0.text-center Con la planilla de labores, se obtienen los jornales por lote y actividad.
                .tarjeta.color-acento-botones
                  .row.justify-content-center.mb-3
                    .col-12
                      img(src='@/assets/curso/temas/t6/img8.png' ).m-auto
                  .box___card_sinbordes_p
                    h4.mb-3.estilo-text Revisión documental
                    p.mb-0.text-center Con facturas y recibos, se obtienen el precio y la cantidad de los insumos.
                .tarjeta.color-acento-botones
                  .row.justify-content-center.mb-3
                    .col-12
                      img(src='@/assets/curso/temas/t6/img9.png' ).m-auto
                  .box___card_sinbordes_p
                    h4.mb-3.estilo-text Entrevista
                    p.mb-0.text-center Con una guía de preguntas, se identifican prácticas y costos no documentados.
                .tarjeta.color-acento-botones
                  .row.justify-content-center.mb-3
                    .col-12
                      img(src='@/assets/curso/temas/t6/img10.png' ).m-auto
                  .box___card_sinbordes_p
                    h4.mb-3.estilo-text Captura automática
                    p.mb-0.text-center Con medidores, sensores y el controlador, se obtiene el consumo de agua y energía.
      Separador
      #t_6_3.titulo-segundo.color-acento-contenido(data-aos="fade-right")
        h2 6.3 Documentación: concepto y clasificación
      p.mb-5 La documentación es el conjunto de soportes que respaldan cada operación y permiten verificarla. Su clasificación se describe enseguida:
      TabsC.color-acento-contenido.mb-0(data-aos="zoom-in")
        .py-3.py-md-4(titulo="Documentos externos")
          .row.justify-content-center.align-items-center
            .col-xl-5.order-2.order-lg-1
              figure
                img(src='@/assets/curso/temas/t6/img11.png', alt="" ).m-auto
            .col-xl-7.order-1.order-lg-2.mb-4.mb-lg-0
              h4.txt--purpura.mb-4 Documentos externos
              p.mb-0 Son emitidos por terceros, como las facturas electrónicas de venta, las cuentas de cobro y los recibos de servicios públicos.
        .py-3.py-md-4(titulo="Documentos internos")
          .row.justify-content-center.align-items-center
            .col-xl-5.order-2.order-lg-1
              figure
                img(src='@/assets/curso/temas/t6/img12.png', alt="" ).m-auto
            .col-xl-7.order-1.order-lg-2.mb-4.mb-lg-0
              h4.txt--purpura.mb-4 Documentos internos
              p.mb-0 Son elaborados por la empresa, como las planillas de jornales, las órdenes de trabajo, los vales de salida de bodega, las tarjetas de kárdex y las hojas de costos por lote.
        .py-3.py-md-4(titulo="Requisitos comunes")
          .row.justify-content-center.align-items-center
            .col-xl-5.order-2.order-lg-1
              figure
                img(src='@/assets/curso/temas/t6/img13.png', alt="" ).m-auto
            .col-xl-7.order-1.order-lg-2.mb-4.mb-lg-0
              h4.txt--purpura.mb-4 Requisitos comunes
              p.mb-0 Cada documento debe tener fecha, descripción, cantidad, valor y responsable para que la operación pueda verificarse.
      Separador
      #t_6_4.titulo-segundo.color-acento-contenido(data-aos="fade-right")
        h2 6.4 Aplicaciones informáticas para la documentación
      p.mb-5  Las aplicaciones informáticas facilitan el registro, el almacenamiento, la búsqueda y el análisis de la información. Las principales se resumen a continuación:
      .bg___carrusel
        .px-5
          .row.align-items-center.mb-5
            .col-xl-4(data-aos="fade-right")
              figure.d-none.d-xl-block
                img(src='@/assets/curso/temas/t6/img14.png', alt='' style="max-width: 400px").m-auto
            .col-xl-8(data-aos="fade-left")
              SlyderF(columnas="col-lg-6 col-xl-6").mb-5
                .tarjeta.color-acento-botones
                  .row.justify-content-center.mb-3
                    .col-12
                      img(src='@/assets/curso/temas/t6/img15.png' ).m-auto
                  .box___card_sinbordes_p
                    h4.mb-3.estilo-text Hojas de cálculo
                    p.mb-0.text-center Herramientas gratuitas como Google Sheets y LibreOffice Calc permiten elaborar planillas con fórmulas.
                .tarjeta.color-acento-botones
                  .row.justify-content-center.mb-3
                    .col-12
                      img(src='@/assets/curso/temas/t6/img16.png' ).m-auto
                  .box___card_sinbordes_p
                    h4.mb-3.estilo-text Formularios digitales
                    p.mb-0.text-center Facilitan el registro de labores desde el campo y, si la herramienta lo permite, funcionan sin conexión.
                .tarjeta.color-acento-botones
                  .row.justify-content-center.mb-3
                    .col-12
                      img(src='@/assets/curso/temas/t6/img17.png' ).m-auto
                  .box___card_sinbordes_p
                    h4.mb-3.estilo-text Programas contables y de gestión
                    p.mb-0.text-center Integran compras, inventarios y costos en un mismo sistema de información.
                .tarjeta.color-acento-botones
                  .row.justify-content-center.mb-3
                    .col-12
                      img(src='@/assets/curso/temas/t6/img18.png' ).m-auto
                  .box___card_sinbordes_p
                    h4.mb-3.estilo-text Plataformas de monitoreo
                    p.mb-0.text-center Aportan datos de consumo de agua y energía que pueden incorporarse a los cálculos.
      p.mb-5 El recorrido de un dato de costo desde el campo hasta la decisión se detalla enseguida:
      .bg___color_1
        .px-5
          .row.justify-content-center.mb-0
            .col-lg-10
              PasosA.color-acento-contenido(tipo="n")
                .row.align-items-center
                  .col-lg.mb-4.mb-lg-0
                    h3 Paso 1. Recolectar
                    p.mb-0 Se obtiene el dato mediante seguimiento directo, planillas y sensores.
                  .col-auto(data-aos="zoom-in")
                    figure
                      img(src='@/assets/curso/temas/t6/img19.png', alt='' style="width: 300px").m-auto
                .row.align-items-center
                  .col-auto.mb-4.mb-lg-0(data-aos="zoom-in")
                    figure
                      img(src='@/assets/curso/temas/t6/img20.png', alt='' style="width: 300px").m-auto
                  .col-lg.fit___pasosA-left
                    h3 Paso 2. Soportar
                    p.mb-0 Se respalda con facturas y documentos internos.
                .row.align-items-center
                  .col-lg.mb-4.mb-lg-0
                    h3 Paso 3. Registrar
                    p.mb-0 Se ingresa en una hoja de cálculo o en un #[i software] de gestión.
                  .col-auto(data-aos="zoom-in")
                    figure
                      img(src='@/assets/curso/temas/t6/img21.png', alt='' style="width: 300px").m-auto
                .row.align-items-center
                  .col-auto.mb-4.mb-lg-0(data-aos="zoom-in")
                    figure
                      img(src='@/assets/curso/temas/t6/img22.png', alt='' style="width: 300px").m-auto
                  .col-lg.fit___pasosA-left
                    h3 Paso 4. Organizar
                    p.mb-0 Se clasifica por elemento, lote y actividad.
                .row.align-items-center
                  .col-lg.mb-4.mb-lg-0
                    h3 Paso 5. Usar
                    p.mb-0 Se calcula, se analiza y se decide con información de costos confiable y verificable.
                  .col-auto(data-aos="zoom-in")
                    figure
                      img(src='@/assets/curso/temas/t6/img23.png', alt='' style="width: 300px").m-auto

</template>

<script>
export default {
  name: 'Tema6',
  data: () => ({
    // variables de vue
  }),
  mounted() {
    this.$nextTick(() => {
      this.$aosRefresh()
    })
  },
  updated() {
    this.$aosRefresh()
  },
}
</script>

<style lang="sass"></style>
