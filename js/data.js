/*
museum collective - data.js
All of the site's content lives here. main.js reads these arrays and builds
the sidebar and the artist pages, so adding an artist = adding one object.

Citation: starter structure drafted with help from Claude (Anthropic).
*/

// Museums in the sidebar. "id" must match the "museum" field on an artist
// for the link to work; museums with no artist yet show as plain text.
const museums = [
    { id: "dia-beacon", name: "Dia Beacon" },
    { id: "moma", name: "MoMA" },
    { id: "arario", name: "Arario" },
    { id: "noguchi", name: "Noguchi" },
    { id: "the-met", name: "The Met" },
    { id: "smithsonian", name: "Smithsonian" },
    { id: "cooper-hewitt", name: "Cooper Hewitt" },
    { id: "guggenheim", name: "Guggenheim" },
    { id: "newark", name: "Newark" }
];

// Artists, in the order Previous / Next will step through them.
// "bio" can contain simple HTML (<p>, <em>, <blockquote>).
// "inArtistList: false" keeps a page out of the artist list in the
// sidebar (it's still reachable from its museum and Previous / Next).
const artists = [
    {
        id: "tehching-hsieh",
        name: "Tehching Hsieh",
        museum: null, // seen at Dia Beacon, but the Dia Beacon link goes to its own page
        title: "DIA Beacon - Tehching Hsieh",
        bio: `
            <p>At Dia Beacon, inside Tehching Hsieh: Lifeworks 1978–1999, there is a typed
            sheet of paper behind plexiglass, dated July 4, 1983. It reads like a contract,
            and in a way it is one.</p>
            <blockquote>
                <p>“We will stay together for one year and never be alone. We will be in the
                same room at the same time, when we are inside. We will be tied together at
                waist with an 8 foot rope. We will never touch each other during the year.”</p>
            </blockquote>
        `,
        // TODO: add the link to your write-up, e.g. { text: "...", href: "visit.html" }
        note: null,
        works: [
            "One Year Performance 1980–1981 (Time Clock Piece), 1980–81",
            "One Year Performance 1981–1982 (Outdoor Piece), 1981–82",
            "Art/Life One Year Performance 1983–1984 (Rope Piece), with Linda Montano, 1983–84"
        ],
        images: [
            {
                src: "images/tehching-hsieh/time-clock-portraits.jpg",
                alt: "Rows of film strips showing hundreds of near-identical self-portraits of Tehching Hsieh, one taken each hour"
            },
            {
                src: "images/tehching-hsieh/time-clock-installation.jpg",
                alt: "Dark gallery with walls of punched time cards and a video of Hsieh projected beside a time clock"
            },
            {
                src: "images/tehching-hsieh/outdoor-piece-belongings.jpg",
                alt: "Worn clothes, a backpack, boots and an I Love NY bag laid out on a low gallery platform"
            },
            {
                src: "images/tehching-hsieh/outdoor-piece-poster.jpg",
                alt: "Framed poster for One Year Performance, dated 26 Sept 1981 to 26 Sept 1982, listing the four seasons"
            },
            {
                src: "images/tehching-hsieh/rope-piece-documentation.jpg",
                alt: "Photographs from the Rope Piece above a row of labeled cassette tapes"
            }
        ]
    },
    {
        id: "ron-mueck",
        name: "Ron Mueck",
        museum: null, // MMCA Seoul isn't in the museum list yet
        title: "MMCA Seoul - Ron Mueck",
        bio: `
            <p>Ron Mueck is an Australian sculptor, born in Melbourne in 1958 and based in
            the UK since 1986. His lifelike human figures have changed modern figurative
            sculpture. He plays with scale, making some figures huge and others small, and
            renders every pore, hair and wrinkle in detail. The results feel both real and
            strange, and they ask us to look again at the body, at time and at what it means
            to be alive.</p>
        `,
        note: null,
        works: [
            "In Bed, 2005",
            "Mask II (2002)",
            "Dark Place (2018)",
            "chicken / man (2019)"
        ],
        images: [
            {
                src: "images/ron-mueck/in-bed.jpg",
                ratio: "600 / 760",
                alt: "In Bed: an enormous sculpture of a woman lying in bed under a white sheet, a visitor photographing it for scale"
            },
            {
                src: "images/ron-mueck/mask-ii.mp4",
                poster: "images/ron-mueck/mask-ii-poster.jpg",
                ratio: "600 / 663",
                alt: "Mask II: a giant, hyperreal sleeping face resting sideways on a white plinth"
            },
            {
                src: "images/ron-mueck/dark-place.jpg",
                ratio: "600 / 760",
                alt: "Dark Place: a pale, unsmiling face emerging from complete darkness"
            },
            {
                src: "images/ron-mueck/chicken-man.jpg",
                ratio: "600 / 430",
                alt: "chicken / man: a small old man in his underwear sitting at a table, staring at a white chicken across from him"
            }
        ]
    },
    {
        id: "lee-dong-wook",
        name: "Lee Dong-wook",
        museum: null, // TODO: set to "arario" if you saw this at Arario? (that would move the Arario link here)
        title: "Lee Dong-wook",
        // DRAFT: written by Claude, please check and rewrite in your own words
        bio: `
            <p>Lee Dong-wook is a Korean sculptor, born in Daejeon in 1976. He makes
            tiny, hyperreal human figures out of Sculpey clay and puts them inside
            everyday things: a sardine tin, a stock-cube wrapper, a car badge, a
            glass bottle. The scenes are funny at first and then unsettling, and
            they say something about how lonely and fragile people are in modern life.</p>
        `,
        note: null,
        // DRAFT: check the real titles and years
        works: [
            "TODO: figure in a Mercedes-Benz badge",
            "TODO: flesh",
            "TODO: head in a bottle",
            "TODO: honeycomb tower",
            "TODO: suspended figure",
            "TODO: sardine tin",
            "TODO: STAR stock cube"
        ],
        images: [
            {
                src: "images/lee-dong-wook/lee-dong-wook-bentz.jpg",
                alt: "A tiny naked figure stretched across a Mercedes-Benz hood ornament, its arms and legs forming the star, under a glass dome"
            },
            {
                src: "images/lee-dong-wook/lee-dong-wook-flesh.jpg",
                alt: "A thin, pale sheet like skin pulled tight by fine threads, with a small bump at its center"
            },
            {
                src: "images/lee-dong-wook/lee-dong-wook-head.jpg",
                alt: "A tiny human head hanging from a thread inside a clear glass bottle of water on a wooden shelf"
            },
            {
                src: "images/lee-dong-wook/lee-dong-wook-honey-comb.jpg",
                alt: "A small naked figure standing on top of a tall honeycomb tower, over a spill of yellow resin on a black table"
            },
            {
                src: "images/lee-dong-wook/lee-dong-wook-human.jpg",
                alt: "A tiny figure hanging face-down from a thin wire inside an empty glass tank"
            },
            {
                src: "images/lee-dong-wook/lee-dong-wook-sardine.jpg",
                alt: "An open anchovy tin packed with tiny pale human bodies in rows, next to its blue Sailor brand lid"
            },
            {
                src: "images/lee-dong-wook/lee-dong-wook-star.jpg",
                alt: "A STAR stock cube box beside an unwrapped foil cube with a tiny curled-up human body inside"
            }
        ]
    },
    {
        id: "noguchi",
        name: "Noguchi",
        museum: "noguchi",
        inArtistList: false, // shows under Arario in the museum list instead
        title: "The Noguchi Museum",
        // TODO: rewrite in your own words, like the Ron Mueck bio
        bio: `
            <p>Isamu Noguchi (1904–1988) was a Japanese American sculptor and
            designer. The Noguchi Museum in Long Island City, Queens, which he
            designed and founded, opened in 1985 and shows his sculpture in the
            rooms and garden he made for it.</p>
        `,
        note: null,
        // TODO: one line per photo below, e.g. "Title, 1970"
        works: [
            "TODO: marble spiral",
            "TODO: aluminum figure",
            "TODO: stone stairs",
            "TODO: ceramic houses",
            "TODO: playscape video"
        ],
        images: [
            {
                src: "images/noguchi/marble-stairs.jpg",
                ratio: "1 / 1",
                position: "center bottom", // moves the crop down so the sculpture is centered
                alt: "White marble sculpture of stacked curved slabs forming a spiral staircase around a small arched opening, on a white plinth"
            },
            {
                src: "images/noguchi/aluminum-figure.jpg",
                ratio: "600 / 760",
                alt: "Tall polished aluminum sculpture of angular, limb-like forms casting shadows on a white wall, with a smooth pale stone form on the ledge beside it"
            },
            {
                src: "images/noguchi/stone-stairs.jpg",
                ratio: "600 / 430",
                alt: "Close view into a carved stone opening where small steps climb toward a patch of blue sky"
            },
            {
                src: "images/noguchi/ceramic-houses.jpg",
                ratio: "600 / 760",
                alt: "Small ceramic houses in browns, greys and black arranged on two bright green glass slabs, on a wooden table in front of a window looking out on a pine tree"
            },
            {
                src: "images/noguchi/playscape-web.mp4",
                poster: "images/noguchi/playscape-poster.jpg",
                ratio: "1280 / 2276",
                alt: "Video of a film about Noguchi's playscapes, shown on a small screen mounted on a gallery wall"
            }
        ]
    },
    {
        id: "max-dalton",
        name: "Max Dalton",
        museum: null,
        title: "Max Dalton",
        // DRAFT: written by Claude, please check and rewrite in your own words
        bio: `
            <p>Max Dalton is an illustrator from Argentina. He draws famous films
            and pop culture in a flat, tidy style with soft colors, and often fits a
            whole story into one carefully laid-out picture.</p>
        `,
        note: null,
        // DRAFT: check the real titles on the wall labels
        works: [
            "TODO: Pulp Fiction scene (\u201cDoes he look like a...\u201d)",
            "TODO: Pulp Fiction illuminated page"
        ],
        images: [
            {
                src: "images/max-dalton/does-he-look-like-a-bitch.jpg",
                alt: "Framed print on a terracotta wall: a minimal Pulp Fiction scene of a man in a black suit pointing a gun at a man in a chair, with screenplay text above"
            },
            {
                src: "images/max-dalton/pulp-fiction-mural.jpg",
                alt: "Print styled like a medieval illuminated manuscript, with a grid of Pulp Fiction scenes framed by ornate borders and two columns of gothic text"
            }
        ]
    },
    {
        id: "dia-beacon",
        name: "Dia Beacon",
        museum: "dia-beacon",
        inArtistList: false, // listed as a museum instead
        title: "Dia Beacon",
        // DRAFT: written by Claude, please check and rewrite in your own words
        bio: `
            <p>Dia Beacon is a museum in Beacon, New York, set in a former Nabisco
            box-printing factory. One of its long-term works is Michael Heizer's
            <em>North, East, South, West</em>: four geometric pits of weathering steel
            that drop about twenty feet below the gallery floor.</p>
        `,
        note: null,
        works: [
            "Michael Heizer, North, East, South, West, 1967/2002"
        ],
        images: [
            {
                src: "images/beacon/north-east-south-west.jpg",
                alt: "North, East, South, West: a dark circular opening cut into the concrete floor of a bright gallery with a wall of windows"
            }
        ]
    },
    {
        id: "arario",
        name: "Arario",
        museum: "arario",
        inArtistList: false, // listed as a museum instead
        title: "Arario Museum", // TODO: which branch? e.g. Arario Museum in Space, Seoul
        // DRAFT: written by Claude, please check and rewrite in your own words
        bio: `
            <p>The Arario Museum shows the private collection of the Korean collector
            Kim Chang-il (CI KIM), with Korean and international contemporary art. Its
            Seoul branch, Arario Museum in Space, is in a 1970s brick office building,
            and the art is shown in its small, low rooms.</p>
        `,
        note: null,
        // DRAFT: check artists and titles on the wall labels
        works: [
            "Hyung Koo Kang, Warhol in Astonishment, 2010",
            "TODO: TV sculpture in an acrylic case",
            "TODO: dog sculptures",
            "TODO: neon \u201cDream\u201d work",
            "TODO: red text on the outside wall"
        ],
        images: [
            {
                src: "images/arario/andy-warhol.jpg",
                alt: "A visitor stands before a huge black-and-white painted portrait of Andy Warhol, eyes wide, on a brick wall"
            },
            {
                src: "images/arario/computer-guitar.jpg",
                alt: "A stack of small glowing TV screens and a guitar neck sealed inside a clear acrylic case on a white plinth"
            },
            {
                src: "images/arario/dog-sculpture.jpg",
                alt: "Two lifelike dog sculptures with shaggy fur lying in a narrow brick passage"
            },
            {
                src: "images/arario/dream.jpg",
                alt: "A cracked terracotta block topped with a pale stone head, beside a small red neon sign on a stand"
            },
            {
                src: "images/arario/money.jpg",
                alt: "Lines of red text mounted on the outside wall of a tall building, above a courtyard with trees"
            }
        ]
    },
    {
        id: "newark",
        name: "Newark",
        museum: "newark",
        inArtistList: false, // listed as a museum instead
        title: "TODO: Newark - artist / work name",
        bio: "<p>TODO: add text.</p>",
        note: null,
        works: [
            "TODO: Reflection"
        ],
        images: [
            {
                src: "images/newark/reflection.mp4",
                poster: "images/newark/reflection-poster.jpg",
                ratio: "1200 / 1600",
                alt: "Video looking down into a mirrored box, where rows of small orange-and-yellow figures repeat into a curved, kaleidoscope-like sphere, with a visitor's hand reaching in"
            }
        ]
    }
];
