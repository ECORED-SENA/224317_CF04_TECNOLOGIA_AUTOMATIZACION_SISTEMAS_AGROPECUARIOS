<template lang="pug">
  .curso-main-container.pb-3
    BannerInterno
    .container.tarjeta.tarjeta--blanca.p-4.p-md-5.mb-5
      .titulo-principal.color-acento-contenido(data-aos="flip-up")
        .titulo-principal__numero
          span 2
        h1 Fundamentos y clasificación de los costos
      p.mb-5 Conocer los costos permite fijar precios, decidir qué producir, identificar desperdicios y determinar la rentabilidad de una actividad. Por ello, es necesario comprender el concepto de costo, sus elementos y su clasificación, así como los sistemas de costeo utilizados para organizar y asignar la información a los productos.
      #t_2_1.titulo-segundo.color-acento-contenido(data-aos="fade-right")
        h2 2.1 Concepto, características y fundamentos del costo
      p.mb-5 El costo es el valor de los recursos sacrificados o consumidos para obtener un bien o prestar un servicio (Horngren et al., 2012). El objeto de costo es cualquier elemento del cual se quiere conocer el costo, por ejemplo, una hectárea de maíz, un litro de leche o un ciclo de pollo de engorde. Las características y los fundamentos del costo se explican a continuación:
      .row.align-items-center.mb-3
        .col-xl-auto(data-aos="fade-right")
          figure.d-none.d-xl-block
            img(src="@/assets/curso/temas/t2/img1.png", alt="" style="width: 220px").m-auto
        .col-xl
          AcordionA(tipo="a" clase-tarjeta="tarjeta tarjeta--azul")(data-aos="fade-left")
            .row(titulo="Medible en dinero").ajuste-cajaAcordion.ajuste-vineta
              p.mb-3 Todo costo se expresa en unidades monetarias, lo que permite sumar recursos de naturaleza distinta, como jornales, fertilizantes y energía, y compararlos con los ingresos. Cuando un recurso no se paga directamente, como un lote propio, se le asigna un valor de referencia para no subestimar el costo.
            .row(titulo="Asignable a un objeto de costo").ajuste-cajaAcordion.ajuste-vineta
              p.mb-3 El costo se relaciona con un producto, un lote, una actividad o un cliente. Esta asignación permite conocer cuánto cuesta cada objeto y comparar su rentabilidad. Sin una asignación clara, los costos se mezclan y no es posible identificar qué lote o producto genera pérdidas.
            .row(titulo="Recuperable mediante la venta").ajuste-cajaAcordion.ajuste-vineta
              p.mb-3 El costo se recupera cuando los ingresos por la venta del producto permiten cubrirlo. Si el precio de venta es inferior al costo unitario, la actividad pierde dinero, por lo que conocer el costo es la base para fijar un precio mínimo.
      .row.align-items-center.mb-0
        .col-xl
          AcordionA(tipo="a" clase-tarjeta="tarjeta tarjeta--azul")(data-aos="fade-right")
            .row(titulo="Relación causa-efecto").ajuste-cajaAcordion.ajuste-vineta
              p.mb-3 Cada costo se asigna al objeto que lo originó. Por ejemplo, el fertilizante aplicado al lote de tomate se carga a ese lote y no al de pimentón. Este fundamento evita que un producto absorba costos que no le corresponden.
            .row(titulo="Uniformidad").ajuste-cajaAcordion.ajuste-vineta
              p.mb-3 Se aplican los mismos criterios de un periodo a otro para poder comparar. Si en un ciclo la depreciación se calcula por línea recta y en el siguiente, por unidades de producción, las diferencias en el costo unitario no reflejan cambios reales de la operación.
            .row(titulo="Oportunidad").ajuste-cajaAcordion.ajuste-vineta
              p.mb-3 La información de costos debe llegar a tiempo para decidir. Un costo conocido después de vender la cosecha no sirve para fijar el precio ni para corregir desviaciones durante el ciclo productivo.
        .col-xl-auto(data-aos="fade-left")
          figure.d-none.d-xl-block
            img(src="@/assets/curso/temas/t2/img2.png", alt="" style="width: 220px").m-auto
      Separador
      #t_2_2.titulo-segundo.color-acento-contenido(data-aos="fade-right")
        h2 2.2 Elementos del costo
      .row.justify-content-center.align-items-center.mb-5
        .col-xl.mb-4.mb-lg-0
          .box___style_1.color___1(data-aos="fade-right").mb-3
            p.mb-0 Los costos de producción se agrupan en tres elementos. Los #[b materiales directos] son los insumos que forman parte del producto o se identifican claramente con él; la #[b mano de obra directa] es el trabajo aplicado directamente a la producción; los #[b costos indirectos] de producción son los demás costos necesarios para producir que no se asignan fácilmente a una unidad, como la depreciación de equipos, la energía o el salario del administrador (Horngren et al., 2012). La Unidad de Planificación Rural Agropecuaria organiza de forma similar las estructuras de costos agropecuarios, distinguiendo entre insumos directos, mano de obra en labores y costos indirectos, y los expresa por hectárea y por kilogramo producido (Unidad de Planificación Rural Agropecuaria [UPRA], 2023).
          p.mb-0 Los tres elementos del costo, con ejemplos de una producción de tomate bajo invernadero, se detallan enseguida:
        .col-xl-auto.col-md-9(data-aos="fade-left")
          figure
            img(src='@/assets/curso/temas/t2/img3.png', alt='' style="max-width: 500px").m-auto
      .bg___carrusel
        .px-5
          .row.align-items-center.mb-0
            .col-xl-4(data-aos="fade-right")
              figure.d-none.d-xl-block
                img(src='@/assets/curso/temas/t2/img4.png', alt='' style="max-width: 400px").m-auto
            .col-xl-8(data-aos="fade-left")
              SlyderF(columnas="col-lg-6 col-xl-6").mb-5
                .tarjeta.color-acento-botones
                  .row.justify-content-center.mb-3
                    .col-12
                      img(src='@/assets/curso/temas/t2/img5.png' ).m-auto
                  .box___card_sinbordes_p
                    h4.mb-3.estilo-text Materiales directos
                    p.mb-0.text-center Plántulas, fertilizantes solubles, sustrato y empaque.
                .tarjeta.color-acento-botones
                  .row.justify-content-center.mb-3
                    .col-12
                      img(src='@/assets/curso/temas/t2/img6.png' ).m-auto
                  .box___card_sinbordes_p
                    h4.mb-3.estilo-text Mano de obra directa
                    p.mb-0.text-center Jornales de trasplante, tutorado, poda y cosecha.
                .tarjeta.color-acento-botones
                  .row.justify-content-center.mb-3
                    .col-12
                      img(src='@/assets/curso/temas/t2/img7.png' ).m-auto
                  .box___card_sinbordes_p
                    h4.mb-3.estilo-text Costos indirectos
                    p.mb-0.text-center Depreciación del invernadero y del controlador de riego, energía de la bomba, mantenimiento de sensores y salario del administrador.
      Separador
      #t_2_3.titulo-segundo.color-acento-contenido(data-aos="fade-right")
        h2 2.3 Tipos y clasificación de los costos
      .row.justify-content-center.align-items-center.mb-5
        .col-xl.mb-4.mb-lg-0
          .box___style_1.color___1(data-aos="fade-right").mb-3
            p.mb-0 Los costos se clasifican según distintos criterios, y un mismo costo puede pertenecer a varias categorías a la vez.
          p.mb-0 Los principales criterios de clasificación de costos, cada uno con un ejemplo agropecuario, se organizan a continuación:
        .col-xl-auto.col-md-9(data-aos="fade-left")
          figure
            img(src='@/assets/curso/temas/t2/img8.png', alt='' style="max-width: 400px").m-auto
      TabsC.color-acento-contenido.mb-5(data-aos="zoom-in")
        .py-3.py-md-4(titulo="Comportamiento frente al volumen")
          .row.justify-content-center.align-items-center
            .col-xl-5.order-2.order-lg-1
              figure
                img(src='@/assets/curso/temas/t2/img9.png', alt="" ).m-auto
            .col-xl-7.order-1.order-lg-2.mb-4.mb-lg-0
              h4.txt--purpura.mb-4 Comportamiento frente al volumen
              p.mb-0 Los costos pueden ser fijos, como el arriendo; variables, como el fertilizante; o semivariables, como la energía con cargo básico.
        .py-3.py-md-4(titulo="Identificación con el producto")
          .row.justify-content-center.align-items-center
            .col-xl-5.order-2.order-lg-1
              figure
                img(src='@/assets/curso/temas/t2/img10.png', alt="" ).m-auto
            .col-xl-7.order-1.order-lg-2.mb-4.mb-lg-0
              h4.txt--purpura.mb-4 Identificación con el producto
              p.mb-0 Los costos pueden ser directos, como la semilla, o indirectos, como la vigilancia de la finca.
        .py-3.py-md-4(titulo="Función")
          .row.justify-content-center.align-items-center
            .col-xl-5.order-2.order-lg-1
              figure
                img(src='@/assets/curso/temas/t2/img11.png', alt="" ).m-auto
            .col-xl-7.order-1.order-lg-2.mb-4.mb-lg-0
              h4.txt--purpura.mb-4 Función
              p.mb-0 Los costos pueden ser de producción, como los jornales; de administración, como los honorarios del contador; o de ventas.
        .py-3.py-md-4(titulo="Momento de cálculo")
          .row.justify-content-center.align-items-center
            .col-xl-5.order-2.order-lg-1
              figure
                img(src='@/assets/curso/temas/t2/img12.png', alt="" ).m-auto
            .col-xl-7.order-1.order-lg-2.mb-4.mb-lg-0
              h4.txt--purpura.mb-4 Momento de cálculo
              p.mb-0 Los costos pueden ser históricos o reales, como el costo real del ciclo, o predeterminados o estándar, como el costo estándar por hectárea.
        .py-3.py-md-4(titulo="Control")
          .row.justify-content-center.align-items-center
            .col-xl-5.order-2.order-lg-1
              figure
                img(src='@/assets/curso/temas/t2/img13.png', alt="" ).m-auto
            .col-xl-7.order-1.order-lg-2.mb-4.mb-lg-0
              h4.txt--purpura.mb-4 Control
              p.mb-0 Los costos pueden ser controlables, como las horas extra, o no controlables, como el impuesto predial.
      p.mb-5 A continuación, se presenta un video que explica la clasificación de los costos fijos, variables, semivariables y de oportunidad, destacando sus características, su comportamiento frente al volumen de producción y su importancia en la toma de decisiones económicas dentro de las actividades agropecuarias.
      figure(data-aos="zoom-in").mb-5
        .video
          iframe(width="560" height="315" src="https://www.youtube.com/embed/2L91WMqw96A" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen)
        figcaption.fit___figcaption-video Video. Clasificación de los costos según su comportamiento frente al volumen de producción
      .bloque-texto-g.color-secundario.p-3.p-sm-4.p-md-5.mb-0(data-aos="zoom-in")
        .bloque-texto-g__img(
          :style="{ backgroundImage: `url(${require_src('@/assets/curso/temas/t2/img14.png')})` }")
        .bloque-texto-g__texto.p-4
          h5 Ejemplo resuelto
          br
          br
          p Una granja de pollo de engorde tiene costos fijos por ciclo de $6.000.000 (depreciación de comederos y ventiladores automáticos, salario del galponero, arriendo) y un costo variable de $9.000 por ave (pollito, alimento, vacunas). Si produce 5.000 aves, el costo total es 6.000.000 + (5.000 × 9.000) = $51.000.000, y el costo unitario es $10.200. Si produce 8.000 aves, el costo total es $78.000.000 y el unitario baja a $9.750, porque el costo fijo se reparte entre más unidades.
      Separador
      #t_2_4.titulo-segundo.color-acento-contenido(data-aos="fade-right")
        h2 2.4 Sistemas de costeo
      .box___style_1(data-aos="zoom-in").mb-3
        p.mb-0 Un #[b sistema de costeo] es el conjunto de procedimientos con los que una empresa acumula y asigna los costos a sus productos. El #[b costeo por órdenes] se usa cuando cada pedido o lote es diferente y se identifica por separado, como un lote de siembra específico o la fabricación de una estructura a la medida. El #[b costeo por procesos] se usa en producción continua y homogénea, donde los costos se acumulan por etapa o departamento y se dividen entre las unidades producidas, como en una planta de pasteurización. El #[b costeo basado en actividades (ABC)] asigna los costos indirectos según las actividades que realmente consume cada producto (Horngren et al., 2012).
      p.mb-5  Cada sistema de costeo tiene una característica principal y una aplicación agropecuaria, que se comparan enseguida:
      .bg___carrusel
        .px-5
          .row.align-items-center.mb-5
            .col-xl-4(data-aos="fade-right")
              figure.d-none.d-xl-block
                img(src='@/assets/curso/temas/t2/img15.png', alt='' style="max-width: 400px").m-auto
            .col-xl-8(data-aos="fade-left")
              SlyderF(columnas="col-lg-6 col-xl-6").mb-5
                .tarjeta.color-acento-botones
                  .row.justify-content-center.mb-3
                    .col-12
                      img(src='@/assets/curso/temas/t2/img16.png' ).m-auto
                  .box___card_sinbordes_p
                    h4.mb-3.estilo-text Por órdenes
                    p.mb-0.text-center Acumula el costo por lote o pedido, como un lote de plántulas por encargo.
                .tarjeta.color-acento-botones
                  .row.justify-content-center.mb-3
                    .col-12
                      img(src='@/assets/curso/temas/t2/img17.png' ).m-auto
                  .box___card_sinbordes_p
                    h4.mb-3.estilo-text Por procesos
                    p.mb-0.text-center Acumula el costo por etapa y periodo, como el procesamiento continuo de leche.
                .tarjeta.color-acento-botones
                  .row.justify-content-center.mb-3
                    .col-12
                      img(src='@/assets/curso/temas/t2/img18.png' ).m-auto
                  .box___card_sinbordes_p
                    h4.mb-3.estilo-text Basado en actividades
                    p.mb-0.text-center Asigna los costos indirectos por actividad, como en una finca con varios cultivos que comparten maquinaria.
                .tarjeta.color-acento-botones
                  .row.justify-content-center.mb-3
                    .col-12
                      img(src='@/assets/curso/temas/t2/img19.png' ).m-auto
                  .box___card_sinbordes_p
                    h4.mb-3.estilo-text Estándar
                    p.mb-0.text-center Compara costos predeterminados con los reales, como en el control del costo por hectárea.
      p.mb-5 Los conceptos básicos de costos se integran en un esquema que relaciona el concepto, los elementos, la clasificación y los sistemas de costeo, como se expone a continuación:
      .row.justify-content-center.mb-0
        .col-xl-10
          .titulo-sexto.color-acento-contenido.mb-2(data-aos="fade-right")
            h5 Figura 1.
            span Organización de los fundamentos de costos
          figure(data-aos="zoom-in")
            img(src='@/assets/curso/temas/t2/img20.png', alt='Diagrama sobre los fundamentos de los costos, organizado en cuatro categorías: concepto, que incluye objeto de costo medible y asignable; elementos, como materiales, mano de obra y costos indirectos; clasificación en fijos, variables, directos e indirectos; y sistemas de costeo por órdenes, procesos, ABC y estándar. ').m-auto

</template>

<script>
export default {
  name: 'Tema2',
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
