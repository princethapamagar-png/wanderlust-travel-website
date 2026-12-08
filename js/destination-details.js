
// ==================================
// WANDERLUST DESTINATION DATABASE
// ==================================

const destinations = {

    // 1. MOUNT EVEREST

    everest: {
        name: "Mount Everest",
        country: "Nepal",
        subtitle: "Experience the world's highest mountain.",
        image: "images/everest.jpg",

        description:
            "Mount Everest is the highest mountain in the world, located in the Himalayas on the Nepal-China border. It attracts adventurers from around the globe who come to experience its spectacular mountain scenery, Sherpa culture and unforgettable trekking routes.",

        season: "Spring (March–May) and Autumn (September–November) are popular trekking seasons.",

        budget: "Costs depend on trekking route, permits, accommodation and whether you choose a guided expedition. Contact us for a personalized estimate.",

        experience: "High-altitude trekking, mountain photography and Himalayan culture.",

        attractions: [
            {
                title: "Everest Base Camp",
                description: "A famous trekking destination offering spectacular views of the Himalayan mountains."
            },
            {
                title: "Namche Bazaar",
                description: "A beautiful Sherpa town and an important stop for trekkers."
            },
            {
                title: "Kala Patthar",
                description: "A popular viewpoint offering impressive views of Mount Everest."
            }
        ]
    },


    // 2. POKHARA

    pokhara: {
        name: "Pokhara",
        country: "Nepal",
        subtitle: "Discover lakes, mountains and adventure.",
        image: "images/pokhara.jpg",

        description:
            "Pokhara is one of Nepal's most beautiful tourist destinations. Surrounded by the Annapurna mountain range, it is famous for Phewa Lake, peaceful landscapes, adventure activities and stunning Himalayan views.",

        season: "September–November and March–May are popular times to visit.",

        budget: "Your budget depends on accommodation, transportation and adventure activities. Contact us for a personalized estimate.",

        experience: "Boating, paragliding, trekking, sightseeing and mountain photography.",

        attractions: [
            {
                title: "Phewa Lake",
                description: "Enjoy boating and beautiful reflections of the surrounding mountains."
            },
            {
                title: "Sarangkot",
                description: "A famous viewpoint for sunrise and panoramic mountain scenery."
            },
            {
                title: "Devi's Fall",
                description: "Visit one of Pokhara's well-known natural attractions."
            }
        ]
    },


    // 3. CHITWAN

    chitwan: {
        name: "Chitwan",
        country: "Nepal",
        subtitle: "Explore the wilderness of Nepal.",
        image: "images/chitwan.jpg",

        description:
            "Chitwan is famous for its rich wildlife, green landscapes and cultural experiences. Chitwan National Park is a UNESCO World Heritage Site and provides opportunities to discover Nepal's unique natural environment.",

        season: "October–March is generally a popular period for wildlife experiences.",

        budget: "Costs depend on safari activities, accommodation and transportation. Contact us for a personalized estimate.",

        experience: "Jungle safaris, birdwatching, wildlife observation and cultural experiences.",

        attractions: [
            {
                title: "Chitwan National Park",
                description: "Discover Nepal's wildlife and diverse natural habitats."
            },
            {
                title: "Sauraha",
                description: "Explore a popular tourist town near the national park."
            },
            {
                title: "Rapti River",
                description: "Enjoy scenic river experiences and birdwatching."
            }
        ]
    },


    // 4. LUMBINI

    lumbini: {
        name: "Lumbini",
        country: "Nepal",
        subtitle: "Discover the birthplace of Lord Buddha.",
        image: "images/lumbini.jpg",

        description:
            "Lumbini is a significant historical and spiritual destination in Nepal. Recognized as the birthplace of Siddhartha Gautama, Buddha, it attracts visitors interested in Buddhist heritage, peaceful monasteries and cultural history.",

        season: "October–March is generally comfortable for sightseeing.",

        budget: "Costs depend on transportation, accommodation and sightseeing arrangements. Contact us for a personalized estimate.",

        experience: "Heritage sightseeing, monastery visits, meditation and cultural exploration.",

        attractions: [
            {
                title: "Maya Devi Temple",
                description: "Visit the sacred temple associated with the birthplace of Buddha."
            },
            {
                title: "Ashoka Pillar",
                description: "Explore the historic pillar connected to Emperor Ashoka."
            },
            {
                title: "World Peace Pagoda",
                description: "Discover a peaceful monument within the Lumbini area."
            }
        ]
    },


    // 5. BALI

    bali: {
        name: "Bali",
        country: "Indonesia",
        subtitle: "Experience tropical beauty and island culture.",
        image: "images/bali.jpg",

        description:
            "Bali is a beautiful Indonesian island known for tropical beaches, traditional temples, green rice terraces and vibrant cultural experiences. It is a popular destination for relaxation, sightseeing and adventure.",

        season: "April–October is generally considered the drier travel season.",

        budget: "Costs depend on flights, accommodation, activities and travel dates. Contact us for a personalized estimate.",

        experience: "Beach holidays, temple visits, island exploration and water activities.",

        attractions: [
            {
                title: "Uluwatu Temple",
                description: "Discover a beautiful sea temple overlooking the Indian Ocean."
            },
            {
                title: "Ubud",
                description: "Explore traditional culture, art and beautiful rice terraces."
            },
            {
                title: "Kuta Beach",
                description: "Enjoy a popular beach destination known for its lively atmosphere."
            }
        ]
    },


    // 6. SWISS ALPS

    switzerland: {
        name: "Swiss Alps",
        country: "Switzerland",
        subtitle: "Discover breathtaking European mountain scenery.",
        image: "images/switzerland.jpg",

        description:
            "The Swiss Alps are famous for their dramatic mountain peaks, picturesque villages, beautiful lakes and snowy landscapes. Visitors can enjoy scenic train journeys, mountain adventures and peaceful alpine surroundings.",

        season: "June–September for hiking and December–March for winter activities.",

        budget: "Costs depend on flights, accommodation, mountain transport and activities. Contact us for a personalized estimate.",

        experience: "Mountain sightseeing, skiing, hiking and scenic train journeys.",

        attractions: [
            {
                title: "Matterhorn",
                description: "Discover one of the world's most recognizable mountain peaks."
            },
            {
                title: "Jungfraujoch",
                description: "Experience spectacular alpine scenery at a famous mountain destination."
            },
            {
                title: "Interlaken",
                description: "Explore a beautiful town surrounded by lakes and mountains."
            }
        ]
    },


    // 7. TOKYO

    japan: {
        name: "Tokyo",
        country: "Japan",
        subtitle: "Experience the perfect blend of tradition and modern life.",
        image: "images/japan.jpg",

        description:
            "Tokyo is Japan's exciting capital, known for its modern skyline, traditional temples, advanced technology, shopping districts and incredible food culture. It offers a unique mix of historic traditions and contemporary city life.",

        season: "March–May and September–November are popular sightseeing seasons.",

        budget: "Costs depend on flights, accommodation, transport and activities. Contact us for a personalized estimate.",

        experience: "City exploration, shopping, traditional culture and Japanese cuisine.",

        attractions: [
            {
                title: "Tokyo Tower",
                description: "Enjoy impressive views of Tokyo from this famous landmark."
            },
            {
                title: "Shibuya Crossing",
                description: "Experience one of Tokyo's busiest and most recognizable intersections."
            },
            {
                title: "Senso-ji Temple",
                description: "Explore a historic Buddhist temple in the Asakusa district."
            }
        ]
    },


    // 8. DUBAI

    dubai: {
        name: "Dubai",
        country: "United Arab Emirates",
        subtitle: "Explore luxury, architecture and desert adventures.",
        image: "images/dubai.jpg",

        description:
            "Dubai is a modern destination famous for impressive skyscrapers, luxury shopping, beautiful beaches and desert experiences. It combines contemporary attractions with traditional Arabian culture.",

        season: "November–March is generally the most comfortable period for sightseeing.",

        budget: "Costs depend on flights, accommodation, shopping and activities. Contact us for a personalized estimate.",

        experience: "City sightseeing, desert safaris, shopping and luxury experiences.",

        attractions: [
            {
                title: "Burj Khalifa",
                description: "Visit the world's tallest building and enjoy spectacular city views."
            },
            {
                title: "Palm Jumeirah",
                description: "Explore Dubai's famous artificial island development."
            },
            {
                title: "Dubai Desert",
                description: "Experience desert landscapes and exciting safari activities."
            }
        ]
    }

};


