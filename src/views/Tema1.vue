<template lang="pug">
  .curso-main-container.pb-3
    BannerInterno
    .container.tarjeta.tarjeta--blanca.p-4.p-md-5.mb-5
      .titulo-principal.color-acento-contenido(data-aos="flip-up")
        .titulo-principal__numero
          span 1
        h1 Empresa y producción agropecuaria
      p.mb-5 La determinación de costos requiere identificar qué organización produce, qué bienes o servicios obtiene y con qué recursos. Por ello, el análisis comienza con la empresa y la producción, que definen qué debe medirse, quién necesita la información y qué decisiones se sustentan en ella.
      #t_1_1.titulo-segundo.color-acento-contenido(data-aos="fade-right")
        h2 1.1 Empresa: concepto, características, tipos y finalidad
      p.mb-5 Una empresa es una unidad económica que organiza recursos humanos, materiales, tecnológicos y financieros para producir bienes o prestar servicios, asumiendo riesgos con el fin de generar valor. Sus rasgos principales se describen enseguida:
      .bg___slider.mb-5
        .px-5
          .ajuste-slider(data-aos="zoom-in")
            SlyderA(tipo="b")
              .row.justify-content-center.align-items-center
                .col-xl-6.mb-4
                  h4 Objetivos definidos
                  p.mb-0 Toda empresa persigue metas concretas, como producir cierta cantidad de leche al año, abastecer a un comprador o alcanzar una rentabilidad mínima. Estas metas orientan la asignación de los recursos y determinan qué información de costos se necesita, porque no es lo mismo controlar el costo de un lote de siembra que el de una planta de procesamiento.
                .col-xl-6
                  figure
                    img(src='@/assets/curso/temas/t1/img1.png', alt='' style="max-width: 500px").m-auto
              .row.justify-content-center.align-items-center
                .col-xl-6.mb-4
                  h4 Combinación sistemática de recursos
                  p.mb-0 La empresa reúne tierra, trabajo, insumos, tecnología y capital de manera planificada. Cada recurso tiene un valor y un patrón de consumo propios; por eso, conocer cómo se combinan permite identificar qué parte del costo corresponde a cada uno y dónde existen oportunidades de ahorro.
                .col-xl-6
                  figure
                    img(src='@/assets/curso/temas/t1/img2.png', alt='' style="max-width: 500px").m-auto
              .row.justify-content-center.align-items-center
                .col-xl-6.mb-4
                  h4 Relaciones con su entorno
                  p.mb-0 La empresa interactúa con clientes, proveedores, trabajadores, entidades financieras y autoridades. Estas relaciones generan compromisos, como facturas, contratos y obligaciones laborales y tributarias, que se convierten en costos o gastos y que deben documentarse para sustentar los registros.
                .col-xl-6
                  figure
                    img(src='@/assets/curso/temas/t1/img3.png', alt='' style="max-width: 500px").m-auto
              .row.justify-content-center.align-items-center
                .col-xl-6.mb-4
                  h4 Rendición de cuentas
                  p.mb-0 Los resultados de la empresa deben informarse a socios, administradores, entidades de crédito o asociados de una cooperativa. Para hacerlo con fundamento, la empresa necesita conocer sus costos, comparar sus resultados entre periodos y explicar las causas de las diferencias.
                .col-xl-6
                  figure
                    img(src='@/assets/curso/temas/t1/img4.png', alt='' style="max-width: 500px").m-auto
              .row.justify-content-center.align-items-center
                .col-xl-6.mb-4
                  h4 Finalidad económica y social
                  p.mb-0 La finalidad de la empresa es doble. Es económica, porque debe generar utilidades para sostenerse y crecer, y es social, porque genera empleo, abastece alimentos y aporta al desarrollo del territorio. Aun en las organizaciones sin ánimo de lucro, el control de costos es necesario para garantizar la continuidad de sus actividades.
                .col-xl-6
                  figure
                    img(src='@/assets/curso/temas/t1/img5.png', alt='' style="max-width: 500px").m-auto
      .row.justify-content-center.align-items-center.mb-5
        .col-xl.mb-4.mb-lg-0
          .box___style_1.color___1(data-aos="fade-right").mb-3
            p.mb-0 Las empresas se clasifican por su actividad (primaria, como una finca; secundaria, como una planta de lácteos; terciaria, como un servicio de asistencia técnica), por la propiedad del capital (privada, pública o mixta), por su forma jurídica (persona natural, sociedad por acciones simplificada, cooperativa, asociación) y por su tamaño. En Colombia, el tamaño empresarial se determina según los ingresos por actividades ordinarias anuales, expresados en unidades de valor tributario (UVT) y diferenciados por sector (Ministerio de Comercio, Industria y Turismo, 2019).
          p.mb-0 Los criterios de clasificación de las empresas influyen en la forma de determinar costos, como se resume enseguida:
        .col-xl-auto.col-md-9(data-aos="fade-left")
          figure
            img(src='@/assets/curso/temas/t1/img6.png', alt='' style="max-width: 400px").m-auto
      .bg___carrusel
        .px-5
          .row.align-items-center.mb-0
            .col-xl-4(data-aos="fade-right")
              figure.d-none.d-xl-block
                img(src='@/assets/curso/temas/t1/img7.png', alt='' style="max-width: 400px").m-auto
            .col-xl-8(data-aos="fade-left")
              SlyderF(columnas="col-lg-6 col-xl-6").mb-5
                .tarjeta.color-acento-botones
                  .row.justify-content-center.mb-3
                    .col-12
                      img(src='@/assets/curso/temas/t1/img8.png' ).m-auto
                  .box___card_sinbordes_p
                    h4.mb-3.estilo-text Actividad
                    p.mb-0.text-center Puede ser primaria, secundaria o terciaria, y define si se costea un cultivo, un proceso o un servicio.
                .tarjeta.color-acento-botones
                  .row.justify-content-center.mb-3
                    .col-12
                      img(src='@/assets/curso/temas/t1/img9.png' ).m-auto
                  .box___card_sinbordes_p
                    h4.mb-3.estilo-text Tamaño
                    p.mb-0.text-center La empresa puede ser microempresa, pequeña, mediana o grande, y determina el nivel de detalle y el #[i software] requerido.
                .tarjeta.color-acento-botones
                  .row.justify-content-center.mb-3
                    .col-12
                      img(src='@/assets/curso/temas/t1/img10.png' ).m-auto
                  .box___card_sinbordes_p
                    h4.mb-3.estilo-text Forma jurídica
                    p.mb-0.text-center La forma jurídica puede ser persona natural, S. A. S. o cooperativa y determina las obligaciones contables y tributarias.
                .tarjeta.color-acento-botones
                  .row.justify-content-center.mb-3
                    .col-12
                      img(src='@/assets/curso/temas/t1/img11.png' ).m-auto
                  .box___card_sinbordes_p
                    h4.mb-3.estilo-text Finalidad
                    p.mb-0.text-center Puede ser con o sin ánimo de lucro; en ambos casos, se necesita controlar los costos.
      Separador
      #t_1_2.titulo-segundo.color-acento-contenido(data-aos="fade-right")
        h2 1.2 Producción: concepto y tipos
      p.mb-5 La producción es el proceso de transformar recursos en bienes o servicios que satisfacen una necesidad. En el sector agropecuario, adopta varias formas, que se describen a continuación:
      .bg___carrusel
        .px-5
          .row.align-items-center.mb-5
            .col-xl-8(data-aos="fade-right")
              SlyderF(columnas="col-lg-6 col-xl-6").mb-5
                .tarjeta.color-acento-botones
                  .row.justify-content-center.mb-3
                    .col-12
                      img(src='@/assets/curso/temas/t1/img12.png' ).m-auto
                  .box___card_sinbordes_p
                    h4.mb-3.estilo-text Agrícola
                    p.mb-0.text-center Comprende los cultivos transitorios, como el maíz o la papa, y los permanentes, como el café, el cacao o el aguacate.
                .tarjeta.color-acento-botones
                  .row.justify-content-center.mb-3
                    .col-12
                      img(src='@/assets/curso/temas/t1/img13.png' ).m-auto
                  .box___card_sinbordes_p
                    h4.mb-3.estilo-text Pecuaria
                    p.mb-0.text-center Incluye la cría y el levante de bovinos, aves, cerdos o peces para obtener carne, leche, huevos u otros productos.
                .tarjeta.color-acento-botones
                  .row.justify-content-center.mb-3
                    .col-12
                      img(src='@/assets/curso/temas/t1/img14.png' ).m-auto
                  .box___card_sinbordes_p
                    h4.mb-3.estilo-text Agroindustrial
                    p.mb-0.text-center Transforma materias primas del campo en productos elaborados, como quesos, pulpas de fruta o panela.
                .tarjeta.color-acento-botones
                  .row.justify-content-center.mb-3
                    .col-12
                      img(src='@/assets/curso/temas/t1/img15.png' ).m-auto
                  .box___card_sinbordes_p
                    h4.mb-3.estilo-text Servicios asociados
                    p.mb-0.text-center Agrupa prestaciones como el alquiler de maquinaria, la instalación de riego y el monitoreo de cultivos.
                .tarjeta.color-acento-botones
                  .row.justify-content-center.mb-3
                    .col-12
                      img(src='@/assets/curso/temas/t1/img16.png' ).m-auto
                  .box___card_sinbordes_p
                    h4.mb-3.estilo-text Por lotes
                    p.mb-0.text-center Se organiza en ciclos con inicio y fin definidos, como un ciclo de pollo de engorde, y se costea por lote.
                .tarjeta.color-acento-botones
                  .row.justify-content-center.mb-3
                    .col-12
                      img(src='@/assets/curso/temas/t1/img17.png' ).m-auto
                  .box___card_sinbordes_p
                    h4.mb-3.estilo-text Continua
                    p.mb-0.text-center Se desarrolla sin interrupción, como una lechería con ordeño diario, y se costea por periodo o por proceso.
            .col-xl-4(data-aos="fade-left")
              figure.d-none.d-xl-block
                img(src='@/assets/curso/temas/t1/img18.png', alt='' style="max-width: 400px").m-auto
      p.mb-0 La diferencia entre la producción por lotes y la continua influye en la elección del sistema de costeo, porque determina si los costos se acumulan por ciclo o por periodo.
      Separador
      #t_1_3.titulo-segundo.color-acento-contenido(data-aos="fade-right")
        h2 1.3 Bienes y recursos de la producción
      .row.justify-content-center.align-items-center.mb-5
        .col-xl-auto.col-md-9.mb-4.mb-lg-0(data-aos="fade-right")
          figure
            img(src='@/assets/curso/temas/t1/img19.png', alt='' style="max-width: 400px").m-auto
        .col-xl
          .box___style_1.color___2(data-aos="fade-left").mb-3
            p.mb-0 Los #[b bienes] son productos tangibles obtenidos del proceso, como frutas, leche y huevos. Los #[b servicios] son prestaciones intangibles, como la instalación de un sistema de riego o la asesoría técnica. Para obtenerlos, se utilizan tierra, agua, mano de obra, insumos, maquinaria, infraestructura tecnológica, energía y capital. El consumo o desgaste de estos recursos genera costos que deben identificarse y medirse.
          p.mb-0 Cada recurso productivo se convierte en costo de una forma particular, como se describe a continuación:
      TabsC.color-acento-contenido.mb-5(data-aos="zoom-in")
        .py-3.py-md-4(titulo="Tierra")
          .row.justify-content-center.align-items-center
            .col-xl-5.order-2.order-lg-1
              figure
                img(src='@/assets/curso/temas/t1/img20.png', alt="" ).m-auto
            .col-xl-7.order-1.order-lg-2.mb-4.mb-lg-0
              h4.txt--purpura.mb-4 Tierra
              p.mb-0 Un lote propio o arrendado genera un costo por arriendo o un costo de oportunidad.
        .py-3.py-md-4(titulo="Mano de obra")
          .row.justify-content-center.align-items-center
            .col-xl-5.order-2.order-lg-1
              figure
                img(src='@/assets/curso/temas/t1/img21.png', alt="" ).m-auto
            .col-xl-7.order-1.order-lg-2.mb-4.mb-lg-0
              h4.txt--purpura.mb-4 Mano de obra
              p.mb-0 Los jornales y el salario del administrador se convierten en costo mediante el pago de salarios y prestaciones.
        .py-3.py-md-4(titulo="Insumos")
          .row.justify-content-center.align-items-center
            .col-xl-5.order-2.order-lg-1
              figure
                img(src='@/assets/curso/temas/t1/img22.png', alt="" ).m-auto
            .col-xl-7.order-1.order-lg-2.mb-4.mb-lg-0
              h4.txt--purpura.mb-4 Insumos
              p.mb-0 Las semillas, los fertilizantes y el alimento se convierten en costo con su consumo en cada ciclo.
        .py-3.py-md-4(titulo="Maquinaria y tecnología")
          .row.justify-content-center.align-items-center
            .col-xl-5.order-2.order-lg-1
              figure
                img(src='@/assets/curso/temas/t1/img23.png', alt="" ).m-auto
            .col-xl-7.order-1.order-lg-2.mb-4.mb-lg-0
              h4.txt--purpura.mb-4 Maquinaria y tecnología
              p.mb-0 El tractor, los sensores y los controladores generan costos de depreciación y mantenimiento.
        .py-3.py-md-4(titulo="Energía y agua")
          .row.justify-content-center.align-items-center
            .col-xl-5.order-2.order-lg-1
              figure
                img(src='@/assets/curso/temas/t1/img24.png', alt="" ).m-auto
            .col-xl-7.order-1.order-lg-2.mb-4.mb-lg-0
              h4.txt--purpura.mb-4 Energía y agua
              p.mb-0 El consumo eléctrico de las bombas y la concesión de agua se reflejan en facturas y tasas por uso.
      p.mb-5 La transformación de los recursos de la empresa en costos asociados a un producto sigue una secuencia que se detalla enseguida:
      .bg___color_1
        .px-5
          .row.justify-content-center.mb-0
            .col-lg-10
              PasosA.color-acento-contenido(tipo="n")
                .row.align-items-center
                  .col-lg.mb-4.mb-lg-0
                    h3 Paso 1. Empresa
                    p.mb-0 Define los objetivos productivos y organiza los recursos disponibles.
                  .col-auto(data-aos="zoom-in")
                    figure
                      img(src='@/assets/curso/temas/t1/img25.png', alt='' style="width: 300px").m-auto
                .row.align-items-center
                  .col-auto.mb-4.mb-lg-0(data-aos="zoom-in")
                    figure
                      img(src='@/assets/curso/temas/t1/img26.png', alt='' style="width: 300px").m-auto
                  .col-lg.fit___pasosA-left
                    h3 Paso 2. Recursos
                    p.mb-0 Se identifican la tierra, el trabajo, los insumos, la tecnología y el capital que intervienen.
                .row.align-items-center
                  .col-lg.mb-4.mb-lg-0
                    h3 Paso 3. Proceso productivo
                    p.mb-0 Los recursos se transforman en bienes o servicios.
                  .col-auto(data-aos="zoom-in")
                    figure
                      img(src='@/assets/curso/temas/t1/img27.png', alt='' style="width: 300px").m-auto
                .row.align-items-center
                  .col-auto.mb-4.mb-lg-0(data-aos="zoom-in")
                    figure
                      img(src='@/assets/curso/temas/t1/img28.png', alt='' style="width: 300px").m-auto
                  .col-lg.fit___pasosA-left
                    h3 Paso 4. Costo del producto
                    p.mb-0 Se suma el valor de los recursos consumidos y se obtiene el costo unitario conocido para decidir.

</template>

<script>
export default {
  name: 'Tema1',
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
