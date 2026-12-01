// Map 1: Flavors Around the World

// Create The Map

const map1 = L.map('map1-map', {
    worldCopyJump: true,
    scrollWheelZoom: false
}).setView([15, 0], 2);

// Add The Basemap

L.tileLayer(
    'https://server.arcgisonline.com/ArcGIS/rest/services/World_Topo_Map/MapServer/tile/{z}/{y}/{x}',
    {
        attribution: 'Tiles &copy; Esri',
        maxZoom: 17
    }
).addTo(map1);

setTimeout(() => map1.invalidateSize(), 200);

// Map Colors

const map1Colors = {
    noData: '#E9D9B8',
    border: '#51483F',
    selected: '#24476A'
};

const map1RegionColors = {
    'North America': '#35669A',
    'South America': '#449C87',
    'Europe': '#80569E',
    'Africa': '#D4A13E',
    'Asia': '#A44260',
    'Oceania': '#CB7952'
};

function map1GetColor(iso) {
    const data = map1FoodData[iso];
    if (iso === "GUF") return map1RegionColors["South America"];

    return data
        ? map1RegionColors[String(data.Continent || "").trim()] || map1Colors.noData
        : map1Colors.noData;
}

// Store The Data

let map1FoodData = {};
let map1WorldGeoJSON = null;
let map1CountryLayer = null;

// Keep Popup Text Safe

function map1EscapeHTML(value) {
    return String(value ?? '')
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;');
}

// Build Country Information

function map1CleanTrade(value) {
    return String(value || '')
        .replace(/\s*\(\s*\$[^)]*\)/g, '')
        .replace(/\bRice, broken\b/gi, 'Broken rice')
        .replace(/\bCoffee, green\b/gi, 'Unroasted coffee beans')
        .replace(/\bFigs, dried\b/gi, 'Dried figs')
        .replace(/\bHazelnuts, shelled\b/gi, 'Shelled hazelnuts')
        .replace(/\bOlives, preserved\b/gi, 'Preserved olives')
        .trim();
}

