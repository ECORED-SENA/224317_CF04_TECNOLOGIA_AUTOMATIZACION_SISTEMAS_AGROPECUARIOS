<template lang="pug">
  .curso-main-container.pb-3
    BannerInterno
    .container.tarjeta.tarjeta--blanca.p-4.p-md-5.mb-5
      .titulo-principal.color-acento-contenido(data-aos="flip-up")
        .titulo-principal__numero
          span 5
        h1 Depreciación
      p.mb-5 Los tractores, las bombas, los invernaderos, los sensores y los controladores prestan servicio durante varios ciclos productivos. La depreciación distribuye su valor depreciable entre los periodos en los que se utilizan, de acuerdo con la vida útil y el patrón de consumo de sus beneficios.
      #t_5_1.titulo-segundo.color-acento-contenido(data-aos="fade-right")
        h2 5.1 Definición y características de la depreciación
      .box___color-text-imgleft(data-aos="zoom-in").mb-5
        .row.align-items-center
          .col-xl-auto
            figure
              img(src='@/assets/curso/temas/t5/img1.png', alt='' style="width: 500px").m-auto
          .col-xl.fit___box_container
            p La depreciación es la distribución sistemática del valor depreciable de un activo a lo largo de su vida útil. El valor depreciable se obtiene al restar del costo del activo su valor residual o de salvamento, es decir, lo que se espera recibir por él al final de su uso, según la siguiente expresión:
            .row.justify-content-center(data-aos="zoom-in")
              .col-xl-10
                .call-to-action__text
                  h5.mb-0 Valor depreciable = costo del activo − valor residual
      p.mb-5 A continuación, se presenta un pódcast que explica las principales características de la depreciación, considerando su aplicación normativa, su reconocimiento como un costo sin desembolso de dinero, su comportamiento frente al volumen de producción y la importancia de las estimaciones de vida útil y valor residual para una adecuada gestión económica de los activos.
      .row.align-items-center.m-0.mb-0
        .col-xl
          .row.align-items-center.justify-content-center.box___podcast(data-aos="zoom-in")
            .col-auto.mb-4.mb-lg-0
              figure(data-aos="fade-right")
                img(src="@/assets/curso/temas/t5/img2.svg" style="max-width: 220px").m-auto
            .col
              h4.mb-4 Pódcast
              TarjetaAudio.color-acento-contenido.mb-4(
                  texto="&quot;Características de la depreciación en los sistemas productivos agropecuarios&quot;"
                  :audio="audio1"
                  @audio-hover="mostrarIndicadorTarjetaAudio = false"
                )
                  .indicador--click(v-if="mostrarIndicadorTarjetaAudio")
        .col-xl-auto.d-none.d-xl-block
          figure(data-aos="fade-left")
            img(src="@/assets/curso/temas/t5/img3.png" style="max-width: 510px").m-auto
      Separador
      #t_5_2.titulo-segundo.color-acento-contenido(data-aos="fade-right")
        h2 5.2 Tipos de depreciación
      p.mb-5 La depreciación puede entenderse desde varias perspectivas, según su origen y según su registro. Sus tipos se detallan a continuación:
      .bg___carrusel
        .px-5
          .row.align-items-center.mb-5
            .col-xl-4(data-aos="fade-right")
              figure.d-none.d-xl-block
                img(src='@/assets/curso/temas/t5/img4.png', alt='' style="max-width: 400px").m-auto
            .col-xl-8(data-aos="fade-left")
              SlyderF(columnas="col-lg-6 col-xl-6").mb-5
                .tarjeta.color-acento-botones
                  .row.justify-content-center.mb-3
                    .col-12
                      img(src='@/assets/curso/temas/t5/img5.png' ).m-auto
                  .box___card_sinbordes_p
                    h4.mb-3.estilo-text Física
                    p.mb-0.text-center Proviene del desgaste por uso, clima o corrosión, como ocurre con una bomba o una estructura metálica expuesta.
                .tarjeta.color-acento-botones
                  .row.justify-content-center.mb-3
                    .col-12
                      img(src='@/assets/curso/temas/t5/img6.png' ).m-auto
                  .box___card_sinbordes_p
                    h4.mb-3.estilo-text Funcional u obsolescencia
                    p.mb-0.text-center Ocurre cuando el activo pierde utilidad frente a tecnologías más modernas, algo frecuente en electrónica.
                .tarjeta.color-acento-botones
                  .row.justify-content-center.mb-3
                    .col-12
                      img(src='@/assets/curso/temas/t5/img7.png' ).m-auto
                  .box___card_sinbordes_p
                    h4.mb-3.estilo-text Contable
                    p.mb-0.text-center Busca reflejar la realidad económica del activo según su vida útil y su patrón de uso.
                .tarjeta.color-acento-botones
                  .row.justify-content-center.mb-3
                    .col-12
                      img(src='@/assets/curso/temas/t5/img8.png' ).m-auto
                  .box___card_sinbordes_p
                    h4.mb-3.estilo-text Fiscal
                    p.mb-0.text-center Está limitada por las tasas máximas anuales del artículo 137 del Estatuto Tributario (Presidencia de la República, 1989).
      .bg___color_2
        .px-5
          p.mb-5 Las tasas máximas de depreciación fiscal de activos frecuentes en sistemas agropecuarios automatizados se resumen en la tabla que sigue.
          .row.justify-content-center.mb-0
            .col-xl-10
              .titulo-sexto.color-acento-contenido.mb-2(data-aos="fade-right")
                h5 Tabla 1.
                span Tasas máximas anuales de depreciación fiscal para algunos activos
              .tabla-a(data-aos="zoom-in")
                table
                  thead
                    tr
                      th.ajuste-border-tabla.texto-left Activo
                      th.ajuste-border-tabla.texto-left Tasa máxima anual
                      th.texto-left Ejemplo
                  tbody
                    tr
                      td.ajuste-border-tabla.texto-left.text-weight-bold Construcciones y edificaciones
                      td.ajuste-border-tabla.texto-left 2,22 %
                      td.texto-left Bodega, sala de ordeño.
                    tr.ajuste-color-tabla
                      td.ajuste-border-tabla.texto-left.text-weight-bold Maquinaria y equipo
                      td.ajuste-border-tabla.texto-left 10 %
                      td.texto-left Tractor, bomba, ordeñadora.
                    tr
                      td.ajuste-border-tabla.texto-left.text-weight-bold Equipo eléctrico
                      td.ajuste-border-tabla.texto-left 10 %
                      td.texto-left Tableros, transformadores.
                    tr.ajuste-color-tabla
                      td.ajuste-border-tabla.texto-left.text-weight-bold Equipo de computación
                      td.ajuste-border-tabla.texto-left 20 %
                      td.texto-left Computador, servidor.
                    tr
                      td.ajuste-border-tabla.texto-left.text-weight-bold Redes de procesamiento de datos
                      td.ajuste-border-tabla.texto-left 20 %
                      td.texto-left Red de sensores y comunicación.
                    tr.ajuste-color-tabla
                      td.ajuste-border-tabla.texto-left.text-weight-bold Envases, empaques y herramientas
                      td.ajuste-border-tabla.texto-left 20 %
                      td.texto-left Canastillas, herramientas manuales.
          Separador
          #t_5_3.titulo-segundo.color-acento-contenido(data-aos="fade-right")
            h2 5.3 Métodos de depreciación
          .row.justify-content-center.align-items-center.mb-5
            .col-xl.mb-4.mb-lg-0
              .box___style_1.color___1(data-aos="fade-right").mb-3
                p.mb-0 Los métodos más usados son el de #[b línea recta], que asigna el mismo valor cada año; el de #[b unidades de producción], que asigna el costo según el uso real (horas, hectáreas o unidades producidas); el de #[b suma de los dígitos de los año]s, que asigna más depreciación en los primeros años; el de #[b saldos decrecientes], que aplica una tasa fija sobre el saldo pendiente. La elección depende del patrón de uso del activo.
              p.mb-0 En la siguiente tabla se exponen los métodos de depreciación, su fórmula básica y el tipo de activo al que mejor se adaptan.
            .col-xl-auto.col-md-9(data-aos="fade-left")
              figure
                img(src='@/assets/curso/temas/t5/img9.png', alt='' style="max-width: 400px").m-auto
      .bg___color_2
        .px-5
          .row.justify-content-center.mb-5
            .col-xl-10
              .titulo-sexto.color-acento-contenido.mb-2(data-aos="fade-right")
                h5 Tabla 2.
                span Métodos de depreciación y sus fórmulas
              .tabla-a(data-aos="zoom-in")
                table
                  thead
                    tr
                      th.ajuste-border-tabla.texto-left Método
                      th.ajuste-border-tabla.texto-left Fórmula básica
                      th.texto-left Uso recomendado
                  tbody
                    tr
                      td.ajuste-border-tabla.texto-left.text-weight-bold Línea recta
                      td.ajuste-border-tabla.texto-left (Costo − valor residual) / años de vida útil
                      td.texto-left Invernaderos, construcciones.
                    tr.ajuste-color-tabla
                      td.ajuste-border-tabla.texto-left.text-weight-bold Unidades de producción
                      td.ajuste-border-tabla.texto-left (Costo − valor residual) / unidades totales × unidades del periodo
                      td.texto-left Bombas, tractores por horas de uso.
                    tr
                      td.ajuste-border-tabla.texto-left.text-weight-bold Suma de dígitos
                      td.ajuste-border-tabla.texto-left (Costo − valor residual) × años restantes / suma de los años
                      td.texto-left Equipos electrónicos con obsolescencia rápida.
                    tr.ajuste-color-tabla
                      td.ajuste-border-tabla.texto-left.text-weight-bold Saldos decrecientes
                      td.ajuste-border-tabla.texto-left Saldo pendiente × tasa fija
                      td.texto-left Activos más productivos al inicio.
          .bloque-texto-g.color-secundario.p-3.p-sm-4.p-md-5.mb-5(data-aos="zoom-in")
            .bloque-texto-g__img(
              :style="{ backgroundImage: `url(${require_src('@/assets/curso/temas/t5/img10.png')})` }")
            .bloque-texto-g__texto.p-4
              h5 Ejemplo resuelto
              br
              br
              p Un controlador con sensores cuesta $15.000.000, tiene una vida útil de 5 años y no tiene valor residual. Línea recta: $3.000.000 por año. Suma de dígitos: la suma de los años es 1 + 2 + 3 + 4 + 5 = 15; en el año 1, se deprecia 5/15 × 15.000.000 = $5.000.000; el año 2, $4.000.000; el año 3, $3.000.000; el año 4, $2.000.000; y el año 5, $1.000.000. Una bomba de $9.000.000 con vida útil de 30.000 horas se deprecia $300 por hora; si en el año trabaja 2.400 horas, su depreciación anual es de $720.000.
      p.mb-5 La determinación de la depreciación de un activo productivo sigue una ruta que se organiza enseguida:
      .bg___color_1
        .px-5
          .row.justify-content-center.mb-0
            .col-lg-10
              PasosA.color-acento-contenido(tipo="n")
                .row.align-items-center
                  .col-lg.mb-4.mb-lg-0
                    h3 Paso 1. Costo del activo
                    p.mb-0 Se suman la compra, el transporte y la instalación del equipo.
                  .col-auto(data-aos="zoom-in")
                    figure
                      img(src='@/assets/curso/temas/t5/img11.png', alt='' style="width: 300px").m-auto
                .row.align-items-center
                  .col-auto.mb-4.mb-lg-0(data-aos="zoom-in")
                    figure
                      img(src='@/assets/curso/temas/t5/img12.png', alt='' style="width: 300px").m-auto
                  .col-lg.fit___pasosA-left
                    h3 Paso 2. Vida útil
                    p.mb-0 Se estiman los años, las horas o las unidades de producción esperadas.
                .row.align-items-center
                  .col-lg.mb-4.mb-lg-0
                    h3 Paso 3. Valor residual
                    p.mb-0 Se estima el valor que se recibirá por el activo al final de su uso.
                  .col-auto(data-aos="zoom-in")
                    figure
                      img(src='@/assets/curso/temas/t5/img13.png', alt='' style="width: 300px").m-auto
                .row.align-items-center
                  .col-auto.mb-4.mb-lg-0(data-aos="zoom-in")
                    figure
                      img(src='@/assets/curso/temas/t5/img14.png', alt='' style="width: 300px").m-auto
                  .col-lg.fit___pasosA-left
                    h3 Paso 4. Método
                    p.mb-0 Se elige entre línea recta, unidades de producción, suma de dígitos o saldos decrecientes.
                .row.align-items-center
                  .col-lg.mb-4.mb-lg-0
                    h3 Paso 5. Registro
                    p.mb-0 Se asigna la depreciación al periodo y al objeto de costo, de modo que quede incluida en el costo de producción.
                  .col-auto(data-aos="zoom-in")
                    figure
                      img(src='@/assets/curso/temas/t5/img15.png', alt='' style="width: 300px").m-auto

</template>

<script>
import audio1 from '@/assets/curso/temas/t5/audios/Podcast_Caracteristicas_depreciacion_sistemas_productivos_agropecuarios.mp3'
export default {
  name: 'Tema5',
  data: () => ({
    audio1,
    mostrarIndicadorTarjetaAudio: true,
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
