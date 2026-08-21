interface PlaceToVisit {
    important: boolean;
    name: string;
    mapsLink?: string;
    description: string;
    doYouKnow: string | null;
    distance: string;       
    walkingTime: string;    
    isFree: boolean;        
    ticketLink?: string | null;
    photoSpots: PlaceWithMap[] | null;
    bg: string;
}

interface PlaceWithMap {
    important: boolean;
    name: string;
    description: string;
    mapsLink?: string | null;
    bg?: string;
    photoSpot?: string
}

export interface TrainStation {
    stationName: string;
    stationID: number;
    latitude: number;
    longitude: number;
    travelTimeMinutes: number;
    mapsLink: string,
    info: string | null;
    placesToVisit: PlaceToVisit[] | null; 
    placesToEat: PlaceWithMap[] | null; 
    bg: string;
    audioName: string;
    county: string;
}

export const STATIONS = [
    {
        stationName: "Malahide",
        stationID: 12,
        latitude: 53.45076476155085,
        longitude: -6.1565290903337075,
        travelTimeMinutes: 0,
        mapsLink: "https://maps.app.goo.gl/XcFY24rBJ7ArNrUeA",
        info: "Officially opened on 25 May 1844 as part of the Dublin and Drogheda Railway, it is the northern terminus of the electrified DART line. Malahide is of exceptional historical significance as it was the site where the 1600 mm track gauge was first tested and adopted worldwide, subsequently becoming the official standard for all railway lines on the island of Ireland.",
        placesToVisit: [
            {
                important: true,
                name: "Malahide Castle",
                mapsLink: "https://maps.app.goo.gl/rQEqtHipTknjSMqv7",
                description: "Built in the 12th century, Malahide Castle is one of Ireland's oldest castles and one of Dublin's most popular attractions. It was home to the Talbot family for almost 800 years before becoming a public heritage site. Today, visitors can explore its historic rooms on guided tours, stroll through 260 acres of parkland, and enjoy beautiful botanical gardens, a butterfly house, and scenic walking trails. It offers a perfect mix of history, architecture, and nature.",
                doYouKnow: "Every July, Malahide Castle hosts major outdoor concerts featuring world-famous artists, attracting thousands of visitors.",
                distance: "1.1 km",   
                walkingTime: "15 min",   
                isFree: false,
                ticketLink: "https://malahidecastleandgardens.ie/",
                photoSpots: [
                    {
                        name: "Main Entrance & Front Lawn",
                        description: "Capture the castle's iconic façade surrounded by lush gardens. Golden hour provides the best lighting for memorable photos.",
                        photoSpot: "spot-1.jpg",
                    }
                ],
                bg: "place-1.jpg"       
            },
            {
                name: "Casino Model Railway Museum",
                important: true,
                mapsLink: "https://maps.app.goo.gl/tNfFFC541byQyvcs7",
                description: "The Casino Model Railway Museum is home to one of Ireland's finest collections of model trains. Located inside the beautifully restored 19th-century Casino Cottage, the museum showcases the handcrafted railway models created by Cyril Fry alongside interactive exhibits that explore the history and development of Irish railways. Visitors can admire detailed miniature landscapes, historic locomotives, and learn how rail transport shaped Ireland's communities over the years.",
                doYouKnow: "The museum displays around 350 handcrafted model locomotives and carriages, many of them built by railway enthusiast Cyril Fry over several decades.",
                distance: "400 m",   
                walkingTime: "5 min",   
                isFree: false,
                ticketLink: "https://modelrailwaymuseum.ie/",
                photoSpots: [
                    {
                        name: "The Main Model Railway Display",
                        description: "Capture the detailed miniature railway layouts from the viewing platform. The carefully crafted landscapes and working trains make it one of the museum's most photogenic exhibits.",
                        photoSpot: "spot-2.jpg",
                    }
                ],
                bg: "place-2.jpg"  
            }
        ],
        placesToEat: [
            {
                important: false,
                name: "Avoca Malahide",
                description: "A favourite for brunch, homemade cakes and Irish dishes. Located inside the beautiful grounds of Malahide Castle—perfect for a relaxing break after your visit.",
                mapsLink: "https://maps.app.goo.gl/RPEyHsn5dXeCzCPHA",
                bg: "eat-1.jpg"
            },
            {
                important: false,
                name:"The Greedy Goose",
                description: "A family-run Irish tapas restaurant serving creative small plates made with seasonal local ingredients. A perfect spot for a relaxed meal with views of Malahide Marina.",
                mapsLink: "https://maps.app.goo.gl/gins2q9FpNJdM59L9",
                bg: "eat-2.jpg"
            },
            {
                important: false,
                name: "Pappagallino's Ice Cream",
                description: "A local favourite for artisan gelato with a wide variety of flavours—ideal for a sweet treat while exploring the marina or the village.",
                mapsLink: "https://maps.app.goo.gl/s75QMZJZbPewLof88",
                bg: "eat-3.jpg"
            }
        ],
        bg: "bg-malahide.jpg",
        audioName: "AudioName",
        county: "Co. Dublin",
    },
    {
        stationName: "Portmarnock",
        stationID: 11,
        latitude: 53.41774297518807,
        longitude: -6.151207215381527,
        travelTimeMinutes: 4, // Malahide → Portmarnock
        mapsLink: "https://maps.app.goo.gl/eVm5xMAVfoZJqHTQ6",
        info: "Opened on 25 May 1844 by the Dublin and Drogheda Railway Company, the station was completely refurbished for the electrified DART services, which began operating on 10 April 2000. Portmarnock and its beach of fine, compact sand, the Velvet Strand, played a pivotal role in the history of world aviation prior to the opening of commercial aerodromes in Dublin. The beach’s vast expanse was used as a runway for landmark transatlantic flights in the 1930s.",
        placesToVisit: [
            {
                important: false,
                name: "Velvet Strand",
                description: "A beautiful sandy beach with an important place in aviation history. It was used as a runway for famous transatlantic flights in the 1930s, including Jim Mollison's first solo east-to-west flight across the Atlantic in 1932. Look out for the Eccentric Orbit sculpture along the seafront, which remembers these historic flights.",
                bg: "place-1.jpg"       
            },
            {
                name: "Jameson Golf Links",
                important: false,
                description: "A scenic coastal golf course designed by Bernhard Langer and Stan Eby, located on the historic grounds of the former Jameson family estate. ",
                bg: "place-2.jpg"  
            },
        ],
        bg: "bg-portmarnock.jpg",
        audioName: "",
        county: "Co. Dublin",
    },
    {
        stationName: "Clongriffin",
        stationID: 10,
        latitude: 53.40247125617857,
        longitude: -6.148951907971963,
        travelTimeMinutes: 2, // Portmarnock → Clongriffin
        mapsLink: "https://maps.app.goo.gl/FBjZHEem4wAHSzLx5",
        info: "Opened on 19 April 2010 as part of the Dublin North Periphery Development Plan, Clongriffin is incorporated into Iarnród Éireann’s future transport plans as a junction for a proposed direct rail link to Dublin Airport.",
        placesToVisit: [
            {
                important: false,
                name: "Father Collins Park",
                description: "Ireland's first fully sustainable public park, featuring wetlands, native plants and renewable energy systems. A peaceful green space for walking, cycling and outdoor activities.",
                bg: "place-1.jpg"       
            },
        ],
        bg: "bg-clongriffin.jpg",
        audioName: "AudioName",
        county: "Co. Dublin",
    },
    {
        stationName: "Howt Station",
        stationID: 9,
        latitude: 53.38911367928452,
        longitude: -6.074409523157282,
        travelTimeMinutes: 0,
        mapsLink: "https://maps.app.goo.gl/gpowo3oM9Npy68iJA",
        info: "Established on 30 May 1847 as the terminus of the Peninsula Branch Line. It is a terminus station with two platforms that retains the period architecture of the Dublin and Drogheda Railway. The main station building houses shops and restaurants integrated into the listed structure",
        placesToVisit: [
            {
                important: true,
                name: "Howth Historic Harbour",
                mapsLink: "https://maps.app.goo.gl/Mx2bQmH3MGTH7MCq7",
                description: "Howth Harbour has been the heart of the village since the early 19th century. Originally developed as a harbour for fishing and passenger vessels, it is now one of Ireland's busiest fishing ports. Today, visitors can enjoy colourful fishing boats, fresh seafood restaurants, coastal walks and beautiful views across Dublin Bay.",
                doYouKnow: "Ireland's Eye, the small island visible from Howth Harbour, is an important sanctuary for seabirds such as puffins, guillemots and cormorants.",
                distance: "100 m",   
                walkingTime: "1 min",   
                isFree: true,
                photoSpots: [
                    {
                        name: "East Pier & Lighthouse",
                        description: "Walk along the East Pier to capture panoramic views of the harbour, colourful fishing boats and the lighthouse. On clear days, you may also spot Ireland's Eye and even grey seals in the water.",
                        photoSpot: "spot-1.jpg",
                    }
                ],
                bg: "place-1.jpg"       
            },
            {
                name: "Howth Cliff Walk",
                important: true,
                mapsLink: "",
                description: "The Howth Cliff Walk is one of Dublin's most spectacular coastal trails. Starting near Howth Harbour, the route follows dramatic sea cliffs with breathtaking views of Ireland's Eye, Lambay Island, Dublin Bay and the iconic Baily Lighthouse. The most popular loop is approximately 7.8 km and takes around two hours to complete.",
                distance: "750 m",   
                walkingTime: "10 min",   
                isFree: true,
                photoSpots: [
                    {
                        name: "Baily Lighthouse Viewpoint",
                        description: "Capture panoramic views of the Baily Lighthouse, Ireland's Eye and the dramatic cliffs. This is the most iconic viewpoint along the trail.",
                        photoSpot: "spot-2.jpg",
                    }
                ],
                bg: "place-2.jpg"  
            },
            {
                name: "Irish National Transport Museum",
                important: true,
                mapsLink: "https://maps.app.goo.gl/rr7qut5cg9PoXnWS8",
                description: "Located within the historic Howth Castle Demesne, the National Transport Museum of Ireland showcases one of the country's finest collections of vintage transport. The museum features restored trams, buses, fire engines and commercial vehicles, preserving the history of Irish public transport from the late 19th century onwards.",
                doYouKnow: "The museum began with an effort in 1949 to save just three Dublin trams. Today, its collection has grown to more than 100 historic vehicles.",
                distance: "750 m",   
                walkingTime: "10 min",   
                isFree: false,
                ticketLink: "https://www.nationaltransportmuseum.ie/",
                photoSpots: [
                    {
                        name: "Vintage Dublin Trams",
                        description: "The beautifully restored Dublin trams are the museum's highlight and provide one of the best photo opportunities for transport enthusiasts.",
                        photoSpot: "spot-3.jpg",
                    }
                ],
                bg: "place-3.jpg"  
            }
        ],
        placesToEat: [
            {
                important: false,
                name: "Beshoff Bros Howth",
                description: "Grab a takeaway of their famous fish and chips and enjoy it on the benches overlooking Howth Harbour.",
                mapsLink: "https://maps.app.goo.gl/ZkiFTtxy7PQAKJAa7",
                bg: "eat-1.jpg"
            },
            {
                important: false,
                name: "O'Connell's Howth",
                description: "A traditional Irish gastropub offering classic dishes, local beers and a warm atmosphere just steps from the harbour.",
                mapsLink: "https://maps.app.goo.gl/bZpu5Y1VJqbzQo2x7",
                bg: "eat-2.jpg"
            },
            {
                important: false,
                name: "Octopussy's Seafood Tapas",
                description: "A local favourite serving fresh seafood and Mediterranean-style tapas, perfect for sharing after a day by the sea.",
                mapsLink: "https://maps.app.goo.gl/p7U91g5q7F5K7wGH7",
                bg: "eat-3.jpg"
            }
        ],
        bg: "bg-howth.jpg",
        audioName: "AudioName",
        county: "Co. Dublin",
    },
    {
        stationName: "Sutton",
        stationID: 8,
        latitude: 53.392046076551004,
        longitude: -6.115963691825027,
        travelTimeMinutes: 3, // Howth → Sutton
        mapsLink: "https://maps.app.goo.gl/bEHg3VGABacbxhUn9",
        info: "Opened on 30 July 1846 under its original name of Baldoyle and Sutton, it was the only intermediate station built on the original Howth branch line. Sutton was of enormous historical significance as the base of operations for the Hill of Howth Tramway, an electric tourist service that operated between 7 June 1901 and 31 May 1959.",
        placesToVisit: [
            {
                important: false,
                name: "Burrow Beach",
                description: "A peaceful sandy beach with beautiful views of Ireland's Eye, Lambay Island and Howth. A great place for a relaxing walk by the sea",
                bg: "place-1.jpg"
            },
            {
                important: false,
                name: "St Fintan's Cemetery",
                description: "A historic cemetery with the ruins of St Fintan's Church, dating back to medieval times. It is also the resting place of several important Irish figures.",
                bg: "place-2.jpg"
            }
        ],
        bg: "bg-sutton.jpg",
        audioName: "AudioName",
        county: "Co. Dublin",
    },
    {
        stationName: "Bayside",
        stationID: 7,
        latitude: 53.39155289919368,
        longitude: -6.136815455255596,
        travelTimeMinutes: 2, // Sutton → Bayside
        mapsLink: "https://maps.app.goo.gl/GNrnNB8JSY27CtSAA",
        info: "Officially opened on 11 June 1973, Bayside was designed as a stop to serve the urban development that was planned and built as an integrated project on the former agricultural land of Kilbarrack from 1967 onwards.",
        placesToVisit: [
            {
                important: false,
                name: "Bayside Promenade",
                description: "A peaceful coastal path for walking and cycling, with beautiful views towards Howth Head and Ireland's Eye.",
                bg: "place-1.jpg"
            }
        ],
        bg: "bg-bayside.jpg",
        audioName: "AudioName",
        county: "Co. Dublin",
    },
    {
        stationName: "Howth Junction & Donaghmede",
        stationID: 6,
        latitude: 53.391599613159684,
        longitude: -6.155293908266885,
        travelTimeMinutes: 3, // from Clongriffin/Bayside
        mapsLink: "https://maps.app.goo.gl/pNrCentushzN3WpdA",
        info: "Opened on 1 October 1848 by the Dublin and Drogheda Railway under its original name of Howth Junction, this station serves as a key transport hub. Designed to facilitate the transfer of passengers between the Belfast Line express trains and the Howth shuttle services, its name was subsequently changed to reflect the suburban district of Donaghmede.",
        bg: "bg-howth-junction.jpg",
        audioName: "AudioName",
        county: "Co. Dublin",
    },
    {
        stationName: "Kilbarrack",
        stationID: 5,
        latitude: 53.38752719316589,
        longitude: -6.161039621899653,
        travelTimeMinutes: 2,
        mapsLink: "https://maps.app.goo.gl/gWSBFWDC7qsSBoFC7",
        info: "Opened on 1 June 1969 by the state-owned company CIÉ as a basic halt, its original purpose was to serve the residential estates and social housing cooperatives that were springing up in the north of the city. Kilbarrack has strong links to the Irish cultural imagination: the area adjacent to the tracks served as the location for the film adaptation of Roddy Doyle’s novel, The Snapper (1993).",
        placesToVisit: [
            {
                important: false,
                name: "Chapel of Mone",
                description: "The ruins of a medieval church dating from the 12th or early 13th century, built on a site traditionally linked to Saint Berach. Also known as Kilbarrack Church, it has a long connection with Dublin Bay's maritime history.",
                bg: "place-1.jpg"
            }
        ],
        bg: "bg-kilbarrack.jpg",
        audioName: "AudioName",
        county: "Co. Dublin",
    },
    {
        stationName: "Raheny",
        stationID: 4,
        latitude: 53.38159133404296,
        longitude: -6.176357251057298,
        travelTimeMinutes: 3,
        mapsLink: "https://maps.app.goo.gl/Kp6qWzwGhpeX8hgB7",
        info: "Opened to passenger traffic on 25 May 1844 under its original name of Ratheny, it was the first station to be built on the northern section outside the capital’s city centre. The original 1844 masonry building with a slate roof, situated next to the north platform, is listed as a protected historic monument, having been replaced for operational purposes by the modern ticket office on Station Road, built in 1983.",
        placesToVisit: [
            {
                important: false,
                name: "St Anne’s Park",
                description: "Once part of the historic estate of the Guinness family, this large park is known for its beautiful gardens, woodland walks and historic features. The stone shelter over St Anne’s Well can still be seen today.",
                bg: "place-1.jpg"
            },
            {
                important: false,
                name: "St Assam’s Church Ruins",
                description: "Historic church ruins in the heart of Raheny, connected to the area's early Christian past and offering a glimpse into the village's religious history.",
                bg: "place-2.jpg"
            }
        ],
        bg: "bg-raheny.jpg",
        audioName: "AudioName",
        county: "Co. Dublin",
    },
    {
        stationName: "Harmonstown",
        stationID: 3,
        latitude: 53.37867566887719,
        longitude: -6.191306400020809,
        travelTimeMinutes: 2,
        mapsLink: "https://maps.app.goo.gl/4qh7m14DTa3S8MsE7",
        info: "Opened on 27 January 1957 by the Great Northern Railway (Ireland) company, this stop was designed as a halt to serve the developing areas of Artane and northern Raheny. It is of notable interest from a construction history perspective: unlike earlier wooden halt stations, its platforms and shelters were built entirely of reinforced concrete, reflecting the materials used in the post-war period.",
        placesToVisit: [
            {
                important: false,
                name: "St Anne’s Park",
                description: "Once part of the historic estate of the Guinness family, this large park is known for its beautiful gardens, woodland walks and historic features. The stone shelter over St Anne’s Well can still be seen today.",
                bg: "place-1.jpg"
            },
        ],
        bg: "bg-harmonstown.jpg",
        audioName: "AudioName",
        county: "Co. Dublin",
    },
    {
        stationName: "Killester",
        stationID: 2,
        latitude: 53.3730306961074,
        longitude: -6.204276541398725,
        travelTimeMinutes: 2,
        mapsLink: "https://maps.app.goo.gl/mSACrqbPj5a78bC59",
        info: "Originally established on 1 October 1845 by the Dublin and Drogheda Railway, this station was closed on 1 November 1847 due to the drastic fall in passenger numbers caused by the Great Famine. It remained derelict for over 75 years until the Great Northern Railway rebuilt and reopened it on 3 December 1923 at a site situated some two hundred metres north of the original one. This revival was linked to the completion of Killester Garden Village, the largest housing project on the island of Ireland designed specifically to accommodate Irish veterans returning from the First World War.",
        placesToVisit: [
            {
                important: false,
                name: "Killester Garden Village",
                description: "A historic neighbourhood built in the 1920s to provide homes for Irish First World War veterans and their families. Designed as a garden village, the area combines traditional houses, large gardens and green spaces. Look out for the historic Legion Hall in Abbeyfield, built in 1932 as an important meeting place for the local community.",
                bg: "place-1.jpg"
            }
        ],
        bg: "bg-killester.jpg",
        audioName: "AudioName",
        county: "Co. Dublin",
    },
    {
        stationName: "Clontarf Road",
        stationID: 1,
        latitude: 53.36308633425755,
        longitude: -6.227074088558254,
        travelTimeMinutes: 3,
        mapsLink: "https://maps.app.goo.gl/EbwzPPdEgCNqnuEv7",
        info: "Opened for regular service on 1 September 1997, this station is situated on the geographical boundary of the residential districts of Clontarf, Fairview, Marino and East Wall.",
        placesToVisit: [
            {
                important: false,
                name: "Clontarf Castle",
                description: "A historic castle with roots dating back to the 12th century, rebuilt in the 19th century and now operating as a hotel. Visitors can explore its historic interiors, enjoy its restaurants and bars, or ask at reception for the Art Trail map. No general admission ticket is required",
                bg: "place-1.jpg"
            },
            {
                important: false,
                name: "Fairview Park",
                description: "A large urban park near the station, created on land reclaimed from the sea in the early 20th century. Today, it offers open green spaces, walking paths and sports facilities.",
                bg: "place-2.jpg"
            }
        ],
        bg: "bg-clontarf.jpg",
        audioName: "AudioName",
        county: "Co. Dublin",
    },
    {
        stationName: "Dublin Connolly",
        stationID: 0,
        latitude: 53.35250012649058,
        longitude: -6.247950804149192,
        travelTimeMinutes: 6,
        mapsLink: "https://maps.app.goo.gl/2YMDTgpPM71JjiZH6",
        info: "Opened on 29 November 1844 by the Dublin and Drogheda Railway Company under the original name of Dublin Station, the complex was renamed Amiens Street Station in 1854 due to its location on that street, and was finally given the name Stáisiún Uí Chonghaile (Connolly) in 1966. Designed with an ornate façade featuring an Italianate-style tower at its centre, it served as the headquarters of the Great Northern Railway (Ireland).",
        placesToVisit: [
            {
                important: true,
                name: "The Irish Emigration Museum",
                mapsLink: "https://maps.app.goo.gl/2F1gLRc4yD3Tajw18",
                description: "An interactive museum that tells the story of Irish emigration and the impact Irish people have had around the world. Explore 20 interactive galleries covering music, science, sport, culture and history through digital displays and personal stories.",
                distance: "350 m",   
                walkingTime: "5 min",   
                isFree: false,
                ticketLink: "https://epicchq.com/visit/tickets-and-tours/",
                photoSpots: [
                    {
                        name: "World Poverty Stone",
                        description: "A commemorative stone to mark International Day for the Eradication of Poverty has been unveiled in Dublin today.",
                        photoSpot: "spot-1.jpg",
                    }
                ],
                bg: "place-1.jpg"       
            },
            {
                important: true,
                name: "The CHQ Building",
                mapsLink: "https://maps.app.goo.gl/KnJTCKGqsgiR96LV8",
                description: "Built around 1820, this historic warehouse was originally used to store valuable goods such as tobacco, tea and spirits. Its impressive cast-iron structure was designed to reduce the risk of fire and is an important example of Dublin’s industrial heritage.",
                distance: "400 m",   
                walkingTime: "5 min",   
                isFree: true,
                photoSpots: [
                    {
                        name: "CHQ Dublin",
                        description: "Capture the historic cast-iron structure inside CHQ, where 19th-century industrial architecture meets modern Dublin.",
                        photoSpot: "spot-2.jpg",
                    }
                ],
                bg: "place-2.jpg"       
            }
        ],
        placesToEat: [
            {
                important: false,
                name: "The Brew Dock",
                description: "A lively pub just beside Connolly Station, offering craft beers and classic pub food. A good place to relax and enjoy the atmosphere of a traditional Dublin pub.",
                mapsLink: "https://maps.app.goo.gl/J8nnsm4p6eup8HUL6",
                bg: "eat-1.jpg"
            },
            {
                important: false,
                name: "Urban Brewing",
                description: "Located inside the historic CHQ Building, this restaurant and brewery offers lunch, dinner and weekend brunch, with a wide selection of craft beers.",
                mapsLink: "https://maps.app.goo.gl/UvoL7uoa1GvkJx9p9",
                bg: "eat-2.jpg"
            },
            {
                important: false,
                name: "Roasted Bean Cafe",
                description: "A cosy local café near Connolly Station, perfect for breakfast, coffee or a quick bite before exploring the city.",
                mapsLink: "https://maps.app.goo.gl/u9ZBDWxyNsUcEBux8",
                bg: "eat-3.jpg"
            }
        ],
        bg: "bg-connolly.jpg",
        audioName: "AudioName",
        county: "Co. Dublin",
    },
    {
        stationName: "Tara Street",
        stationID: -1,
        latitude: 53.347199737673265,
        longitude: -6.254369443169844,
        travelTimeMinutes: 3,
        mapsLink: "https://maps.app.goo.gl/68hG124q8wCWxQaL6",
        info: "Opened on 1 May 1891 by the City of Dublin Junction Railway Company, Tara Street is a purely urban through station built on viaducts. It was constructed to connect the southern lines with the Amiens Street terminus (now Connolly) to ensure the swift flow of the transatlantic postal service. The site is currently the subject of a redevelopment plan that envisages integrating the station into a 22-storey, 88-metre-high office and hotel tower. A direct connection to the future underground route of the MetroLink network is also planned.",
        placesToVisit: [
            {
                important: true,
                name: "Loopline Bridge",
                mapsLink: "https://maps.app.goo.gl/amDJb5ZF44kz5CDh6",
                description: "Designed by the engineer John Chaloner Smith for the Dublin, Wicklow and Wexford Railway, this metal bridge with crossed truss girders spanning the River Liffey sparked huge public controversy from the moment it was proposed in the 1880s, as it permanently obstructed the view of the neoclassical masterpiece that is the Custom House. ",
                distance: "650 m",   
                walkingTime: "9 min",   
                isFree: true,
                bg: "place-1.jpg"       
            },
            {
                important: true,
                name: "The Custom House",
                mapsLink: "https://maps.app.goo.gl/PdbA9JBD2V1t5FpW6",
                description: "One of Dublin's most impressive neoclassical buildings, designed by James Gandon and completed in 1791. It was badly damaged by fire during the War of Independence in 1921 and was later restored.",
                distance: "400 m",   
                walkingTime: "6 min",   
                isFree: true,
                photoSpots: [
                    {
                        name: "Across the River Liffey",
                        description: "Cross to the south side of the River Liffey for a beautiful view of the Custom House, its dome and neoclassical facade.",
                        photoSpot: "spot-1.jpg",
                    }
                ],
                bg: "place-2.jpg"       
            }
        ],
        bg: "bg-tara.jpg",
        audioName: "AudioName",
        county: "Co. Dublin",
    },
    {
        stationName: "Dublin Pearse",
        stationID: -2,
        latitude: 53.343354307380075,
        longitude: -6.248352226075376,
        travelTimeMinutes: 2,
        mapsLink: "https://maps.app.goo.gl/uqMQj4W2Fz8eyTwu7",
        info: null,
        placesToVisit: null,
        placesToEat: null,
        photoSpots: null,
        bg: "#",
        audioName: "AudioName",
        county: "Co. Dublin",
    },
    {
        stationName: "Grand Canal Dock",
        stationID: -3,
        latitude: 53.33963826356223,
        longitude: -6.237890538626703,
        travelTimeMinutes: 2,
        mapsLink: "https://maps.app.goo.gl/c2k5T8SxJ4utrZRy8",
        info: null,
        placesToVisit: null,
        placesToEat: null,
        photoSpots: null,
        bg: "#",
        audioName: "AudioName",
        county: "Co. Dublin",
    },
    {
        stationName: "Lansdowne Road",
        stationID: -4,
        latitude: 53.33399560248642,
        longitude: -6.229012111050855,
        travelTimeMinutes: 3,
        mapsLink: "https://maps.app.goo.gl/SH5L7yS5r8Y8rwFa8",
        info: null,
        placesToVisit: null,
        placesToEat: null,
        photoSpots: null,
        bg: "#",
        audioName: "AudioName",
        county: "Co. Dublin",
    },
    {
        stationName: "Sandymount",
        stationID: -5,
        latitude: 53.32841665899961,
        longitude: -6.221649743011383,
        travelTimeMinutes: 2,
        mapsLink: "https://maps.app.goo.gl/P7FP2hHcz4mUgT9j9",
        info: null,
        placesToVisit: null,
        placesToEat: null,
        photoSpots: null,
        bg: "#",
        audioName: "AudioName",
        county: "Co. Dublin",
    },
    {
        stationName: "Sydney Parade",
        stationID: -6,
        latitude: 53.32062952913605,
        longitude: -6.211286262872779,
        travelTimeMinutes: 2,
        mapsLink: "https://maps.app.goo.gl/pDusnFm8SuTEhd5t8",
        info: null,
        placesToVisit: null,
        placesToEat: null,
        photoSpots: null,
        bg: "#",
        audioName: "AudioName",
        county: "Co. Dublin",
    },
    {
        stationName: "Booterstown",
        stationID: -7,
        latitude: 53.309980560319666,
        longitude: -6.195190647170853,
        travelTimeMinutes: 3,
        mapsLink: "https://maps.app.goo.gl/dtR23TGN3yciKtDm6",
        info: null,
        placesToVisit: null,
        placesToEat: null,
        photoSpots: null,
        bg: "#",
        audioName: "AudioName",
        county: "Co. Dublin",
    },
    {
        stationName: "Blackrock",
        stationID: -8,
        latitude: 53.302880234353054,
        longitude: -6.178766432644834,
        travelTimeMinutes: 2,
        mapsLink: "https://maps.app.goo.gl/3mqXHK55yehZ1Euj9",
        info: null,
        placesToVisit: null,
        placesToEat: null,
        photoSpots: null,
        bg: "#",
        audioName: "AudioName",
        county: "Co. Dublin",
    },
    {
        stationName: "Seapoint",
        stationID: -9,
        latitude: 53.299172717158925,
        longitude: -6.165204669322299,
        travelTimeMinutes: 2,
        mapsLink: "https://maps.app.goo.gl/xR8xN3iEnSQF7u7C6",
        info: null,
        placesToVisit: null,
        placesToEat: null,
        photoSpots: null,
        bg: "#",
        audioName: "AudioName",
        county: "Co. Dublin",
    },
    {
        stationName: "Salthill & Monkstown",
        stationID: -10,
        latitude: 53.29539301885537,
        longitude: -6.1522147486047665,
        travelTimeMinutes: 2,
        mapsLink: "https://maps.app.goo.gl/Fci8ezL8bDoiM5L47",
        info: null,
        placesToVisit: null,
        placesToEat: null,
        photoSpots: null,
        bg: "#",
        audioName: "AudioName",
        county: "Co. Dublin",
    },
    {
        stationName: "Dun Laoghaire",
        stationID: -11,
        latitude: 53.294852381405626,
        longitude: -6.134612984204888,
        travelTimeMinutes: 2,
        mapsLink: "https://maps.app.goo.gl/NEi8hmofe3X1z2faA",
        info: null,
        placesToVisit: null,
        placesToEat: null,
        photoSpots: null,
        bg: "#",
        audioName: "AudioName",
        county: "Co. Dublin",
    },
    {
        stationName: "Sandycove & Glasthule",
        stationID: -12,
        latitude: 53.28802097689428,
        longitude: -6.127158888436816,
        travelTimeMinutes: 3,
        mapsLink: "https://maps.app.goo.gl/KWWAY2NbMHgzKCaJ8",
        info: null,
        placesToVisit: null,
        placesToEat: null,
        photoSpots: null,
        bg: "#",
        audioName: "AudioName",
        county: "Co. Dublin",
    },
    {
        stationName: "Glenageary",
        stationID: -13,
        latitude: 53.281177798038804,
        longitude: -6.122903814858673,
        travelTimeMinutes: 2,
        mapsLink: "https://maps.app.goo.gl/fRAiXscMk6tTRtry6",
        info: null,
        placesToVisit: null,
        placesToEat: null,
        photoSpots: null,
        bg: "#",
        audioName: "AudioName",
        county: "Co. Dublin",
    },
    {
        stationName: "Dalkey",
        stationID: -14,
        latitude: 53.27575443722303,
        longitude: -6.103648497898297,
        travelTimeMinutes: 3,
        mapsLink: "https://maps.app.goo.gl/gYmWK9tsByyYm1eA8",
        info: null,
        placesToVisit: null,
        placesToEat: null,
        photoSpots: null,
        bg: "#",
        audioName: "AudioName",
        county: "Co. Dublin",
    },
    {
        stationName: "Killiney",
        stationID: -15,
        latitude: 53.25570477355648,
        longitude: -6.113112612686042,
        travelTimeMinutes: 4,
        mapsLink: "https://maps.app.goo.gl/yWWmRBGfWiXWw5Ny5",
        info: null,
        placesToVisit: null,
        placesToEat: null,
        photoSpots: null,
        bg: "#",
        audioName: "AudioName",
        county: "Co. Dublin",
    },
    {
        stationName: "Shankill",
        stationID: -16,
        latitude: 53.23659642117858,
        longitude: -6.117030114639179,
        travelTimeMinutes: 3,
        mapsLink: "https://maps.app.goo.gl/mYLWVW2e5ZV2rwLE8",
        info: null,
        placesToVisit: null,
        placesToEat: null,
        photoSpots: null,
        bg: "#",
        audioName: "AudioName",
        county: "Co. Dublin",
    },
    {
        stationName: "Woodbrook",
        stationID: -17,
        latitude: 53.22200715166839,
        longitude: -6.1109253282305165,
        travelTimeMinutes: 3,
        mapsLink: "https://maps.app.goo.gl/t5CeEa9Pqk6bfTUz8",
        info: null,
        placesToVisit: null,
        placesToEat: null,
        photoSpots: null,
        bg: "#",
        audioName: "AudioName",
        county: "Co. Dublin",
    },
    {
        stationName: "Bray",
        stationID: -18,
        latitude: 53.20416607338605,
        longitude: -6.100430205370975,
        travelTimeMinutes: 7,
        mapsLink: "https://maps.app.goo.gl/RXxXuKD1rV96nWmx5",
        info: null,
        placesToVisit: null,
        placesToEat: null,
        photoSpots: null,
        bg: "#",
        audioName: "AudioName",
        county: "Co. Dublin",
    },
    {
        stationName: "Greystones",
        stationID: -19,
        latitude: 53.144123369390705,
        longitude: -6.0608438168026035,
        travelTimeMinutes: 12,
        mapsLink: "https://maps.app.goo.gl/tCpXzmtRGM1XfQVy8",
        info: null,
        placesToVisit: null,
        placesToEat: null,
        photoSpots: null,
        bg: "#",
        audioName: "AudioName",
        county: "Co. Wicklow",
    },
]