// ISO Alpha-3 to Alpha-2 Flag Codes
const map1FlagCodes = {
    "ABW": "AW",
    "AFG": "AF",
    "AGO": "AO",
    "AIA": "AI",
    "ALA": "AX",
    "ALB": "AL",
    "AND": "AD",
    "ARE": "AE",
    "ARG": "AR",
    "ARM": "AM",
    "ASM": "AS",
    "ATA": "AQ",
    "ATF": "TF",
    "ATG": "AG",
    "AUS": "AU",
    "AUT": "AT",
    "AZE": "AZ",
    "BDI": "BI",
    "BEL": "BE",
    "BEN": "BJ",
    "BES": "BQ",
    "BFA": "BF",
    "BGD": "BD",
    "BGR": "BG",
    "BHR": "BH",
    "BHS": "BS",
    "BIH": "BA",
    "BLM": "BL",
    "BLR": "BY",
    "BLZ": "BZ",
    "BMU": "BM",
    "BOL": "BO",
    "BRA": "BR",
    "BRB": "BB",
    "BRN": "BN",
    "BTN": "BT",
    "BVT": "BV",
    "BWA": "BW",
    "CAF": "CF",
    "CAN": "CA",
    "CCK": "CC",
    "CHE": "CH",
    "CHL": "CL",
    "CHN": "CN",
    "CIV": "CI",
    "CMR": "CM",
    "COD": "CD",
    "COG": "CG",
    "COK": "CK",
    "COL": "CO",
    "COM": "KM",
    "CPV": "CV",
    "CRI": "CR",
    "CUB": "CU",
    "CUW": "CW",
    "CXR": "CX",
    "CYM": "KY",
    "CYP": "CY",
    "CZE": "CZ",
    "DEU": "DE",
    "DJI": "DJ",
    "DMA": "DM",
    "DNK": "DK",
    "DOM": "DO",
    "DZA": "DZ",
    "ECU": "EC",
    "EGY": "EG",
    "ERI": "ER",
    "ESH": "EH",
    "ESP": "ES",
    "EST": "EE",
    "ETH": "ET",
    "FIN": "FI",
    "FJI": "FJ",
    "FLK": "FK",
    "FRA": "FR",
    "FRO": "FO",
    "FSM": "FM",
    "GAB": "GA",
    "GBR": "GB",
    "GEO": "GE",
    "GGY": "GG",
    "GHA": "GH",
    "GIB": "GI",
    "GIN": "GN",
    "GLP": "GP",
    "GMB": "GM",
    "GNB": "GW",
    "GNQ": "GQ",
    "GRC": "GR",
    "GRD": "GD",
    "GRL": "GL",
    "GTM": "GT",
    "GUF": "GF",
    "GUM": "GU",
    "GUY": "GY",
    "HKG": "HK",
    "HMD": "HM",
    "HND": "HN",
    "HRV": "HR",
    "HTI": "HT",
    "HUN": "HU",
    "IDN": "ID",
    "IMN": "IM",
    "IND": "IN",
    "IOT": "IO",
    "IRL": "IE",
    "IRN": "IR",
    "IRQ": "IQ",
    "ISL": "IS",
    "ISR": "IL",
    "ITA": "IT",
    "JAM": "JM",
    "JEY": "JE",
    "JOR": "JO",
    "JPN": "JP",
    "KAZ": "KZ",
    "KEN": "KE",
    "KGZ": "KG",
    "KHM": "KH",
    "KIR": "KI",
    "KNA": "KN",
    "KOR": "KR",
    "KWT": "KW",
    "LAO": "LA",
    "LBN": "LB",
    "LBR": "LR",
    "LBY": "LY",
    "LCA": "LC",
    "LIE": "LI",
    "LKA": "LK",
    "LSO": "LS",
    "LTU": "LT",
    "LUX": "LU",
    "LVA": "LV",
    "MAC": "MO",
    "MAF": "MF",
    "MAR": "MA",
    "MCO": "MC",
    "MDA": "MD",
    "MDG": "MG",
    "MDV": "MV",
    "MEX": "MX",
    "MHL": "MH",
    "MKD": "MK",
    "MLI": "ML",
    "MLT": "MT",
    "MMR": "MM",
    "MNE": "ME",
    "MNG": "MN",
    "MNP": "MP",
    "MOZ": "MZ",
    "MRT": "MR",
    "MSR": "MS",
    "MTQ": "MQ",
    "MUS": "MU",
    "MWI": "MW",
    "MYS": "MY",
    "MYT": "YT",
    "NAM": "NA",
    "NCL": "NC",
    "NER": "NE",
    "NFK": "NF",
    "NGA": "NG",
    "NIC": "NI",
    "NIU": "NU",
    "NLD": "NL",
    "NOR": "NO",
    "NPL": "NP",
    "NRU": "NR",
    "NZL": "NZ",
    "OMN": "OM",
    "PAK": "PK",
    "PAN": "PA",
    "PCN": "PN",
    "PER": "PE",
    "PHL": "PH",
    "PLW": "PW",
    "PNG": "PG",
    "POL": "PL",
    "PRI": "PR",
    "PRK": "KP",
    "PRT": "PT",
    "PRY": "PY",
    "PSE": "PS",
    "PYF": "PF",
    "QAT": "QA",
    "REU": "RE",
    "ROU": "RO",
    "RUS": "RU",
    "RWA": "RW",
    "SAU": "SA",
    "SDN": "SD",
    "SEN": "SN",
    "SGP": "SG",
    "SGS": "GS",
    "SHN": "SH",
    "SJM": "SJ",
    "SLB": "SB",
    "SLE": "SL",
    "SLV": "SV",
    "SMR": "SM",
    "SOM": "SO",
    "SPM": "PM",
    "SRB": "RS",
    "SSD": "SS",
    "STP": "ST",
    "SUR": "SR",
    "SVK": "SK",
    "SVN": "SI",
    "SWE": "SE",
    "SWZ": "SZ",
    "SXM": "SX",
    "SYC": "SC",
    "SYR": "SY",
    "TCA": "TC",
    "TCD": "TD",
    "TGO": "TG",
    "THA": "TH",
    "TJK": "TJ",
    "TKL": "TK",
    "TKM": "TM",
    "TLS": "TL",
    "TON": "TO",
    "TTO": "TT",
    "TUN": "TN",
    "TUR": "TR",
    "TUV": "TV",
    "TWN": "TW",
    "TZA": "TZ",
    "UGA": "UG",
    "UKR": "UA",
    "UMI": "UM",
    "URY": "UY",
    "USA": "US",
    "UZB": "UZ",
    "VAT": "VA",
    "VCT": "VC",
    "VEN": "VE",
    "VGB": "VG",
    "VIR": "VI",
    "VNM": "VN",
    "VUT": "VU",
    "WLF": "WF",
    "WSM": "WS",
    "XKX": "XK",
    "YEM": "YE",
    "ZAF": "ZA",
    "ZMB": "ZM",
    "ZWE": "ZW"
};

