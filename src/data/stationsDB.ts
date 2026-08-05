interface PlaceToVisit {
    name: string;
    description: string;
    doYouKnow: string | null;
    distance: string;       
    walkingTime: string;    
    isFree: boolean;        
    ticketLink?: string | null;
    photoSpots: PlaceWithMap[] | null;
}

interface PlaceWithMap {
    name: string;
    description: string;
    mapLink: string;
}

export interface TrainStation {
    stationName: string;
    stationID: number;
    latitude: number;
    longitude: number;
    travelTimeMinutes: number;
    info: string | null;
    placesToVisit: PlaceToVisit[] | null; 
    placesToEat: PlaceWithMap[] | null; 
}

// function stationInfo(station: TrainStation) {
//    return "Info:" + station.stationName
// }

export const STATIONS_DART = [
    {
        stationName: "Malahide",
        stationID: 12,
        latitude: 53.45076476155085,
        longitude: -6.1565290903337075,
        travelTimeMinutes: 0,
        info: "Officially opened on 25 May 1844 as part of the Dublin and Drogheda Railway, it is the northern terminus of the electrified DART line. Malahide is of exceptional historical significance as it was the site where the 1600 mm track gauge was first tested and adopted worldwide, subsequently becoming the official standard for all railway lines on the island of Ireland.",
        placesToVisit: [
            {
                name: "Malahide Castle",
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
                        mapLink: "#"
                    }
                ],       
            },
            {
                name: "Casino Model Railway Museum",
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
                        mapLink: "#"
                    }
                ],  
                
            }
        ],
        placesToEat: [
            {
                name: "Avoca Malahide",
                description: "A favourite for brunch, homemade cakes and Irish dishes. Located inside the beautiful grounds of Malahide Castle—perfect for a relaxing break after your visit.",
                mapLink: "https://maps.app.goo.gl/RPEyHsn5dXeCzCPHA"
            },
            {
                name:"The Greedy Goose",
                description: "A family-run Irish tapas restaurant serving creative small plates made with seasonal local ingredients. A perfect spot for a relaxed meal with views of Malahide Marina.",
                mapLink: "https://maps.app.goo.gl/gins2q9FpNJdM59L9"
            },
            {
                name: "Pappagallino's Ice Cream",
                description: "A local favourite for artisan gelato with a wide variety of flavours—ideal for a sweet treat while exploring the marina or the village.",
                mapLink: "https://maps.app.goo.gl/s75QMZJZbPewLof88"
            }
        ]
    },
    {
        stationName: "Portmarnock",
        stationID: 11,
        latitude: 53.41774297518807,
        longitude: -6.151207215381527,
        travelTimeMinutes: 4, // Malahide → Portmarnock
        info: null,
        placesToVisit: null,
        placesToEat: null,
        photoSpots: null,
    },
    {
        stationName: "Clongriffin",
        stationID: 10,
        latitude: 53.40247125617857,
        longitude: -6.148951907971963,
        travelTimeMinutes: 2, // Portmarnock → Clongriffin
        info: null,
        placesToVisit: null,
        placesToEat: null,
        photoSpots: null,
    },
    {
        stationName: "Howt Station",
        stationID: 9,
        latitude: 53.38911367928452,
        longitude: -6.074409523157282,
        travelTimeMinutes: 0,
        info: null,
        placesToVisit: null,
        placesToEat: null,
        photoSpots: null,
    },
    {
        stationName: "Sutton",
        stationID: 8,
        latitude: 53.392046076551004,
        longitude: -6.115963691825027,
        travelTimeMinutes: 3, // Howth → Sutton
        info: null,
        placesToVisit: null,
        placesToEat: null,
        photoSpots: null,
    },
    {
        stationName: "Bayside",
        stationID: 7,
        latitude: 53.39155289919368,
        longitude: -6.136815455255596,
        travelTimeMinutes: 2, // Sutton → Bayside
        info: null,
        placesToVisit: null,
        placesToEat: null,
        photoSpots: null,
    },
    {
        stationName: "Howth Junction & Donaghmede",
        stationID: 6,
        latitude: 53.391599613159684,
        longitude: -6.155293908266885,
        travelTimeMinutes: 3, // from Clongriffin/Bayside
        info: null,
        placesToVisit: null,
        placesToEat: null,
        photoSpots: null,
    },
    {
        stationName: "Kilbarrack",
        stationID: 5,
        latitude: 53.38752719316589,
        longitude: -6.161039621899653,
        travelTimeMinutes: 2,
        info: null,
        placesToVisit: null,
        placesToEat: null,
        photoSpots: null,
    },
    {
        stationName: "Raheny",
        stationID: 4,
        latitude: 53.38159133404296,
        longitude: -6.176357251057298,
        travelTimeMinutes: 3,
        info: null,
        placesToVisit: null,
        placesToEat: null,
        photoSpots: null,
    },
    {
        stationName: "Harmonstown",
        stationID: 3,
        latitude: 53.37867566887719,
        longitude: -6.191306400020809,
        travelTimeMinutes: 2,
        info: null,
        placesToVisit: null,
        placesToEat: null,
        photoSpots: null,
    },
    {
        stationName: "Killester",
        stationID: 2,
        latitude: 53.3730306961074,
        longitude: -6.204276541398725,
        travelTimeMinutes: 2,
        info: null,
        placesToVisit: null,
        placesToEat: null,
        photoSpots: null,
    },
    {
        stationName: "Clontarf Road",
        stationID: 1,
        latitude: 53.36308633425755,
        longitude: -6.227074088558254,
        travelTimeMinutes: 3,
        info: null,
        placesToVisit: null,
        placesToEat: null,
        photoSpots: null,
    },
    {
        stationName: "Dublin Connolly",
        stationID: 0,
        latitude: 53.35250012649058,
        longitude: -6.247950804149192,
        travelTimeMinutes: 6,
        info: null,
        placesToVisit: null,
        placesToEat: null,
        photoSpots: null,
    },
    {
        stationName: "Tara Street",
        stationID: -1,
        latitude: 53.347199737673265,
        longitude: -6.254369443169844,
        travelTimeMinutes: 3,
        info: null,
        placesToVisit: null,
        placesToEat: null,
        photoSpots: null,
    },
    {
        stationName: "Dublin Pearse",
        stationID: -2,
        latitude: 53.343354307380075,
        longitude: -6.248352226075376,
        travelTimeMinutes: 2,
        info: null,
        placesToVisit: null,
        placesToEat: null,
        photoSpots: null,
    },
    {
        stationName: "Grand Canal Dock",
        stationID: -3,
        latitude: 53.33963826356223,
        longitude: -6.237890538626703,
        travelTimeMinutes: 2,
        info: null,
        placesToVisit: null,
        placesToEat: null,
        photoSpots: null,
    },
    {
        stationName: "Lansdowne Road",
        stationID: -4,
        latitude: 53.33399560248642,
        longitude: -6.229012111050855,
        travelTimeMinutes: 3,
        info: null,
        placesToVisit: null,
        placesToEat: null,
        photoSpots: null,
    },
    {
        stationName: "Sandymount",
        stationID: -5,
        latitude: 53.32841665899961,
        longitude: -6.221649743011383,
        travelTimeMinutes: 2,
        info: null,
        placesToVisit: null,
        placesToEat: null,
        photoSpots: null,
    },
    {
        stationName: "Sydney Parade",
        stationID: -6,
        latitude: 53.32062952913605,
        longitude: -6.211286262872779,
        travelTimeMinutes: 2,
        info: null,
        placesToVisit: null,
        placesToEat: null,
        photoSpots: null,
    },
    {
        stationName: "Booterstown",
        stationID: -7,
        latitude: 53.309980560319666,
        longitude: -6.195190647170853,
        travelTimeMinutes: 3,
        info: null,
        placesToVisit: null,
        placesToEat: null,
        photoSpots: null,
    },
    {
        stationName: "Blackrock",
        stationID: -8,
        latitude: 53.302880234353054,
        longitude: -6.178766432644834,
        travelTimeMinutes: 2,
        info: null,
        placesToVisit: null,
        placesToEat: null,
        photoSpots: null,
    },
    {
        stationName: "Seapoint",
        stationID: -9,
        latitude: 53.299172717158925,
        longitude: -6.165204669322299,
        travelTimeMinutes: 2,
        info: null,
        placesToVisit: null,
        placesToEat: null,
        photoSpots: null,
    },
    {
        stationName: "Salthill & Monkstown",
        stationID: -10,
        latitude: 53.29539301885537,
        longitude: -6.1522147486047665,
        travelTimeMinutes: 2,
        info: null,
        placesToVisit: null,
        placesToEat: null,
        photoSpots: null,
    },
    {
        stationName: "Dún Laoghaire",
        stationID: -11,
        latitude: 53.294852381405626,
        longitude: -6.134612984204888,
        travelTimeMinutes: 2,
        info: null,
        placesToVisit: null,
        placesToEat: null,
        photoSpots: null,
    },
    {
        stationName: "Sandycove & Glasthule",
        stationID: -12,
        latitude: 53.28802097689428,
        longitude: -6.127158888436816,
        travelTimeMinutes: 3,
        info: null,
        placesToVisit: null,
        placesToEat: null,
        photoSpots: null,
    },
    {
        stationName: "Glenageary",
        stationID: -13,
        latitude: 53.281177798038804,
        longitude: -6.122903814858673,
        travelTimeMinutes: 2,
        info: null,
        placesToVisit: null,
        placesToEat: null,
        photoSpots: null,
    },
    {
        stationName: "Dalkey",
        stationID: -14,
        latitude: 53.27575443722303,
        longitude: -6.103648497898297,
        travelTimeMinutes: 3,
        info: null,
        placesToVisit: null,
        placesToEat: null,
        photoSpots: null,
    },
    {
        stationName: "Killiney",
        stationID: -15,
        latitude: 53.25570477355648,
        longitude: -6.113112612686042,
        travelTimeMinutes: 4,
        info: null,
        placesToVisit: null,
        placesToEat: null,
        photoSpots: null,
    },
    {
        stationName: "Shankill",
        stationID: -16,
        latitude: 53.23659642117858,
        longitude: -6.117030114639179,
        travelTimeMinutes: 3,
        info: null,
        placesToVisit: null,
        placesToEat: null,
        photoSpots: null,
    },
    {
        stationName: "Woodbrook",
        stationID: -17,
        latitude: 53.22200715166839,
        longitude: -6.1109253282305165,
        travelTimeMinutes: 3,
        info: null,
        placesToVisit: null,
        placesToEat: null,
        photoSpots: null,
    },
    {
        stationName: "Bray",
        stationID: -18,
        latitude: 53.20416607338605,
        longitude: -6.100430205370975,
        travelTimeMinutes: 7,
        info: null,
        placesToVisit: null,
        placesToEat: null,
        photoSpots: null,
    },
    {
        stationName: "Greystones",
        stationID: -19,
        latitude: 53.144123369390705,
        longitude: -6.0608438168026035,
        travelTimeMinutes: 12,
        info: null,
        placesToVisit: null,
        placesToEat: null,
        photoSpots: null,
    },
]