interface trainStation {
    stationName: string;
    stationID: number;
    latitude: number;
    longitude: number;
}

function stationInfo(station: trainStation) {
    return "Info:" + station.stationName
}

export const STATIONS_DART = [
    {
        stationName: "Malahide",
        stationID: 12,
        latitude: 53.45076476155085,
        longitude: -6.1565290903337075,
    },
    {
        stationName: "Portmarnock",
        stationID: 11,
        latitude: 53.41774297518807,
        longitude: -6.151207215381527,
    },
    {
        stationName: "Clongriffin",
        stationID: 10,
        latitude: 53.40247125617857,
        longitude: -6.148951907971963,
    },
    {
        stationName: "Howt Station",
        stationID: 9,
        latitude: 53.38911367928452,
        longitude: -6.074409523157282,
    },
    {
        stationName: "Sutton",
        stationID: 8,
        latitude: 53.392046076551004,
        longitude: -6.115963691825027,
    },
    {
        stationName: "Bayside",
        stationID: 7,
        latitude: 53.39155289919368,
        longitude: -6.136815455255596,
    },
    {
        stationName: "Howth Junction & Donaghmede",
        stationID: 6,
        latitude: 53.391599613159684,
        longitude: -6.155293908266885,
    },
    {
        stationName: "Kilbarrack",
        stationID: 5,
        latitude: 53.38752719316589,
        longitude: -6.161039621899653,
    },
    {
        stationName: "Raheny",
        stationID: 4,
        latitude: 53.38159133404296,
        longitude: -6.176357251057298,
    },
    {
        stationName: "Harmonstown",
        stationID: 3,
        latitude: 53.37867566887719,
        longitude: -6.191306400020809,
    },
    {
        stationName: "Killester",
        stationID: 2,
        latitude: 53.3730306961074,
        longitude: -6.204276541398725,
    },
    {
        stationName: "Clontarf Road",
        stationID: 1,
        latitude: 53.36308633425755,
        longitude: -6.227074088558254,
    },
    {
        stationName: "Dublin Connolly",
        stationID: 0,
        latitude: 53.35250012649058,
        longitude: -6.247950804149192,
    },
    {
        stationName: "Tara Street",
        stationID: -1,
        latitude: 53.347199737673265,
        longitude: -6.254369443169844,
    },
    {
        stationName: "Dublin Pearse",
        stationID: -2,
        latitude: 53.343354307380075,
        longitude: -6.248352226075376,
    },
    {
        stationName: "Grand Canal Dock",
        stationID: -3,
        latitude: 53.33963826356223,
        longitude: -6.237890538626703,
    },
    {
        stationName: "Lansdowne Road",
        stationID: -4,
        latitude: 53.33399560248642,
        longitude: -6.229012111050855,
    },
    {
        stationName: "Sandymount",
        stationID: -5,
        latitude: 53.32841665899961,
        longitude: -6.221649743011383,
    },
    {
        stationName: "Sydney Parade",
        stationID: -6,
        latitude: 53.32062952913605,
        longitude: -6.211286262872779,
    },
    {
        stationName: "Booterstown",
        stationID: -7,
        latitude: 53.309980560319666,
        longitude: -6.195190647170853,
    },
    {
        stationName: "Blackrock",
        stationID: -8,
        latitude: 53.302880234353054,
        longitude: -6.178766432644834,
    },
    {
        stationName: "Seapoint",
        stationID: -9,
        latitude: 53.299172717158925,
        longitude: -6.165204669322299,
    },
    {
        stationName: "Salthill & Monkstown",
        stationID: -10,
        latitude: 53.29539301885537,
        longitude: -6.1522147486047665,
    },
    {
        stationName: "Dún Laoghaire",
        stationID: -11,
        latitude: 53.294852381405626,
        longitude: -6.134612984204888,
    },
    {
        stationName: "Sandycove & Glasthule",
        stationID: -12,
        latitude: 53.28802097689428,
        longitude: -6.127158888436816,
    },
    {
        stationName: "Glenageary",
        stationID: -13,
        latitude: 53.281177798038804,
        longitude: -6.122903814858673,
    },
    {
        stationName: "Dalkey",
        stationID: -14,
        latitude: 53.27575443722303,
        longitude: -6.103648497898297,
    },
    {
        stationName: "Killiney",
        stationID: -15,
        latitude: 53.25570477355648,
        longitude: -6.113112612686042,
    },
    {
        stationName: "Shankill",
        stationID: -16,
        latitude: 53.23659642117858,
        longitude: -6.117030114639179,
    },
    {
        stationName: "Woodbrook",
        stationID: -17,
        latitude: 53.22200715166839,
        longitude: -6.1109253282305165,
    },
    {
        stationName: "Bray",
        stationID: -18,
        latitude: 53.20416607338605,
        longitude: -6.100430205370975,
    },
    {
        stationName: "Greystones",
        stationID: -19,
        latitude: 53.144123369390705,
        longitude: -6.0608438168026035,
    },
]