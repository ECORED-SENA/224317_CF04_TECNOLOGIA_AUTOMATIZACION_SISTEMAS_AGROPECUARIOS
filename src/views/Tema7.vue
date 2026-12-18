<template lang="pug">
  .curso-main-container.pb-3
    BannerInterno
    .container.tarjeta.tarjeta--blanca.p-4.p-md-5.mb-5
      .titulo-principal.color-acento-contenido(data-aos="flip-up")
        .titulo-principal__numero
          span 7
        h1 Métodos de determinación y análisis de costos
      p.mb-5 Una vez recolectada la información, es necesario elegir cómo convertirla en un costo por producto y cómo analizarla para decidir. Los métodos de determinación definen qué costos se incluyen y cómo se reparten; el análisis de costos interpreta los resultados.
      #t_7_1.titulo-segundo.color-acento-contenido(data-aos="fade-right")
        h2 7.1 Métodos de determinación de costos: concepto y características
      p.mb-0 Un #[b método de determinación de costos] es el criterio que se usa para decidir qué costos forman parte del costo del producto y cómo se asignan. Un buen método es #[b coherente] con el tipo de producción, #[b consistente] de un periodo a otro, #[b práctico] para el tamaño de la empresa y útil para las decisiones que se deben tomar.
      Separador
      #t_7_2.titulo-segundo.color-acento-contenido(data-aos="fade-right")
        h2 7.2 Tipos de métodos de determinación de costos
      .box___style_1.color___1(data-aos="zoom-in").mb-3
        p.mb-0 El #[b costeo por absorción] incluye en el costo del producto todos los costos de producción, fijos y variables; es el que exigen los informes financieros. El #[b costeo variable o directo] incluye solo los costos variables y trata los fijos como costo del periodo; es muy útil para decisiones de corto plazo. El #[b costeo estándar] fija de antemano cuánto debería costar producir y compara ese valor con el costo real. El #[b costeo basado en actividades (ABC)] reparte los costos indirectos según las actividades consumidas (Horngren et al., 2012).
      p.mb-5  Los métodos de determinación de costos difieren en lo que incluyen y en la decisión para la cual son más útiles, como se detalla enseguida:
      TabsC.color-acento-contenido.mb-5(data-aos="zoom-in")
        .py-3.py-md-4(titulo="Absorción")
          .row.justify-content-center.align-items-center
            .col-xl-5.order-2.order-lg-1
              figure
                img(src='@/assets/curso/temas/t7/img1.png', alt="" ).m-auto
            .col-xl-7.order-1.order-lg-2.mb-4.mb-lg-0
              h4.txt--purpura.mb-4 Absorción
              p.mb-0 Incluye en el producto todos los costos de producción y sirve para los informes financieros y el precio de largo plazo.
        .py-3.py-md-4(titulo="Variable o directo")
          .row.justify-content-center.align-items-center
            .col-xl-5.order-2.order-lg-1
              figure
                img(src='@/assets/curso/temas/t7/img2.png', alt="" ).m-auto
            .col-xl-7.order-1.order-lg-2.mb-4.mb-lg-0
              h4.txt--purpura.mb-4 Variable o directo
              p.mb-0 Incluye solo los costos variables y sirve para calcular el margen de contribución y el punto de equilibrio.
        .py-3.py-md-4(titulo="Estándar")
          .row.justify-content-center.align-items-center
            .col-xl-5.order-2.order-lg-1
              figure
                img(src='@/assets/curso/temas/t7/img3.png', alt="" ).m-auto
            .col-xl-7.order-1.order-lg-2.mb-4.mb-lg-0
              h4.txt--purpura.mb-4 Estándar
              p.mb-0 Trabaja con costos predeterminados y sirve para el control y la detección de desviaciones.
        .py-3.py-md-4(titulo="ABC")
          .row.justify-content-center.align-items-center
            .col-xl-5.order-2.order-lg-1
              figure
                img(src='@/assets/curso/temas/t7/img4.png', alt="" ).m-auto
            .col-xl-7.order-1.order-lg-2.mb-4.mb-lg-0
              h4.txt--purpura.mb-4 ABC
              p.mb-0 Asigna los costos indirectos según las actividades y sirve para conocer la rentabilidad real por producto o cliente.
      .box___color-text-imgright(data-aos="zoom-in").mb-0
        .row.align-items-center
          .col-xl.order-2.order-lg-1.fit___box_container
            h5 Ejemplo resuelto
            p.mb-0 Una finca produce tomate y pimentón y tiene $12.000.000 de costos indirectos de fertirriego automatizado. El método tradicional los reparte por área: 60 % al tomate y 40 % al pimentón. Con el método ABC, se determina que el tomate consumió 900 horas de riego y el pimentón, 300; la tasa es 12.000.000 / 1.200 = $10.000 por hora, así que al tomate le corresponden $9.000.000 y al pimentón, $3.000.000. El pimentón era más rentable de lo que indicaba el reparto por área.
          .col-xl-auto.order-1.order-lg-2
            figure
              img(src='@/assets/curso/temas/t7/img5.png', alt='' style="width: 500px").m-auto
      Separador
      #t_7_3.titulo-segundo.color-acento-contenido(data-aos="fade-right")
        h2 7.3 Análisis de costos: concepto, importancia y propósito
      p.mb-5  El análisis de costos es el examen de la información de costos para comprender su comportamiento, identificar sus causas y apoyar decisiones. Su importancia y su propósito se exponen a continuación:
      TabsC.color-acento-contenido.mb-0(data-aos="zoom-in")
        .py-3.py-md-4(titulo="Importancia")
          .row.justify-content-center.align-items-center
            .col-xl-5.order-2.order-lg-1
              figure
                img(src='@/assets/curso/temas/t7/img6.png', alt="" ).m-auto
            .col-xl-7.order-1.order-lg-2.mb-4.mb-lg-0
              h4.txt--purpura.mb-4 Importancia
              p.mb-0 El análisis permite saber qué actividades generan valor y cuáles lo consumen. Sin él, la empresa conoce cuánto gastó, pero no por qué ni en qué actividad se concentraron los recursos, lo que impide corregir desviaciones a tiempo.
        .py-3.py-md-4(titulo="Propósito")
          .row.justify-content-center.align-items-center
            .col-xl-5.order-2.order-lg-1
              figure
                img(src='@/assets/curso/temas/t7/img7.png', alt="" ).m-auto
            .col-xl-7.order-1.order-lg-2.mb-4.mb-lg-0
              h4.txt--purpura.mb-4 Propósito
              p.mb-0 Su propósito es orientar decisiones con base en datos verificables. El análisis convierte los registros en conclusiones, por ejemplo, que el costo por kilogramo subió por un menor rendimiento y no por el precio de los insumos.
        .py-3.py-md-4(titulo="Decisiones que sustenta")
          .row.justify-content-center.align-items-center
            .col-xl-5.order-2.order-lg-1
              figure
                img(src='@/assets/curso/temas/t7/img8.png', alt="" ).m-auto
            .col-xl-7.order-1.order-lg-2.mb-4.mb-lg-0
              h4.txt--purpura.mb-4 Decisiones que sustenta
              p.mb-0 Entre las decisiones más frecuentes están fijar precios, aceptar o rechazar un pedido, invertir en tecnología, cambiar un proveedor o eliminar un producto poco rentable. En cada caso, el análisis compara los costos y los beneficios de las alternativas.
      Separador
      #t_7_4.titulo-segundo.color-acento-contenido(data-aos="fade-right")
        h2 7.4 Alcance y aplicaciones del análisis de costos
      .box___color-text-imgleft(data-aos="zoom-in").mb-5
        .row.align-items-center
          .col-xl-auto
            figure
              img(src='@/assets/curso/temas/t7/img9.png', alt='' style="width: 500px").m-auto
          .col-xl.fit___box_container
            p El alcance del análisis puede ser una labor, un lote, un producto, una unidad de negocio o la empresa completa, y puede referirse a un ciclo o a varios años. Entre sus aplicaciones más útiles están el margen de contribución, que es el precio de venta menos el costo variable unitario, y el punto de equilibrio, que es el nivel de producción en el que los ingresos igualan a los costos totales (Horngren et al., 2012). Ambos se calculan con las siguientes expresiones:
            .row.justify-content-center(data-aos="zoom-in")
              .col-xl-12
                .call-to-action__text
                  h5.mb-0 Margen de contribución unitario = precio de venta − costo variable unitario
                  h5.mb-0 Punto de equilibrio en unidades = costos fijos / margen de contribución unitario
      .row.justify-content-center.align-items-center.mb-5
        .col-xl.mb-4.mb-lg-0
          .box___style_1.color___1.fit___box_1(data-aos="fade-right")
            h5 Ejemplo resuelto
            p.mb-0 Un galpón de pollo de engorde tiene costos fijos de $6.000.000 por ciclo y un costo variable de $9.000 por ave. Si el pollo se vende a $12.000, el margen de contribución es 12.000 − 9.000 = $3.000 por ave. Punto de equilibrio = 6.000.000 / 3.000 = 2.000 aves. Por debajo de 2.000 aves, el ciclo pierde dinero; por encima, cada ave adicional aporta $3.000 de utilidad.
        .col-xl-auto.col-md-9(data-aos="fade-left")
          figure
            img(src='@/assets/curso/temas/t7/img10.png', alt='' style="max-width: 400px").m-auto
      p.mb-5 La elección del método de costeo se conecta con el análisis y con la decisión mediante una secuencia que se describe a continuación:
      .bg___color_3
        .px-5
          .row.justify-content-center.mb-0
            .col-lg-10
              PasosA.color-acento-contenido(tipo="n")
                .row.align-items-center
                  .col-lg.mb-4.mb-lg-0
                    h3 Paso 1. Definir el objeto
                    p.mb-0 Producto, lote, actividad o cliente.
                  .col-auto(data-aos="zoom-in")
                    figure
                      img(src='@/assets/curso/temas/t7/img11.png', alt='' style="width: 300px").m-auto
                .row.align-items-center
                  .col-auto.mb-4.mb-lg-0(data-aos="zoom-in")
                    figure
                      img(src='@/assets/curso/temas/t7/img12.png', alt='' style="width: 300px").m-auto
                  .col-lg.fit___pasosA-left
                    h3 Paso 2. Elegir el método
                    p.mb-0 Absorción, variable, estándar o ABC.
                .row.align-items-center
                  .col-lg.mb-4.mb-lg-0
                    h3 Paso 3. Asignar costos
                    p.mb-0 Directos e indirectos según el método.
                  .col-auto(data-aos="zoom-in")
                    figure
                      img(src='@/assets/curso/temas/t7/img13.png', alt='' style="width: 300px").m-auto
                .row.align-items-center
                  .col-auto.mb-4.mb-lg-0(data-aos="zoom-in")
                    figure
                      img(src='@/assets/curso/temas/t7/img14.png', alt='' style="width: 300px").m-auto
                  .col-lg.fit___pasosA-left
                    h3 Paso 4. Analizar
                    p.mb-0 Margen de contribución y punto de equilibrio.
                .row.align-items-center
                  .col-lg.mb-4.mb-lg-0
                    h3 Paso 5. Decidir
                    p.mb-0 Precio, volumen, inversión o ajuste.
                  .col-auto(data-aos="zoom-in")
                    figure
                      img(src='@/assets/curso/temas/t7/img15.png', alt='' style="width: 300px").m-auto
                .row.align-items-center
                  .col-auto.mb-4.mb-lg-0(data-aos="zoom-in")
                    figure
                      img(src='@/assets/curso/temas/t7/img16.png', alt='' style="width: 300px").m-auto
                  .col-lg.fit___pasosA-left
                    h3 Resultado
                    p.mb-0 Decisiones sustentadas en costos.

</template>

<script>
export default {
  name: 'Tema7',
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
