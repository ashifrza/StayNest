const sampleListings = [
    {
        "title": "Cliffside Casita near the Sea",
        "description": "Wake to waves in a hillside casita, a short walk from Cadaqués harbor and its swimming coves.",
        "image": {
            "filename": "listingimage",
            "url": "https://images.unsplash.com/photo-1552733407-5d5c46c3bb3b?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTB8fHRyYXZlbHxlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&w=800&q=60"
        },
        "price": 1450,
        "location": "Cadaqués",
        "country": "Spain"
    },
    {
        "title": "Canal-Side Studio in Jordaan",
        "description": "A compact studio with tall windows, a small kitchen, and cafés just around the corner.",
        "image": {
            "filename": "listingimage",
            "url": "https://images.unsplash.com/photo-1501785888041-af3ef285b470?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTh8fHRyYXZlbHxlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&w=800&q=60"
        },
        "price": 1250,
        "location": "Amsterdam",
        "country": "Netherlands"
    },
    {
        "title": "Stone Farmhouse in the Douro Valley",
        "description": "Restored farmhouse among terraced vineyards, with a shaded courtyard and room for long breakfasts.",
        "image": {
            "filename": "listingimage",
            "url": "https://images.unsplash.com/photo-1571896349842-33c89424de2d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8N3x8aG90ZWxzfGVufDB8fDB8fHww&auto=format&fit=crop&w=800&q=60"
        },
        "price": 2300,
        "location": "Peso da Régua",
        "country": "Portugal"
    },
    {
        "title": "Quiet Machiya near a Kyoto Garden",
        "description": "Renovated townhouse with a wooden lattice, courtyard garden, and neighborhood bathhouse nearby.",
        "image": {
            "filename": "listingimage",
            "url": "https://images.unsplash.com/photo-1566073771259-6a8506099945?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8aG90ZWxzfGVufDB8fDB8fHww&auto=format&fit=crop&w=800&q=60"
        },
        "price": 1750,
        "location": "Kyoto",
        "country": "Japan"
    },
    {
        "title": "Harbor Apartment in Old Town",
        "description": "A practical waterfront apartment overlooking fishing boats, near the market and ferry terminal.",
        "image": {
            "filename": "listingimage",
            "url": "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTV8fGhvdGVsc3xlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&w=800&q=60"
        },
        "price": 1150,
        "location": "Hvar",
        "country": "Croatia"
    },
    {
        "title": "Palm Courtyard Guesthouse",
        "description": "A calm room opening onto a leafy courtyard, with a plunge pool behind the medina walls.",
        "image": {
            "filename": "listingimage",
            "url": "https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MjB8fGhvdGVsc3xlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&w=800&q=60"
        },
        "price": 980,
        "location": "Marrakech",
        "country": "Morocco"
    },
    {
        "title": "A-Frame Cabin above the Fjord",
        "description": "Timber cabin with a wood stove, deck, and marked hiking paths nearby.",
        "image": {
            "filename": "listingimage",
            "url": "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTB8fG1vdW50YWlufGVufDB8fDB8fHww&auto=format&fit=crop&w=800&q=60"
        },
        "price": 1850,
        "location": "Flåm",
        "country": "Norway"
    },
    {
        "title": "Bright Flat by the Sunday Market",
        "description": "Light-filled apartment with a dining table, washer, and convenient city train connections.",
        "image": {
            "filename": "listingimage",
            "url": "https://images.unsplash.com/photo-1622396481328-9b1b78cdd9fd?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8c2t5JTIwdmFjYXRpb258ZW58MHx8MHx8fDA%3D&auto=format&fit=crop&w=800&q=60"
        },
        "price": 1050,
        "location": "Chiang Mai",
        "country": "Thailand"
    },
    {
        "title": "Beach Shack on the Garden Route",
        "description": "Relaxed coastal stay with an outdoor shower, braai area, and footpath down to the sand.",
        "image": {
            "filename": "listingimage",
            "url": "https://images.unsplash.com/photo-1502784444187-359ac186c5bb?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTJ8fHNreSUyMHZhY2F0aW9ufGVufDB8fDB8fHww&auto=format&fit=crop&w=800&q=60"
        },
        "price": 1300,
        "location": "Wilderness",
        "country": "South Africa"
    },
    {
        "title": "Adobe Casita in the High Desert",
        "description": "Adobe home with a kiva fireplace, fenced patio, and views of the Sangre de Cristo foothills.",
        "image": {
            "filename": "listingimage",
            "url": "https://images.unsplash.com/photo-1493246507139-91e8fad9978e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mjl8fG1vdW50YWlufGVufDB8fDB8fHww&auto=format&fit=crop&w=800&q=60"
        },
        "price": 1600,
        "location": "Taos",
        "country": "United States"
    },
    {
        "title": "Loft above a Lisbon Bakery",
        "description": "Restored loft with original tile, a small balcony, and fresh bread available downstairs.",
        "image": {
            "filename": "listingimage",
            "url": "https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8Y2FtcGluZ3xlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&w=800&q=60"
        },
        "price": 1400,
        "location": "Lisbon",
        "country": "Portugal"
    },
    {
        "title": "Lakeside Cottage on Lake Bled",
        "description": "A modest cottage with a rowboat, garden table, and lakeside walk to the village.",
        "image": {
            "filename": "listingimage",
            "url": "https://images.unsplash.com/photo-1618140052121-39fc6db33972?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8bG9kZ2V8ZW58MHx8MHx8fDA%3D&auto=format&fit=crop&w=800&q=60"
        },
        "price": 1900,
        "location": "Bled",
        "country": "Slovenia"
    },
    {
        "title": "Family Apartment in Trastevere",
        "description": "Comfortable two-bedroom flat on a quiet lane near neighborhood trattorias and a tram stop.",
        "image": {
            "filename": "listingimage",
            "url": "https://images.unsplash.com/photo-1602088113235-229c19758e9f?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8N3x8YmVhY2glMjB2YWNhdGlvbnxlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&w=800&q=60"
        },
        "price": 1650,
        "location": "Rome",
        "country": "Italy"
    },
    {
        "title": "Hilltop Guesthouse in Ella",
        "description": "Tea-country views from the veranda, with the railway station a short tuk-tuk ride away.",
        "image": {
            "filename": "listingimage",
            "url": "https://images.unsplash.com/photo-1533619239233-6280475a633a?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTR8fHNreSUyMHZhY2F0aW9ufGVufDB8fDB8fHww&auto=format&fit=crop&w=800&q=60"
        },
        "price": 850,
        "location": "Ella",
        "country": "Sri Lanka"
    },
    {
        "title": "Modern Cabin near the Blue Mountains",
        "description": "Well-equipped cabin with a covered deck, barbecue, and forest walks close by.",
        "image": {
            "filename": "listingimage",
            "url": "https://images.unsplash.com/photo-1602391833977-358a52198938?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MzJ8fGNhbXBpbmd8ZW58MHx8MHx8fDA%3D&auto=format&fit=crop&w=800&q=60"
        },
        "price": 1550,
        "location": "Katoomba",
        "country": "Australia"
    },
    {
        "title": "Riad Room near the Fes Medina",
        "description": "A private room facing a tiled courtyard, with a local host nearby to help orient your stay.",
        "image": {
            "filename": "listingimage",
            "url": "https://images.unsplash.com/photo-1521401830884-6c03c1c87ebb?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTJ8fGxvZGdlfGVufDB8fDB8fHww&auto=format&fit=crop&w=800&q=60"
        },
        "price": 900,
        "location": "Fes",
        "country": "Morocco"
    },
    {
        "title": "Seafront Apartment in Nafplio",
        "description": "Breezy apartment with a balcony over the waterfront promenade and a compact kitchen.",
        "image": {
            "filename": "listingimage",
            "url": "https://plus.unsplash.com/premium_photo-1670963964797-942df1804579?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTZ8fGxvZGdlfGVufDB8fDB8fHww&auto=format&fit=crop&w=800&q=60"
        },
        "price": 1350,
        "location": "Nafplio",
        "country": "Greece"
    },
    {
        "title": "Cedar Cabin in the Laurentians",
        "description": "Lake cabin with a screened porch, canoe access, and fireplace for cool evenings.",
        "image": {
            "filename": "listingimage",
            "url": "https://images.unsplash.com/photo-1470165301023-58dab8118cc9?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTl8fGxvZGdlfGVufDB8fDB8fHww&auto=format&fit=crop&w=800&q=60"
        },
        "price": 1750,
        "location": "Mont-Tremblant",
        "country": "Canada"
    },
    {
        "title": "Design Flat in Copenhagen Nørrebro",
        "description": "Calm apartment with bike storage, a stocked kitchen, and independent shops on the block.",
        "image": {
            "filename": "listingimage",
            "url": "https://images.unsplash.com/photo-1585543805890-6051f7829f98?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTl8fGJlYWNoJTIwdmFjYXRpb258ZW58MHx8MHx8fDA%3D&auto=format&fit=crop&w=800&q=60"
        },
        "price": 1550,
        "location": "Copenhagen",
        "country": "Denmark"
    },
    {
        "title": "Garden Bungalow near Ubud",
        "description": "Open-air bungalow in a tropical garden, with a shaded terrace and rice fields nearby.",
        "image": {
            "filename": "listingimage",
            "url": "https://images.unsplash.com/photo-1518684079-3c830dcef090?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8ZHViYWl8ZW58MHx8MHx8fDA%3D&auto=format&fit=crop&w=800&q=60"
        },
        "price": 1200,
        "location": "Ubud",
        "country": "Indonesia"
    },
    {
        "title": "Old Port Loft in Marseille",
        "description": "Renovated loft with exposed beams and full kitchen near the fish market and harbor ferries.",
        "image": {
            "filename": "listingimage",
            "url": "https://images.unsplash.com/photo-1586375300773-8384e3e4916f?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTN8fGxvZGdlfGVufDB8fDB8fHww&auto=format&fit=crop&w=800&q=60"
        },
        "price": 1450,
        "location": "Marseille",
        "country": "France"
    },
    {
        "title": "Mountain Guesthouse in Mestia",
        "description": "Family guesthouse with hearty breakfasts and a sunny balcony facing the Caucasus peaks.",
        "image": {
            "filename": "listingimage",
            "url": "https://images.unsplash.com/photo-1602343168117-bb8ffe3e2e9f?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NXx8dmlsbGF8ZW58MHx8MHx8fDA%3D&auto=format&fit=crop&w=800&q=60"
        },
        "price": 950,
        "location": "Mestia",
        "country": "Georgia"
    },
    {
        "title": "Cottage on the Wild Atlantic Way",
        "description": "Snug cottage with a peat stove, reading nook, and sheltered garden near coastal walks.",
        "image": {
            "filename": "listingimage",
            "url": "https://images.unsplash.com/photo-1488462237308-ecaa28b729d7?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OXx8c2t5JTIwdmFjYXRpb258ZW58MHx8MHx8fDA%3D&auto=format&fit=crop&w=800&q=60"
        },
        "price": 1700,
        "location": "Dingle",
        "country": "Ireland"
    },
    {
        "title": "Canal House Room in Utrecht",
        "description": "Private room in a historic canal home with shared kitchen and walkable station access.",
        "image": {
            "filename": "listingimage",
            "url": "https://images.unsplash.com/photo-1587381420270-3e1a5b9e6904?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTB8fGxvZGdlfGVufDB8fDB8fHww&auto=format&fit=crop&w=800&q=60"
        },
        "price": 1100,
        "location": "Utrecht",
        "country": "Netherlands"
    },
    {
        "title": "Ocean View Casita in Sayulita",
        "description": "Tiled-roof casita with a hammock porch, kitchenette, and beach a few blocks away.",
        "image": {
            "filename": "listingimage",
            "url": "https://images.unsplash.com/photo-1480796927426-f609979314bd?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTV8fHRva3lvfGVufDB8fDB8fHww&auto=format&fit=crop&w=800&q=60"
        },
        "price": 1500,
        "location": "Sayulita",
        "country": "Mexico"
    },
    {
        "title": "Alpine Apartment beside the Matterhorn",
        "description": "Practical apartment with balcony, boot storage, and lifts and village shops within walking distance.",
        "image": {
            "filename": "listingimage",
            "url": "https://images.unsplash.com/photo-1578645510447-e20b4311e3ce?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NDF8fGNhbXBpbmd8ZW58MHx8MHx8fDA%3D&auto=format&fit=crop&w=800&q=60"
        },
        "price": 2400,
        "location": "Zermatt",
        "country": "Switzerland"
    },
    {
        "title": "Traditional Hanok near Bukchon",
        "description": "Updated hanok with heated floors, a quiet courtyard, and cafés and galleries close by.",
        "image": {
            "filename": "listingimage",
            "url": "https://images.unsplash.com/photo-1439066615861-d1af74d74000?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8bGFrZXxlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&w=800&q=60"
        },
        "price": 1800,
        "location": "Seoul",
        "country": "South Korea"
    },
    {
        "title": "Riverfront Bungalow in Luang Prabang",
        "description": "Simple bungalow with a veranda over the river, ceiling fans, and night market nearby.",
        "image": {
            "filename": "listingimage",
            "url": "https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTh8fGxha2V8ZW58MHx8MHx8fDA%3D&auto=format&fit=crop&w=800&q=60"
        },
        "price": 1050,
        "location": "Luang Prabang",
        "country": "Laos"
    },
    {
        "title": "Sailor's Cottage in the Lofoten Islands",
        "description": "Compact red rorbu with harbor views, outdoor gear racks, and a shared pier.",
        "image": {
            "filename": "listingimage",
            "url": "https://images.unsplash.com/photo-1499793983690-e29da59ef1c2?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8YmVhY2glMjBob3VzZXxlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&w=800&q=60"
        },
        "price": 2100,
        "location": "Reine",
        "country": "Norway"
    },
    {
        "title": "Courtyard Apartment in Oaxaca Centro",
        "description": "Local textiles, a shaded patio, and full kitchen near the central market.",
        "image": {
            "filename": "listingimage",
            "url": "https://images.unsplash.com/photo-1552733407-5d5c46c3bb3b?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTB8fHRyYXZlbHxlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&w=800&q=60"
        },
        "price": 1250,
        "location": "Oaxaca",
        "country": "Mexico"
    },
    {
        "title": "Converted Barn near the Cotswolds Way",
        "description": "Stone barn with underfloor heating, a small orchard, and footpaths to nearby villages.",
        "image": {
            "filename": "listingimage",
            "url": "https://images.unsplash.com/photo-1501785888041-af3ef285b470?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTh8fHRyYXZlbHxlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&w=800&q=60"
        },
        "price": 1650,
        "location": "Chipping Campden",
        "country": "United Kingdom"
    },
    {
        "title": "Compact Flat in Shibuya",
        "description": "Tidy city apartment with kitchenette, fast rail access, and a useful planning desk.",
        "image": {
            "filename": "listingimage",
            "url": "https://images.unsplash.com/photo-1571896349842-33c89424de2d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8N3x8aG90ZWxzfGVufDB8fDB8fHww&auto=format&fit=crop&w=800&q=60"
        },
        "price": 1900,
        "location": "Tokyo",
        "country": "Japan"
    },
    {
        "title": "Beachfront Casita in Tulum",
        "description": "Low-key casita with kitchenette and outdoor rinse shower between the sea and shaded terrace.",
        "image": {
            "filename": "listingimage",
            "url": "https://images.unsplash.com/photo-1566073771259-6a8506099945?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8aG90ZWxzfGVufDB8fDB8fHww&auto=format&fit=crop&w=800&q=60"
        },
        "price": 2200,
        "location": "Tulum",
        "country": "Mexico"
    },
    {
        "title": "Vineyard Cottage in Stellenbosch",
        "description": "Guest cottage on a working wine farm, with a private patio and mountain views.",
        "image": {
            "filename": "listingimage",
            "url": "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTV8fGhvdGVsc3xlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&w=800&q=60"
        },
        "price": 1750,
        "location": "Stellenbosch",
        "country": "South Africa"
    },
    {
        "title": "Historic Apartment by Charles Bridge",
        "description": "Renovated apartment with high ceilings and a small kitchen on a walkable Old Town lane.",
        "image": {
            "filename": "listingimage",
            "url": "https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MjB8fGhvdGVsc3xlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&w=800&q=60"
        },
        "price": 1800,
        "location": "Prague",
        "country": "Czechia"
    },
    {
        "title": "Treehouse above the Cloud Forest",
        "description": "Timber cabin on stilts with a covered balcony and guided forest walks available nearby.",
        "image": {
            "filename": "listingimage",
            "url": "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTB8fG1vdW50YWlufGVufDB8fDB8fHww&auto=format&fit=crop&w=800&q=60"
        },
        "price": 1550,
        "location": "Monteverde",
        "country": "Costa Rica"
    },
    {
        "title": "Lake Cottage in the Finnish Lakeland",
        "description": "Wood-heated cottage with private sauna, dock, and rowboat for the quiet shoreline.",
        "image": {
            "filename": "listingimage",
            "url": "https://images.unsplash.com/photo-1622396481328-9b1b78cdd9fd?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8c2t5JTIwdmFjYXRpb258ZW58MHx8MHx8fDA%3D&auto=format&fit=crop&w=800&q=60"
        },
        "price": 1950,
        "location": "Savonlinna",
        "country": "Finland"
    },
    {
        "title": "Sunny Apartment in Le Marais",
        "description": "Fifth-floor walk-up with compact kitchen, dining nook, bakeries, and galleries around the corner.",
        "image": {
            "filename": "listingimage",
            "url": "https://images.unsplash.com/photo-1502784444187-359ac186c5bb?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTJ8fHNreSUyMHZhY2F0aW9ufGVufDB8fDB8fHww&auto=format&fit=crop&w=800&q=60"
        },
        "price": 2050,
        "location": "Paris",
        "country": "France"
    },
    {
        "title": "Desert Guesthouse near Wadi Rum",
        "description": "Private room in a family camp with shaded seating and evening meals arranged with hosts.",
        "image": {
            "filename": "listingimage",
            "url": "https://images.unsplash.com/photo-1493246507139-91e8fad9978e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mjl8fG1vdW50YWlufGVufDB8fDB8fHww&auto=format&fit=crop&w=800&q=60"
        },
        "price": 1350,
        "location": "Wadi Rum",
        "country": "Jordan"
    },
    {
        "title": "Beach Cottage on the Cornish Coast",
        "description": "Whitewashed cottage with a garden gate onto the coastal path and a sheltered beach.",
        "image": {
            "filename": "listingimage",
            "url": "https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8Y2FtcGluZ3xlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&w=800&q=60"
        },
        "price": 1850,
        "location": "St Ives",
        "country": "United Kingdom"
    },
    {
        "title": "Mountain Chalet in the Dolomites",
        "description": "Comfortable chalet with boot room, balcony, and trailheads reachable without driving.",
        "image": {
            "filename": "listingimage",
            "url": "https://images.unsplash.com/photo-1618140052121-39fc6db33972?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8bG9kZ2V8ZW58MHx8MHx8fDA%3D&auto=format&fit=crop&w=800&q=60"
        },
        "price": 2200,
        "location": "Ortisei",
        "country": "Italy"
    },
    {
        "title": "Colonial Guesthouse in Granada",
        "description": "Cool tile floors and an open patio near the old town and lake ferry.",
        "image": {
            "filename": "listingimage",
            "url": "https://images.unsplash.com/photo-1602088113235-229c19758e9f?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8N3x8YmVhY2glMjB2YWNhdGlvbnxlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&w=800&q=60"
        },
        "price": 950,
        "location": "Granada",
        "country": "Nicaragua"
    },
    {
        "title": "Harbor View Flat in Reykjavík",
        "description": "Bright apartment with full kitchen, blackout curtains, and easy walks to harbor and pools.",
        "image": {
            "filename": "listingimage",
            "url": "https://images.unsplash.com/photo-1533619239233-6280475a633a?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTR8fHNreSUyMHZhY2F0aW9ufGVufDB8fDB8fHww&auto=format&fit=crop&w=800&q=60"
        },
        "price": 1850,
        "location": "Reykjavík",
        "country": "Iceland"
    },
    {
        "title": "Thatched Cottage in Kerry",
        "description": "Small rural cottage with a peat stove, garden, and drives to coastal villages and walks.",
        "image": {
            "filename": "listingimage",
            "url": "https://images.unsplash.com/photo-1602391833977-358a52198938?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MzJ8fGNhbXBpbmd8ZW58MHx8MHx8fDA%3D&auto=format&fit=crop&w=800&q=60"
        },
        "price": 1500,
        "location": "Kenmare",
        "country": "Ireland"
    },
    {
        "title": "Riverside House in Hoi An",
        "description": "Family home with bicycles, shaded courtyard, and an easy ride to the lantern-lit old town.",
        "image": {
            "filename": "listingimage",
            "url": "https://images.unsplash.com/photo-1521401830884-6c03c1c87ebb?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTJ8fGxvZGdlfGVufDB8fDB8fHww&auto=format&fit=crop&w=800&q=60"
        },
        "price": 1100,
        "location": "Hoi An",
        "country": "Vietnam"
    },
    {
        "title": "Studio near the Acropolis Museum",
        "description": "Neat air-conditioned studio with balcony and direct metro access around central Athens.",
        "image": {
            "filename": "listingimage",
            "url": "https://plus.unsplash.com/premium_photo-1670963964797-942df1804579?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTZ8fGxvZGdlfGVufDB8fDB8fHww&auto=format&fit=crop&w=800&q=60"
        },
        "price": 1250,
        "location": "Athens",
        "country": "Greece"
    },
    {
        "title": "Lodge beside the Okavango Delta",
        "description": "Small safari lodge with screened rooms, shared meals, and locally guided mokoro trips.",
        "image": {
            "filename": "listingimage",
            "url": "https://images.unsplash.com/photo-1470165301023-58dab8118cc9?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTl8fGxvZGdlfGVufDB8fDB8fHww&auto=format&fit=crop&w=800&q=60"
        },
        "price": 3900,
        "location": "Maun",
        "country": "Botswana"
    },
    {
        "title": "Garden Flat in Notting Hill",
        "description": "Quiet lower-ground apartment with a private patio, washer, and cafés a few blocks away.",
        "image": {
            "filename": "listingimage",
            "url": "https://images.unsplash.com/photo-1585543805890-6051f7829f98?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTl8fGJlYWNoJTIwdmFjYXRpb258ZW58MHx8MHx8fDA%3D&auto=format&fit=crop&w=800&q=60"
        },
        "price": 1950,
        "location": "London",
        "country": "United Kingdom"
    },
    {
        "title": "Surf House in Ericeira",
        "description": "Relaxed shared house with board storage, rinse area, and surf breaks a short drive away.",
        "image": {
            "filename": "listingimage",
            "url": "https://images.unsplash.com/photo-1518684079-3c830dcef090?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8ZHViYWl8ZW58MHx8MHx8fDA%3D&auto=format&fit=crop&w=800&q=60"
        },
        "price": 1350,
        "location": "Ericeira",
        "country": "Portugal"
    },
    {
        "title": "Stone Cottage in Cappadocia",
        "description": "Terrace above the valley, with hosts who can arrange an early balloon transfer.",
        "image": {
            "filename": "listingimage",
            "url": "https://images.unsplash.com/photo-1586375300773-8384e3e4916f?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTN8fGxvZGdlfGVufDB8fDB8fHww&auto=format&fit=crop&w=800&q=60"
        },
        "price": 1500,
        "location": "Göreme",
        "country": "Türkiye"
    },
    {
        "title": "Canal District Apartment in Bruges",
        "description": "Restored apartment with original brickwork and small kitchen on a quiet canal lane.",
        "image": {
            "filename": "listingimage",
            "url": "https://images.unsplash.com/photo-1602343168117-bb8ffe3e2e9f?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NXx8dmlsbGF8ZW58MHx8MHx8fDA%3D&auto=format&fit=crop&w=800&q=60"
        },
        "price": 1550,
        "location": "Bruges",
        "country": "Belgium"
    },
    {
        "title": "Rainforest Bungalow in the Tablelands",
        "description": "Timber bungalow with a screened deck and space to dry hiking gear after waterfall walks.",
        "image": {
            "filename": "listingimage",
            "url": "https://images.unsplash.com/photo-1488462237308-ecaa28b729d7?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OXx8c2t5JTIwdmFjYXRpb258ZW58MHx8MHx8fDA%3D&auto=format&fit=crop&w=800&q=60"
        },
        "price": 1450,
        "location": "Yungaburra",
        "country": "Australia"
    },
    {
        "title": "Old Town Flat in Dubrovnik",
        "description": "Compact stone apartment with air conditioning and washer near the city walls and harbor.",
        "image": {
            "filename": "listingimage",
            "url": "https://images.unsplash.com/photo-1587381420270-3e1a5b9e6904?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTB8fGxvZGdlfGVufDB8fDB8fHww&auto=format&fit=crop&w=800&q=60"
        },
        "price": 1900,
        "location": "Dubrovnik",
        "country": "Croatia"
    },
    {
        "title": "Tea Estate Cottage in Darjeeling",
        "description": "Quiet cottage with a verandah, garden access, and hillside views when the clouds lift.",
        "image": {
            "filename": "listingimage",
            "url": "https://images.unsplash.com/photo-1480796927426-f609979314bd?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTV8fHRva3lvfGVufDB8fDB8fHww&auto=format&fit=crop&w=800&q=60"
        },
        "price": 1000,
        "location": "Darjeeling",
        "country": "India"
    },
    {
        "title": "Modern Condo near Vancouver Seawall",
        "description": "One-bedroom condo with secure bike storage, full kitchen, and waterfront path nearby.",
        "image": {
            "filename": "listingimage",
            "url": "https://images.unsplash.com/photo-1578645510447-e20b4311e3ce?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NDF8fGNhbXBpbmd8ZW58MHx8MHx8fDA%3D&auto=format&fit=crop&w=800&q=60"
        },
        "price": 1750,
        "location": "Vancouver",
        "country": "Canada"
    },
    {
        "title": "Desert Casita in Joshua Tree",
        "description": "Small adobe-style home with shaded outdoor dining and the park entrance a short drive away.",
        "image": {
            "filename": "listingimage",
            "url": "https://images.unsplash.com/photo-1439066615861-d1af74d74000?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8bGFrZXxlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&w=800&q=60"
        },
        "price": 1650,
        "location": "Joshua Tree",
        "country": "United States"
    },
    {
        "title": "Riad Suite near Essaouira Ramparts",
        "description": "Bright suite in a restored riad with rooftop seating and the fishing port down the lane.",
        "image": {
            "filename": "listingimage",
            "url": "https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTh8fGxha2V8ZW58MHx8MHx8fDA%3D&auto=format&fit=crop&w=800&q=60"
        },
        "price": 1150,
        "location": "Essaouira",
        "country": "Morocco"
    },
    {
        "title": "Mountain Guesthouse near Torres del Paine",
        "description": "Warm room with shared facilities, packed lunches, and trail transport arranged by the host.",
        "image": {
            "filename": "listingimage",
            "url": "https://images.unsplash.com/photo-1499793983690-e29da59ef1c2?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8YmVhY2glMjBob3VzZXxlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&w=800&q=60"
        },
        "price": 2450,
        "location": "Puerto Natales",
        "country": "Chile"
    },
    {
        "title": "Apartment by the Grand Canal",
        "description": "Second-floor apartment with canal views, kitchenette, and a vaporetto stop minutes away.",
        "image": {
            "filename": "listingimage",
            "url": "https://images.unsplash.com/photo-1552733407-5d5c46c3bb3b?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTB8fHRyYXZlbHxlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&w=800&q=60"
        },
        "price": 2150,
        "location": "Venice",
        "country": "Italy"
    },
    {
        "title": "Family Bungalow on Nusa Lembongan",
        "description": "Modest bungalow with shaded porch, outdoor shower, and scooter rental available next door.",
        "image": {
            "filename": "listingimage",
            "url": "https://images.unsplash.com/photo-1501785888041-af3ef285b470?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTh8fHRyYXZlbHxlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&w=800&q=60"
        },
        "price": 1250,
        "location": "Nusa Lembongan",
        "country": "Indonesia"
    },
    {
        "title": "Brick Loft in Buenos Aires",
        "description": "Renovated loft with high ceilings, small balcony, and cafés and bookstores nearby.",
        "image": {
            "filename": "listingimage",
            "url": "https://images.unsplash.com/photo-1571896349842-33c89424de2d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8N3x8aG90ZWxzfGVufDB8fDB8fHww&auto=format&fit=crop&w=800&q=60"
        },
        "price": 1200,
        "location": "Buenos Aires",
        "country": "Argentina"
    },
    {
        "title": "Woodland Cabin near Lake Placid",
        "description": "Year-round cabin with wood stove, screened porch, and storage for skis or paddling gear.",
        "image": {
            "filename": "listingimage",
            "url": "https://images.unsplash.com/photo-1566073771259-6a8506099945?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8aG90ZWxzfGVufDB8fDB8fHww&auto=format&fit=crop&w=800&q=60"
        },
        "price": 1700,
        "location": "Lake Placid",
        "country": "United States"
    },
    {
        "title": "Old Town Apartment in Tallinn",
        "description": "Apartment in a quiet courtyard, with exposed stone, modern kitchen, and reliable heating.",
        "image": {
            "filename": "listingimage",
            "url": "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTV8fGhvdGVsc3xlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&w=800&q=60"
        },
        "price": 1300,
        "location": "Tallinn",
        "country": "Estonia"
    },
    {
        "title": "Beach Villa on the Algarve",
        "description": "Spacious villa with shared pool, outdoor dining, and a short drive to quieter coves.",
        "image": {
            "filename": "listingimage",
            "url": "https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MjB8fGhvdGVsc3xlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&w=800&q=60"
        },
        "price": 2250,
        "location": "Lagos",
        "country": "Portugal"
    },
    {
        "title": "Railway Cottage in the Highlands",
        "description": "Compact stone cottage with garden and walking routes, well placed for rail trips west.",
        "image": {
            "filename": "listingimage",
            "url": "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTB8fG1vdW50YWlufGVufDB8fDB8fHww&auto=format&fit=crop&w=800&q=60"
        },
        "price": 1550,
        "location": "Fort William",
        "country": "United Kingdom"
    },
    {
        "title": "Lake Cabin in Queenstown",
        "description": "Warm cabin with a water-facing deck, gear drying room, and a ten-minute drive to town.",
        "image": {
            "filename": "listingimage",
            "url": "https://images.unsplash.com/photo-1622396481328-9b1b78cdd9fd?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8c2t5JTIwdmFjYXRpb258ZW58MHx8MHx8fDA%3D&auto=format&fit=crop&w=800&q=60"
        },
        "price": 2300,
        "location": "Queenstown",
        "country": "New Zealand"
    },
    {
        "title": "Historic Courtyard Stay in Fez",
        "description": "Private room opening onto a tiled courtyard, with breakfast and medina lanes nearby.",
        "image": {
            "filename": "listingimage",
            "url": "https://images.unsplash.com/photo-1502784444187-359ac186c5bb?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTJ8fHNreSUyMHZhY2F0aW9ufGVufDB8fDB8fHww&auto=format&fit=crop&w=800&q=60"
        },
        "price": 850,
        "location": "Fes",
        "country": "Morocco"
    },
    {
        "title": "City Apartment in Singapore's Katong",
        "description": "Practical apartment with kitchenette, washer, and a bus stop for trips downtown.",
        "image": {
            "filename": "listingimage",
            "url": "https://images.unsplash.com/photo-1493246507139-91e8fad9978e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mjl8fG1vdW50YWlufGVufDB8fDB8fHww&auto=format&fit=crop&w=800&q=60"
        },
        "price": 2000,
        "location": "Singapore",
        "country": "Singapore"
    },
    {
        "title": "Farm Cottage in the Tuscan Hills",
        "description": "Guest cottage on an olive farm with a private terrace and dinners by arrangement.",
        "image": {
            "filename": "listingimage",
            "url": "https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8Y2FtcGluZ3xlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&w=800&q=60"
        },
        "price": 2050,
        "location": "Pienza",
        "country": "Italy"
    },
    {
        "title": "Overwater Bungalow on Aitutaki Lagoon",
        "description": "Small bungalow with lagoon access, covered deck, and kayaks shared by a few guest rooms.",
        "image": {
            "filename": "listingimage",
            "url": "https://images.unsplash.com/photo-1618140052121-39fc6db33972?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8bG9kZ2V8ZW58MHx8MHx8fDA%3D&auto=format&fit=crop&w=800&q=60"
        },
        "price": 5200,
        "location": "Aitutaki",
        "country": "Cook Islands"
    },
    {
        "title": "Hillside Apartment in Valparaíso",
        "description": "Colorful apartment with harbor-facing balcony, local art, and a funicular a few streets away.",
        "image": {
            "filename": "listingimage",
            "url": "https://images.unsplash.com/photo-1602088113235-229c19758e9f?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8N3x8YmVhY2glMjB2YWNhdGlvbnxlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&w=800&q=60"
        },
        "price": 1050,
        "location": "Valparaíso",
        "country": "Chile"
    },
    {
        "title": "Snow Lodge in Niseko",
        "description": "Simple ski lodge room with heated boot storage, shared lounge, and lift shuttle access.",
        "image": {
            "filename": "listingimage",
            "url": "https://images.unsplash.com/photo-1533619239233-6280475a633a?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTR8fHNreSUyMHZhY2F0aW9ufGVufDB8fDB8fHww&auto=format&fit=crop&w=800&q=60"
        },
        "price": 2600,
        "location": "Niseko",
        "country": "Japan"
    },
    {
        "title": "Jungle Cabana near Palenque",
        "description": "Screened cabana with fan and mosquito net; local transport to the ruins can be arranged.",
        "image": {
            "filename": "listingimage",
            "url": "https://images.unsplash.com/photo-1602391833977-358a52198938?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MzJ8fGNhbXBpbmd8ZW58MHx8MHx8fDA%3D&auto=format&fit=crop&w=800&q=60"
        },
        "price": 950,
        "location": "Palenque",
        "country": "Mexico"
    },
    {
        "title": "Apartment in Lisbon's Alfama Quarter",
        "description": "Compact flat with a small balcony on steep cobbled streets near tram and riverfront stops.",
        "image": {
            "filename": "listingimage",
            "url": "https://images.unsplash.com/photo-1521401830884-6c03c1c87ebb?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTJ8fGxvZGdlfGVufDB8fDB8fHww&auto=format&fit=crop&w=800&q=60"
        },
        "price": 1350,
        "location": "Lisbon",
        "country": "Portugal"
    },
    {
        "title": "Lakeside Guesthouse in Pokhara",
        "description": "Quiet room with shared garden, breakfast on request, and lake promenade within walking distance.",
        "image": {
            "filename": "listingimage",
            "url": "https://plus.unsplash.com/premium_photo-1670963964797-942df1804579?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTZ8fGxvZGdlfGVufDB8fDB8fHww&auto=format&fit=crop&w=800&q=60"
        },
        "price": 800,
        "location": "Pokhara",
        "country": "Nepal"
    },
    {
        "title": "Desert Camp near Merzouga Dunes",
        "description": "Private tent with proper beds, shared washrooms, and hosted dinner under the night sky.",
        "image": {
            "filename": "listingimage",
            "url": "https://images.unsplash.com/photo-1470165301023-58dab8118cc9?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTl8fGxvZGdlfGVufDB8fDB8fHww&auto=format&fit=crop&w=800&q=60"
        },
        "price": 1200,
        "location": "Merzouga",
        "country": "Morocco"
    },
    {
        "title": "Seaside Apartment in Sorrento",
        "description": "Light apartment with rooftop views, small kitchen, and the marina reachable on foot.",
        "image": {
            "filename": "listingimage",
            "url": "https://images.unsplash.com/photo-1585543805890-6051f7829f98?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTl8fGJlYWNoJTIwdmFjYXRpb258ZW58MHx8MHx8fDA%3D&auto=format&fit=crop&w=800&q=60"
        },
        "price": 1750,
        "location": "Sorrento",
        "country": "Italy"
    },
    {
        "title": "Timber Cabin on Vancouver Island",
        "description": "Secluded cabin with wood stove, covered deck, and beach access along a forest path.",
        "image": {
            "filename": "listingimage",
            "url": "https://images.unsplash.com/photo-1518684079-3c830dcef090?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8ZHViYWl8ZW58MHx8MHx8fDA%3D&auto=format&fit=crop&w=800&q=60"
        },
        "price": 1850,
        "location": "Tofino",
        "country": "Canada"
    },
    {
        "title": "Boutique Guesthouse in Luang Prabang",
        "description": "Private room with balcony, daily housekeeping, and morning alms route on the nearby street.",
        "image": {
            "filename": "listingimage",
            "url": "https://images.unsplash.com/photo-1586375300773-8384e3e4916f?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTN8fGxvZGdlfGVufDB8fDB8fHww&auto=format&fit=crop&w=800&q=60"
        },
        "price": 1150,
        "location": "Luang Prabang",
        "country": "Laos"
    },
    {
        "title": "Sunlit Flat in Södermalm",
        "description": "Well-kept apartment with full kitchen, good transit, and a neighborhood bakery downstairs.",
        "image": {
            "filename": "listingimage",
            "url": "https://images.unsplash.com/photo-1602343168117-bb8ffe3e2e9f?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NXx8dmlsbGF8ZW58MHx8MHx8fDA%3D&auto=format&fit=crop&w=800&q=60"
        },
        "price": 1650,
        "location": "Stockholm",
        "country": "Sweden"
    },
    {
        "title": "Country House near Plitvice Lakes",
        "description": "Family-run guesthouse with garden breakfasts and an early start to the national park.",
        "image": {
            "filename": "listingimage",
            "url": "https://images.unsplash.com/photo-1488462237308-ecaa28b729d7?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OXx8c2t5JTIwdmFjYXRpb258ZW58MHx8MHx8fDA%3D&auto=format&fit=crop&w=800&q=60"
        },
        "price": 1300,
        "location": "Rakovica",
        "country": "Croatia"
    },
    {
        "title": "Beach Cottage in Gili Air",
        "description": "Simple island cottage with shaded veranda, fresh-water shower, and beach a short walk away.",
        "image": {
            "filename": "listingimage",
            "url": "https://images.unsplash.com/photo-1587381420270-3e1a5b9e6904?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTB8fGxvZGdlfGVufDB8fDB8fHww&auto=format&fit=crop&w=800&q=60"
        },
        "price": 1400,
        "location": "Gili Air",
        "country": "Indonesia"
    },
    {
        "title": "Artisan Loft in Roma Norte",
        "description": "Renovated loft with work desk, stocked kitchen, and independent restaurants lining nearby streets.",
        "image": {
            "filename": "listingimage",
            "url": "https://images.unsplash.com/photo-1480796927426-f609979314bd?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTV8fHRva3lvfGVufDB8fDB8fHww&auto=format&fit=crop&w=800&q=60"
        },
        "price": 1500,
        "location": "Mexico City",
        "country": "Mexico"
    },
    {
        "title": "Clifftop Guesthouse in Amalfi",
        "description": "Small room with sea-facing terrace, breakfast included, and steps down to beach and ferry.",
        "image": {
            "filename": "listingimage",
            "url": "https://images.unsplash.com/photo-1578645510447-e20b4311e3ce?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NDF8fGNhbXBpbmd8ZW58MHx8MHx8fDA%3D&auto=format&fit=crop&w=800&q=60"
        },
        "price": 2100,
        "location": "Amalfi",
        "country": "Italy"
    },
    {
        "title": "Riverside Cabin in the Scottish Borders",
        "description": "Simple cabin beside a trout stream with wood stove, fishing access, and long walks nearby.",
        "image": {
            "filename": "listingimage",
            "url": "https://images.unsplash.com/photo-1439066615861-d1af74d74000?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8bGFrZXxlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&w=800&q=60"
        },
        "price": 1350,
        "location": "Peebles",
        "country": "United Kingdom"
    },
    {
        "title": "Bamboo Bungalow in Chiang Rai Hills",
        "description": "Family-run bungalow with covered porch and garden meals near tea farms and walking paths.",
        "image": {
            "filename": "listingimage",
            "url": "https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTh8fGxha2V8ZW58MHx8MHx8fDA%3D&auto=format&fit=crop&w=800&q=60"
        },
        "price": 1000,
        "location": "Chiang Rai",
        "country": "Thailand"
    },
    {
        "title": "Courtyard Home in Seville",
        "description": "Traditional townhouse with cool tiled rooms, private patio, and tapas bars nearby.",
        "image": {
            "filename": "listingimage",
            "url": "https://images.unsplash.com/photo-1499793983690-e29da59ef1c2?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8YmVhY2glMjBob3VzZXxlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&w=800&q=60"
        },
        "price": 1450,
        "location": "Seville",
        "country": "Spain"
    },
    {
        "title": "Alpine Farm Stay near Innsbruck",
        "description": "Guest suite on a working dairy farm with mountain views, hearty breakfasts, and nearby bus.",
        "image": {
            "filename": "listingimage",
            "url": "https://images.unsplash.com/photo-1552733407-5d5c46c3bb3b?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTB8fHRyYXZlbHxlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&w=800&q=60"
        },
        "price": 1550,
        "location": "Innsbruck",
        "country": "Austria"
    },
    {
        "title": "Beachfront Apartment in Noosa",
        "description": "Bright apartment with balcony, shared pool, and beach access across the quiet street.",
        "image": {
            "filename": "listingimage",
            "url": "https://images.unsplash.com/photo-1501785888041-af3ef285b470?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTh8fHRyYXZlbHxlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&w=800&q=60"
        },
        "price": 2200,
        "location": "Noosa",
        "country": "Australia"
    },
    {
        "title": "Traditional House in Gion",
        "description": "Updated wooden townhouse with tatami rooms, compact bath, and a small tea garden.",
        "image": {
            "filename": "listingimage",
            "url": "https://images.unsplash.com/photo-1571896349842-33c89424de2d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8N3x8aG90ZWxzfGVufDB8fDB8fHww&auto=format&fit=crop&w=800&q=60"
        },
        "price": 2050,
        "location": "Kyoto",
        "country": "Japan"
    },
    {
        "title": "City View Studio in Cape Town",
        "description": "Secure studio with kitchenette and desk, near cafés and a direct waterfront bus route.",
        "image": {
            "filename": "listingimage",
            "url": "https://images.unsplash.com/photo-1566073771259-6a8506099945?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8aG90ZWxzfGVufDB8fDB8fHww&auto=format&fit=crop&w=800&q=60"
        },
        "price": 1250,
        "location": "Cape Town",
        "country": "South Africa"
    },
    {
        "title": "Lake House near Annecy",
        "description": "Bright family home with garden seating, bicycle storage, and lake swimming spots nearby.",
        "image": {
            "filename": "listingimage",
            "url": "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTV8fGhvdGVsc3xlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&w=800&q=60"
        },
        "price": 1900,
        "location": "Annecy",
        "country": "France"
    },
    {
        "title": "Coconut Grove Cottage in Kerala",
        "description": "Family cottage among palms and canals, with home-cooked meals and local boat trips available.",
        "image": {
            "filename": "listingimage",
            "url": "https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MjB8fGhvdGVsc3xlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&w=800&q=60"
        },
        "price": 1100,
        "location": "Alappuzha",
        "country": "India"
    },
    {
        "title": "Old Quarter Apartment in Hanoi",
        "description": "Renovated walk-up with small balcony, quiet bedroom, and the lake and food stalls nearby.",
        "image": {
            "filename": "listingimage",
            "url": "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTB8fG1vdW50YWlufGVufDB8fDB8fHww&auto=format&fit=crop&w=800&q=60"
        },
        "price": 1050,
        "location": "Hanoi",
        "country": "Vietnam"
    },
    {
        "title": "Mountain Cabin in the Carpathians",
        "description": "Wood cabin with covered porch, garden firepit, and marked forest paths near the village.",
        "image": {
            "filename": "listingimage",
            "url": "https://images.unsplash.com/photo-1622396481328-9b1b78cdd9fd?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8c2t5JTIwdmFjYXRpb258ZW58MHx8MHx8fDA%3D&auto=format&fit=crop&w=800&q=60"
        },
        "price": 1200,
        "location": "Brașov",
        "country": "Romania"
    },
    {
        "title": "Island Cottage on the Isle of Skye",
        "description": "Snug cottage with peat stove and sea views, well placed for exploring the island.",
        "image": {
            "filename": "listingimage",
            "url": "https://images.unsplash.com/photo-1502784444187-359ac186c5bb?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTJ8fHNreSUyMHZhY2F0aW9ufGVufDB8fDB8fHww&auto=format&fit=crop&w=800&q=60"
        },
        "price": 1750,
        "location": "Portree",
        "country": "United Kingdom"
    },
    {
        "title": "Beach House near Byron Bay",
        "description": "Laid-back house with outdoor shower, surfboard rack, and leafy path to the beach.",
        "image": {
            "filename": "listingimage",
            "url": "https://images.unsplash.com/photo-1493246507139-91e8fad9978e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mjl8fG1vdW50YWlufGVufDB8fDB8fHww&auto=format&fit=crop&w=800&q=60"
        },
        "price": 2050,
        "location": "Byron Bay",
        "country": "Australia"
    },
    {
        "title": "Heritage Home in Jaipur's Pink City",
        "description": "Restored haveli room with courtyard breakfast and the old city's bazaars nearby.",
        "image": {
            "filename": "listingimage",
            "url": "https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8Y2FtcGluZ3xlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&w=800&q=60"
        },
        "price": 1250,
        "location": "Jaipur",
        "country": "India"
    },
    {
        "title": "Lake View Apartment in Lucerne",
        "description": "Tidy apartment with balcony and washer, near the station, lakefront, and old town.",
        "image": {
            "filename": "listingimage",
            "url": "https://images.unsplash.com/photo-1618140052121-39fc6db33972?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8bG9kZ2V8ZW58MHx8MHx8fDA%3D&auto=format&fit=crop&w=800&q=60"
        },
        "price": 2150,
        "location": "Lucerne",
        "country": "Switzerland"
    },
    {
        "title": "Clifftop Villa on the Amalfi Coast",
        "description": "Family villa with lemon-garden terrace, two bedrooms, and bus access to coastal villages.",
        "image": {
            "filename": "listingimage",
            "url": "https://images.unsplash.com/photo-1602088113235-229c19758e9f?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8N3x8YmVhY2glMjB2YWNhdGlvbnxlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&w=800&q=60"
        },
        "price": 3200,
        "location": "Ravello",
        "country": "Italy"
    }
]

module.exports = { data: sampleListings };