function map1Flag(iso) {
    const code = map1FlagCodes[iso];
    return code ? `<img src="https://flagcdn.com/w80/${code.toLowerCase()}.png" alt="" onerror="this.hidden=true">` : "";
}

function map1BuildCountryHTML(data) {

    const dish = data['Popular Dishes'];
    const description = data['Popular Dishes Details'];

    const imports = map1CleanTrade(
        data['Important Agricultural Imports']
    );

    const exports = map1CleanTrade(
        data['Important Agricultural Exports']
    );

    const recipe = String(data['Recipe Link'] || '').trim();

    const recipeHTML = /^https?:\/\/[^\s]+$/i.test(recipe)
        ? `<a href="${map1EscapeHTML(recipe)}"
              target="_blank"
              rel="noopener noreferrer">Recipe</a>`
        : '';

    return `
        <div class="map1-country-popup">

            <h3>${map1EscapeHTML(data.Country)}</h3>
            <div class="map1-flag" aria-hidden="true">${map1Flag(data.ISO)}</div>
            <div class="map1-continent">${map1EscapeHTML(data.Continent)}</div>
            <hr>

            <div class="map1-dish-label">Popular Dish</div>
            <div class="map1-dish-name">${map1EscapeHTML(dish)}</div>

            <p>${map1EscapeHTML(description)}</p>

            ${recipeHTML}

            <hr>

            <strong>Foods they buy:</strong>
            ${map1EscapeHTML(imports)}
            <div class="map1-trade-gap"></div>

            <strong>Foods they sell:</strong>
            ${map1EscapeHTML(exports)}

        </div>
    `;
}

// Select A Country

function map1SelectCountry(isoCode) {

    const data = map1FoodData[isoCode];

    if (!data || !map1CountryLayer) {
        return;
    }

    const dropdown = document.getElementById(
        'map1-country-select'
    );

    dropdown.value = isoCode;

    map1CountryLayer.eachLayer(layer => {

        const layerISO =
            layer.feature.properties.iso_a3;

        const layerData = map1FoodData[layerISO];

        layer.setStyle({
            fillColor: map1GetColor(layerISO),
            color: layerISO === isoCode
                ? map1Colors.selected
                : map1Colors.border,
            weight: layerISO === isoCode ? 3 : 0.7,
            fillOpacity: layerISO === isoCode
                ? 0.95
                : 0.8
        });

        if (layerISO === isoCode) {

            const bounds = layer.getBounds();

            if (bounds.isValid()) {
                map1.fitBounds(bounds, {
                    paddingTopLeft: [40, 160],
                    paddingBottomRight: [40, 40],
                    maxZoom: 4,
                    animate: false
                });
            }

            if (isoCode === 'FRA') {
                layer.openPopup(L.latLng(46.6, 2.4));
            } else {
                layer.openPopup();
            }
        }
    });
}

// Create The Country Layer

