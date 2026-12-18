<template lang="pug">
  .curso-main-container.pb-3
    BannerInterno
    .container.tarjeta.tarjeta--blanca.p-4.p-md-5.mb-5
      .titulo-principal.color-acento-contenido(data-aos="flip-up")
        .titulo-principal__numero
          span 4
        h1 Inventarios y estructura de costos en sistemas automatizados
      p.mb-5 Un sistema agropecuario automatizado combina insumos biológicos con componentes eléctricos y electrónicos. Ambos deben inventariarse y costearse. Los componentes tecnológicos requieren una inversión inicial, mantenimiento especializado y reposición por desgaste u obsolescencia, por lo que su inventario se relaciona directamente con la estructura de costos del sistema.
      #t_4_1.titulo-segundo.color-acento-contenido(data-aos="fade-right")
        h2 4.1 Concepto y clasificación de inventarios
      p El #[b inventario] es el conjunto de bienes que la empresa mantiene para usarlos en la producción, el mantenimiento o la venta. En un sistema automatizado, conviene clasificarlo en grupos con tratamiento diferente, porque cada uno tiene un comportamiento distinto frente al costo.
      p.mb-5  Los grupos de inventario de un sistema automatizado llegan al costo de producción de manera diferente, como se explica enseguida:
      .bg___carrusel
        .px-5
          .row.align-items-center.mb-0
            .col-xl-4(data-aos="fade-right")
              figure.d-none.d-xl-block
                img(src='@/assets/curso/temas/t4/img1.png', alt='' style="max-width: 400px").m-auto
            .col-xl-8(data-aos="fade-left")
              SlyderF(columnas="col-lg-6 col-xl-6").mb-5
                .tarjeta.color-acento-botones
                  .row.justify-content-center.mb-3
                    .col-12
                      img(src='@/assets/curso/temas/t4/img2.png' ).m-auto
                  .box___card_sinbordes_p
                    h4.mb-3.estilo-text Insumos agrícolas
                    p.mb-0.text-center Semillas, fertilizantes y agroquímicos que se consumen como costo variable directo.
                .tarjeta.color-acento-botones
                  .row.justify-content-center.mb-3
                    .col-12
                      img(src='@/assets/curso/temas/t4/img3.png' ).m-auto
                  .box___card_sinbordes_p
                    h4.mb-3.estilo-text Repuestos
                    p.mb-0.text-center Sellos de bomba, correas y filtros que se registran como costo de mantenimiento.
                .tarjeta.color-acento-botones
                  .row.justify-content-center.mb-3
                    .col-12
                      img(src='@/assets/curso/temas/t4/img4.png' ).m-auto
                  .box___card_sinbordes_p
                    h4.mb-3.estilo-text Componentes eléctricos y electrónicos
                    p.mb-0.text-center Sensores, actuadores, variadores de frecuencia, sistemas embebidos y dispositivos de control; si se instalan como activos, generan depreciación y, si se reponen, generan un costo de reposición.
                .tarjeta.color-acento-botones
                  .row.justify-content-center.mb-3
                    .col-12
                      img(src='@/assets/curso/temas/t4/img5.png' ).m-auto
                  .box___card_sinbordes_p
                    h4.mb-3.estilo-text Producto terminado
                    p.mb-0.text-center Fruta empacada, huevo y leche que, al venderse, se convierten en costo de ventas.
      Separador
      #t_4_2.titulo-segundo.color-acento-contenido(data-aos="fade-right")
        h2 4.2 Costos fijos, variables, directos e indirectos en sistemas agropecuarios
      p.mb-5 En los sistemas agropecuarios automatizados, la clasificación de costos adquiere matices propios, que se explican enseguida:
      .row.align-items-center.mb-0
        .col-xl-auto(data-aos="fade-right")
          figure.d-none.d-xl-block
            img(src="@/assets/curso/temas/t4/img6.png", alt="" style="width: 280px").m-auto
        .col-xl
          AcordionA(tipo="a" clase-tarjeta="tarjeta tarjeta--azul")(data-aos="fade-left")
            .row(titulo="Costos variables").ajuste-cajaAcordion.ajuste-vineta
              p.mb-3 Los insumos y la energía de bombeo son variables, porque aumentan con el área regada o con el número de animales. En un sistema de fertirriego, por ejemplo, el consumo de fertilizante y de electricidad crece con las horas de operación de la bomba, de modo que su valor total depende del volumen producido.
            .row(titulo="Costos fijos").ajuste-cajaAcordion.ajuste-vineta
              p.mb-3 La depreciación del controlador, la licencia anual de una plataforma de monitoreo y el salario del técnico son fijos, porque se mantienen aunque la producción disminuya. Estos costos aumentan con la automatización y deben repartirse entre más unidades producidas para que el costo unitario sea competitivo.
            .row(titulo="Costos directos").ajuste-cajaAcordion.ajuste-vineta
              p.mb-3 Los costos de los sensores instalados en un solo invernadero son directos de ese cultivo, porque se identifican claramente con él. Su depreciación y su mantenimiento se cargan al lote correspondiente sin necesidad de reparto.
            .row(titulo="Costos indirectos").ajuste-cajaAcordion.ajuste-vineta
              p.mb-3 Los costos del servidor o de la conexión a internet que atienden a toda la finca son indirectos, porque benefician a varios lotes o productos. Deben distribuirse con una base razonable, como las horas de riego, el área o el número de animales.
      Separador
      #t_4_3.titulo-segundo.color-acento-contenido(data-aos="fade-right")
        h2 4.3 Estructura de costos en sistemas automatizados
      p La #[b estructura de costos] de un sistema automatizado comprende cuatro componentes a lo largo de su vida útil. La inversión incluye la compra, el transporte, la instalación y la puesta en marcha de los equipos. La #[b operación] comprende la energía, la conectividad, las licencias de #[i software] y el personal encargado. El #[b mantenimiento] incluye revisiones preventivas, calibraciones y reparaciones. La #[b reposición] corresponde al reemplazo de componentes que terminan su vida útil o quedan obsoletos.
      p.mb-5 Los componentes de la estructura de costos de un sistema de riego automatizado se describen a continuación:
      .bg___slider.mb-0
        .px-5
          .ajuste-slider(data-aos="zoom-in")
            SlyderA(tipo="b")
              .row.justify-content-center.align-items-center
                .col-xl-6.mb-4
                  h4 Inversión
                  p.mb-0 Controlador, electroválvulas, sensores, tubería e instalación; se deprecia durante la vida útil.
                .col-xl-6
                  figure
                    img(src='@/assets/curso/temas/t4/img7.png', alt='' style="max-width: 500px").m-auto
              .row.justify-content-center.align-items-center
                .col-xl-6.mb-4
                  h4 Operación
                  p.mb-0 Energía de la bomba, datos móviles y plataforma en la nube; es periódica y puede ser fija o variable.
                .col-xl-6
                  figure
                    img(src='@/assets/curso/temas/t4/img8.png', alt='' style="max-width: 500px").m-auto
              .row.justify-content-center.align-items-center
                .col-xl-6.mb-4
                  h4 Mantenimiento
                  p.mb-0 Limpieza de filtros y calibración de sensores; es periódico y se programa.
                .col-xl-6
                  figure
                    img(src='@/assets/curso/temas/t4/img9.png', alt='' style="max-width: 500px").m-auto
              .row.justify-content-center.align-items-center
                .col-xl-6.mb-4
                  h4 Reposición
                  p.mb-0 Cambio de sensores de humedad cada pocos años; se provisiona.
                .col-xl-6
                  figure
                    img(src='@/assets/curso/temas/t4/img10.png', alt='' style="max-width: 500px").m-auto
      Separador
      #t_4_4.titulo-segundo.color-acento-contenido(data-aos="fade-right")
        h2 4.4 Depreciación, vida útil de equipos electrónicos e impacto en los costos
      .row.justify-content-center.align-items-center.mb-5
        .col-xl.mb-4.mb-lg-0
          .box___style_1.color___1(data-aos="fade-right").mb-3
            p.mb-0 La #[b vida útil] es el periodo durante el cual se espera utilizar un activo. Los equipos electrónicos pueden requerir reposición antes que la maquinaria mecánica debido al desgaste y a la #[b obsolescencia tecnológica], incluida la falta de repuestos o actualizaciones. Una vida útil menor aumenta la depreciación anual, si se mantienen los demás supuestos, y exige planificar la reposición. Excluir la depreciación de la infraestructura tecnológica subestima el costo de producción y dificulta prever los recursos necesarios para reemplazar los equipos.
          p.mb-0 Los factores que acortan la vida útil de los componentes electrónicos en ambientes agropecuarios y la forma de tratarlos en el costo se exponen enseguida:
        .col-xl-auto.col-md-9(data-aos="fade-left")
          figure
            img(src='@/assets/curso/temas/t4/img11.png', alt='' style="max-width: 400px").m-auto
      .bg___carrusel
        .px-5
          .row.align-items-center.mb-5
            .col-xl-4(data-aos="fade-right")
              figure.d-none.d-xl-block
                img(src='@/assets/curso/temas/t4/img12.png', alt='' style="max-width: 400px").m-auto
            .col-xl-8(data-aos="fade-left")
              SlyderF(columnas="col-lg-6 col-xl-6").mb-5
                .tarjeta.color-acento-botones
                  .row.justify-content-center.mb-3
                    .col-12
                      img(src='@/assets/curso/temas/t4/img13.png' ).m-auto
                  .box___card_sinbordes_p
                    h4.mb-3.estilo-text Sensores de suelo
                    p.mb-0.text-center Se desgastan por humedad, sales y golpes en las labores; conviene provisionar una reposición frecuente.
                .tarjeta.color-acento-botones
                  .row.justify-content-center.mb-3
                    .col-12
                      img(src='@/assets/curso/temas/t4/img14.png' ).m-auto
                  .box___card_sinbordes_p
                    h4.mb-3.estilo-text Variadores de frecuencia
                    p.mb-0.text-center Se afectan por calor, polvo y picos de tensión; conviene incluir protección y mantenimiento.
                .tarjeta.color-acento-botones
                  .row.justify-content-center.mb-3
                    .col-12
                      img(src='@/assets/curso/temas/t4/img15.png' ).m-auto
                  .box___card_sinbordes_p
                    h4.mb-3.estilo-text Sistemas embebidos
                    p.mb-0.text-center Sufren obsolescencia y fin de soporte; conviene depreciarlos con un método acelerado.
                .tarjeta.color-acento-botones
                  .row.justify-content-center.mb-3
                    .col-12
                      img(src='@/assets/curso/temas/t4/img16.png' ).m-auto
                  .box___card_sinbordes_p
                    h4.mb-3.estilo-text Electroválvulas
                    p.mb-0.text-center Se deterioran por sedimentos y desgaste de diafragmas; conviene incluir repuestos en el inventario.
      .bloque-texto-g.color-secundario.p-3.p-sm-4.p-md-5.mb-5(data-aos="zoom-in")
        .bloque-texto-g__img(
          :style="{ backgroundImage: `url(${require_src('@/assets/curso/temas/t4/img17.png')})` }")
        .bloque-texto-g__texto.p-4
          h5 Ejemplo resuelto
          br
          br
          p Una finca instala sensores y un controlador de fertirriego por $15.000.000 con una vida útil estimada de 5 años y sin valor de salvamento. Depreciación anual = 15.000.000 / 5 = $3.000.000. Si la finca produce 60 t de tomate al año, la depreciación agrega $50 por kilogramo al costo de producción. Si el sistema ahorra agua y fertilizante por $4.500.000 al año, el ahorro supera la depreciación y la inversión se justifica.
      p.mb-5 Las etapas de costo que atraviesa un equipo electrónico en un sistema productivo forman un ciclo que se describe a continuación:
      .row.justify-content-center.mb-0
        .col-xl-9
          .titulo-sexto.color-acento-contenido.mb-2(data-aos="fade-right")
            h5 Figura 2.
            span Ciclo de vida de los costos de la infraestructura tecnológica
          figure(data-aos="zoom-in")
            img(src='@/assets/curso/temas/t4/img18.png', alt='Diagrama circular sobre el costo total de un sistema, organizado en cuatro etapas: inversión, que incluye compra, instalación y puesta en marcha; operación, relacionada con energía, conectividad y licencias; mantenimiento, que comprende calibración, limpieza y reparación; y reposición por desgaste u obsolescencia. ').m-auto

</template>

<script>
export default {
  name: 'Tema4',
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
