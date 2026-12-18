export default {
  global: {
    Name: 'Costos de operación en sistemas agropecuarios automatizados',
    Description:
      'Desarrolla los conceptos para determinar costos de operación agropecuarios: empresa y producción, clasificación de costos, ingresos y gastos, inventarios, estructura de costos tecnológicos, depreciación, información y documentación, métodos y análisis de costos, sistematización, indicadores, novedades, ajustes e informes.',
    imagenBannerPrincipal: '@/assets/curso/portada/banner-principal.png',
    fondoBannerPrincipal: '@/assets/curso/portada/fondo-banner-principal.png',
    imagenesDecorativasBanner: [
      {
        clases: ['banner-principal-decorativo-1', 'd-none', 'd-lg-block'],
        imagen: '@/assets/curso/portada/banner-principal-decorativo-1.png',
      },
      {
        clases: ['banner-principal-decorativo-2', 'd-none', 'd-lg-block'],
        imagen: '@/assets/curso/portada/banner-principal-decorativo-2.png',
      },
    ],
  },
  menuPrincipal: {
    menu: [
      {
        nombreRuta: 'inicio',
        icono: 'fas fa-home',
        titulo: 'Volver al inicio',
      },
      {
        nombreRuta: 'introduccion',
        icono: 'fas fa-info-circle',
        titulo: 'Introducción',
        desarrolloContenidos: true,
      },
      {
        nombreRuta: 'tema1',
        numero: '1',
        titulo: 'Empresa y producción agropecuaria',
        desarrolloContenidos: true,
        subMenu: [
          {
            numero: '1.1',
            titulo: 'Empresa: concepto, características, tipos y finalidad',
            hash: 't_1_1',
          },
          {
            numero: '1.2',
            titulo: 'Producción: concepto y tipos',
            hash: 't_1_2',
          },
          {
            numero: '1.3',
            titulo: 'Bienes y recursos de la producción',
            hash: 't_1_3',
          },
        ],
      },
      {
        nombreRuta: 'tema2',
        numero: '2',
        titulo: 'Fundamentos y clasificación de los costos',
        desarrolloContenidos: true,
        subMenu: [
          {
            numero: '2.1',
            titulo: 'Concepto, características y fundamentos del costo',
            hash: 't_2_1',
          },
          {
            numero: '2.2',
            titulo: 'Elementos del costo',
            hash: 't_2_2',
          },
          {
            numero: '2.3',
            titulo: 'Tipos y clasificación de los costos',
            hash: 't_2_3',
          },
          {
            numero: '2.4',
            titulo: 'Sistemas de costeo',
            hash: 't_2_4',
          },
        ],
      },
      {
        nombreRuta: 'tema3',
        numero: '3',
        titulo: 'Ingresos y gastos',
        desarrolloContenidos: true,
        subMenu: [
          {
            numero: '3.1',
            titulo: 'Concepto y tipos de ingresos',
            hash: 't_3_1',
          },
          {
            numero: '3.2',
            titulo: 'Concepto y tipos de gastos',
            hash: 't_3_2',
          },
          {
            numero: '3.3',
            titulo: 'Características, aplicación y validación',
            hash: 't_3_3',
          },
        ],
      },
      {
        nombreRuta: 'tema4',
        numero: '4',
        titulo: 'Inventarios y estructura de costos en sistemas automatizados',
        desarrolloContenidos: true,
        subMenu: [
          {
            numero: '4.1',
            titulo: 'Concepto y clasificación de inventarios',
            hash: 't_4_1',
          },
          {
            numero: '4.2',
            titulo:
              'Costos fijos, variables, directos e indirectos en sistemas agropecuarios',
            hash: 't_4_2',
          },
          {
            numero: '4.3',
            titulo: 'Estructura de costos en sistemas automatizados',
            hash: 't_4_3',
          },
          {
            numero: '4.4',
            titulo:
              'Depreciación, vida útil de equipos electrónicos e impacto en los costos',
            hash: 't_4_4',
          },
        ],
      },
      {
        nombreRuta: 'tema5',
        numero: '5',
        titulo: 'Depreciación',
        desarrolloContenidos: true,
        subMenu: [
          {
            numero: '5.1',
            titulo: 'Definición y características de la depreciación',
            hash: 't_5_1',
          },
          {
            numero: '5.2',
            titulo: 'Tipos de depreciación',
            hash: 't_5_2',
          },
          {
            numero: '5.3',
            titulo: 'Métodos de depreciación',
            hash: 't_5_3',
          },
        ],
      },
      {
        nombreRuta: 'tema6',
        numero: '6',
        titulo: 'Información y documentación de costos',
        desarrolloContenidos: true,
        subMenu: [
          {
            numero: '6.1',
            titulo: 'Información: concepto y tipos',
            hash: 't_6_1',
          },
          {
            numero: '6.2',
            titulo: 'Técnicas de recolección y registro de información',
            hash: 't_6_2',
          },
          {
            numero: '6.3',
            titulo: 'Documentación: concepto y clasificación',
            hash: 't_6_3',
          },
          {
            numero: '6.4',
            titulo: 'Aplicaciones informáticas para la documentación',
            hash: 't_6_4',
          },
        ],
      },
      {
        nombreRuta: 'tema7',
        numero: '7',
        titulo: 'Métodos de determinación y análisis de costos',
        desarrolloContenidos: true,
        subMenu: [
          {
            numero: '7.1',
            titulo:
              'Métodos de determinación de costos: concepto y características',
            hash: 't_7_1',
          },
          {
            numero: '7.2',
            titulo: 'Tipos de métodos de determinación de costos',
            hash: 't_7_2',
          },
          {
            numero: '7.3',
            titulo: 'Análisis de costos: concepto, importancia y propósito',
            hash: 't_7_3',
          },
          {
            numero: '7.4',
            titulo: 'Alcance y aplicaciones del análisis de costos',
            hash: 't_7_4',
          },
        ],
      },
      {
        nombreRuta: 'tema8',
        numero: '8',
        titulo: 'Cálculo de costos en sistemas agropecuarios automatizados',
        desarrolloContenidos: true,
        subMenu: [
          {
            numero: '8.1',
            titulo:
              'Incorporación del valor de los componentes del listado de materiales',
            hash: 't_8_1',
          },
          {
            numero: '8.2',
            titulo:
              'Estimación de costos de mantenimiento, reposición y operación',
            hash: 't_8_2',
          },
          {
            numero: '8.3',
            titulo:
              'Aplicación de métodos básicos de costeo para la toma de decisiones',
            hash: 't_8_3',
          },
          {
            numero: '8.4',
            titulo:
              'Incidencia de los costos tecnológicos en la eficiencia y la sostenibilidad',
            hash: 't_8_4',
          },
        ],
      },
    ],
    subMenu: [
      {
        icono: 'fas fa-sitemap',
        titulo: 'Síntesis',
        nombreRuta: 'sintesis',
        desarrolloContenidos: true,
      },
      {
        nombreRuta: 'actividad',
        icono: 'far fa-question-circle',
        titulo: 'Actividad didáctica',
        desarrolloContenidos: true,
      },
      {
        nombreRuta: 'glosario',
        icono: 'fas fa-sort-alpha-down',
        titulo: 'Glosario',
      },
      {
        icono: 'fas fa-book',
        titulo: 'Referencias bibliográficas',
        nombreRuta: 'referencias',
      },
      {
        icono: 'fas fa-file-pdf',
        titulo: 'Descargar PDF',
        download: 'downloads/dist.pdf',
      },
      {
        icono: 'fas fa-download',
        titulo: 'Descargar material',
        download: 'downloads/material.zip',
      },
      {
        icono: 'far fa-registered',
        titulo: 'Créditos',
        nombreRuta: 'creditos',
      },
    ],
  },
  glosario: [
    {
      termino: 'Centro de costo',
      significado:
        'unidad, lote o área en la que se acumulan costos para controlarlos por separado.',
    },
    {
      termino: 'Costeo ABC',
      significado:
        'método que asigna los costos indirectos según las actividades que consume cada producto.',
    },
    {
      termino: 'Costo',
      significado:
        'valor de los recursos consumidos para obtener un bien o prestar un servicio.',
    },
    {
      termino: 'Costo fijo',
      significado:
        'costo que no cambia dentro de un rango de producción, como el arriendo o la depreciación por tiempo.',
    },
    {
      termino: 'Costo variable',
      significado:
        'costo que cambia en proporción al volumen producido, como los insumos.',
    },
    {
      termino: 'Depreciación',
      significado:
        'distribución sistemática del valor de un activo a lo largo de su vida útil.',
    },
    {
      termino: 'Gasto',
      significado:
        'erogación necesaria para administrar o vender que no forma parte del costo del producto.',
    },
    {
      termino: 'Indicador de costos',
      significado:
        'expresión cuantitativa que mide el comportamiento de un costo frente a una meta o referencia.',
    },
    {
      termino: 'Listado de materiales',
      significado:
        'documento que detalla los componentes de un sistema con cantidades, especificaciones y valores.',
    },
    {
      termino: 'Margen de contribución',
      significado:
        'diferencia entre el precio de venta y el costo variable unitario.',
    },
    {
      termino: 'Novedad de costos',
      significado:
        'hecho que modifica los costos previstos o permite identificar una diferencia entre lo registrado y lo real.',
    },
    {
      termino: 'Obsolescencia',
      significado:
        'pérdida de utilidad de un activo frente a tecnologías más modernas.',
    },
    {
      termino: 'Punto de equilibrio',
      significado:
        'nivel de producción o ventas en el que los ingresos igualan a los costos totales.',
    },
    {
      termino: 'Valor residual',
      significado:
        'valor que se espera recibir por un activo al final de su vida útil.',
    },
    {
      termino: 'Variación',
      significado:
        'diferencia entre el costo real y el costo presupuestado o estándar.',
    },
  ],
  referencias: [
    {
      referencia:
        'Heizer, J., & Render, B. (2014). Principios de administración de operaciones (9.ª ed.). Pearson Educación.',
      link: '',
    },
    {
      referencia:
        'Horngren, C. T., Datar, S. M., & Rajan, M. V. (2012). Contabilidad de costos: un enfoque gerencial (14.ª ed.). Pearson Educación.',
      link: '',
    },
    {
      referencia:
        'Ministerio de Comercio, Industria y Turismo. (2015). Decreto 2420 de 2015, por medio del cual se expide el Decreto Único Reglamentario de las normas de contabilidad, de información financiera y de aseguramiento de la información y se dictan otras disposiciones.',
      link: '',
    },
    {
      referencia:
        'Ministerio de Comercio, Industria y Turismo. (2019). Decreto 957 de 2019, por el cual se adiciona el capítulo 13 al título 1 de la parte 2 del libro 2 del Decreto 1074 de 2015 y se reglamenta el artículo 2 de la Ley 590 de 2000.',
      link: '',
    },
    {
      referencia:
        'Presidencia de la República de Colombia. (1989). Decreto 624 de 1989, por el cual se expide el Estatuto Tributario de los impuestos administrados por la Dirección General de Impuestos Nacionales.',
      link: '',
    },
    {
      referencia:
        'Unidad de Planificación Rural Agropecuaria. (2023). Estructuras de costos de producción agropecuaria [Ficha técnica].',
      link: '',
    },
  ],
  creditos: [
    {
      titulo: 'ECOSISTEMA DE RECURSOS EDUCATIVOS DIGITALES',
      autores: [
        {
          nombre: 'Claudia Johanna Gómez Pérez',
          cargo:
            'Profesional 06. Responsable del ecosistema virtual de recursos educativos digitales',
          centro: 'Centro Agroturístico - Regional Santander',
        },
      ],
    },
    {
      titulo: 'CONTENIDO INSTRUCCIONAL',
      autores: [
        {
          nombre: '',
          cargo: 'Experta temática',
          centro:
            'Centro Agroempresarial y Desarrollo Pecuario - Regional Huila',
        },
        {
          nombre: 'Paola Alexandra Moya Peralta',
          cargo: 'Evaluadora instruccional',
          centro:
            'Centro Agroempresarial y Desarrollo Pecuario - Regional Huila',
        },
      ],
    },
    {
      titulo: 'DISEÑO Y DESARROLLO DE RECURSOS EDUCATIVOS DIGITALES',
      autores: [
        {
          nombre: 'Fredy Fabian Ortiz Segura',
          cargo: 'Diseñador de contenidos digitales',
          centro:
            'Centro Agroempresarial y Desarrollo Pecuario - Regional Huila',
        },
        {
          nombre: 'Robinson Javier Ordoñez Barreiro',
          cargo: 'Desarrollador <i>full stack</i>',
          centro:
            'Centro Agroempresarial y Desarrollo Pecuario - Regional Huila',
        },
        {
          nombre: 'Alejandro Delgado Acosta',
          cargo: 'Intérprete lenguaje de señas',
          centro:
            'Centro Agroempresarial y Desarrollo Pecuario - Regional Huila',
        },
        {
          nombre: 'Cristhian Giovanni Gordillo Segura',
          cargo: 'Intérprete lenguaje de señas',
          centro:
            'Centro Agroempresarial y Desarrollo Pecuario - Regional Huila',
        },
        {
          nombre: 'Juan Pablo Rojas Polania',
          cargo: 'Animador y productor audiovisual',
          centro:
            'Centro Agroempresarial y Desarrollo Pecuario - Regional Huila',
        },
        {
          nombre: 'Carlos Eduardo Garavito Parada',
          cargo: 'Animador y productor audiovisual',
          centro:
            'Centro Agroempresarial y Desarrollo Pecuario - Regional Huila',
        },
        {
          nombre: 'Maria Carolina Tamayo Lopez',
          cargo: 'Locución',
          centro:
            'Centro Agroempresarial y Desarrollo Pecuario - Regional Huila',
        },
        {
          nombre: 'German Acosta Ramos',
          cargo: 'Locución',
          centro:
            'Centro Agroempresarial y Desarrollo Pecuario - Regional Huila',
        },
      ],
    },
    {
      titulo: 'VALIDACIÓN RECURSO EDUCATIVO DIGITAL',
      autores: [
        {
          nombre: 'Ricardo Oliveros Zambrano',
          cargo: 'Validador de recursos educativos digitales',
          centro:
            'Centro Agroempresarial y Desarrollo Pecuario - Regional Huila',
        },
        {
          nombre: 'Aixa Natalia Sendoya Fernández',
          cargo: 'Validador de recursos educativos digitales',
          centro:
            'Centro Agroempresarial y Desarrollo Pecuario - Regional Huila',
        },
        {
          nombre: 'Daniel Ricardo Mutis Gómez',
          cargo: 'Evaluador para contenidos inclusivos y accesibles',
          centro:
            'Centro Agroempresarial y Desarrollo Pecuario - Regional Huila',
        },
        {
          nombre: 'Anyerson Wilfredo Pizo Ossa',
          cargo: 'Evaluador para contenidos inclusivos y accesibles',
          centro:
            'Centro Agroempresarial y Desarrollo Pecuario - Regional Huila',
        },
      ],
    },
  ],
  creditosAdicionales: {
    imagenes:
      'Fotografías y vectores tomados de <a href="https://www.freepik.es/" target="_blank">www.freepik.es</a>, <a href="https://www.shutterstock.com/" target="_blank">www.shutterstock.com</a>, <a href="https://unsplash.com/" target="_blank">unsplash.com </a>y <a href="https://www.flaticon.com/" target="_blank">www.flaticon.com</a>',
    creativeCommons:
      'Licencia creative commons CC BY-NC-SA<br><a href="https://creativecommons.org/licenses/by-nc-sa/2.0/" target="_blank">ver licencia</a>',
  },
}