// ==================================
// DISPLAY SELECTED DESTINATION
// ==================================

const params = new URLSearchParams(window.location.search);

const selectedPlace = params.get("place");

const destination = destinations[selectedPlace];


// ==================================
// BOOKING BUTTON CONNECTION
// ==================================

const bookingButton = document.getElementById("bookDestination");

if (bookingButton && selectedPlace && destination) {

    bookingButton.href =
        `booking.html?place=${encodeURIComponent(selectedPlace)}`;

}


// ==================================
// CHECK DESTINATION
// ==================================

if (!destination) {

    document.querySelector(".detail-hero-content").innerHTML = `

        <h1>Destination Not Found</h1>

        <p>Please select a destination from our destinations page.</p>

        <a href="destinations.html" class="btn primary-btn">
            View Destinations
        </a>

    `;

} else {


    // ==================================
    // UPDATE PAGE TITLE
    // ==================================

    document.title = destination.name + " | Wanderlust";


    // ==================================
    // DISPLAY DESTINATION IMAGE
    // ==================================

    document.getElementById("detailImage").src =
        destination.image;

    document.getElementById("detailImage").alt =
        destination.name;


    // ==================================
    // DISPLAY DESTINATION INFORMATION
    // ==================================

    document.getElementById("detailCountry").textContent =
        destination.country;

    document.getElementById("detailName").textContent =
        destination.name;

    document.getElementById("detailSubtitle").textContent =
        destination.subtitle;

    document.getElementById("overviewName").textContent =
        destination.name;

    document.getElementById("detailDescription").textContent =
        destination.description;

    document.getElementById("detailSeason").textContent =
        destination.season;

    document.getElementById("detailBudget").textContent =
        destination.budget;

    document.getElementById("detailExperience").textContent =
        destination.experience;


    // ==================================
    // DISPLAY ATTRACTIONS
    // ==================================

    const attractionList =
        document.getElementById("attractionList");

    attractionList.innerHTML = "";

    destination.attractions.forEach(function(attraction) {

        const card = document.createElement("div");

        card.className = "attraction-card";


        const heading = document.createElement("h3");

        heading.textContent = attraction.title;


        const description = document.createElement("p");

        description.textContent = attraction.description;


        card.appendChild(heading);

        card.appendChild(description);


        attractionList.appendChild(card);

    });

}