function map1DrawCountries() {

    if (map1CountryLayer) {
        map1.removeLayer(map1CountryLayer);
    }

    map1CountryLayer = L.geoJSON(map1WorldGeoJSON, {

        style: feature => {

            const iso =
                feature.properties.iso_a3;

            const hasData = Boolean(map1FoodData[iso]);

            return {
                color: map1Colors.border,
                weight: 0.7,
                fillColor: map1GetColor(iso),
                fillOpacity: 0.8
            };
        },

        onEachFeature: (feature, layer) => {

            const iso = feature.properties.iso_a3;
            const data = map1FoodData[iso];

            if (iso === 'GUF' && !data) {
                layer.bindPopup('<div class="map1-country-popup"><h3>French Guiana</h3><div class="map1-continent">South America · France</div><hr>No separate food data available.</div>');
            }
            if (data) {

                layer.bindPopup(
                    map1BuildCountryHTML(data),
                    { maxWidth: 320, minWidth: 220, maxHeight: 310, autoPan: true, keepInView: true, autoPanPaddingTopLeft: [55, 25], autoPanPaddingBottomRight: [25, 25] }
                );

                layer.on('click', () => {
                    map1SelectCountry(iso);
                });
            }
        }

    }).addTo(map1);
}

// Fill The Country Dropdown

function map1PopulateDropdown() {

    const dropdown = document.getElementById(
        'map1-country-select'
    );

    dropdown.innerHTML =
        '<option value="">Choose a country...</option>';

    const countries = Object.values(map1FoodData)
        .sort((a, b) =>
            a.Country.localeCompare(b.Country)
        );

    countries.forEach(country => {

        const option = document.createElement('option');

        option.value = country.ISO;
        option.textContent = country.Country;

        dropdown.appendChild(option);
    });

    dropdown.addEventListener('change', () => {

        if (dropdown.value) {
            map1SelectCountry(dropdown.value);
        }
    });
}

// Load The Spreadsheet And Country Shapes

const map1Ready = Promise.all([

    fetch('Data/map1_foods.csv')
        .then(response => {

            if (!response.ok) {
                throw new Error(
                    'Could not load Map 1 food data'
                );
            }

            return response.text();
        }),

    fetch('Data/world-countries.geojson')
        .then(response => {

            if (!response.ok) {
                throw new Error(
                    'Could not load country boundaries'
                );
            }

            return response.json();
        })

])

    .then(([csvText, worldGeoJSON]) => {

        const rows = Papa.parse(csvText, {
            header: true,
            skipEmptyLines: true
        }).data;

        // Separate French Guiana for geographic display on Map 1 only.
        // It remains an overseas department of France.
        const map1Features = [];
        worldGeoJSON.features.forEach(feature => {
            if (feature.properties.iso_a3 === 'FRA' &&
                feature.geometry.type === 'MultiPolygon') {
                const european = [];
                const guiana = [];
                feature.geometry.coordinates.forEach(polygon => {
                    if (polygon[0][0][0] < -40 && polygon[0][0][1] < 15) {
                        guiana.push(polygon);
                    } else {
                        european.push(polygon);
                    }
                });
                map1Features.push({
                    ...feature, geometry: {
                        type: 'MultiPolygon', coordinates: european
                    }                
});
                if (guiana.length) {
                    map1Features.push({
                        ...feature, properties: {
                            ...feature.properties, iso_a3: 'GUF',
                            name: 'French Guiana (France)', continent: 'South America'
                        }, geometry: { type: 'MultiPolygon', coordinates: guiana }                    
});
                }
            } else {
                map1Features.push(feature);
            }
        });
        map1WorldGeoJSON = { ...worldGeoJSON, features: map1Features };

        rows.forEach(row => {

            const iso = String(row['ISO Code'] || '')
                .trim()
                .toUpperCase();

            const countryName = String(row.Country || '')
                .trim();

            const hasFoodInformation = [
                row['Popular Dishes'],
                row['Popular Dishes Details'],
                row['Important Agricultural Imports'],
                row['Important Agricultural Exports']
            ].some(value => String(value || '').trim());

            if (/^[A-Z]{3}$/.test(iso) &&
                countryName &&
                hasFoodInformation) {

                row.ISO = iso;
                row.Country = countryName;

                map1FoodData[iso] = row;
            }
        });

        map1DrawCountries();
        map1PopulateDropdown();

        return `🍽️ Map 1 is serving up some yummy data! ${Object.keys(map1FoodData).length} countries loaded!`;

    })

    .catch(error => {

        console.error(
            'Map 1 loading error:',
            error
        );
    });
