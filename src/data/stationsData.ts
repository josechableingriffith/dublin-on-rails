export interface MultiLangString {
    en: string;
    es: string;
}

export interface PhotoSpot {
    name: MultiLangString;
    description: MultiLangString;
    photoSpot: string;
}

export interface PlaceToEat {
    important: boolean;
    name: string;
    description: MultiLangString;
    mapsLink?: string | null;
    bg: string;
}

export interface PlaceToVisit {
    important: boolean;
    name: MultiLangString;
    mapsLink?: string | null;
    description: MultiLangString;
    doYouKnow?: MultiLangString | null;
    distance?: string;
    walkingTime?: string;
    isFree?: boolean;
    ticketLink?: string | null;
    photoSpots?: PhotoSpot[] | null;
    bg: string;
}

export interface TrainStation {
    stationName: string;
    stationID: number;
    latitude: number;
    longitude: number;
    travelTimeMinutes: number;
    mapsLink: string;
    info: MultiLangString | null;
    placesToVisit: PlaceToVisit[] | null;
    placesToEat: PlaceToEat[] | null;
    bg: string;
    video?: string;
    audioName: MultiLangString;
    county: string;
}

export const STATIONS: TrainStation[] = [
    {
        stationName: "Malahide",
        stationID: 12,
        latitude: 53.45076476155085,
        longitude: -6.1565290903337075,
        travelTimeMinutes: 0,
        mapsLink: "https://maps.app.goo.gl/XcFY24rBJ7ArNrUeA",
        info: {
            en: "Officially opened on 25 May 1844 as part of the Dublin and Drogheda Railway, it is the northern terminus of the electrified DART line. Malahide is of exceptional historical significance as it was the site where the 1600 mm track gauge was first tested and adopted worldwide, subsequently becoming the official standard for all railway lines on the island of Ireland.",
            es: "Inaugurada oficialmente el 25 de mayo de 1844 como parte del ferrocarril de Dublín y Drogheda, es la terminal norte de la línea electrificada de DART. Malahide posee una importancia histórica excepcional, ya que fue el lugar donde se probó y adoptó por primera vez a nivel mundial el ancho de vía de 1600 mm, convirtiéndose posteriormente en el estándar oficial para todas las líneas ferroviarias de la isla de Irlanda."
        },
        placesToVisit: [
            {
                important: true,
                name: {
                    en: "Malahide Castle",
                    es: "Castillo de Malahide"
                },
                mapsLink: "https://maps.app.goo.gl/rQEqtHipTknjSMqv7",
                description: {
                    en: "Built in the 12th century, Malahide Castle is one of Ireland's oldest castles and one of Dublin's most popular attractions. It was home to the Talbot family for almost 800 years before becoming a public heritage site. Today, visitors can explore its historic rooms on guided tours, stroll through 260 acres of parkland, and enjoy beautiful botanical gardens, a butterfly house, and scenic walking trails. It offers a perfect mix of history, architecture, and nature.",
                    es: "Construido en el siglo XII, el Castillo de Malahide es uno de los más antiguos de Irlanda y una de las atracciones más populares de Dublín. Fue el hogar de la familia Talbot durante casi 800 años antes de convertirse en patrimonio público. Hoy en día, los visitantes pueden recorrer sus salas históricas en visitas guiadas, pasear por 260 acres de parques y disfrutar de hermosos jardines botánicos, un mariposario y senderos panorámicos. Ofrece una mezcla perfecta de historia, arquitectura y naturaleza."
                },
                doYouKnow: {
                    en: "Every July, Malahide Castle hosts major outdoor concerts featuring world-famous artists, attracting thousands of visitors.",
                    es: "Cada mes de julio, el Castillo de Malahide alberga importantes conciertos al aire libre con artistas de fama mundial, atrayendo a miles de visitantes."
                },
                distance: "1.1 km",
                walkingTime: "15 min",
                isFree: false,
                ticketLink: "https://malahidecastleandgardens.ie/",
                photoSpots: [
                    {
                        name: {
                            en: "Main Entrance & Front Lawn",
                            es: "Entrada principal y jardín delantero"
                        },
                        description: {
                            en: "Capture the castle's iconic façade surrounded by lush gardens. Golden hour provides the best lighting for memorable photos.",
                            es: "Captura la icónica fachada del castillo rodeada de exuberantes jardines. La hora dorada ofrece la mejor iluminación para fotos memorables."
                        },
                        photoSpot: "spot-1.jpg"
                    }
                ],
                bg: "place-1.jpg"
            },
            {
                important: true,
                name: {
                    en: "Casino Model Railway Museum",
                    es: "Museo de Ferromodelismo Casino"
                },
                mapsLink: "https://maps.app.goo.gl/tNfFFC541byQyvcs7",
                description: {
                    en: "The Casino Model Railway Museum is home to one of Ireland's finest collections of model trains. Located inside the beautifully restored 19th-century Casino Cottage, the museum showcases the handcrafted railway models created by Cyril Fry alongside interactive exhibits that explore the history and development of Irish railways. Visitors can admire detailed miniature landscapes, historic locomotives, and learn how rail transport shaped Ireland's communities over the years.",
                    es: "El Museo de Ferromodelismo Casino alberga una de las mejores colecciones de maquetas de trenes de Irlanda. Ubicado dentro de la bellamente restaurada cabaña Casino Cottage del siglo XIX, exhibe modelos ferroviarios artesanales creados por Cyril Fry junto con exposiciones interactivas que exploran la historia del ferrocarril irlandés. Los visitantes pueden admirar paisajes en miniatura detallados, locomotoras históricas y aprender cómo el tren transformó las comunidades irlandesas."
                },
                doYouKnow: {
                    en: "The museum displays around 350 handcrafted model locomotives and carriages, many of them built by railway enthusiast Cyril Fry over several decades.",
                    es: "El museo exhibe alrededor de 350 locomotoras y vagones a escala hechos a mano, muchos de ellos construidos por el entusiasta Cyril Fry durante varias décadas."
                },
                distance: "400 m",
                walkingTime: "5 min",
                isFree: false,
                ticketLink: "https://modelrailwaymuseum.ie/",
                photoSpots: [
                    {
                        name: {
                            en: "The Main Model Railway Display",
                            es: "Exhibición principal de maquetas ferroviarias"
                        },
                        description: {
                            en: "Capture the detailed miniature railway layouts from the viewing platform. The carefully crafted landscapes and working trains make it one of the museum's most photogenic exhibits.",
                            es: "Captura los detallados trazados ferroviarios en miniatura desde la plataforma de observación. Los paisajes minuciosamente diseñados y los trenes en funcionamiento la convierten en una de las zonas más fotogénicas del museo."
                        },
                        photoSpot: "spot-2.jpg"
                    }
                ],
                bg: "place-2.jpg"
            }
        ],
        placesToEat: [
            {
                important: false,
                name: "Avoca Malahide",
                description: {
                    en: "A favourite for brunch, homemade cakes and Irish dishes. Located inside the beautiful grounds of Malahide Castle—perfect for a relaxing break after your visit.",
                    es: "Un lugar predilecto para disfrutar de brunch, pasteles caseros y platos irlandeses. Ubicado en los hermosos terrenos del Castillo de Malahide, ideal para una pausa tras la visita."
                },
                mapsLink: "https://maps.app.goo.gl/RPEyHsn5dXeCzCPHA",
                bg: "eat-1.jpg"
            },
            {
                important: false,
                name: "The Greedy Goose",
                description: {
                    en: "A family-run Irish tapas restaurant serving creative small plates made with seasonal local ingredients. A perfect spot for a relaxed meal with views of Malahide Marina.",
                    es: "Restaurante familiar de tapas irlandesas que sirve creativos platillos elaborados con ingredientes locales de temporada. Un lugar perfecto para comer con vistas al puerto deportivo de Malahide."
                },
                mapsLink: "https://maps.app.goo.gl/gins2q9FpNJdM59L9",
                bg: "eat-2.jpg"
            },
            {
                important: false,
                name: "Pappagallino's Ice Cream",
                description: {
                    en: "A local favourite for artisan gelato with a wide variety of flavours—ideal for a sweet treat while exploring the marina or the village.",
                    es: "Un favorito local de helado artesanal con gran variedad de sabores, ideal para un antojo dulce mientras recorres el puerto o el pueblo."
                },
                mapsLink: "https://maps.app.goo.gl/s75QMZJZbPewLof88",
                bg: "eat-3.jpg"
            }
        ],
        bg: "bg-malahide.jpg",
        audioName: {
            en: "Rail Pioneer & Coastal Village",
            es: "Pionero del ferrocarril y pueblo costero",
        },
        county: "Co. Dublin"
    },
    {
        stationName: "Portmarnock",
        stationID: 11,
        latitude: 53.41774297518807,
        longitude: -6.151207215381527,
        travelTimeMinutes: 4,
        mapsLink: "https://maps.app.goo.gl/eVm5xMAVfoZJqHTQ6",
        info: {
            en: "Opened on 25 May 1844 by the Dublin and Drogheda Railway Company, the station was completely refurbished for the electrified DART services, which began operating on 10 April 2000. Portmarnock and its beach of fine, compact sand, the Velvet Strand, played a pivotal role in the history of world aviation prior to the opening of commercial aerodromes in Dublin. The beach’s vast expanse was used as a runway for landmark transatlantic flights in the 1930s.",
            es: "Inaugurada el 25 de mayo de 1844 por la compañía Dublin and Drogheda Railway, la estación fue completamente reformada para los servicios electrificados de DART iniciados el 10 de abril de 2000. Portmarnock y su playa de arena fina y compacta, la Velvet Strand, desempeñaron un papel clave en la historia de la aviación mundial antes de la apertura de aeródromos comerciales en Dublín, utilizándose como pista para vuelos transatlánticos históricos en la década de 1930."
        },
        placesToVisit: [
            {
                important: false,
                name: {
                    en: "Velvet Strand",
                    es: "Playa Velvet Strand"
                },
                description: {
                    en: "A beautiful sandy beach with an important place in aviation history. It was used as a runway for famous transatlantic flights in the 1930s, including Jim Mollison's first solo east-to-west flight across the Atlantic in 1932. Look out for the Eccentric Orbit sculpture along the seafront, which remembers these historic flights.",
                    es: "Hermosa playa de arena con un lugar destacado en la historia de la aviación. Sirvió de pista para famosos vuelos transatlánticos en los años 30, incluido el primer vuelo en solitario de este a oeste cruzando el Atlántico por Jim Mollison en 1932. En el paseo marítimo se encuentra la escultura 'Eccentric Orbit', que conmemora estas hazañas."
                },
                mapsLink: "https://maps.app.goo.gl/EmCoJERjHkSaPvKBA",
                bg: "place-1.jpg"
            },
            {
                important: false,
                name: {
                    en: "Jameson Golf Links",
                    es: "Jameson Golf Links"
                },
                description: {
                    en: "A scenic coastal golf course designed by Bernhard Langer and Stan Eby, located on the historic grounds of the former Jameson family estate.",
                    es: "Un panorámico campo de golf costero diseñado por Bernhard Langer y Stan Eby, ubicado en los terrenos históricos de la antigua finca de la familia Jameson."
                },
                mapsLink: "https://maps.app.goo.gl/sd87ucEBJGGGeenZ9",
                bg: "place-2.jpg"
            }
        ],
        placesToEat: [],
        bg: "bg-portmarnock.jpg",
        audioName: {
            en: "180 Years of Rail",
            es: "180 años de ferrocarril",
        },
        county: "Co. Dublin"
    },
    {
        stationName: "Clongriffin",
        stationID: 10,
        latitude: 53.40247125617857,
        longitude: -6.148951907971963,
        travelTimeMinutes: 2,
        mapsLink: "https://maps.app.goo.gl/FBjZHEem4wAHSzLx5",
        info: {
            en: "Opened on 19 April 2010 as part of the Dublin North Periphery Development Plan, Clongriffin is incorporated into Iarnród Éireann’s future transport plans as a junction for a proposed direct rail link to Dublin Airport.",
            es: "Inaugurada el 19 de abril de 2010 como parte del Plan de Desarrollo de la Periferia Norte de Dublín, Clongriffin está integrada en los planes futuros de Iarnród Éireann como enlace para una propuesta conexión ferroviaria directa con el aeropuerto de Dublín."
        },
        placesToVisit: [
            {
                important: false,
                name: {
                    en: "Father Collins Park",
                    es: "Parque Father Collins"
                },
                description: {
                    en: "Ireland's first fully sustainable public park, featuring wetlands, native plants and renewable energy systems. A peaceful green space for walking, cycling and outdoor activities.",
                    es: "El primer parque público totalmente sostenible de Irlanda, con humedales, plantas autóctonas y sistemas de energía renovable. Un tranquilo espacio verde para caminar, andar en bicicleta y realizar actividades al aire libre."
                },
                mapsLink: "https://maps.app.goo.gl/W8oNgnuU7kJR7Bw9A",
                bg: "place-1.jpg"
            }
        ],
        placesToEat: [],
        bg: "bg-clongriffin.jpg",
        audioName: {
            en: "Modern DART Link",
            es: "Enlace a DART moderno",
        },
        county: "Co. Dublin"
    },
    {
        stationName: "Howth",
        stationID: 9,
        latitude: 53.38911367928452,
        longitude: -6.074409523157282,
        travelTimeMinutes: 0,
        mapsLink: "https://maps.app.goo.gl/gpowo3oM9Npy68iJA",
        info: {
            en: "Established on 30 May 1847 as the terminus of the Peninsula Branch Line. It is a terminus station with two platforms that retains the period architecture of the Dublin and Drogheda Railway. The main station building houses shops and restaurants integrated into the listed structure",
            es: "Establecida el 30 de mayo de 1847 como terminal del ramal de la península. Es una estación terminal de dos andenes que conserva la arquitectura de época de la Dublin and Drogheda Railway. Su edificio principal alberga tiendas y restaurantes integrados en su estructura protegida."
        },
        placesToVisit: [
            {
                important: true,
                name: {
                    en: "Howth Historic Harbour",
                    es: "Puerto Histórico de Howth"
                },
                mapsLink: "https://maps.app.goo.gl/Mx2bQmH3MGTH7MCq7",
                description: {
                    en: "Howth Harbour has been the heart of the village since the early 19th century. Originally developed as a harbour for fishing and passenger vessels, it is now one of Ireland's busiest fishing ports. Today, visitors can enjoy colourful fishing boats, fresh seafood restaurants, coastal walks and beautiful views across Dublin Bay.",
                    es: "El puerto de Howth ha sido el corazón de la localidad desde principios del siglo XIX. Desarrollado originalmente para la pesca y barcos de pasajeros, es uno de los puertos pesqueros más activos de Irlanda. Los visitantes disfrutan de coloridos barcos, marisquerías frescas, paseos costeros y vistas panorámicas de la bahía de Dublín."
                },
                doYouKnow: {
                    en: "Ireland's Eye, the small island visible from Howth Harbour, is an important sanctuary for seabirds such as puffins, guillemots and cormorants.",
                    es: "Ireland's Eye, la pequeña isla visible desde el puerto de Howth, es un importante santuario para aves marinas como frailecillos, araos y cormoranes."
                },
                distance: "100 m",
                walkingTime: "1 min",
                isFree: true,
                photoSpots: [
                    {
                        name: {
                            en: "East Pier & Lighthouse",
                            es: "Muelle Este y Faro"
                        },
                        description: {
                            en: "Walk along the East Pier to capture panoramic views of the harbour, colourful fishing boats and the lighthouse. On clear days, you may also spot Ireland's Eye and even grey seals in the water.",
                            es: "Camina por el muelle este para capturar vistas panorámicas del puerto, las coloridas embarcaciones y el faro. En días despejados podrás ver Ireland's Eye e incluso focas grises en el agua."
                        },
                        photoSpot: "spot-1.jpg"
                    }
                ],
                bg: "place-1.jpg"
            },
            {
                important: true,
                name: {
                    en: "Howth Cliff Walk",
                    es: "Sendero de los Acantilados de Howth"
                },
                mapsLink: "https://maps.app.goo.gl/dZTRwTjJYJ8ASwe49",
                description: {
                    en: "The Howth Cliff Walk is one of Dublin's most spectacular coastal trails. Starting near Howth Harbour, the route follows dramatic sea cliffs with breathtaking views of Ireland's Eye, Lambay Island, Dublin Bay and the iconic Baily Lighthouse. The most popular loop is approximately 7.8 km and takes around two hours to complete.",
                    es: "El Howth Cliff Walk es uno de los senderos costeros más espectaculares de Dublín. Comenzando cerca del puerto, bordea imponentes acantilados con vistas asombrosas a Ireland's Eye, Lambay Island, la bahía de Dublín y el emblemático faro de Baily. La ruta circular clásica es de unos 7,8 km y se completa en unas dos horas."
                },
                distance: "750 m",
                walkingTime: "10 min",
                isFree: true,
                photoSpots: [
                    {
                        name: {
                            en: "Baily Lighthouse Viewpoint",
                            es: "Mirador del Faro de Baily"
                        },
                        description: {
                            en: "Capture panoramic views of the Baily Lighthouse, Ireland's Eye and the dramatic cliffs. This is the most iconic viewpoint along the trail.",
                            es: "Captura panorámicas del faro de Baily, Ireland's Eye y los espectaculares acantilados. Es el punto más representativo del sendero."
                        },
                        photoSpot: "spot-2.jpg"
                    }
                ],
                bg: "place-2.jpg"
            },
            {
                important: true,
                name: {
                    en: "Irish National Transport Museum",
                    es: "Museo Nacional del Transporte de Irlanda"
                },
                mapsLink: "https://maps.app.goo.gl/rr7qut5cg9PoXnWS8",
                description: {
                    en: "Located within the historic Howth Castle Demesne, the National Transport Museum of Ireland showcases one of the country's finest collections of vintage transport. The museum features restored trams, buses, fire engines and commercial vehicles, preserving the history of Irish public transport from the late 19th century onwards.",
                    es: "Ubicado dentro del histórico dominio del Castillo de Howth, exhibe una de las colecciones de vehículos clásicos más destacadas del país: tranvías restaurados, autobuses, camiones de bomberos y vehículos comerciales que preservan la historia del transporte público irlandés desde finales del siglo XIX."
                },
                doYouKnow: {
                    en: "The museum began with an effort in 1949 to save just three Dublin trams. Today, its collection has grown to more than 100 historic vehicles.",
                    es: "El museo nació del esfuerzo en 1949 por salvar solo tres tranvías de Dublín; hoy alberga más de 100 vehículos históricos."
                },
                distance: "750 m",
                walkingTime: "10 min",
                isFree: false,
                ticketLink: "https://www.nationaltransportmuseum.ie/",
                photoSpots: [
                    {
                        name: {
                            en: "Vintage Dublin Trams",
                            es: "Tranvías históricos de Dublín"
                        },
                        description: {
                            en: "The beautifully restored Dublin trams are the museum's highlight and provide one of the best photo opportunities for transport enthusiasts.",
                            es: "Los tranvías minuciosamente restaurados son la joya del museo y brindan una oportunidad fotográfica ideal para los aficionados al transporte."
                        },
                        photoSpot: "spot-3.jpg"
                    }
                ],
                bg: "place-3.jpg"
            }
        ],
        placesToEat: [
            {
                important: false,
                name: "Beshoff Bros Howth",
                description: {
                    en: "Grab a takeaway of their famous fish and chips and enjoy it on the benches overlooking Howth Harbour.",
                    es: "Pide su famoso 'fish and chips' para llevar y disfrútalo en los bancos con vistas al puerto de Howth."
                },
                mapsLink: "https://maps.app.goo.gl/ZkiFTtxy7PQAKJAa7",
                bg: "eat-1.jpg"
            },
            {
                important: false,
                name: "O'Connell's Howth",
                description: {
                    en: "A traditional Irish gastropub offering classic dishes, local beers and a warm atmosphere just steps from the harbour.",
                    es: "Un gastropub tradicional irlandés que ofrece platos clásicos, cervezas locales y un ambiente acogedor a pocos pasos del puerto."
                },
                mapsLink: "https://maps.app.goo.gl/bZpu5Y1VJqbzQo2x7",
                bg: "eat-2.jpg"
            },
            {
                important: false,
                name: "Octopussy's Seafood Tapas",
                description: {
                    en: "A local favourite serving fresh seafood and Mediterranean-style tapas, perfect for sharing after a day by the sea.",
                    es: "Un favorito local de mariscos frescos y tapas de estilo mediterráneo, ideal para compartir tras un día frente al mar."
                },
                mapsLink: "https://maps.app.goo.gl/vtpqVGsSfxBdtLh89",
                bg: "eat-3.jpg"
            }
        ],
        bg: "bg-howth.jpg",
        audioName: {
            en: "Harbour, Trams & Seafood",
            es: "El puerto, los tranvías y el marisco",
        },
        county: "Co. Dublin"
    },
    {
        stationName: "Sutton",
        stationID: 8,
        latitude: 53.392046076551004,
        longitude: -6.115963691825027,
        travelTimeMinutes: 3,
        mapsLink: "https://maps.app.goo.gl/bEHg3VGABacbxhUn9",
        info: {
            en: "Opened on 30 July 1846 under its original name of Baldoyle and Sutton, it was the only intermediate station built on the original Howth branch line. Sutton was of enormous historical significance as the base of operations for the Hill of Howth Tramway, an electric tourist service that operated between 7 June 1901 and 31 May 1959.",
            es: "Inaugurada el 30 de julio de 1846 bajo el nombre de Baldoyle and Sutton, fue la única estación intermedia del ramal original de Howth. Sutton tuvo gran trascendencia histórica como base del tranvía turístico de Hill of Howth entre 1901 y 1959."
        },
        placesToVisit: [
            {
                important: false,
                name: {
                    en: "Burrow Beach",
                    es: "Playa de Burrow"
                },
                description: {
                    en: "A peaceful sandy beach with beautiful views of Ireland's Eye, Lambay Island and Howth. A great place for a relaxing walk by the sea",
                    es: "Una tranquila playa de arena con vistas a Ireland's Eye, Lambay Island y Howth. Excelente lugar para un paseo relajante junto al mar."
                },
                mapsLink: "https://maps.app.goo.gl/Ro2pTKSJzKPFUy8v9",
                bg: "place-1.jpg"
            },
            {
                important: false,
                name: {
                    en: "St Fintan's Cemetery",
                    es: "Cementerio de San Fintán"
                },
                description: {
                    en: "A historic cemetery with the ruins of St Fintan's Church, dating back to medieval times. It is also the resting place of several important Irish figures.",
                    es: "Cementerio histórico con las ruinas de la iglesia medieval de San Fintán y lugar de descanso de importantes figuras nacionales irlandesas."
                },
                mapsLink: "https://maps.app.goo.gl/U943XfRoNhToMKio8",
                bg: "place-2.jpg"
            }
        ],
        placesToEat: [],
        bg: "bg-sutton.jpg",
        audioName: {
            en: "The Tram Heritage",
            es: "El patrimonio del tranvía",
        },
        county: "Co. Dublin"
    },
    {
        stationName: "Bayside",
        stationID: 7,
        latitude: 53.39155289919368,
        longitude: -6.136815455255596,
        travelTimeMinutes: 2,
        mapsLink: "https://maps.app.goo.gl/GNrnNB8JSY27CtSAA",
        info: {
            en: "Officially opened on 11 June 1973, Bayside was designed as a stop to serve the urban development that was planned and built as an integrated project on the former agricultural land of Kilbarrack from 1967 onwards.",
            es: "Inaugurada oficialmente el 11 de junio de 1973, Bayside fue diseñada para dar servicio a la urbanización residencial planificada y construida sobre antiguos terrenos agrícolas de Kilbarrack a partir de 1967."
        },
        placesToVisit: [
            {
                important: false,
                name: {
                    en: "Bayside Promenade",
                    es: "Paseo de Bayside"
                },
                description: {
                    en: "A peaceful coastal path for walking and cycling, with beautiful views towards Howth Head and Ireland's Eye.",
                    es: "Un sendero costero para caminar y andar en bicicleta, con vistas despejadas hacia el cabo de Howth e Ireland's Eye."
                },
                mapsLink: "https://maps.app.goo.gl/e5RdxTkGEpwhVxH7A",
                bg: "place-1.jpg"
            }
        ],
        placesToEat: [],
        bg: "bg-bayside.jpg",
        audioName: {
            en: "Northside Expansion",
            es: "Ampliación de la zona norte",
        },
        county: "Co. Dublin"
    },
    {
        stationName: "Howth Junction & Donaghmede",
        stationID: 6,
        latitude: 53.391599613159684,
        longitude: -6.155293908266885,
        travelTimeMinutes: 3,
        mapsLink: "https://maps.app.goo.gl/pNrCentushzN3WpdA",
        info: {
            en: "Opened on 1 October 1848 by the Dublin and Drogheda Railway under its original name of Howth Junction, this station serves as a key transport hub. Designed to facilitate the transfer of passengers between the Belfast Line express trains and the Howth shuttle services, its name was subsequently changed to reflect the suburban district of Donaghmede.",
            es: "Inaugurada el 1 de octubre de 1848 por la Dublin and Drogheda Railway como Howth Junction, actúa como un nodo de transporte clave. Se diseñó para trasbordar pasajeros entre los trenes expresos a Belfast y los servicios a Howth; más tarde se añadió Donaghmede a su nombre."
        },
        placesToVisit: [],
        placesToEat: [],
        bg: "bg-howth junction & donaghmede.jpg",
        audioName: {
            en: "The Route Divides",
            es: "La ruta se bifurca",
        },
        county: "Co. Dublin"
    },
    {
        stationName: "Kilbarrack",
        stationID: 5,
        latitude: 53.38752719316589,
        longitude: -6.161039621899653,
        travelTimeMinutes: 2,
        mapsLink: "https://maps.app.goo.gl/gWSBFWDC7qsSBoFC7",
        info: {
            en: "Opened on 1 June 1969 by the state-owned company CIÉ as a basic halt, its original purpose was to serve the residential estates and social housing cooperatives that were springing up in the north of the city. Kilbarrack has strong links to the Irish cultural imagination: the area adjacent to the tracks served as the location for the film adaptation of Roddy Doyle’s novel, The Snapper (1993).",
            es: "Inaugurada el 1 de junio de 1969 por la empresa estatal CIÉ como un apeadero, su propósito original fue dar servicio a las urbanizaciones y cooperativas de vivienda social del norte de la ciudad. El área adyacente a las vías sirvió como escenario para la adaptación cinematográfica de la novela de Roddy Doyle, The Snapper (1993)."
        },
        placesToVisit: [
            {
                important: false,
                name: {
                    en: "Chapel of Mone",
                    es: "Capilla de Mone"
                },
                description: {
                    en: "The ruins of a medieval church dating from the 12th or early 13th century, built on a site traditionally linked to Saint Berach. Also known as Kilbarrack Church, it has a long connection with Dublin Bay's maritime history.",
                    es: "Ruinas de una iglesia medieval de los siglos XII-XIII, vinculada tradicionalmente a San Berach. Conocida también como iglesia de Kilbarrack, tuvo un papel relevante en la historia marítima de la bahía de Dublín como iglesia de marineros."
                },
                mapsLink: "https://maps.app.goo.gl/YBGREjCoj5VYuBrj6",
                bg: "place-1.jpg"
            }
        ],
        placesToEat: [],
        bg: "bg-kilbarrack.jpg",
        audioName: {
            en: "1960s Suburban Stop",
            es: "Parada suburbana de los años 60",
        },
        county: "Co. Dublin"
    },
    {
        stationName: "Raheny",
        stationID: 4,
        latitude: 53.38159133404296,
        longitude: -6.176357251057298,
        travelTimeMinutes: 3,
        mapsLink: "https://maps.app.goo.gl/Kp6qWzwGhpeX8hgB7",
        info: {
            en: "Opened to passenger traffic on 25 May 1844 under its original name of Ratheny, it was the first station to be built on the northern section outside the capital’s city centre. The original 1844 masonry building with a slate roof, situated next to the north platform, is listed as a protected historic monument, having been replaced for operational purposes by the modern ticket office on Station Road, built in 1983.",
            es: "Abierta al tráfico de pasajeros el 25 de mayo de 1844 como Ratheny, fue la primera estación construida en el tramo norte fuera del centro de la capital. El edificio original de mampostería y pizarra de 1844, ubicado junto al andén norte, es monumento protegido."
        },
        placesToVisit: [
            {
                important: false,
                name: {
                    en: "St Anne’s Park",
                    es: "Parque de St Anne"
                },
                description: {
                    en: "Once part of the historic estate of the Guinness family, this large park is known for its beautiful gardens, woodland walks and historic features. The stone shelter over St Anne’s Well can still be seen today.",
                    es: "Antigua finca histórica de la familia Guinness, este gran parque destaca por sus jardines, paseos boscosos y elementos patrimoniales como el templete de piedra sobre el pozo sagrado de Santa Ana."
                },
                mapsLink: "https://maps.app.goo.gl/ujLba26WDz5Ktr7X9",
                bg: "place-1.jpg"
            },
            {
                important: false,
                name: {
                    en: "St Assam’s Church Ruins",
                    es: "Ruinas de la Iglesia de St Assam"
                },
                description: {
                    en: "Historic church ruins in the heart of Raheny, connected to the area's early Christian past and offering a glimpse into the village's religious history.",
                    es: "Ruinas eclesiásticas en el centro de Raheny, ligadas a los primeros siglos cristianos y a la historia religiosa local."
                },
                isFree: true,
                mapsLink: "https://maps.app.goo.gl/U1xbyAyKwFqoviwJA",
                bg: "place-2.jpg"
            }
        ],
        placesToEat: [],
        bg: "bg-raheny.jpg",
        audioName: {
            en: "Original 1844 Station",
            es: "Estación original de 1844",
        },
        county: "Co. Dublin"
    },
    {
        stationName: "Harmonstown",
        stationID: 3,
        latitude: 53.378355940709476,
        longitude: -6.192404448107464,
        travelTimeMinutes: 2,
        mapsLink: "https://maps.app.goo.gl/4qh7m14DTa3S8MsE7",
        info: {
            en: "Opened on 27 January 1957 by the Great Northern Railway (Ireland) company, this stop was designed as a halt to serve the developing areas of Artane and northern Raheny. It is of notable interest from a construction history perspective: unlike earlier wooden halt stations, its platforms and shelters were built entirely of reinforced concrete, reflecting the materials used in the post-war period.",
            es: "Inaugurada el 27 de enero de 1957 por la Great Northern Railway (Ireland), se construyó como apeadero para dar servicio a las áreas residenciales de Artane y el norte de Raheny. Sus andenes y marquesinas se edificaron en hormigón armado, un rasgo característico de la posguerra."
        },
        placesToVisit: [
            {
                important: false,
                name: {
                    en: "St Anne’s Park",
                    es: "Parque de St Anne"
                },
                description: {
                    en: "Once part of the historic estate of the Guinness family, this large park is known for its beautiful gardens, woodland walks and historic features. The stone shelter over St Anne’s Well can still be seen today.",
                    es: "Antigua finca histórica de la familia Guinness, este gran parque destaca por sus jardines, paseos boscosos y elementos patrimoniales como el templete de piedra sobre el pozo sagrado de Santa Ana."
                },
                mapsLink: "https://maps.app.goo.gl/c9hHKJ2VcuBaoZ9Y9",
                bg: "place-1.jpg"
            }
        ],
        placesToEat: [],
        bg: "bg-harmonstown.jpg",
        audioName: {
            en: "Modern Concrete Era",
            es: "La era del hormigón moderno",
        },
        county: "Co. Dublin"
    },
    {
        stationName: "Killester",
        stationID: 2,
        latitude: 53.3730306961074,
        longitude: -6.204276541398725,
        travelTimeMinutes: 2,
        mapsLink: "https://maps.app.goo.gl/mSACrqbPj5a78bC59",
        info: {
            en: "Originally established on 1 October 1845 by the Dublin and Drogheda Railway, this station was closed on 1 November 1847 due to the drastic fall in passenger numbers caused by the Great Famine. It remained derelict for over 75 years until the Great Northern Railway rebuilt and reopened it on 3 December 1923 at a site situated some two hundred metres north of the original one. This revival was linked to the completion of Killester Garden Village, the largest housing project on the island of Ireland designed specifically to accommodate Irish veterans returning from the First World War.",
            es: "Establecida el 1 de octubre de 1845, cerró en 1847 por la Gran Hambruna y permaneció en desuso más de 75 años hasta su reapertura en 1923 por la Great Northern Railway. Su reconstrucción estuvo directamente ligada al proyecto Killester Garden Village, la mayor iniciativa de vivienda social para veteranos irlandeses de la Primera Guerra Mundial."
        },
        placesToVisit: [
            {
                important: false,
                name: {
                    en: "Killester Garden Village",
                    es: "Killester Garden Village"
                },
                description: {
                    en: "A historic neighbourhood built in the 1920s to provide homes for Irish First World War veterans and their families. Designed as a garden village, the area combines traditional houses, large gardens and green spaces. Look out for the historic Legion Hall in Abbeyfield, built in 1932 as an important meeting place for the local community.",
                    es: "Barrio histórico construido en los años 20 para albergar a los veteranos irlandeses de la Primera Guerra Mundial y sus familias bajo el concepto de ciudad jardín. Destaca el Legion Hall en Abbeyfield, construido en 1932 como salón comunitario."
                },
                mapsLink: "https://maps.app.goo.gl/HE8AULiSmF4zaaFq5",
                bg: "place-1.jpg"
            }
        ],
        placesToEat: [],
        bg: "bg-killester.jpg",
        audioName: {
            en: "The 1923 Return",
            es: "El regreso de 1923",
        },
        county: "Co. Dublin"
    },
    {
        stationName: "Clontarf Road",
        stationID: 1,
        latitude: 53.36308633425755,
        longitude: -6.227074088558254,
        travelTimeMinutes: 3,
        mapsLink: "https://maps.app.goo.gl/EbwzPPdEgCNqnuEv7",
        info: {
            en: "Opened for regular service on 1 September 1997, this station is situated on the geographical boundary of the residential districts of Clontarf, Fairview, Marino and East Wall.",
            es: "Inaugurada para servicio regular el 1 de septiembre de 1997, se encuentra en el límite geográfico de los distritos residenciales de Clontarf, Fairview, Marino y East Wall."
        },
        placesToVisit: [
            {
                important: false,
                name: {
                    en: "Clontarf Castle",
                    es: "Castillo de Clontarf"
                },
                description: {
                    en: "A historic castle with roots dating back to the 12th century, rebuilt in the 19th century and now operating as a hotel. Visitors can explore its historic interiors, enjoy its restaurants and bars, or ask at reception for the Art Trail map. No general admission ticket is required",
                    es: "Castillo histórico con orígenes en el siglo XII, reconstruido en el siglo XIX y habilitado hoy como hotel. Se pueden recorrer sus salones históricos, acudir a sus restaurantes o solicitar en recepción el mapa de su ruta artística sin pagar entrada general."
                },
                isFree: true,
                mapsLink: "https://maps.app.goo.gl/iS8R7F3oFZYUseap7",
                bg: "place-1.jpg"
            },
            {
                important: false,
                name: {
                    en: "Fairview Park",
                    es: "Parque Fairview"
                },
                description: {
                    en: "A large urban park near the station, created on land reclaimed from the sea in the early 20th century. Today, it offers open green spaces, walking paths and sports facilities.",
                    es: "Gran parque urbano creado sobre terrenos ganados al mar a principios del siglo XX. Ofrece zonas verdes abiertas, senderos peatonales e instalaciones deportivas."
                },
                isFree: true,
                mapsLink: "https://maps.app.goo.gl/8qZqYxh7NzuoAMbf6",
                bg: "place-2.jpg"
            }
        ],
        placesToEat: [],
        bg: "bg-clontarf road.jpg",
        audioName: {
            en: "Rails Across Decades",
            es: "Rails a lo largo de las décadas",
        },
        county: "Co. Dublin"
    },
    {
        stationName: "Dublin Connolly",
        stationID: 0,
        latitude: 53.35250012649058,
        longitude: -6.247950804149192,
        travelTimeMinutes: 6,
        mapsLink: "https://maps.app.goo.gl/2YMDTgpPM71JjiZH6",
        info: {
            en: "Opened on 29 November 1844 by the Dublin and Drogheda Railway Company under the original name of Dublin Station, the complex was renamed Amiens Street Station in 1854 due to its location on that street, and was finally given the name Stáisiún Uí Chonghaile (Connolly) in 1966. Designed with an ornate façade featuring an Italianate-style tower at its centre, it served as the headquarters of the Great Northern Railway (Ireland).",
            es: "Inaugurada el 29 de noviembre de 1844 por la Dublin and Drogheda Railway como Dublin Station, pasó a llamarse Amiens Street Station en 1854 y finalmente Connolly en 1966. Su fachada ornamental destaca por una torre central de estilo italianizante y funcionó como sede de la Great Northern Railway."
        },
        placesToVisit: [
            {
                important: true,
                name: {
                    en: "The Irish Emigration Museum",
                    es: "EPIC: Museo de la Emigración Irlandesa"
                },
                mapsLink: "https://maps.app.goo.gl/2F1gLRc4yD3Tajw18",
                description: {
                    en: "An interactive museum that tells the story of Irish emigration and the impact Irish people have had around the world. Explore 20 interactive galleries covering music, science, sport, culture and history through digital displays and personal stories.",
                    es: "Museo interactivo que relata la historia de la emigración irlandesa y su huella en el mundo a través de 20 galerías interactivas con experiencias digitales sobre música, ciencia, deporte, cultura e historia."
                },
                distance: "350 m",
                walkingTime: "5 min",
                isFree: false,
                ticketLink: "https://epicchq.com/visit/tickets-and-tours/",
                photoSpots: [
                    {
                        name: {
                            en: "Interactive Galleries",
                            es: "Galerías Interactivas"
                        },
                        description: {
                            en: "Explore the colourful digital galleries and interactive displays, with several creative spaces perfect for photos.",
                            es: "Explora las coloridas galerías digitales y pantallas interactivas, con múltiples espacios creativos ideales para tomar fotografías."
                        },
                        photoSpot: "spot-1.jpg"
                    }
                ],
                bg: "place-1.jpg"
            },
            {
                important: false,
                name: {
                    en: "The CHQ Building",
                    es: "Edificio CHQ"
                },
                mapsLink: "https://maps.app.goo.gl/KnJTCKGqsgiR96LV8",
                description: {
                    en: "Built around 1820, this historic warehouse was originally used to store valuable goods such as tobacco, tea and spirits. Its impressive cast-iron structure was designed to reduce the risk of fire and is an important example of Dublin’s industrial heritage.",
                    es: "Construido hacia 1820, este almacén histórico se usó para resguardar tabaco, té y licores. Su estructura de hierro fundido fue pionera contra incendios y es un referente del patrimonio industrial de la ciudad."
                },
                distance: "400 m",
                walkingTime: "5 min",
                isFree: true,
                photoSpots: [
                    {
                        name: {
                            en: "CHQ Dublin",
                            es: "Estructura de hierro de CHQ"
                        },
                        description: {
                            en: "Capture the historic cast-iron structure inside CHQ, where 19th-century industrial architecture meets modern Dublin.",
                            es: "Captura la histórica estructura de hierro fundido dentro de CHQ, donde la arquitectura industrial del siglo XIX se fusiona con el Dublín moderno."
                        },
                        photoSpot: "spot-2.jpg"
                    }
                ],
                bg: "place-2.jpg"
            }
        ],
        placesToEat: [
            {
                important: false,
                name: "The Brew Dock",
                description: {
                    en: "A lively pub just beside Connolly Station, offering craft beers and classic pub food. A good place to relax and enjoy the atmosphere of a traditional Dublin pub.",
                    es: "Un animado pub junto a la estación Connolly que ofrece cervezas artesanales y comida clásica de pub en un entorno tradicional dublinés."
                },
                mapsLink: "https://maps.app.goo.gl/J8nnsm4p6eup8HUL6",
                bg: "eat-1.jpg"
            },
            {
                important: false,
                name: "Urban Brewing",
                description: {
                    en: "Located inside the historic CHQ Building, this restaurant and brewery offers lunch, dinner and weekend brunch, with a wide selection of craft beers.",
                    es: "Ubicado dentro del histórico edificio CHQ, este restaurante y microcervecería ofrece almuerzos, cenas, brunch de fin de semana y una amplia selección de cervezas artesanales."
                },
                mapsLink: "https://maps.app.goo.gl/UvoL7uoa1GvkJx9p9",
                bg: "eat-2.jpg"
            },
            {
                important: false,
                name: "Roasted Bean Cafe",
                description: {
                    en: "A cosy local café near Connolly Station, perfect for breakfast, coffee or a quick bite before exploring the city.",
                    es: "Una acogedora cafetería cerca de la estación Connolly, ideal para desayunar, tomar café o comer algo rápido antes de recorrer la ciudad."
                },
                mapsLink: "https://maps.app.goo.gl/u9ZBDWxyNsUcEBux8",
                bg: "eat-3.jpg"
            }
        ],
        bg: "bg-dublin connolly.jpg",
        audioName: {
            en: "Historic Gateway to Dublin",
            es: "Puerta histórica de Dublín",
        },
        county: "Co. Dublin"
    },
    {
        stationName: "Tara Street",
        stationID: -1,
        latitude: 53.347199737673265,
        longitude: -6.254369443169844,
        travelTimeMinutes: 3,
        mapsLink: "https://maps.app.goo.gl/68hG124q8wCWxQaL6",
        info: {
            en: "Opened on 1 May 1891 by the City of Dublin Junction Railway Company, Tara Street is a purely urban through station built on viaducts. It was constructed to connect the southern lines with the Amiens Street terminus (now Connolly) to ensure the swift flow of the transatlantic postal service. The site is currently the subject of a redevelopment plan that envisages integrating the station into a 22-storey, 88-metre-high office and hotel tower. A direct connection to the future underground route of the MetroLink network is also planned.",
            es: "Inaugurada el 1 de mayo de 1891, es una estación pasante elevada en viaductos que se construyó para unir las líneas del sur con Connolly y agilizar el correo postal transatlántico. Está proyectada su integración en una torre de 22 plantas y la conexión con el futuro trazado subterráneo de MetroLink."
        },
        placesToVisit: [
            {
                important: true,
                name: {
                    en: "The Custom House",
                    es: "The Custom House"
                },
                mapsLink: "https://maps.app.goo.gl/PdbA9JBD2V1t5FpW6",
                description: {
                    en: "One of Dublin's most impressive neoclassical buildings, designed by James Gandon and completed in 1791. It was badly damaged by fire during the War of Independence in 1921 and was later restored.",
                    es: "Una de las obras maestras del neoclasicismo en Dublín, diseñada por James Gandon y terminada en 1791. Sufrió graves daños por incendio durante la Guerra de Independencia en 1921 y fue meticulosamente restaurada."
                },
                distance: "400 m",
                walkingTime: "6 min",
                isFree: false,
                ticketLink: "https://heritageireland.ie/visit/places-to-visit/custom-house-visitor-centre/",
                photoSpots: [
                    {
                        name: {
                            en: "Across the River Liffey",
                            es: "Perspectiva sur del río Liffey"
                        },
                        description: {
                            en: "Cross to the south side of the River Liffey for a beautiful view of the Custom House, its dome and neoclassical facade.",
                            es: "Cruza a la orilla sur del río Liffey para obtener una postal completa de la fachada neoclásica y la cúpula de Custom House."
                        },
                        photoSpot: "spot-2.jpg"
                    }
                ],
                bg: "place-1.jpg"
            },
            {
                important: false,
                name: {
                    en: "Loopline Bridge",
                    es: "Puente Loopline"
                },
                mapsLink: "https://maps.app.goo.gl/amDJb5ZF44kz5CDh6",
                description: {
                    en: "Designed by the engineer John Chaloner Smith for the Dublin, Wicklow and Wexford Railway, this metal bridge with crossed truss girders spanning the River Liffey sparked huge public controversy from the moment it was proposed in the 1880s, as it permanently obstructed the view of the neoclassical masterpiece that is the Custom House.",
                    es: "Diseñado por John Chaloner Smith para cruzar el río Liffey, este puente metálico de celosía desató una enorme controversia en la década de 1880 al bloquear permanentemente la perspectiva del edificio neoclásico de Custom House."
                },
                distance: "650 m",
                walkingTime: "9 min",
                isFree: true,
                photoSpots: [
                    {
                        name: {
                            en: "River Liffey View",
                            es: "Vista del río Liffey"
                        },
                        description: {
                            en: "Capture the Loopline Bridge crossing the River Liffey, with the historic Custom House and its dome in the background.",
                            es: "Captura el puente Loopline cruzando el río Liffey, con la cúpula de la histórica Custom House al fondo."
                        },
                        photoSpot: "spot-1.jpg"
                    }
                ],
                bg: "place-2.jpg"
            },
        ],
        placesToEat: [
            {
                important: false,
                name: "Shoe Lane Coffee",
                description: {
                    en: "A popular Dublin speciality coffee shop near Tara Street Station, perfect for coffee, fresh pastries or a quick break while exploring the city.",
                    es: "Destacada cafetería de especialidad cerca de Tara Street, ideal para tomar café de calidad y repostería artesanal."
                },
                mapsLink: "https://maps.app.goo.gl/u7gGpedMn2kdfxX26",
                bg: "eat-1.jpg"
            },
            {
                important: false,
                name: "PÓG Tara Street",
                description: {
                    en: "A popular brunch spot beside Tara Street Station, known for pancakes, breakfast dishes and healthy options. A great choice for breakfast or brunch in the city centre.",
                    es: "Muy concurrido para brunch al lado de la estación, famoso por sus tortitas, tazones saludables y desayunos en el centro."
                },
                mapsLink: "https://maps.app.goo.gl/b8S15wJ8V4GSfXoj7",
                bg: "eat-2.jpg"
            },
            {
                important: false,
                name: "The Vintage Kitchen",
                description: {
                    en: "A small and cosy restaurant near Tara Street Station, serving modern Irish food made with local ingredients. A great choice for experiencing contemporary Irish cuisine.",
                    es: "Restaurante íntimo que sirve cocina irlandesa contemporánea con productos de temporada locales."
                },
                mapsLink: "https://maps.app.goo.gl/27RJcHXST6XrG2Bq8",
                bg: "eat-3.jpg"
            }
        ],
        bg: "bg-tara street.jpg",
        audioName: {
            en: "Viaducts & Loopline Bridge",
            es: "Viaductos y puente de la línea circular",
        },
        county: "Co. Dublin"
    },
    {
        stationName: "Dublin Pearse",
        stationID: -2,
        latitude: 53.343354307380075,
        longitude: -6.248352226075376,
        travelTimeMinutes: 2,
        mapsLink: "https://maps.app.goo.gl/uqMQj4W2Fz8eyTwu7",
        info: {
            en: "Formally known as Westland Row Station from its opening on 17 December 1834 until it was renamed in 1966, it is the oldest working terminus station on the island. It was designed by the railway engineer Charles Blacker Vignoles. To navigate the dense urban fabric of the southern part of the city during the Georgian era, the track layout was designed to run elevated above the first floor of the passenger building.",
            es: "Originalmente llamada Westland Row desde 1834 hasta 1966, es la estación terminal en servicio más antigua de la isla. Proyectada por Charles Blacker Vignoles, cuenta con una disposición de vías elevada sobre el primer piso para salvar la trama urbana georgiana."
        },
        placesToVisit: [
            {
                important: true,
                name: {
                    en: "Trinity College Dublin",
                    es: "Trinity College Dublín"
                },
                mapsLink: "https://maps.app.goo.gl/Zn7QtHU1KqV3NUb88",
                description: {
                    en: "Founded in 1592, Trinity College Dublin is Ireland's oldest university and one of the city's most historic landmarks. Its campus is home to the famous Book of Kells and the Old Library, including the impressive Long Room.",
                    es: "Fundada en 1592, es la universidad más antigua de Irlanda y uno de los mayores emblemas de la ciudad. Su campus alberga el célebre Libro de Kells y la Antigua Biblioteca con la imponente sala Long Room."
                },
                doYouKnow: {
                    en: "Famous writers including Oscar Wilde and Samuel Beckett studied at Trinity College Dublin.",
                    es: "Reconocidos escritores como Oscar Wilde y Samuel Beckett estudiaron en las aulas del Trinity College."
                },
                distance: "850 m",
                walkingTime: "12 min",
                isFree: false,
                ticketLink: "https://bookofkells-tickets.visittrinity.ie/ticketbooth/shows/1173651480/events/428754483",
                photoSpots: [
                    {
                        name: {
                            en: "The Campanile & Front Square",
                            es: "El Campanario y la Plaza Front Square"
                        },
                        description: {
                            en: "Capture Trinity's iconic Campanile from Front Square, surrounded by the university's historic buildings.",
                            es: "Fotografía el icónico campanario de Trinity desde Front Square, enmarcado por los edificios históricos universitarios."
                        },
                        photoSpot: "spot-1.jpg"
                    }
                ],
                bg: "place-1.jpg"
            },
            {
                important: true,
                name: {
                    en: "National Gallery of Ireland",
                    es: "Galería Nacional de Irlanda"
                },
                mapsLink: "https://maps.app.goo.gl/3aSHq8cbsXqMPNVW8",
                description: {
                    en: "Opened in 1864, the National Gallery of Ireland is home to an important collection of Irish and European art. Visitors can discover works by artists such as Caravaggio, Vermeer, Monet and Jack B. Yeats.",
                    es: "Abierta en 1864, resguarda la colección más valiosa de arte irlandés y europeo del país, con obras maestras de Caravaggio, Vermeer, Monet y Jack B. Yeats."
                },
                doYouKnow: {
                    en: "Caravaggio's famous painting The Taking of Christ was discovered in a Jesuit residence in Dublin after being considered lost for centuries.",
                    es: "El famoso cuadro de Caravaggio 'El prendimiento de Cristo' fue redescubierto en una residencia jesuita de Dublín tras considerarse desaparecido durante siglos."
                },
                isFree: true,
                ticketLink: "https://www.nationalgallery.ie/visit-us/opening-hours",
                walkingTime: "5 min",
                distance: "350 m",
                bg: "place-2.jpg"
            },
            {
                important: true,
                name: {
                    en: "Merrion Square",
                    es: "Plaza Merrion"
                },
                mapsLink: "https://maps.app.goo.gl/564pqzabJPtZaTL28",
                description: {
                    en: "One of Dublin's best-preserved Georgian squares, surrounded by colourful Georgian houses and historic buildings. The central park offers a peaceful green space and is home to the famous Oscar Wilde Memorial.",
                    es: "Una de las plazas georgianas mejor conservadas de Dublín, rodeada de residencias con puertas de colores. Su parque central acoge la singular escultura en memoria de Oscar Wilde."
                },
                doYouKnow: {
                    en: "Oscar Wilde grew up at No. 1 Merrion Square, directly opposite the park where his colourful memorial can be seen today.",
                    es: "Oscar Wilde creció en el número 1 de Merrion Square, justo enfrente del parque donde hoy se encuentra su monumento."
                },
                isFree: true,
                walkingTime: "8 min",
                distance: "550 m",
                photoSpots: [
                    {
                        name: {
                            en: "Oscar Wilde Memorial",
                            es: "Monumento a Oscar Wilde"
                        },
                        description: {
                            en: "Capture the colourful Oscar Wilde Memorial, with the Georgian houses of Merrion Square in the background.",
                            es: "Captura el colorido monumento a Oscar Wilde con las casas georgianas de fondo."
                        },
                        photoSpot: "spot-2.jpg"
                    }
                ],
                bg: "place-3.jpg"
            }
        ],
        placesToEat: [
            {
                important: false,
                name: "Bread 41",
                description: {
                    en: "A popular artisan bakery on Pearse Street, famous for its sourdough bread, fresh pastries and brunch dishes. A great stop for breakfast or a sweet treat.",
                    es: "Panadería artesanal de referencia en Pearse Street, famosa por su masa madre, bollería recién horneada y platos de brunch."
                },
                mapsLink: "https://maps.app.goo.gl/66Q3az3bbDtoJQBN6",
                bg: "eat-1.jpg"
            },
            {
                important: false,
                name: "The Ginger Man",
                description: {
                    en: "A traditional Dublin pub near Pearse Station, known for its lively atmosphere, Irish pub food and wide selection of beers.",
                    es: "Pub clásico dublinés con ambiente animado, comida tradicional y una cuidada variedad de cervezas."
                },
                mapsLink: "https://maps.app.goo.gl/W6LyNfTHVPBPAREa8",
                bg: "eat-2.jpg"
            },
            {
                important: false,
                name: "The Pig and Heifer",
                description: {
                    en: "A popular local sandwich shop known for its New York-style sandwiches, freshly prepared with generous fillings. A great option for a quick lunch near the station.",
                    es: "Famoso local de bocadillos y sándwiches al estilo neoyorquino, abundantes y recién preparados para un almuerzo rápido."
                },
                mapsLink: "https://maps.app.goo.gl/tiPUK3c3FLZkABfo8",
                bg: "eat-3.jpg"
            }
        ],
        bg: "bg-dublin pearse.jpg",
        audioName: {
            en: "Westland Row Legacy",
            es: "El legado de Westland Row",
        },
        county: "Co. Dublin"
    },
    {
        stationName: "Grand Canal Dock",
        stationID: -3,
        latitude: 53.33963826356223,
        longitude: -6.237890538626703,
        travelTimeMinutes: 2,
        mapsLink: "https://maps.app.goo.gl/c2k5T8SxJ4utrZRy8",
        info: {
            en: "Opened on 23 January 2001 as a stop to help catalyse the urban regeneration of the former shipyards on the Grand Canal, this station is situated on an elevated platform above Barrow Street. Its construction, at a cost of approximately three million euros, represents a milestone in Dublin's post-industrial transition. It was here in 1841 that the famous Princess locomotive was built a milestone in engineering as it was the world's first steam-powered vehicle built in-house by a railway company.",
            es: "Inaugurada el 23 de enero de 2001 sobre Barrow Street para impulsar la regeneración urbana de los antiguos astilleros del Gran Canal. En este entorno se fabricó en 1841 la locomotora Princess, la primera máquina de vapor construida en talleres propios por una empresa ferroviaria."
        },
        placesToVisit: [
            {
                important: true,
                name: {
                    en: "Grand Canal Square",
                    es: "Plaza Grand Canal Square"
                },
                description: {
                    en: "A modern waterfront square designed by landscape architect Martha Schwartz, known for its striking red paving and illuminated light poles. Beside it stands the Bord Gáis Energy Theatre, designed by architect Daniel Libeskind.",
                    es: "Plaza vanguardista frente al canal, diseñada por Martha Schwartz con un pavimento rojo y postes luminosos, junto al vanguardista teatro diseñado por Daniel Libeskind."
                },
                isFree: true,
                distance: "750 m",
                walkingTime: "11 min",
                mapsLink: "https://maps.app.goo.gl/b62HuJ2SV4SRkgaT9",
                photoSpots: [
                    {
                        name: {
                            en: "Grand Canal Square",
                            es: "Plaza Grand Canal Square"
                        },
                        description: {
                            en: "Capture the colourful light poles, waterfront and modern architecture of Dublin Docklands.",
                            es: "Fotografía las columnas de luz rojas, los reflejos del agua y la arquitectura moderna de Silicon Docks."
                        },
                        photoSpot: "spot-1.jpg"
                    }
                ],
                bg: "place-1.jpg"
            },
            {
                important: false,
                name: {
                    en: "Boland's Mills",
                    es: "Molinos de Boland (Bolands Quay)"
                },
                description: {
                    en: "A historic flour mill and an important site of the 1916 Easter Rising, when Irish Volunteers led by Éamon de Valera occupied the area. Today, the restored buildings preserve part of Grand Canal Dock's industrial heritage.",
                    es: "Antiguo molino harinero que sirvió como bastión clave durante el Levantamiento de Pascua de 1916 con Éamon de Valera, hoy integrado como complejo corporativo y residencial."
                },
                isFree: true,
                mapsLink: "https://maps.app.goo.gl/EPu4CXchvxMfcuUX6",
                bg: "place-2.jpg"
            }
        ],
        placesToEat: [],
        bg: "bg-grand canal dock.jpg",
        audioName: {
            en: "Docklands Reborn",
            es: "El renacimiento de Docklands",
        },
        county: "Co. Dublin"
    },
    {
        stationName: "Lansdowne Road",
        stationID: -4,
        latitude: 53.33399560248642,
        longitude: -6.229012111050855,
        travelTimeMinutes: 3,
        mapsLink: "https://maps.app.goo.gl/SH5L7yS5r8Y8rwFa8",
        info: {
            en: "The station opened in 1872 and was electrified in 1983 with the arrival of DART services. It was adjacent to its namesake Lansdowne Road Stadium before the stadium was demolished in 2007 and replaced on-site by the new Aviva Stadium, which the station now serves.",
            es: "Abierta en 1872 y electrificada en 1983 para DART. Estaba situada junto al antiguo estadio Lansdowne Road, demolido en 2007 para erigir en el mismo sitio el actual Aviva Stadium."
        },
        placesToVisit: [
            {
                important: true,
                name: {
                    en: "Aviva Stadium",
                    es: "Estadio Aviva"
                },
                description: {
                    en: "Ireland's national stadium and home to international rugby and football matches. Opened in 2010 on the historic Lansdowne Road site, it is known for its distinctive curved design and hosts major sporting events, concerts and international competitions.",
                    es: "Estadio nacional de Irlanda inaugurado en 2010. Famoso por su estructura curva transparente, acoge los partidos internacionales de rugby y fútbol, así como grandes conciertos."
                },
                doYouKnow: {
                    en: "At the old Lansdowne Road Stadium, part of the West Stand was built directly over the railway line.",
                    es: "En el antiguo estadio de Lansdowne Road, parte de la grada oeste estaba construida directamente suspendida sobre la vía del tren."
                },
                isFree: false,
                ticketLink: "https://www.avivastadium.ie/",
                mapsLink: "https://maps.app.goo.gl/51a5dSxqa8HCXL3EA",
                distance: "90 m",
                walkingTime: "1 m",
                photoSpots: [
                    {
                        name: {
                            en: "Aviva Stadium Bridge View",
                            es: "Vista del Estadio Aviva desde el Puente"
                        },
                        description: {
                            en: "Cross the bridge for one of the best views of Aviva Stadium. The river, bridge and curved façade create a perfect photo of this iconic Dublin landmark.",
                            es: "Cruza el puente para obtener la perspectiva más limpia de la fachada ondulada del estadio sobre el cauce del río Dodder."
                        },
                        photoSpot: "spot-1.jpg"
                    }
                ],
                bg: "place-1.jpg"
            }
        ],
        placesToEat: [],
        bg: "bg-lansdowne road.jpg",
        audioName: {
            en: "Rail to the Stadium",
            es: "Tren hasta el estadio",
        },
        county: "Co. Dublin"
    },
    {
        stationName: "Sandymount",
        stationID: -5,
        latitude: 53.3284558,
        longitude: -6.2216651,
        travelTimeMinutes: 2,
        mapsLink: "https://maps.app.goo.gl/P7FP2hHcz4mUgT9j9",
        info: {
            en: "The railway played a key role in the development of Sandymount. Built in the 1830s, it transformed the area from a small coastal village into a thriving Dublin suburb. Many of the neighbourhood's streets and residential areas grew around the railway, making the DART an important part of Sandymount's history.",
            es: "El ferrocarril transformó Sandymount en la década de 1830, convirtiendo una pequeña villa pesquera en un próspero suburbio costero articulado en torno a las vías."
        },
        placesToVisit: [
            {
                important: true,
                name: {
                    en: "Sandymount Strand",
                    es: "Playa de Sandymount"
                },
                description: {
                    en: "Sandymount Strand is one of Dublin's most popular coastal areas, known for its wide sandy landscape, seaside promenade and beautiful views across Dublin Bay. Part of the UNESCO Dublin Bay Biosphere, it is an important habitat for marine life and wildlife. The strand is also an important literary landmark, appearing in the 'Proteus' and 'Nausicaa' episodes of James Joyce's Ulysses.",
                    es: "Extensa playa arenosa dentro de la Reserva de la Biosfera de la UNESCO, célebre por su paseo marítimo y por ser el escenario de los episodios 'Proteo' y 'Nausícaa' en la obra Ulises de James Joyce."
                },
                doYouKnow: {
                    en: "Even when washed ashore, jellyfish can still sting. Avoid touching them and observe marine life from a safe distance.",
                    es: "Incluso varadas en la arena, las medusas pueden picar. Se recomienda mantener una distancia prudente al recorrer la orilla."
                },
                isFree: true,
                walkingTime: "14 min",
                distance: "1 km",
                mapsLink: "https://maps.app.goo.gl/ZMmdkyZmGuoA4G9NA",
                photoSpots: [
                    {
                        name: {
                            en: "Poolbeg Chimneys",
                            es: "Chimeneas de Poolbeg"
                        },
                        description: {
                            en: "Capture the iconic red-and-white Poolbeg Chimneys from Sandymount Strand, with the wide beach and Dublin Bay in the foreground.",
                            es: "Fotografía las icónicas chimeneas rojiblancas de Poolbeg con la inmensa extensión de arena y agua en primer plano."
                        },
                        photoSpot: "spot-1.jpg"
                    }
                ],
                bg: "place-1.jpg"
            }
        ],
        placesToEat: [
            {
                important: false,
                name: "Artybaker Sandymount",
                description: {
                    en: "A small neighbourhood bakery on Sandymount Green, offering freshly baked pastries, bread and coffee. A perfect stop for a quick breakfast or something sweet.",
                    es: "Panadería artesanal en Sandymount Green que ofrece croissants, bollería fina y café recién tostado."
                },
                mapsLink: "https://maps.app.goo.gl/JdNvGte9tBBrpmZp8",
                bg: "eat-1.jpg"
            },
            {
                important: false,
                name: "CRUDO",
                description: {
                    en: "A cosy neighbourhood restaurant in Sandymount, serving Italian-inspired dishes, fresh pasta and seasonal ingredients. A great choice for a relaxed lunch or dinner.",
                    es: "Restaurante italiano acogedor que destaca por su pasta casera y el uso de ingredientes locales de estación."
                },
                mapsLink: "https://maps.app.goo.gl/iA8sqm8sTnJqLMPg8",
                bg: "eat-2.jpg"
            },
            {
                important: false,
                name: "O'Reilly's of Sandymount",
                description: {
                    en: "A traditional neighbourhood pub near Sandymount Green, known for its relaxed atmosphere and local character. A good place to experience a more authentic side of Sandymount Village.",
                    es: "Pub clásico junto al parque del pueblo, idóneo para probar una pinta con la clientela local."
                },
                mapsLink: "https://maps.app.goo.gl/duZrCQqum2n6jkbV8",
                bg: "eat-3.jpg"
            }
        ],
        bg: "bg-sandymount.jpg",
        audioName: {
            en: "Literary Coast & Strand",
            es: "Costa literaria y playa",
        },
        county: "Co. Dublin"
    },
    {
        stationName: "Sydney Parade",
        stationID: -6,
        latitude: 53.32062952913605,
        longitude: -6.211286262872779,
        travelTimeMinutes: 2,
        mapsLink: "https://maps.app.goo.gl/pDusnFm8SuTEhd5t8",
        info: {
            en: "Opened in 1835 as part of the Dublin and Kingstown Railway, Ireland's first passenger railway. Originally built as a small halt, the station was expanded in the 19th century and later became part of the DART network in 1984.",
            es: "Inaugurada en 1835 dentro de la Dublin and Kingstown Railway, la primera línea de pasajeros de Irlanda. Nació como apeadero menor y se integró en DART en 1984."
        },
        placesToVisit: [
            {
                important: false,
                name: {
                    en: "Merrion Strand",
                    es: "Playa de Merrion"
                },
                description: {
                    en: "A quiet coastal area along Dublin Bay, known for its wide tidal landscape and mudflats. It is a peaceful place for coastal views and birdwatching, especially when the tide is out.",
                    es: "Ribera costera de llanuras intermareales ideal para pasear con tranquilidad y observar aves marinas durante la bajamar."
                },
                isFree: true,
                mapsLink: "https://maps.app.goo.gl/PsYxdu9mKxWA7vkk9",
                photoSpots: [
                    {
                        name: {
                            en: "Dublin Bay at Low Tide",
                            es: "Bahía de Dublín en bajamar"
                        },
                        description: {
                            en: "Visit at low tide to capture the wide exposed shoreline and open views across Dublin Bay.",
                            es: "Aprovecha la marea baja para capturar los reflejos sobre la arena húmeda y el horizonte abierto de la bahía."
                        },
                        photoSpot: "spot-1.jpg"
                    }
                ],
                bg: "place-1.jpg"
            },
        ],
        placesToEat: [],
        bg: "bg-sydney parade.jpg",
        audioName: {
            en: "First Passenger Line",
            es: "Primera línea de pasajeros",
        },
        county: "Co. Dublin"
    },
    {
        stationName: "Booterstown",
        stationID: -7,
        latitude: 53.309980560319666,
        longitude: -6.195190647170853,
        travelTimeMinutes: 3,
        mapsLink: "https://maps.app.goo.gl/dtR23TGN3yciKtDm6",
        info: {
            en: "Opened in 1835 on the historic Dublin and Kingstown Railway, Ireland's first passenger railway.",
            es: "Inaugurada en 1835 en el trazado pionero de la Dublin and Kingstown Railway, el primer ferrocarril de pasajeros de Irlanda."
        },
        placesToVisit: [
            {
                important: true,
                name: {
                    en: "Booterstown Marsh",
                    es: "Marisma de Booterstown"
                },
                description: {
                    en: "A protected coastal wetland and the only remaining salt marsh on the south shore of Dublin Bay. It is an important feeding and resting area for migratory birds and supports a wide variety of wildlife.",
                    es: "Santuario ecológico protegido y última marisma de agua salada de la costa sur de Dublín, hábitat vital para aves acuáticas."
                },
                isFree: true,
                walkingTime: "4 min",
                distance: "300 m",
                mapsLink: "https://maps.app.goo.gl/6v9kZSBQTHqUiuJr7",
                bg: "place-1.jpg"
            }
        ],
        placesToEat: [],
        bg: "bg-booterstown.jpg",
        audioName: {
            en: "Booterstown",
            es: "Booterstown",
        },
        county: "Co. Dublin"
    },
    {
        stationName: "Blackrock",
        stationID: -8,
        latitude: 53.302880234353054,
        longitude: -6.178766432644834,
        travelTimeMinutes: 2,
        mapsLink: "https://maps.app.goo.gl/3mqXHK55yehZ1Euj9",
        info: {
            en: "Opened on 17 December 1834 as one of the original stations on the Dublin and Kingstown Railway, Ireland's first passenger railway. Blackrock Station later became part of the DART network in 1984, helping establish Blackrock as one of Dublin's most important coastal suburbs.",
            es: "Inaugurada el 17 de diciembre de 1834 como una de las estaciones fundacionales de Dublin y Kingstown Railway. Consolidó a Blackrock como uno de los núcleos suburbanos más prestigiosos al sur de la bahía."
        },
        placesToVisit: [
            {
                important: true,
                name: {
                    en: "Blackrock Market",
                    es: "Mercado de Blackrock"
                },
                description: {
                    en: "One of Dublin's oldest markets, located in the heart of Blackrock Village. Set around a historic Georgian building dating back to 1750, the market is home to independent traders offering food, crafts, antiques and unique local products.",
                    es: "Uno de los mercados más tradicionales de Dublín, establecido en torno a una edificación georgiana de 1750 con puestos de comida internacional, antigüedades y artesanía."
                },
                ticketLink: "https://www.theblackrockmarket.com/about",
                isFree: true,
                walkingTime: "4 min",
                distance: "300 m",
                mapsLink: "https://maps.app.goo.gl/kN3R8qciczQCeR4A6",
                bg: "place-1.jpg"
            },
            {
                important: false,
                name: {
                    en: "Blackrock Park",
                    es: "Parque de Blackrock"
                },
                description: {
                    en: "A historic coastal park created on reclaimed land between the railway and the original shoreline. Today, it offers green spaces, walking paths and views across Dublin Bay.",
                    es: "Parque costero creado en el siglo XIX sobre terrenos ganados al mar tras la construcción de la vía férrea, con vistas directas a la bahía."
                },
                doYouKnow: {
                    en: "Before the railway was built, the sea reached much closer to Rock Road. The railway changed the coastline and helped create the land that later became Blackrock Park.",
                    es: "Antes de tender las vías en 1834, el mar llegaba hasta Rock Road; el relleno ferroviario permitió la creación del actual parque."
                },
                isFree: true,
                mapsLink: "https://maps.app.goo.gl/ro3jJkYm8kHcNmUU6",
                bg: "place-2.jpg"
            }
        ],
        placesToEat: [],
        bg: "bg-blackrock.jpg",
        audioName: {
            en: "1834 Original Track",
            es: "Vía original de 1834",
        },
        county: "Co. Dublin"
    },
    {
        stationName: "Seapoint",
        stationID: -9,
        latitude: 53.299172717158925,
        longitude: -6.165204669322299,
        travelTimeMinutes: 2,
        mapsLink: "https://maps.app.goo.gl/xR8xN3iEnSQF7u7C6",
        info: {
            en: "Officially opened on 17 December 1834 as one of the original stations on the Dublin and Kingstown Railway, Ireland's first passenger railway. The station became part of the DART network in 1984, providing direct access to one of Dublin's most popular seaside destinations.",
            es: "Inaugurada el 17 de diciembre de 1834 como parada original de la primera línea férrea irlandesa, brinda acceso directo a una de las zonas de baño marítimo más concurridas de la capital."
        },
        placesToVisit: [
            {
                important: true,
                name: {
                    en: "Seapoint Beach & Bathing Area",
                    es: "Zona de Baño y Playa de Seapoint"
                },
                description: {
                    en: "A popular coastal bathing area along Dublin Bay, known for swimming throughout the year. The beach combines rocks and sand, with steps and slipways providing access to the water. At the northern end stands the historic Seapoint Martello Tower, built in the early 19th century as part of Dublin's coastal defences.",
                    es: "Famosa zona de baño en mar abierto durante todo el año, dotada de rampas y escaleras entre rocas, presidida por una torre Martello del siglo XIX."
                },
                doYouKnow: {
                    en: "Seapoint is best for swimming at high tide. At low tide, the water becomes shallow and the rocky shoreline is exposed, making it a good time for rock pooling.",
                    es: "Es ideal para nadar con marea alta; con marea baja el agua se retira dejando al descubierto pozas marinas entre las rocas."
                },
                isFree: true,
                walkingTime: "7 min",
                distance: "550 m",
                mapsLink: "https://maps.app.goo.gl/J5dAhwbphfuTBUaaA",
                photoSpots: [
                    {
                        name: {
                            en: "Seapoint Martello Tower & Shoreline",
                            es: "Torre Martello y Costa de Seapoint"
                        },
                        description: {
                            en: "Capture the historic Martello Tower and rocky shoreline with Dublin Bay in the background. The area is especially beautiful in the soft morning light.",
                            es: "Captura la silueta de la torre Martello y la costa rocosa con la luz suave del amanecer."
                        },
                        photoSpot: "spot-1.jpg"
                    }
                ],
                bg: "place-1.jpg"
            },
            {
                important: false,
                name: {
                    en: "Seapoint Promenade",
                    es: "Paseo Marítimo de Seapoint"
                },
                description: {
                    en: "A scenic waterfront promenade connecting Seapoint with Blackrock and Dún Laoghaire. It is popular for walking, cycling and enjoying views of Dublin Bay.",
                    es: "Paseo costero que enlaza Seapoint con Blackrock y Dún Laoghaire para caminatas y recorridos en bicicleta."
                },
                isFree: true,
                mapsLink: "https://maps.app.goo.gl/VJZiytukigssHBxp8",
                bg: "place-2.jpg"
            }
        ],
        placesToEat: [],
        bg: "bg-seapoint.jpg",
        audioName: {
            en: "Path to the Sea",
            es: "Camino hacia el mar",
        },
        county: "Co. Dublin"
    },
    {
        stationName: "Salthill & Monkstown",
        stationID: -10,
        latitude: 53.29539301885537,
        longitude: -6.1522147486047665,
        travelTimeMinutes: 2,
        mapsLink: "https://maps.app.goo.gl/Fci8ezL8bDoiM5L47",
        info: {
            en: "Officially opened on 1 May 1837 as part of the Dublin and Kingstown Railway, Ireland's first passenger railway. Originally named Salthill, the station was renamed Salthill & Monkstown in 1928 to better reflect the communities it serves.",
            es: "Inaugurada el 1 de mayo de 1837 como Salthill en la línea Dublin and Kingstown. En 1928 adoptó su denominación conjunta actual para representar al pueblo vecino de Monkstown."
        },
        placesToVisit: [
            {
                important: true,
                name: {
                    en: "Monkstown Village",
                    es: "Pueblo de Monkstown"
                },
                description: {
                    en: "A charming historic village that developed mainly during the 19th century. Monkstown is known for its period architecture, historic streets and local cafés and restaurants, giving the area a distinctive village atmosphere.",
                    es: "Villa victoriana conocida por su arquitectura de época, tiendas independientes, cafeterías y restaurantes de alta cocina."
                },
                doYouKnow: {
                    en: "Look out for Monkstown Parish Church, one of the village's most distinctive historic buildings. Its unusual design combines Gothic and Moorish architectural influences.",
                    es: "La iglesia parroquial de Monkstown destaca por una singular combinación arquitectónica de elementos góticos y mudéjares."
                },
                isFree: true,
                walkingTime: "5 min",
                distance: "270 m",
                mapsLink: "https://maps.app.goo.gl/ZfHFqAYWzY12HqQA7",
                bg: "place-1.jpg"
            },
            {
                important: false,
                name: {
                    en: "Monkstown Parish Church",
                    es: "Iglesia Parroquial de Monkstown"
                },
                description: {
                    en: "A historic church dating back to the 19th century, located in the heart of Monkstown Village. It is well known for its Gothic Revival architecture and beautiful stained-glass windows.",
                    es: "Templo del siglo XIX en el corazón del pueblo, destacado por su silueta neogótica y sus vidrieras históricas."
                },
                ticketLink: "https://monkstown.dublin.anglican.org/",
                isFree: true,
                mapsLink: "https://maps.app.goo.gl/wsvQAMocdS2VAxu17",
                bg: "place-2.jpg"
            }
        ],
        placesToEat: [],
        bg: "bg-salthill & monkstown.jpg",
        audioName: {
            en: "Two Coastal Villages",
            es: "Dos pueblos costeros",
        },
        county: "Co. Dublin"
    },
    {
        stationName: "Dun Laoghaire",
        stationID: -11,
        latitude: 53.294852381405626,
        longitude: -6.134612984204888,
        travelTimeMinutes: 2,
        mapsLink: "https://maps.app.goo.gl/NEi8hmofe3X1z2faA",
        info: {
            en: "Officially opened in 1834 as the terminus of the Dublin and Kingstown Railway, Ireland's first passenger railway. As the harbour expanded, the station was rebuilt and enlarged, becoming one of the country's most important coastal railway stations. It joined the DART network in 1984.",
            es: "Inaugurada en 1834 como terminal del primer ferrocarril irlandés. Creció a la par de las obras del gran puerto de refugio hasta convertirse en un nodo marítimo y ferroviario de primer orden."
        },
        placesToVisit: [
            {
                important: true,
                name: {
                    en: "Dún Laoghaire Harbour & East Pier",
                    es: "Puerto de Dún Laoghaire y Muelle Este"
                },
                description: {
                    en: "One of Ireland's largest historic harbours, developed during the 19th century to provide a safe refuge for ships entering Dublin Bay. Today, the harbour is a popular place for sailing and coastal walks. The East Pier extends around 1 km into the bay, leading to its historic lighthouse and offering beautiful coastal views.",
                    es: "Monumento de ingeniería marítima del siglo XIX con dos brazos de granito. El muelle este se adentra 1 km en la bahía hasta su faro histórico, siendo uno de los paseos más concurridos de Dublín."
                },
                doYouKnow: {
                    en: "Dún Laoghaire was known as Kingstown for more than a century. The town later returned to its Irish name, Dún Laoghaire, meaning 'Fort of Laoghaire', in reference to the ancient Irish king Laoghaire.",
                    es: "La localidad se llamó Kingstown durante más de un siglo antes de recuperar su nombre gaélico Dún Laoghaire ('Fuerte de Laoghaire'), en honor a un antiguo monarca supremo."
                },
                isFree: true,
                walkingTime: "3 min",
                distance: "180 m",
                mapsLink: "https://maps.app.goo.gl/H3h2gKqJjKmAUh1B7",
                photoSpots: [
                    {
                        name: {
                            en: "East Pier Lighthouse",
                            es: "Faro del Muelle Este"
                        },
                        description: {
                            en: "Walk towards the end of the East Pier to capture the historic lighthouse, harbour and wide views across Dublin Bay.",
                            es: "Camina hasta el extremo del muelle este para fotografiar el faro decimonónico y la panorámica marina."
                        },
                        photoSpot: "spot-1.jpg"
                    }
                ],
                bg: "place-1.jpg"
            },
            {
                important: true,
                name: {
                    en: "National Maritime Museum of Ireland",
                    es: "Museo Marítimo Nacional de Irlanda"
                },
                description: {
                    en: "Located inside the historic Mariners' Church, the National Maritime Museum explores Ireland's long connection with the sea. Its collection includes ship models, maritime instruments, historic objects and the impressive Baily Lighthouse optic.",
                    es: "Instalado en la antigua Mariners' Church para marineros, exhibe maquetas navales, cartas de navegación, piezas históricas y la enorme lente óptica original del faro de Baily."
                },
                doYouKnow: {
                    en: "The museum is housed inside the former Mariners' Church, built especially for sailors and their families in the 19th century.",
                    es: "La sede del museo fue concebida expresamente en el siglo XIX para dar asistencia espiritual a los marinos que atracaban en el puerto."
                },
                distance: "400 m",
                walkingTime: "6 min",
                isFree: false,
                mapsLink: "https://maps.app.goo.gl/waF3Xwy1Hrh7bZyBA",
                ticketLink: "https://www.mariner.ie/book-tickets/",
                bg: "place-2.jpg"
            }
        ],
        placesToEat: [
            {
                important: false,
                name: "Hartley's",
                description: {
                    en: "Located inside the historic Victorian railway station building, Hartley's serves modern European food using seasonal and locally sourced ingredients. Its railway connection makes it a unique place for lunch or dinner in Dún Laoghaire.",
                    es: "Restaurante de cocina europea ubicado en la elegante sala de la antigua estación victoriana de tren."
                },
                mapsLink: "https://maps.app.goo.gl/rbXbo36m5rSTX1qL7",
                bg: "eat-1.jpg"
            },
            {
                important: false,
                name: "TWOBEANS Speciality Coffee Bar",
                description: {
                    en: "A small speciality coffee bar in the heart of Dún Laoghaire, perfect for a good coffee and a quick break while exploring the town.",
                    es: "Barra de café de especialidad premiada en el centro de Dún Laoghaire, ideal para una pausa express."
                },
                mapsLink: "https://maps.app.goo.gl/Zwtxc7zLhbgLg2b68",
                bg: "eat-2.jpg"
            },
            {
                important: false,
                name: "McKenna's Pub",
                description: {
                    en: "A local Dún Laoghaire pub with a relaxed atmosphere, offering craft beer, wine and drinks. A good stop to experience the town's local pub culture.",
                    es: "Pub clásico irlandés con ambiente relajado, buena selección de cervezas y trato de barrio."
                },
                mapsLink: "https://maps.app.goo.gl/YNv1md15Sj8inSwe8",
                bg: "eat-3.jpg"
            }
        ],
        bg: "bg-dun laoghaire.jpg",
        video: "video.mov",
        audioName: {
            en: "Harbour & 1834 Tracks",
            es: "Harbour y vías de 1834",
        },
        county: "Co. Dublin"
    },
    {
        stationName: "Sandycove & Glasthule",
        stationID: -12,
        latitude: 53.28802097689428,
        longitude: -6.127158888436816,
        travelTimeMinutes: 3,
        mapsLink: "https://maps.app.goo.gl/KWWAY2NbMHgzKCaJ8",
        info: {
            en: "Officially opened in 1855 as part of the Dublin & Wicklow Railway. Originally named Kingstown & Sandycove, it was renamed Sandycove & Glasthule in 1967 and became part of the DART network in 1984.",
            es: "Abierta en 1855 por la Dublin & Wicklow Railway como Kingstown & Sandycove. En 1967 tomó su nombre actual y se sumó a la red electrificada DART en 1984."
        },
        placesToVisit: [
            {
                important: true,
                name: {
                    en: "Forty Foot",
                    es: "Punto de Baño Forty Foot"
                },
                description: {
                    en: "One of Dublin's best-known sea-swimming spots, the Forty Foot has a long tradition of bathing dating back to the 19th century. Today, swimmers continue to enter the open waters of Dublin Bay throughout the year, making it an important part of Sandycove's local culture.",
                    es: "Célebre ensenada rocosa con más de dos siglos de tradición donde nadadores locales se sumergen en las aguas del mar de Irlanda durante todo el año."
                },
                isFree: true,
                mapsLink: "https://maps.app.goo.gl/A5AiDBoLcXqE4GEn8",
                walkingTime: "15 min",
                distance: "1.2 km",
                bg: "place-1.jpg"
            },
            {
                important: false,
                name: {
                    en: "James Joyce Tower & Museum",
                    es: "Torre y Museo James Joyce"
                },
                description: {
                    en: "One of Ireland's most important literary landmarks, the James Joyce Tower is a historic Martello tower overlooking Dublin Bay. James Joyce stayed here briefly in 1904 and later used the tower as the setting for the opening episode of his famous novel Ulysses. Today, it is a museum dedicated to the writer, with books, personal objects and Joyce-related memorabilia.",
                    es: "Torre Martello donde James Joyce residió en 1904 y que inmortalizó como punto de partida de su novela Ulises. Alberga cartas, primeras ediciones y objetos del autor con vistas a la bahía."
                },
                doYouKnow: {
                    en: "For many years, the James Joyce Tower was the only place in Ireland where visitors could buy a copy of Ulysses.",
                    es: "Durante muchos años, la Torre de Joyce fue uno de los pocos lugares en Irlanda donde se podía adquirir la novela Ulises mientras estuvo bajo censura."
                },
                distance: "1.2 km",
                walkingTime: "16 min",
                isFree: true,
                ticketLink: "https://joycetower.ie/visit",
                photoSpots: [
                    {
                        name: {
                            en: "James Joyce Tower View",
                            es: "Perspectiva de la Torre Martello"
                        },
                        description: {
                            en: "Capture the James Joyce Tower above the rocky coastline, with Dublin Bay in the background. The combination of literature, history and sea makes this one of Sandycove's most distinctive views.",
                            es: "Fotografía la robusta torre de piedra sobre los promontorios rocosos con el mar de fondo."
                        },
                        photoSpot: "spot-1.jpg"
                    }
                ],
                mapsLink: "https://maps.app.goo.gl/6dUJLx3Y4pAg9QG38",
                bg: "place-2.jpg"
            },
        ],
        placesToEat: [
            {
                important: false,
                name: "Cavistons Restaurant",
                description: {
                    en: "A well-known local seafood restaurant in Glasthule, with a long connection to the area's fish trade. A great place to enjoy fresh fish and seafood close to the coast.",
                    es: "Institución culinaria en Glasthule especializada en pescado y marisco fresco de captura diaria."
                },
                mapsLink: "https://maps.app.goo.gl/Lah7ick9MFbGkVLD9",
                bg: "eat-1.jpg"
            },
            {
                important: false,
                name: "Hatch Coffee",
                description: {
                    en: "A small local coffee shop in Glasthule, known for speciality coffee and homemade pastries. A perfect stop for coffee before exploring Sandycove and the coast.",
                    es: "Local de café de especialidad y bollería artesana ideal previo a caminar hacia la costa."
                },
                mapsLink: "https://maps.app.goo.gl/2bdxkZezT8a4ksjC9",
                bg: "eat-2.jpg"
            },
            {
                important: false,
                name: "Fitzgerald's of Sandycove",
                description: {
                    en: "A traditional neighbourhood pub close to the Forty Foot and James Joyce Tower. Known for its relaxed local atmosphere, Guinness and whiskey, it is a good place to experience Sandycove's pub culture.",
                    es: "Taberna tradicional de barrio frecuentada por bañistas y entusiastas de la literatura tras visitar la torre."
                },
                mapsLink: "https://maps.app.goo.gl/Akre9gN3Q7ojXomk7",
                bg: "eat-3.jpg"
            }
        ],
        bg: "bg-sandycove & glasthule.jpg",
        audioName: {
            en: "Ulysses & The Forty Foot",
            es: "Ulises y The Forty Foot",
        },
        county: "Co. Dublin"
    },
    {
        stationName: "Glenageary",
        stationID: -13,
        latitude: 53.281177798038804,
        longitude: -6.122903814858673,
        travelTimeMinutes: 2,
        mapsLink: "https://maps.app.goo.gl/fRAiXscMk6tTRtry6",
        info: {
            en: "Officially opened in 1867 as part of the Dublin, Wicklow & Wexford Railway. The station was built on the route of the former Dalkey Atmospheric Railway, one of the world's earliest experimental railway systems. It became part of the DART network in 1984.",
            es: "Inaugurada en 1867 sobre el trazado del pionero ferrocarril atmosférico de Dalkey, uno de los primeros sistemas experimentales de propulsión neumática del mundo."
        },
        placesToVisit: [
            {
                important: true,
                name: {
                    en: "The Metals",
                    es: "Ruta Histórica The Metals"
                },
                description: {
                    en: "A historic route originally created to transport granite from Dalkey Quarry to the construction works at Dún Laoghaire Harbour. Today, parts of The Metals form a walking and cycling route connecting Glenageary with nearby coastal areas, offering a glimpse into the area's industrial and transport history.",
                    es: "Vía verde peatonal y ciclista acondicionada sobre el antiguo trazado de vagonetas que trasladaba el granito de las canteras de Dalkey para construir los espigones del puerto de Dún Laoghaire."
                },
                doYouKnow: {
                    en: "Granite transported along The Metals was used to help build Dún Laoghaire Harbour, linking this quiet route with one of Dublin Bay's most important 19th-century engineering projects.",
                    es: "Millones de toneladas de granito rodaron por estas vías para levantar uno de los puertos artificiales más grandes del mundo."
                },
                isFree: true,
                mapsLink: "https://maps.app.goo.gl/gjt88WMHduidnUgi7",
                walkingTime: "3min",
                distance: "200 m",
                bg: "place-1.jpg"
            }
        ],
        placesToEat: [],
        bg: "bg-glenageary.jpg",
        audioName: {
            en: "Atmospheric Train Echoes",
            es: "Ecos atmosféricos del tren",
        },
        county: "Co. Dublin"
    },
    {
        stationName: "Dalkey",
        stationID: -14,
        latitude: 53.27575443722303,
        longitude: -6.103648497898297,
        travelTimeMinutes: 3,
        mapsLink: "https://maps.app.goo.gl/gYmWK9tsByyYm1eA8",
        info: {
            en: "Officially opened on 10 July 1854 as part of the Dublin, Wicklow & Wexford Railway. The station replaced the earlier Dalkey Atmospheric Railway terminus and later became part of the DART network in 1984.",
            es: "Inaugurada el 10 de julio de 1854 sustituyendo la terminal del tren atmosférico. Transformó a este antiguo burgo medieval fortificado en uno de los pueblos residenciales más singulares de la costa."
        },
        placesToVisit: [
            {
                important: true,
                name: {
                    en: "Dalkey Castle & Heritage Centre",
                    es: "Castillo y Centro de Patrimonio de Dalkey"
                },
                description: {
                    en: "A rare 14th-century fortified townhouse in the heart of Dalkey. Built to protect valuable goods arriving through the medieval port, the castle now brings local history to life through interactive exhibitions and costumed performances. Visitors can explore its medieval defensive features and discover the story of Dalkey from ancient times to the present day.",
                    es: "Casa-torre fortificada del siglo XIV levantada para custodiar mercancías portuarias. Cuenta con visitas teatralizadas con actores de época, paseo por adarves defensivos y centro histórico."
                },
                doYouKnow: {
                    en: "Medieval Dalkey was protected by seven fortified castles, built to safeguard valuable goods arriving through its busy port. Today, Dalkey Castle is the only one of the seven open to the public.",
                    es: "En la Edad Media, Dalkey contaba con siete castillos fortificados para custodiar las cargas de los navíos; este es el único accesible al público."
                },
                distance: "350 m",
                walkingTime: "5 min",
                isFree: false,
                mapsLink: "https://maps.app.goo.gl/oG139Q2HcxJPNQAf7",
                ticketLink: "https://dalkeycastle.com/",
                bg: "place-1.jpg"
            },
            {
                important: false,
                name: {
                    en: "Dalkey Island",
                    es: "Isla de Dalkey"
                },
                description: {
                    en: "Located just off the coast, Dalkey Island has evidence of human activity dating back more than 6,000 years. The island contains the ruins of St Begnet's Church, an early Christian site and a Martello Tower, while the surrounding waters are also home to seals and seabirds. The island can be reached by boat from the Dalkey coast.",
                    es: "Isla deshabitada frente a la costa con restos paleocristianos de la iglesia de Santa Begnet, una torre Martello y una colonia permanente de focas y aves."
                },
                isFree: true,
                mapsLink: "https://maps.app.goo.gl/n8Yozy8yY3sDYfdY6",
                bg: "place-2.jpg"
            },
            {
                important: false,
                name: {
                    en: "Vico Baths",
                    es: "Baños de Vico (Vico Baths)"
                },
                description: {
                    en: "One of Dalkey's best-known sea-swimming spots, Vico Baths is set along the rocky coastline overlooking Killiney Bay. Its dramatic location and open views make it popular with local swimmers and visitors throughout the year.",
                    es: "Escalinatas y pasarelas excavadas en la roca sobre Killiney Bay, famosas para el baño al aire libre y con vistas a la bahía estilo Costa Amalfitana."
                },
                isFree: true,
                mapsLink: "https://maps.app.goo.gl/azLDBWa2Rme77KUDA",
                photoSpots: [
                    {
                        name: {
                            en: "Killiney Bay Viewpoint",
                            es: "Mirador de Vico Road hacia Killiney Bay"
                        },
                        description: {
                            en: "Capture the sweeping views over Killiney Bay from the Vico Road area, where the coastline, sea and surrounding hills create one of Dalkey's most scenic landscapes.",
                            es: "Captura la curva de la bahía y las colinas desde los miradores altos de Vico Road."
                        },
                        photoSpot: "spot-1.jpg"
                    }
                ],
                bg: "place-3.jpg"
            }
        ],
        placesToEat: [
            {
                important: false,
                name: "Finnegan's of Dalkey",
                description: {
                    en: "A long established neighbourhood pub in Dalkey, known for its friendly atmosphere, Irish whiskey and traditional pub character. A great place to experience local life after exploring the village.",
                    es: "Taberna emblemática de Dalkey famosa por su ambiente tradicional y carta de whiskies irlandeses."
                },
                mapsLink: "https://maps.app.goo.gl/BicGkiwxzTdqm25s7",
                bg: "eat-1.jpg"
            },
            {
                important: false,
                name: "DeVille's",
                description: {
                    en: "A cosy French style restaurant in the heart of Dalkey Village, serving classic dishes in a relaxed setting. A good choice for lunch or dinner after exploring the historic centre.",
                    es: "Bistró de corte francés con carnes, mariscos y atmósfera clásica en la calle principal."
                },
                mapsLink: "https://maps.app.goo.gl/wkfZw1te1pM5DpBJ9",
                bg: "eat-2.jpg"
            },
            {
                important: false,
                name: "The Country Bake",
                description: {
                    en: "A traditional local café and bakery on Castle Street, offering breakfast, sandwiches, baked treats and coffee. A convenient stop for something quick while exploring Dalkey Village.",
                    es: "Café y panadería tradicional en Castle Street para tartas caseras y desayunos al paso."
                },
                mapsLink: "https://maps.app.goo.gl/fXSpECsyQCY4wMd17",
                bg: "eat-3.jpg"
            }
        ],
        bg: "bg-dalkey.jpg",
        video: "video.mp4",
        audioName: {
            en: "Medieval Port & Castles",
            es: "Puerto y castillos medievales",
        },
        county: "Co. Dublin"
    },
    {
        stationName: "Killiney",
        stationID: -15,
        latitude: 53.25570477355648,
        longitude: -6.113112612686042,
        travelTimeMinutes: 4,
        mapsLink: "https://maps.app.goo.gl/yWWmRBGfWiXWw5Ny5",
        info: {
            en: "Officially opened on 1 January 1858 as part of the Dublin & Wicklow Railway. It replaced the earlier Obelisk Hill Station, providing better access to the growing village of Killiney. The present station dates from 1882 and became part of the DART network in 1984.",
            es: "Inaugurada el 1 de enero de 1858 en sustitución de la parada de Obelisk Hill. La estación actual data de 1882 y se ubica prácticamente sobre el borde de la playa de Killiney."
        },
        placesToVisit: [
            {
                important: false,
                name: {
                    en: "Killiney Beach",
                    es: "Playa de Killiney"
                },
                description: {
                    en: "A long pebble beach stretching along Killiney Bay, known for its coastal scenery and views towards Bray Head. It is popular for walking and sea swimming throughout the year, with the railway running close to the shoreline.",
                    es: "Extensa playa de guijarros que se prolonga a lo largo de la bahía con vistas hacia el promontorio de Bray Head."
                },
                isFree: true,
                mapsLink: "https://maps.app.goo.gl/z8DVzLkwQLidYmY66",
                photoSpots: [
                    {
                        name: {
                            en: "Killiney Bay Curve",
                            es: "Curva de la Bahía de Killiney"
                        },
                        description: {
                            en: "Capture the sweeping curve of Killiney Bay from the beach, with Bray Head rising in the distance.",
                            es: "Fotografía la curvatura de la orilla de guijarros con las colinas y el mar de fondo."
                        },
                        photoSpot: "spot-1.jpg"
                    }
                ],
                bg: "place-1.jpg"
            },
            {
                important: false,
                name: {
                    en: "Killiney Hill Park & Obelisk",
                    es: "Parque y Obelisco de Killiney Hill"
                },
                description: {
                    en: "For a longer adventure, Killiney Hill Park offers panoramic views across Dublin Bay, the Wicklow Mountains and the surrounding coastline. At the summit stands the Killiney Obelisk, built in 1742 by John Mapas to provide employment during a period of hardship.",
                    es: "Parque natural en la cima de la colina coronado por el obelisco de 1742, con vistas panorámicas hacia las montañas de Wicklow, la bahía de Dublín y el mar de Irlanda."
                },
                ticketLink: "https://killineyhistory.ie/killiney-hill-park/",
                isFree: true,
                mapsLink: "https://maps.app.goo.gl/NZzwANdu3zzCYdxc7",
                bg: "place-2.jpg"
            }
        ],
        placesToEat: [],
        bg: "bg-killiney.jpg",
        audioName: {
            en: "Bay & Hillside Tracks",
            es: "Rutas por la bahía y las laderas",
        },
        county: "Co. Dublin"
    },
    {
        stationName: "Shankill",
        stationID: -16,
        latitude: 53.23659642117858,
        longitude: -6.117030114639179,
        travelTimeMinutes: 3,
        mapsLink: "https://maps.app.goo.gl/mYLWVW2e5ZV2rwLE8",
        info: {
            en: "Officially opened in 1977 on Dublin's coastal railway line, replacing the original 1854 Shankill station on the Harcourt Street line, which closed in 1958. The station was upgraded for the DART network in 1983.",
            es: "Inaugurada en 1977 en la línea costera en reemplazo de la estación histórica clausurada en 1958 de la línea de Harcourt Street. Se modernizó para DART en 1983."
        },
        placesToVisit: [
            {
                important: false,
                name: {
                    en: "Shankill Beach",
                    es: "Playa de Shankill"
                },
                description: {
                    en: "A quiet pebble beach along the Irish Sea, ideal for coastal walks and enjoying open views towards Bray Head. Its peaceful setting offers a quieter alternative to some of the busier beaches along Dublin's south coast.",
                    es: "Tranquila orilla de grava y arena sobre el mar de Irlanda, excelente alternativa para pasear sin aglomeraciones observando Bray Head."
                },
                isFree: true,
                mapsLink: "https://maps.app.goo.gl/yRvnkwkLSa9ReehW9",
                photoSpots: [
                    {
                        name: {
                            en: "Coastline from Shankill Beach",
                            es: "Litoral desde la playa de Shankill"
                        },
                        description: {
                            en: "Capture the open coastline from Shankill Beach, with Bray Head rising in the distance.",
                            es: "Fotografía la orilla abierta del mar con el relieve de Bray Head en el horizonte."
                        },
                        photoSpot: "spot-1.jpg"
                    }
                ],
                bg: "place-1.jpg"
            },
            {
                important: false,
                name: {
                    en: "Shanganagh Park",
                    es: "Parque Shanganagh"
                },
                description: {
                    en: "For some extra time outdoors, Shanganagh Park offers large green spaces, walking paths and recreational areas close to the coast. It is a popular local place for walking and relaxing.",
                    es: "Extenso parque público con senderos arbolados, campos deportivos y áreas infantiles a corta distancia del litoral."
                },
                isFree: true,
                mapsLink: "https://maps.app.goo.gl/WuoKtEHpqxDv1uzq5",
                bg: "place-2.jpg"
            }
        ],
        placesToEat: [],
        bg: "bg-shankill.jpg",
        audioName: {
            en: "Moving to the Coast",
            es: "Mudarse a la costa",
        },
        county: "Co. Dublin"
    },
    {
        stationName: "Woodbrook",
        stationID: -17,
        latitude: 53.22200715166839,
        longitude: -6.1109253282305165,
        travelTimeMinutes: 3,
        mapsLink: "https://maps.app.goo.gl/t5CeEa9Pqk6bfTUz8",
        info: {
            en: "Officially opened on 10 August 2025, Woodbrook is the newest station on the DART network. Located between Shankill and Bray, it was built to serve the growing communities of Woodbrook and Shanganagh and is Ireland's 147th railway station.",
            es: "Inaugurada el 10 de agosto de 2025, es la estación más reciente de la red DART. Situada entre Shankill y Bray para dar servicio a los nuevos desarrollos de Shanganagh, constituye la estación ferroviaria número 147 de Irlanda."
        },
        placesToVisit: [
            {
                important: false,
                name: {
                    en: "Shanganagh Park",
                    es: "Parque Shanganagh"
                },
                description: {
                    en: "For some extra time outdoors, Shanganagh Park offers large green spaces, walking paths and recreational areas close to the coast. It is a popular local place for walking and relaxing.",
                    es: "Extenso parque público con senderos arbolados, campos deportivos y áreas infantiles a corta distancia del litoral."
                },
                isFree: true,
                mapsLink: "https://maps.app.goo.gl/WHTPTTE1DJLu4Fgy6",
                bg: "place-1.jpg"
            }
        ],
        placesToEat: [],
        bg: "bg-woodbrook.jpg",
        audioName: {
            en: "Station Number 147",
            es: "Estación número 147",
        },
        county: "Co. Dublin"
    },
    {
        stationName: "Bray",
        stationID: -18,
        latitude: 53.20416607338605,
        longitude: -6.100430205370975,
        travelTimeMinutes: 7,
        mapsLink: "https://maps.app.goo.gl/RXxXuKD1rV96nWmx5",
        info: {
            en: "Officially opened in 1854 as the terminus of the Dublin & Wicklow Railway. The arrival of the railway transformed Bray from a small village into one of Ireland's most popular seaside resorts, earning it the nickname 'The Brighton of Ireland'. The station joined the DART network in 1984.",
            es: "Inaugurada en 1854 por la Dublin & Wicklow Railway. La llegada del tren convirtió a Bray en el principal destino balneario victoriano del país, apodado 'el Brighton de Irlanda'."
        },
        placesToVisit: [
            {
                important: true,
                name: {
                    en: "Bray Promenade",
                    es: "Paseo Marítimo de Bray"
                },
                description: {
                    en: "A historic Victorian promenade stretching for around one mile along Bray's seafront. Developed as part of the town's transformation into a popular seaside resort, it is now a favourite place for walking, relaxing and enjoying views of Bray Head and the Wicklow Mountains.",
                    es: "Paseo marítimo victoriano de 1,6 km flanqueado por terrazas, quioscos y hoteles frente a la bahía, culminando al pie del monte Bray Head."
                },
                doYouKnow: {
                    en: "The railway continues south from Bray along the cliffs of Bray Head, where tunnels were cut through the rock to carry trains along this dramatic stretch of coastline.",
                    es: "El trazado ferroviario al sur de Bray discurre suspendido sobre los acantilados de Bray Head gracias a una serie de túneles excavados directamente en la roca por Isambard Kingdom Brunel."
                },
                isFree: true,
                walkingTime: "5 min",
                distance: "400 m",
                mapsLink: "https://maps.app.goo.gl/Q6Y78sF6hCsMXFUm6",
                photoSpots: [
                    {
                        name: {
                            en: "Bray Promenade & Bray Head",
                            es: "Paseo de Bray frente al Monte Bray Head"
                        },
                        description: {
                            en: "Capture the classic view of Bray Promenade with the beach and Bray Head rising dramatically in the background.",
                            es: "Consigue la postal clásica del paseo costero con el mar a la izquierda y el imponente relieve de Bray Head de fondo."
                        },
                        photoSpot: "spot-1.jpg"
                    }
                ],
                bg: "place-1.jpg"
            },
            {
                important: false,
                name: {
                    en: "Bray Head",
                    es: "Monte Bray Head"
                },
                description: {
                    en: "Rising above the southern end of Bray Promenade, Bray Head offers panoramic views across Bray, Dublin Bay and the Wicklow coastline. Visitors can follow walking trails towards the summit, where the famous stone cross has stood since 1950.",
                    es: "Promontorio costero de 241 metros accesible por senderos de senderismo, coronado por una cruz de piedra erigida en 1950 con vistas panorámicas a las montañas de Wicklow."
                },
                isFree: true,
                mapsLink: "https://maps.app.goo.gl/NihWt5aaf6ivYx88A",
                bg: "place-2.jpg"
            }
        ],
        placesToEat: [
            {
                important: false,
                name: "Caffe Letterario GattaNera",
                description: {
                    en: "A cosy independent café close to Bray Station, offering Italian-style coffee, homemade treats and a relaxed atmosphere. A great stop for coffee or something sweet before exploring the seafront.",
                    es: "Café de ambiente literario y estilo italiano cercano a la estación, con café expreso y postres artesanales."
                },
                mapsLink: "https://maps.app.goo.gl/L4kwpixsVViS2wxb6",
                bg: "eat-1.jpg"
            },
            {
                important: false,
                name: "Platform Pizza Bar Bray",
                description: {
                    en: "A lively local restaurant near Bray seafront, known for handmade pizzas and a relaxed atmosphere. A good place for lunch or dinner after exploring the promenade.",
                    es: "Restaurante informal famoso por sus pizzas al horno de leña frente al paseo marítimo."
                },
                mapsLink: "https://maps.app.goo.gl/cdMadBnebKzxrZpQ8",
                bg: "eat-2.jpg"
            },
            {
                important: false,
                name: "Butler & Barry",
                description: {
                    en: "A popular gastropub on Bray Promenade, offering food and drinks in a lively seaside setting. A good place to relax after exploring the coast.",
                    es: "Gastropub ubicado sobre la misma orilla del paseo, con cocina contemporánea y vistas panorámicas del mar."
                },
                mapsLink: "https://maps.app.goo.gl/JAvEAXkT9U4EBsTg7",
                bg: "eat-3.jpg"
            },
            {
                important: false,
                name: "McDonald's",
                description: {
                    en: "Not your usual McDonald's! Located inside Bray's historic Town Hall, this is a unique stop for a quick and familiar meal in one of the town's most distinctive buildings.",
                    es: "Ubicado dentro del histórico edificio decimonónico del Ayuntamiento de Bray (Town Hall), considerado una de las sucursales más singulares del mundo."
                },
                mapsLink: "https://maps.app.goo.gl/RmSKNzH295cgTSTR6",
                bg: "eat-4.jpg"
            }
        ],
        bg: "bg-bray.jpg",
        video: "video.mp4",
        audioName: {
            en: "The Victorian Seaside",
            es: "La costa victoriana",
        },
        county: "Co. Wicklow"
    },
    {
        stationName: "Greystones",
        stationID: -19,
        latitude: 53.144123369390705,
        longitude: -6.0608438168026035,
        travelTimeMinutes: 12,
        mapsLink: "https://maps.app.goo.gl/tCpXzmtRGM1XfQVy8",
        info: {
            en: "Officially opened in 1855 as part of the Dublin & Wicklow Railway. Greystones became the southern terminus of the DART in 2000, following the extension of the electrified line from Bray.",
            es: "Inaugurada en 1855 por la Dublin & Wicklow Railway. Pasó a ser la terminal sur de la red electrificada DART en el año 2000 al extenderse el servicio desde Bray."
        },
        placesToVisit: [
            {
                important: true,
                name: {
                    en: "Greystones Harbour & Marina",
                    es: "Puerto y Marina de Greystones"
                },
                description: {
                    en: "A modern harbour and marina developed around Greystones' historic waterfront. Today, it is a lively coastal area with boats, cafés, restaurants and public spaces overlooking the Irish Sea. It is a great place for a relaxing walk by the water.",
                    es: "Puerto deportivo y pesquero reurbanizado con plazas públicas, restaurantes marineros, heladerías y paseos frente al mar de Irlanda."
                },
                doYouKnow: {
                    en: "Greystones only became part of the DART network in 2000, when the electric service was extended south from Bray.",
                    es: "Greystones se integró formalmente en el sistema DART en el año 2000 tras culminarse las obras de electrificación desde Bray."
                },
                isFree: true,
                ticketLink: "https://greystonesharbour.ie/",
                distance: "850 m",
                walkingTime: "11 min",
                mapsLink: "https://maps.app.goo.gl/PnEKNXCrANLrijxY9",
                photoSpots: [
                    {
                        name: {
                            en: "Greystones Harbour & Marina",
                            es: "Marina y Litoral de Greystones"
                        },
                        description: {
                            en: "Capture the harbour and marina with the Irish Sea in the background, combining Greystones' modern waterfront with its coastal landscape.",
                            es: "Fotografía los barcos amarrados y las aguas del mar de Irlanda desde los espigones de la marina."
                        },
                        photoSpot: "spot-1.jpg"
                    }
                ],
                bg: "place-1.jpg"
            },
            {
                important: true,
                name: {
                    en: "Greystones Beach",
                    es: "Playa de Greystones"
                },
                description: {
                    en: "A popular coastal beach with a mix of sand and pebbles, offering open views across the Irish Sea and the Wicklow coastline. It is a popular place for walking, relaxing and sea swimming.",
                    es: "Playa de arena y guijarros orientada al este, muy frecuentada para el baño matutino y paseos frente a la costa de Wicklow."
                },
                isFree: true,
                walkingTime: "5 min",
                distance: "350 m",
                mapsLink: "https://maps.app.goo.gl/TUzPyujsRYa9okUU6",
                bg: "place-2.jpg"
            },
            {
                important: false,
                name: {
                    en: "Bray to Greystones Cliff Walk",
                    es: "Paseo de los Acantilados Bray - Greystones"
                },
                description: {
                    en: "One of Ireland's most scenic coastal walks, following the cliffs between Bray and Greystones. The trail offers spectacular views of the Irish Sea, Bray Head and the Wicklow coastline. (Note: Check the official route status before visiting due to potential safety closures).",
                    es: "Ruta senderista que bordea los acantilados marinos entre ambas localidades (comprobar el estado del sendero previamente ante posibles cierres temporales de seguridad)."
                },
                isFree: true,
                photoSpots: [
                    {
                        name: {
                            en: "Bray to Greystones Cliff Walk",
                            es: "Vistas de los Acantilados hacia el Mar de Irlanda"
                        },
                        description: {
                            en: "Capture panoramic views of the Irish Sea, Bray Head and the dramatic Wicklow coastline from one of Ireland's most scenic coastal walking routes.",
                            es: "Captura el horizonte marino y las laderas escarpadas donde el ferrocarril bordea la montaña."
                        },
                        photoSpot: "spot-2.jpg"
                    }
                ],
                mapsLink: "https://maps.app.goo.gl/nUjrXVtH1vBQ3csR7",
                bg: "place-3.jpg"
            }
        ],
        placesToEat: [
            {
                important: false,
                name: "The Happy Pear",
                description: {
                    en: "A popular local café that started in Greystones, known for colourful plant-based food, coffee and healthy treats. A lively stop in the heart of the town.",
                    es: "Pionero establecimiento vegetariano y de comida saludable nacido en Greystones, un clásico para café y repostería vegana."
                },
                mapsLink: "https://maps.app.goo.gl/se2f2Wbvj16Dw86s5",
                bg: "eat-1.jpg"
            },
            {
                important: false,
                name: "The Hungry Monk",
                description: {
                    en: "A long-established local restaurant in the heart of Greystones, serving Irish and European-style dishes in a cosy setting. A good choice for a relaxed lunch or dinner.",
                    es: "Restaurante tradicional con cuidada bodega y platos clásicos irlandeses y europeos en un ambiente acogedor."
                },
                mapsLink: "https://maps.app.goo.gl/XsFnGpjng3M9nLrx5",
                bg: "eat-2.jpg"
            },
            {
                important: false,
                name: "The Burnaby Pub & Restaurant",
                description: {
                    en: "A traditional local pub close to Greystones Station, offering food and drinks in a relaxed atmosphere. A convenient place to experience the town's local pub culture.",
                    es: "Pub y restaurante tradicional situado frente a la estación de tren, con terraza exterior y comida de taberna."
                },
                mapsLink: "https://maps.app.goo.gl/kX7MrFGcp9K3dNXD8",
                bg: "eat-3.jpg"
            }
        ],
        bg: "bg-greystones.jpg",
        audioName: {
            en: "The Southern Terminus",
            es: "La terminal sur",
        },
        county: "Co. Wicklow"
    }
];