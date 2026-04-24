var config = {
    style: 'mapbox://styles/brenvalverde/cmocqrjg4000b01s84kgr0yi0',
    // leave commented to use Mapbox Standard Style
    accessToken: 'pk.eyJ1IjoiYnJlbnZhbHZlcmRlIiwiYSI6ImNpaTdjNGVmZjAwOG12NWx4aDBnb3p0YXoifQ.QcKacgt6cNpEreuA8w1d1g',
    showMarkers: true,
    markerColor: '#3FB1CE',
    //projection: 'equirectangular',
    //Read more about available projections here
    //https://docs.mapbox.com/mapbox-gl-js/example/projections/
    inset: true,
    insetOptions: {
        markerColor: 'orange'
    },
    insetPosition: 'bottom-right',
    theme: 'dark',
    use3dTerrain: false, //set true for enabling 3D maps.
    auto: false,
    title: '¿Dónde están las fuentes en Valencia?',
    subtitle: 'Un poco de contexto para conocer la evolución de este servicio público',
    byline: 'Por Brenda Valverde',
    footer: 'Fuente: Ayuntamiento de Valencia',
    chapters: [
        {
            id: 'slug-style-id',
            alignment: 'left',
            hidden: false,
            title: 'Norte',
            image: 'https://upload.wikimedia.org/wikipedia/commons/3/3a/Valencia_-_Fuente_05.jpg',
            description: 'La ciudad de Valencia siempre ha estado ligada al agua. En 1850, con la llegada del agua potable, se crearon fuentes públicas en distintas zonas, siendo la primera en ser inaugurada la de la plaza del Negrito.',
            location: {
                center: [-0.38198, 39.49533],
                zoom: 13,
                pitch: 60,
                bearing: 0
            },
            mapAnimation: 'flyTo',
            rotateAnimation: false,
            callback: '',
            onChapterEnter: [
                // {
                //     layer: 'layer-name',
                //     opacity: 1,
                //     duration: 5000
                // }
            ],
            onChapterExit: [
                // {
                //     layer: 'layer-name',
                //     opacity: 0
                // }
            ]
        },
        {
            id: 'second-identifier',
            alignment: 'right',
            hidden: false,
            title: 'Este',
            image: 'https://www.visitvalencia.com/sites/default/files/styles/sidebar_logo/public/media/media-images/images/DSCF0540.jpg?itok=Eg0SkVW8',
            description: 'Desde hace años en toda la ciudad, especialmente en la zona de las playas, donde nos situamos, los ciudadanos puedes recargar sus botellas en estas fuentes de agua declorada y refrigerada.',
            location: {
                center: [-0.33242, 39.46469],
                zoom: 13,
                pitch: 60,
                bearing: 0,
                // flyTo additional controls-
                // These options control the flight curve, making it move
                // slowly and zoom out almost completely before starting
                // to pan.
                //speed: 2, // make the flying slow
                //curve: 1, // change the speed at which it zooms out
            },
            mapAnimation: 'flyTo',
            rotateAnimation: true,
            callback: '',
            onChapterEnter: [],
            onChapterExit: []
        },
        {
            id: 'third-identifier',
            alignment: 'left',
            hidden: false,
            title: 'Sur',
            image: '',
            description: 'En las zonas limítofres con el río Turia también se encuentran múltiples fuentes.',
            location: {
                center: [-0.38751, 39.44733],
                zoom: 13,
                pitch: 8.01,
                bearing: 0.00
            },
            mapAnimation: 'flyTo',
            rotateAnimation: false,
            callback: '',
            onChapterEnter: [],
            onChapterExit: []
        },
        {
            id: 'fourth-chapter',
            alignment: 'fully',
            hidden: false,
            title: 'Oeste',
            image: '',
            description: 'Sin embargo, al oeste de la ciudad aún queda mucho hacer, la llegada de las fuentes modernas y potables es una tarea pendiente.',
            location: {
                center: [-0.41089, 39.48067],
                zoom: 13,
                pitch: 0,
                bearing: 0
            },
            mapAnimation: 'flyTo',
            rotateAnimation: false,
            callback: '',
            onChapterEnter: [],
            onChapterExit: []
        }
    ]
};
