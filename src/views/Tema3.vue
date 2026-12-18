<template lang="pug">
  .curso-main-container.pb-3
    BannerInterno
    .container.tarjeta.tarjeta--blanca.p-4.p-md-5.mb-5
      .titulo-principal.color-acento-contenido(data-aos="flip-up")
        .titulo-principal__numero
          span 3
        h1 Ingresos y gastos
      p.mb-5 Para determinar la rentabilidad de una actividad productiva, deben compararse los ingresos con los costos de producción y los gastos de funcionamiento. La relación entre estos conceptos permite calcular el resultado económico de la unidad productiva.
      #t_3_1.titulo-segundo.color-acento-contenido(data-aos="fade-right")
        h2 3.1 Concepto y tipos de ingresos
      p.mb-5  Un ingreso es el aumento de los beneficios económicos de la empresa durante un periodo, que se produce por la venta de bienes, la prestación de servicios u otras operaciones. Sus tipos se resumen enseguida:
      .bg___carrusel
        .px-5
          .row.align-items-center.mb-0
            .col-xl-4(data-aos="fade-right")
              figure.d-none.d-xl-block
                img(src='@/assets/curso/temas/t3/img1.png', alt='' style="max-width: 400px").m-auto
            .col-xl-8(data-aos="fade-left")
              SlyderF(columnas="col-lg-6 col-xl-6").mb-5
                .tarjeta.color-acento-botones
                  .row.justify-content-center.mb-3
                    .col-12
                      img(src='@/assets/curso/temas/t3/img2.png' ).m-auto
                  .box___card_sinbordes_p
                    h4.mb-3.estilo-text Operacionales
                    p.mb-0.text-center Provienen de la actividad principal, como la venta de café, leche o fruta, o los servicios de instalación de riego.
                .tarjeta.color-acento-botones
                  .row.justify-content-center.mb-3
                    .col-12
                      img(src='@/assets/curso/temas/t3/img3.png' ).m-auto
                  .box___card_sinbordes_p
                    h4.mb-3.estilo-text No operacionales
                    p.mb-0.text-center Provienen de actividades secundarias, como el arriendo de un potrero, la venta de un equipo usado o los intereses.
                .tarjeta.color-acento-botones
                  .row.justify-content-center.mb-3
                    .col-12
                      img(src='@/assets/curso/temas/t3/img4.png' ).m-auto
                  .box___card_sinbordes_p
                    h4.mb-3.estilo-text Por subproductos
                    p.mb-0.text-center Corresponden a la venta de materiales derivados del proceso, como la gallinaza o el estiércol compostado.
      Separador
      #t_3_2.titulo-segundo.color-acento-contenido(data-aos="fade-right")
        h2 3.2 Concepto y tipos de gastos
      p.mb-5 Un gasto es una erogación necesaria para administrar la empresa o vender sus productos, que no forma parte del costo de producción. Sus tipos y su diferencia con el costo se exponen a continuación:
      TabsC.color-acento-contenido.mb-5(data-aos="zoom-in")
        .py-3.py-md-4(titulo="Gastos de administración")
          .row.justify-content-center.align-items-center
            .col-xl-5.order-2.order-lg-1
              figure
                img(src='@/assets/curso/temas/t3/img5.png', alt="" ).m-auto
            .col-xl-7.order-1.order-lg-2.mb-4.mb-lg-0
              h4.txt--purpura.mb-4 Gastos de administración
              p.mb-0 Corresponden a las erogaciones necesarias para dirigir y controlar la empresa, como los honorarios contables, la papelería, el software administrativo y los servicios de la oficina. No se relacionan con un lote o un producto específico, sino con el funcionamiento general de la unidad productiva.
        .py-3.py-md-4(titulo="Gastos de ventas")
          .row.justify-content-center.align-items-center
            .col-xl-5.order-2.order-lg-1
              figure
                img(src='@/assets/curso/temas/t3/img6.png', alt="" ).m-auto
            .col-xl-7.order-1.order-lg-2.mb-4.mb-lg-0
              h4.txt--purpura.mb-4 Gastos de ventas
              p.mb-0 Incluyen el transporte hasta el comprador, las comisiones, la publicidad y los empaques de presentación cuando no forman parte del producto. Aumentan con las actividades comerciales y deben controlarse para no reducir el margen obtenido en la producción.
        .py-3.py-md-4(titulo="Gastos financieros")
          .row.justify-content-center.align-items-center
            .col-xl-5.order-2.order-lg-1
              figure
                img(src='@/assets/curso/temas/t3/img7.png', alt="" ).m-auto
            .col-xl-7.order-1.order-lg-2.mb-4.mb-lg-0
              h4.txt--purpura.mb-4 Gastos financieros
              p.mb-0 Corresponden principalmente a los intereses de los créditos y a los costos bancarios. Son frecuentes cuando la unidad productiva financia la compra de equipos automatizados o el capital de trabajo de un ciclo.
        .py-3.py-md-4(titulo="Diferencia frente al costo")
          .row.justify-content-center.align-items-center
            .col-xl-5.order-2.order-lg-1
              figure
                img(src='@/assets/curso/temas/t3/img8.png', alt="" ).m-auto
            .col-xl-7.order-1.order-lg-2.mb-4.mb-lg-0
              h4.txt--purpura.mb-4 Diferencia frente al costo
              p.mb-0 El costo se incorpora al producto y se reconoce cuando este se vende, mientras que el gasto se reconoce en el periodo en que ocurre. Clasificar mal una erogación altera el costo unitario y, en consecuencia, el precio mínimo de venta.
      .box___color-text-imgright(data-aos="zoom-in").mb-5
        .row.align-items-center
          .col-xl.order-2.order-lg-1.fit___box_container
            h5 Para reflexionar
            p.mb-0 Conviene revisar la última compra o el último pago realizado en una unidad productiva cercana y preguntarse: ¿fue un costo o un gasto?, ¿a qué lote o actividad corresponde?, ¿tiene soporte? Clasificar bien cada erogación es el primer paso para conocer el costo real de lo que se produce.
          .col-xl-auto.order-1.order-lg-2
            figure
              img(src='@/assets/curso/temas/t3/img9.png', alt='' style="width: 500px").m-auto
      p.mb-5  Las características que diferencian costos, gastos e ingresos, con ejemplos agropecuarios, se sintetizan a continuación:
      .bg___carrusel
        .px-5
          .row.align-items-center.mb-0
            .col-xl-4(data-aos="fade-right")
              figure.d-none.d-xl-block
                img(src='@/assets/curso/temas/t3/img10.png', alt='' style="max-width: 400px").m-auto
            .col-xl-8(data-aos="fade-left")
              SlyderF(columnas="col-lg-6 col-xl-6").mb-5
                .tarjeta.color-acento-botones
                  .row.justify-content-center.mb-3
                    .col-12
                      img(src='@/assets/curso/temas/t3/img11.png' ).m-auto
                  .box___card_sinbordes_p
                    h4.mb-3.estilo-text Costo
                    p.mb-0.text-center Se incorpora al producto, como el fertilizante aplicado al cultivo.
                .tarjeta.color-acento-botones
                  .row.justify-content-center.mb-3
                    .col-12
                      img(src='@/assets/curso/temas/t3/img12.png' ).m-auto
                  .box___card_sinbordes_p
                    h4.mb-3.estilo-text Gasto
                    p.mb-0.text-center Se necesita para administrar o vender, como el flete hasta la central mayorista.
                .tarjeta.color-acento-botones
                  .row.justify-content-center.mb-3
                    .col-12
                      img(src='@/assets/curso/temas/t3/img13.png' ).m-auto
                  .box___card_sinbordes_p
                    h4.mb-3.estilo-text Ingreso
                    p.mb-0.text-center Entra por la venta o el servicio, como la venta de 6 t de maíz.
      Separador
      #t_3_3.titulo-segundo.color-acento-contenido(data-aos="fade-right")
        h2 3.3 Características, aplicación y validación
      .box___color-text-imgright(data-aos="zoom-in").mb-5
        .row.align-items-center
          .col-xl.order-2.order-lg-1.fit___box_container
            p Para que la información sobre ingresos y gastos sea útil, estos deben registrarse en el periodo al que corresponden, estar soportados en documentos (facturas, recibos, planillas) y clasificarse correctamente. Su aplicación principal es el cálculo del resultado de la actividad, mediante la siguiente expresión:
            .row.justify-content-center(data-aos="zoom-in")
              .col-xl-8
                .call-to-action__text
                  h5.mb-0 Utilidad = ingresos − costos − gastos
          .col-xl-auto.order-1.order-lg-2
            figure
              img(src='@/assets/curso/temas/t3/img14.png', alt='' style="width: 500px").m-auto
      p.mb-5  La validación consiste en comprobar que cada registro sea real, esté completo, tenga soporte, esté bien clasificado y corresponda al periodo antes de usarlo para tomar decisiones.
      .row.justify-content-center.align-items-center.mb-5
        .col-xl-auto.col-md-9.mb-4.mb-lg-0(data-aos="fade-right")
          figure
            img(src='@/assets/curso/temas/t3/img15.png', alt='' style="max-width: 400px").m-auto
        .col-xl
          .box___style_1.color___1(data-aos="fade-left")
            h5 Ejemplo resuelto
            p.mb-0 Un lote de 1 ha de pimentón genera ventas por $28.000.000. Sus costos de producción suman $17.500.000 y los gastos de transporte y administración, $3.200.000. Utilidad = 28.000.000 − 17.500.000 − 3.200.000 = $7.300.000. Al validar los registros, se descubre que una factura de fertilizante de $900.000 se registró como gasto de administración; una vez corregida la clasificación, el costo sube a $18.400.000, el gasto baja a $2.300.000 y la utilidad no cambia, pero el costo por kilogramo sí, y ese dato es el que se usa para fijar precios.
      p.mb-5 La determinación del resultado de una actividad productiva sigue una secuencia que se detalla a continuación:
      .bg___color_1
        .px-5
          .row.justify-content-center.mb-0
            .col-lg-10
              PasosA.color-acento-contenido(tipo="n")
                .row.align-items-center
                  .col-lg.mb-4.mb-lg-0
                    h3 Paso 1. Ingresos
                    p.mb-0 Se suman las ventas de productos, subproductos y servicios del periodo.
                  .col-auto(data-aos="zoom-in")
                    figure
                      img(src='@/assets/curso/temas/t3/img16.png', alt='' style="width: 300px").m-auto
                .row.align-items-center
                  .col-auto.mb-4.mb-lg-0(data-aos="zoom-in")
                    figure
                      img(src='@/assets/curso/temas/t3/img17.png', alt='' style="width: 300px").m-auto
                  .col-lg.fit___pasosA-left
                    h3 Paso 2. Menos costos
                    p.mb-0 Se restan los materiales, la mano de obra y los costos indirectos de producción.
                .row.align-items-center
                  .col-lg.mb-4.mb-lg-0
                    h3 Paso 3. Menos gastos
                    p.mb-0 Se restan los gastos de administración, de ventas y financieros.
                  .col-auto(data-aos="zoom-in")
                    figure
                      img(src='@/assets/curso/temas/t3/img18.png', alt='' style="width: 300px").m-auto
                .row.align-items-center
                  .col-auto.mb-4.mb-lg-0(data-aos="zoom-in")
                    figure
                      img(src='@/assets/curso/temas/t3/img19.png', alt='' style="width: 300px").m-auto
                  .col-lg.fit___pasosA-left
                    h3 Paso 4. Validar
                    p.mb-0 Se comprueban los soportes, la clasificación y el periodo de cada registro para obtener un resultado confiable.

</template>

<script>
export default {
  name: 'Tema3',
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
