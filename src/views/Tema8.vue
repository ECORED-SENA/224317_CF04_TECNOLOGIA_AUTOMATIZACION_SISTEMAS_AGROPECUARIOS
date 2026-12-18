<template lang="pug">
  .curso-main-container.pb-3
    BannerInterno
    .container.tarjeta.tarjeta--blanca.p-4.p-md-5.mb-5
      .titulo-principal.color-acento-contenido(data-aos="flip-up")
        .titulo-principal__numero
          span 8
        h1 Cálculo de costos en sistemas agropecuarios automatizados
      p.mb-5 La automatización modifica la estructura de costos, ya que puede reducir el uso de mano de obra, agua e insumos e incorporar depreciación, mantenimiento, conectividad y reposición de equipos. El cálculo de estos rubros permite evaluar su efecto sobre la eficiencia y la sostenibilidad del sistema productivo.
      #t_8_1.titulo-segundo.color-acento-contenido(data-aos="fade-right")
        h2 8.1 Incorporación del valor de los componentes del listado de materiales
      .row.justify-content-center.align-items-center.mb-5
        .col-xl.mb-4.mb-lg-0
          .box___style_1.color___1(data-aos="fade-right").mb-3
            p.mb-0 El #[b listado de materiales] es el documento que detalla cada componente del sistema automatizado con su cantidad, especificación y valor. A partir de él, se calcula la inversión total, que incluye sensores, actuadores, variadores de frecuencia, sistemas embebidos y demás dispositivos de control, más el costo de la instalación, el cableado y la puesta en marcha.
          p.mb-0 En la siguiente tabla se detalla un ejemplo de listado de materiales con cantidades y valores de los componentes electrónicos.
        .col-xl-auto.col-md-9(data-aos="fade-left")
          figure
            img(src='@/assets/curso/temas/t8/img1.png', alt='' style="max-width: 400px").m-auto
      .bg___color_2
        .px-5
          .row.justify-content-center.mb-0
            .col-xl-12
              .titulo-sexto.color-acento-contenido.mb-2(data-aos="fade-right")
                h5 Tabla 3.
                span Listado de materiales valorizado de un sistema de fertirriego automatizado
              .tabla-a(data-aos="zoom-in")
                table
                  thead
                    tr
                      th.ajuste-border-tabla.texto-left Componente
                      th.ajuste-border-tabla.texto-left Cantidad
                      th.ajuste-border-tabla.texto-left Valor unitario
                      th.texto-left Valor total
                  tbody
                    tr.ajuste-color-tabla
                      td.ajuste-border-tabla.texto-left.text-weight-bold Sensor de humedad de suelo
                      td.ajuste-border-tabla.texto-left 6
                      td.ajuste-border-tabla.texto-left 
                      td.texto-left 
                    tr
                      td.ajuste-border-tabla.texto-left.text-weight-bold Electroválvula de 1"
                      td.ajuste-border-tabla.texto-left 4
                      td.ajuste-border-tabla.texto-left $300.000
                      td.texto-left $1.200.000
                    tr.ajuste-color-tabla
                      td.ajuste-border-tabla.texto-left.text-weight-bold Variador de frecuencia para bomba
                      td.ajuste-border-tabla.texto-left 1
                      td.ajuste-border-tabla.texto-left $2.800.000
                      td.texto-left $2.800.000
                    tr
                      td.ajuste-border-tabla.texto-left.text-weight-bold Sistema embebido con comunicación inalámbrica
                      td.ajuste-border-tabla.texto-left 1
                      td.ajuste-border-tabla.texto-left $600.000
                      td.texto-left $600.000
                    tr.ajuste-color-tabla
                      td.ajuste-border-tabla.texto-left.text-weight-bold Controlador y tablero de control
                      td.ajuste-border-tabla.texto-left 1
                      td.ajuste-border-tabla.texto-left $3.400.000
                      td.texto-left $3.400.000
                    tr
                      td.ajuste-border-tabla.texto-left.text-weight-bold Instalación, cableado y puesta en marcha
                      td.ajuste-border-tabla.texto-left 1
                      td.ajuste-border-tabla.texto-left $2.500.000
                      td.texto-left $2.500.000
                    tr.ajuste-color-tabla
                      td.ajuste-border-tabla.texto-left.text-weight-bold Total de la inversión
                      td.ajuste-border-tabla.texto-left 
                      td.ajuste-border-tabla.texto-left 
                      td.texto-left $12.000.000
          Separador
          #t_8_2.titulo-segundo.color-acento-contenido(data-aos="fade-right")
            h2 8.2 Estimación de costos de mantenimiento, reposición y operación
          .box___color-text-imgright(data-aos="zoom-in").mb-5
            .row.align-items-center
              .col-xl.order-2.order-lg-1.fit___box_container
                p El costo de mantenimiento se estima a partir de las actividades y frecuencias recomendadas por el fabricante, incluidas calibraciones, limpiezas, repuestos y horas de trabajo técnico. Para planificar la reposición, puede distribuirse el valor de los componentes de vida útil corta entre los años de duración estimada. El costo de operación incluye la energía consumida, además de la conectividad y las licencias de software. La energía se calcula con la siguiente expresión:
                .row.justify-content-center(data-aos="zoom-in")
                  .col-xl-12
                    .call-to-action__text
                      h5.mb-0 Costo de energía = potencia del equipo (kW) × horas de uso × tarifa ($/kWh)
              .col-xl-auto.order-1.order-lg-2
                figure
                  img(src='@/assets/curso/temas/t8/img2.png', alt='' style="width: 500px").m-auto
      .box___color-text-imgleft(data-aos="zoom-in").mb-0
        .row.align-items-center
          .col-xl-auto
            figure
              img(src='@/assets/curso/temas/t8/img3.png', alt='' style="width: 500px").m-auto
          .col-xl.fit___box_container
            h5 Ejemplo resuelto
            p.mb-0 Para el sistema de $12.000.000: depreciación a 5 años sin valor residual, $2.400.000 anuales; mantenimiento estimado (dos visitas técnicas y calibraciones), $900.000 anuales; provisión de reposición de los 6 sensores, que duran 3 años, 1.500.000 / 3 = $500.000 anuales; operación: la bomba de 1,5 kW trabaja 1.000 horas al año con una tarifa ilustrativa de $900 por kWh, es decir, 1,5 × 1.000 × 900 = $1.350.000, más $480.000 de conectividad. Costo anual de la tecnología: $5.630.000.
      Separador
      #t_8_3.titulo-segundo.color-acento-contenido(data-aos="fade-right")
        h2 8.3 Aplicación de métodos básicos de costeo para la toma de decisiones
      p.mb-5 Con los costos de la tecnología calculados, se aplican los métodos de costeo y de análisis, cada uno con un propósito distinto, como se explica enseguida:
      .row.align-items-center.mb-5
        .col-xl-auto(data-aos="fade-right")
          figure.d-none.d-xl-block
            img(src="@/assets/curso/temas/t8/img4.png", alt="" style="width: 220px").m-auto
        .col-xl
          AcordionA(tipo="a" clase-tarjeta="tarjeta tarjeta--azul")(data-aos="fade-left")
            .row(titulo="Costeo por absorción").ajuste-cajaAcordion.ajuste-vineta
              p.mb-3 Permite conocer el costo total por kilogramo con la tecnología incluida, es decir, con la depreciación, el mantenimiento, la reposición y la operación de los equipos sumados a los insumos y la mano de obra. Es la referencia para fijar un precio que cubra todos los costos en el largo plazo.
            .row(titulo="Costeo variable").ajuste-cajaAcordion.ajuste-vineta
              p.mb-3 Permite determinar cómo cambia el margen de contribución cuando la automatización reduce jornales o insumos. Como trata los costos fijos de la tecnología como costo del periodo, permite identificar con claridad el aporte de cada unidad vendida a la recuperación de la inversión.
            .row(titulo="Análisis de punto de equilibrio").ajuste-cajaAcordion.ajuste-vineta
              p.mb-3 Indica cuánto hay que producir para cubrir los nuevos costos fijos que agrega la automatización. Si el volumen esperado está por debajo del punto de equilibrio, la inversión no se justifica en las condiciones actuales y conviene revisar su dimensionamiento.
      p.mb-5 El efecto de la automatización sobre los costos anuales de una hectárea bajo invernadero se compara en la tabla que sigue.
      .bg___color_2
        .px-5
          .row.justify-content-center.mb-0
            .col-xl-10
              .titulo-sexto.color-acento-contenido.mb-2(data-aos="fade-right")
                h5 Tabla 4.
                span Comparación de costos antes y después de automatizar
              .tabla-a(data-aos="zoom-in")
                table
                  thead
                    tr
                      th.ajuste-border-tabla.texto-left Concepto anual
                      th.ajuste-border-tabla.texto-left Riego manual
                      th.texto-left Riego automatizado
                  tbody
                    tr.ajuste-color-tabla
                      td.ajuste-border-tabla.texto-left.text-weight-bold Jornales de riego
                      td.ajuste-border-tabla.texto-left $8.400.000
                      td.texto-left $2.100.000
                    tr
                      td.ajuste-border-tabla.texto-left.text-weight-bold Agua y fertilizante
                      td.ajuste-border-tabla.texto-left $9.000.000
                      td.texto-left $7.200.000
                    tr.ajuste-color-tabla
                      td.ajuste-border-tabla.texto-left.text-weight-bold Costo de la tecnología
                      td.ajuste-border-tabla.texto-left $0
                      td.texto-left $5.630.000
                    tr
                      td.ajuste-border-tabla.texto-left.text-weight-bold Total
                      td.ajuste-border-tabla.texto-left $17.400.000
                      td.texto-left $14.930.000
                    tr.ajuste-color-tabla
                      td.ajuste-border-tabla.texto-left.text-weight-bold Diferencia a favor
                      td.ajuste-border-tabla.texto-left 
                      td.texto-left $2.470.000
          Separador
          #t_8_4.titulo-segundo.color-acento-contenido(data-aos="fade-right")
            h2 8.4  Incidencia de los costos tecnológicos en la eficiencia y la sostenibilidad
          p.mb-5  Los costos tecnológicos inciden en el desempeño del sistema productivo en varias dimensiones, que se sintetizan a continuación:
          .bg___carrusel
            .px-5
              .row.align-items-center.mb-5
                .col-xl-4(data-aos="fade-right")
                  figure.d-none.d-xl-block
                    img(src='@/assets/curso/temas/t8/img5.png', alt='' style="max-width: 400px").m-auto
                .col-xl-8(data-aos="fade-left")
                  SlyderF(columnas="col-lg-6 col-xl-6").mb-5
                    .tarjeta.color-acento-botones
                      .row.justify-content-center.mb-3
                        .col-12
                          img(src='@/assets/curso/temas/t8/img6.png' ).m-auto
                      .box___card_sinbordes_p
                        h4.mb-3.estilo-text Eficiencia
                        p.mb-0.text-center Mejora cuando la tecnología reduce el costo por unidad producida o aumenta el rendimiento con los mismos recursos.
                    .tarjeta.color-acento-botones
                      .row.justify-content-center.mb-3
                        .col-12
                          img(src='@/assets/curso/temas/t8/img7.png' ).m-auto
                      .box___card_sinbordes_p
                        h4.mb-3.estilo-text Sostenibilidad económica
                        p.mb-0.text-center Se logra cuando la inversión se recupera dentro de la vida útil de los equipos.
                    .tarjeta.color-acento-botones
                      .row.justify-content-center.mb-3
                        .col-12
                          img(src='@/assets/curso/temas/t8/img8.png' ).m-auto
                      .box___card_sinbordes_p
                        h4.mb-3.estilo-text Sostenibilidad ambiental
                        p.mb-0.text-center Se fortalece cuando disminuyen los consumos de agua, fertilizantes y energía.
                    .tarjeta.color-acento-botones
                      .row.justify-content-center.mb-3
                        .col-12
                          img(src='@/assets/curso/temas/t8/img9.png' ).m-auto
                      .box___card_sinbordes_p
                        h4.mb-3.estilo-text Riesgo de sobrecosto
                        p.mb-0.text-center Una tecnología sobredimensionada o mal mantenida eleva los costos sin mejorar los resultados; por eso, el cálculo se hace antes de invertir y se revisa durante la operación.
      .bloque-texto-g.color-secundario.p-3.p-sm-4.p-md-5.mb-5(data-aos="zoom-in")
        .bloque-texto-g__img(
          :style="{ backgroundImage: `url(${require_src('@/assets/curso/temas/t8/img10.png')})` }")
        .bloque-texto-g__texto.p-4
          h5 Para reflexionar
          br
          br
          p Conviene preguntarse, antes de automatizar una labor: ¿qué costos se reducen y cuánto?, ¿qué costos nuevos aparecen?, ¿en cuántos años se recupera la inversión?, ¿quién hará el mantenimiento y cuánto cuesta?, ¿qué pasa si un componente falla y no hay repuesto en la región?
      p.mb-5 El cálculo del costo anual de un sistema automatizado sigue una secuencia de cinco etapas que se describe enseguida:
      .bg___color_3
        .px-5
          .row.justify-content-center.mb-5
            .col-lg-10
              PasosA.color-acento-contenido(tipo="n")
                .row.align-items-center
                  .col-lg.mb-4.mb-lg-0
                    h3 Paso 1. Listado de materiales
                    p.mb-0 Valorizar los componentes y la instalación.
                  .col-auto(data-aos="zoom-in")
                    figure
                      img(src='@/assets/curso/temas/t8/img11.png', alt='' style="width: 300px").m-auto
                .row.align-items-center
                  .col-auto.mb-4.mb-lg-0(data-aos="zoom-in")
                    figure
                      img(src='@/assets/curso/temas/t8/img12.png', alt='' style="width: 300px").m-auto
                  .col-lg.fit___pasosA-left
                    h3 Paso 2. Depreciación
                    p.mb-0 Distribuir la inversión a lo largo de la vida útil.
                .row.align-items-center
                  .col-lg.mb-4.mb-lg-0
                    h3 Paso 3. Mantenimiento y reposición
                    p.mb-0 Estimar y provisionar.
                  .col-auto(data-aos="zoom-in")
                    figure
                      img(src='@/assets/curso/temas/t8/img13.png', alt='' style="width: 300px").m-auto
                .row.align-items-center
                  .col-auto.mb-4.mb-lg-0(data-aos="zoom-in")
                    figure
                      img(src='@/assets/curso/temas/t8/img14.png', alt='' style="width: 300px").m-auto
                  .col-lg.fit___pasosA-left
                    h3 Paso 4. Operación
                    p.mb-0 Energía, conectividad y licencias.
                .row.align-items-center
                  .col-lg.mb-4.mb-lg-0
                    h3 Paso 5. Comparar
                    p.mb-0 Costos antes y después de automatizar.
                  .col-auto(data-aos="zoom-in")
                    figure
                      img(src='@/assets/curso/temas/t8/img15.png', alt='' style="width: 300px").m-auto
                .row.align-items-center
                  .col-auto.mb-4.mb-lg-0(data-aos="zoom-in")
                    figure
                      img(src='@/assets/curso/temas/t8/img16.png', alt='' style="width: 300px").m-auto
                  .col-lg.fit___pasosA-left
                    h3 Resultado
                    p.mb-0 Decisión informada sobre la tecnología.
      .call___to_action.mb-3(data-aos="flip-up")
        .row.align-items-center
          .col-xl-auto.mb-4.mb-lg-0(data-aos="fade-right")
            figure
              img(src='@/assets/curso/temas/t8/img17.svg', alt='' style="max-width: 85px").m-auto
          .col-xl.mb-4.mb-lg-0
            h4 Sistematización e indicadores de costos agropecuarios
            p.mb-0 Los invitamos a consultar el documento, en el que podrán reconocer los procedimientos para registrar, clasificar y analizar los costos de producción, así como los indicadores que permiten evaluar su comportamiento.
          .col-xl-2
            a.boton.color-acento-botones.texto-negro(:href="obtenerLink('/downloads/Anexos/Anexo_01_Sistematizacion_Indicadores_Costos_Agropecuarios.pdf')" target="_blank" type="application/pdf")
              span Descargar
              i.fas.fa-file-download
      .call___to_action.mb-0(data-aos="flip-up")
        .row.align-items-center
          .col-xl-auto.mb-4.mb-lg-0(data-aos="fade-right")
            figure
              img(src='@/assets/curso/temas/t8/img17.svg', alt='' style="max-width: 85px").m-auto
          .col-xl.mb-4.mb-lg-0
            h4 Videos y recursos de apoyo para la gestión de costos
            p.mb-0 Los invitamos a explorar el documento, que reúne materiales audiovisuales, herramientas digitales y documentos de consulta relacionados con la gestión de costos.
          .col-xl-2
            a.boton.color-acento-botones.texto-negro(:href="obtenerLink('/downloads/Anexos/Anexo_02_Videos_Recursos_Apoyo.pdf')" target="_blank" type="application/pdf")
              span Descargar
              i.fas.fa-file-download

</template>

<script>
export default {
  name: 'Tema8',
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
