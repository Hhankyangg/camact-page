// Front print first. Labels use the front image's metadata.csv field from CamAct-Benchmark.
// Album keys are public Flickr photostreams. Each flickr value is the original photo ID.
// Original titles, individual source URLs and licensing links are in assets/photos/CREDITS.txt.
window.CamActAlbum = {
  albums: {
    amyzirkle: { creator: "Amy Zirkle", license: "CC BY 2.0" },
    astrout: { creator: "Aaron Strout", license: "CC BY 2.0" },
    davidwiley: { creator: "David Wiley", license: "CC BY 2.0" },
    leyink: { creator: "leyink", license: "CC BY 2.0" },
    walkering: { creator: "Mark Wallace", license: "CC BY 2.0" },
    ilovefremont2001: { creator: "Adam DeClercq", license: "CC BY-NC-SA 2.0" },
    technolote: { creator: "Jessica Meyer", license: "CC BY-NC-SA 2.0" },
    mrfarmfoto: { creator: "astanleyjones", license: "CC BY-NC-SA 2.0" },
  },
  groups: {
    coast: {
      album: "leyink", label: "Apr 2010", field: "datetaken", crop: 1.54,
      photos: [
        { src: "assets/photos/coast.webp", width: 320, height: 240, flickr: "4535081718" },
      ],
    },
    foliage: {
      album: "amyzirkle", label: "Oct 2013", field: "datetaken", crop: 1.03,
      photos: [
        { src: "assets/photos/maple.webp", width: 420, height: 420, flickr: "10251034544" },
        { src: "assets/photos/grove.webp", width: 320, height: 320, flickr: "9001051480" },
      ],
    },
    wetland: {
      album: "technolote", label: "Melbourne", field: "location", crop: 1.24,
      photos: [
        { src: "assets/photos/wetland.webp", width: 500, height: 500, flickr: "6264783062" },
        { src: "assets/photos/umbrella.webp", width: 340, height: 340, flickr: "6264786784" },
      ],
    },
    guitar: {
      album: "mrfarmfoto", label: "Jul 2011", field: "datetaken", crop: 0.75,
      photos: [
        { src: "assets/photos/guitar.webp", width: 332, height: 499, flickr: "5921551226" },
      ],
    },
    pie: {
      album: "amyzirkle", label: "Jul 2013", field: "datetaken", crop: 1.08,
      photos: [
        { src: "assets/photos/rhubarb-pie.webp", width: 420, height: 420, flickr: "9229168458" },
      ],
    },
    abbey: {
      album: "ilovefremont2001", label: "Jedburgh", field: "location", crop: 1.46,
      photos: [
        { src: "assets/photos/abbey.webp", width: 420, height: 280, flickr: "2556985069" },
        { src: "assets/photos/stone-arch.webp", width: 227, height: 340, flickr: "2557806990" },
        { src: "assets/photos/abbey-window.webp", width: 227, height: 340, flickr: "2556983929" },
      ],
    },
    surf: {
      album: "walkering", label: "Ocean Beach", field: "location", crop: 0.88,
      photos: [
        { src: "assets/photos/surf.webp", width: 315, height: 420, flickr: "2507074616" },
        { src: "assets/photos/beach-sunset.webp", width: 340, height: 255, flickr: "2507074430" },
      ],
    },
    harbor: {
      album: "astrout", label: "Bridgton", field: "location", crop: 1.16,
      photos: [
        { src: "assets/photos/harbor.webp", width: 272, height: 272, flickr: "7509356864" },
        { src: "assets/photos/lake-sunset.webp", width: 340, height: 228, flickr: "8018301715" },
      ],
    },
    flowers: {
      album: "technolote", label: "Perth", field: "location", crop: 1.16,
      photos: [
        { src: "assets/photos/bird-of-paradise.webp", width: 380, height: 285, flickr: "2644880466" },
      ],
    },
    lake: {
      album: "davidwiley", label: "Montana", field: "location", crop: 1.48,
      photos: [
        { src: "assets/photos/mountain-lake.webp", width: 420, height: 315, flickr: "4988154944" },
        { src: "assets/photos/glacier-river.webp", width: 255, height: 340, flickr: "4987555913" },
      ],
    },
    lanterns: {
      album: "technolote", label: "Singapore", field: "location", crop: 1.38,
      photos: [
        { src: "assets/photos/chinatown.webp", width: 420, height: 315, flickr: "5418349536" },
      ],
    },
    market: {
      album: "ilovefremont2001", label: "Colmar", field: "location", crop: 1.34,
      photos: [
        { src: "assets/photos/market.webp", width: 499, height: 333, flickr: "3105070807" },
        { src: "assets/photos/market-sign.webp", width: 340, height: 227, flickr: "3118298410" },
      ],
    },
    skyline: {
      album: "astrout", label: "Manhattan", field: "location", crop: 0.95,
      photos: [
        { src: "assets/photos/skyline.webp", width: 244, height: 244, flickr: "9791693576" },
      ],
    },
    brunch: {
      album: "leyink", label: "Mar 2013", field: "datetaken", crop: 1.12,
      photos: [
        { src: "assets/photos/waffles.webp", width: 304, height: 304, flickr: "8521744747" },
      ],
    },
    vineyard: {
      album: "astrout", label: "Napa Valley", field: "location", crop: 1.55,
      photos: [
        { src: "assets/photos/vineyard-lane.webp", width: 420, height: 420, flickr: "6928415182" },
        { src: "assets/photos/vineyard-oak.webp", width: 340, height: 228, flickr: "6941097090" },
        { src: "assets/photos/vine-rows.webp", width: 340, height: 228, flickr: "7087159483" },
      ],
    },
    chicago: {
      album: "ilovefremont2001", label: "Chicago", field: "location", crop: 1.07,
      photos: [
        { src: "assets/photos/chicago-tower.webp", width: 420, height: 254, flickr: "4257592557" },
        { src: "assets/photos/steel-balconies.webp", width: 227, height: 340, flickr: "4252119905" },
      ],
    },
    birds: {
      album: "davidwiley", label: "Oct 2011", field: "datetaken", crop: 0.79,
      photos: [
        { src: "assets/photos/heron.webp", width: 331, height: 499, flickr: "6245632022" },
        { src: "assets/photos/soaring-hawk.webp", width: 340, height: 225, flickr: "5381760727" },
      ],
    },
    succulent: {
      album: "astrout", label: "Oakville", field: "location", crop: 1.28,
      photos: [
        { src: "assets/photos/succulent.webp", width: 272, height: 182, flickr: "6941083892" },
        { src: "assets/photos/vineyard-flowers.webp", width: 340, height: 228, flickr: "6941096810" },
      ],
    },
    rocks: {
      album: "davidwiley", label: "Nov 2010", field: "datetaken", crop: 1.52,
      photos: [
        { src: "assets/photos/red-rock.webp", width: 420, height: 278, flickr: "5207542664" },
      ],
    },
    pier: {
      album: "walkering", label: "Dec 2008", field: "datetaken", crop: 0.82,
      photos: [
        { src: "assets/photos/pier.webp", width: 228, height: 304, flickr: "3149376043" },
      ],
    },
    bicycle: {
      album: "amyzirkle", label: "Vientiane", field: "location", crop: 1.03,
      photos: [
        { src: "assets/photos/red-bicycle.webp", width: 420, height: 420, flickr: "6861614752" },
        { src: "assets/photos/golden-temple.webp", width: 340, height: 254, flickr: "7007759745" },
      ],
    },
    produce: {
      album: "mrfarmfoto", label: "Apr 2010", field: "datetaken", crop: 1.41,
      photos: [
        { src: "assets/photos/vegetables.webp", width: 420, height: 279, flickr: "4540449744" },
      ],
    },
    basilica: {
      album: "mrfarmfoto", label: "Barcelona", field: "location", crop: 0.8,
      photos: [
        { src: "assets/photos/basilica.webp", width: 315, height: 420, flickr: "5475437308" },
        { src: "assets/photos/spire.webp", width: 191, height: 340, flickr: "5474825349" },
        { src: "assets/photos/facade.webp", width: 255, height: 340, flickr: "5484863573" },
      ],
    },
    village: {
      album: "amyzirkle", label: "Rocamadour", field: "location", crop: 1.36,
      photos: [
        { src: "assets/photos/hillside-village.webp", width: 420, height: 314, flickr: "7282451018" },
        { src: "assets/photos/valley-road.webp", width: 254, height: 340, flickr: "7282576826" },
      ],
    },
    desert: {
      album: "leyink", label: "Palm Springs", field: "location", crop: 1.46,
      photos: [
        { src: "assets/photos/desert-ridges.webp", width: 420, height: 315, flickr: "9317253280" },
      ],
    },
    snow: {
      album: "davidwiley", label: "Wyoming", field: "location", crop: 1.45,
      photos: [
        { src: "assets/photos/snow.webp", width: 244, height: 162, flickr: "5677248944" },
      ],
    },
  },
};
