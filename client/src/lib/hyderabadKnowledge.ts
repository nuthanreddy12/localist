// LocalLoop Milestone 1 — Hyderabad knowledge base.
// Source: user-provided structured specification; missing and approximate fields are preserved intentionally.
export type HyderabadKnowledge = typeof hyderabadKnowledge;

export const hyderabadKnowledge = {
  "city": {
    "id": "hyderabad",
    "name": "Hyderabad",
    "state": "Telangana",
    "country": "India",
    "timezone": "Asia/Kolkata",
    "languages": [
      "Telugu",
      "Urdu",
      "Hindi",
      "English"
    ],
    "tourism_categories": [
      "Heritage",
      "History",
      "Culture",
      "Nature",
      "Food",
      "Shopping",
      "Family",
      "Photography",
      "Nightlife",
      "Spiritual",
      "Modern Hyderabad"
    ],
    "transport_modes": [
      "Metro",
      "TGSRTC Bus",
      "Airport Bus",
      "Auto",
      "Taxi",
      "Private Car",
      "Bike",
      "Walking"
    ],
    "data_last_updated": "2026-09-07"
  },
  "places": [
    {
      "id": "charminar",
      "name": "Charminar",
      "category": [
        "Heritage",
        "Culture",
        "Photography"
      ],
      "area": "Old City",
      "description": "Iconic Hyderabad monument and one of the city's most recognizable landmarks.",
      "location": {
        "latitude": 17.3616,
        "longitude": 78.4747
      },
      "photos": [
        {
          "url": "PHOTO_URL_HERE",
          "source": "Telangana Tourism",
          "license": "verify_before_production_use"
        }
      ],
      "timings": {
        "opening": "06:00",
        "closing": "22:00",
        "closed_days": [],
        "status": "verified",
        "last_verified": "2026-09-07"
      },
      "cost": {
        "entry": null,
        "parking": null,
        "currency": "INR",
        "status": "needs_verification"
      },
      "visit": {
        "recommended_duration_minutes": 90,
        "best_time": "Early morning or evening",
        "crowd": "high"
      },
      "access": {
        "car": "difficult",
        "bike": "moderate",
        "walking": "easy",
        "public_transport": true
      },
      "nearby_places": [
        "laadbazaar",
        "chowmahalla",
        "meccamasjid",
        "salarjungmuseum"
      ],
      "nearby_food": [
        "old_city_food_zone",
        "charminar_local_food"
      ],
      "local_tips": [
        "Expect heavy pedestrian and market activity around the monument.",
        "Laad Bazaar and Mecca Masjid can be combined with the visit."
      ],
      "sources": [
        {
          "type": "official",
          "name": "Telangana Tourism",
          "url": "https://www.tourism.telangana.gov.in/attractions/charminar"
        }
      ],
      "confidence_score": 0.96
    },
    {
      "id": "golconda_fort",
      "name": "Golconda Fort",
      "category": [
        "Heritage",
        "History",
        "Photography"
      ],
      "area": "Golconda",
      "description": "Historic fort complex associated with the Qutb Shahi rulers.",
      "location": {
        "latitude": 17.3833,
        "longitude": 78.4011
      },
      "photos": [
        {
          "url": "PHOTO_URL_HERE",
          "source": "Telangana Tourism",
          "license": "verify_before_production_use"
        }
      ],
      "timings": {
        "opening": "06:00",
        "closing": "22:00",
        "closed_days": [],
        "status": "verified",
        "last_verified": "2026-09-07"
      },
      "cost": {
        "entry": null,
        "parking": null,
        "currency": "INR",
        "status": "needs_verification"
      },
      "visit": {
        "recommended_duration_minutes": 180,
        "best_time": "Morning or late afternoon",
        "crowd": "medium"
      },
      "access": {
        "car": "easy",
        "bike": "easy",
        "walking": "difficult",
        "public_transport": true
      },
      "special_activities": [
        {
          "name": "Laser & Multimedia Show",
          "seasonal_schedule": {
            "march_to_october": [
              "19:00 English",
              "19:45 Hindi",
              "20:30 Telugu"
            ]
          }
        }
      ],
      "nearby_places": [
        "qutb_shahi_tombs",
        "taramati_baradari"
      ],
      "local_tips": [
        "The fort involves substantial walking and climbing.",
        "Allow extra time for viewpoints and the full complex."
      ],
      "sources": [
        {
          "type": "official",
          "name": "Telangana Tourism",
          "url": "https://www.tourism.telangana.gov.in/attractions/golconda-fort"
        }
      ],
      "confidence_score": 0.95
    },
    {
      "id": "chowmahalla_palace",
      "name": "Chowmahalla Palace",
      "category": [
        "Heritage",
        "History",
        "Culture"
      ],
      "area": "Old City",
      "location": {
        "latitude": 17.3578,
        "longitude": 78.4717
      },
      "timings": {
        "opening": null,
        "closing": null,
        "closed_days": [
          "Friday"
        ],
        "status": "partially_verified",
        "last_verified": "2026-09-07"
      },
      "cost": {
        "entry": null,
        "parking": null,
        "currency": "INR",
        "status": "needs_verification"
      },
      "visit": {
        "recommended_duration_minutes": 120,
        "best_time": "Morning",
        "crowd": "medium"
      },
      "access": {
        "car": "moderate",
        "bike": "moderate",
        "walking": "easy",
        "public_transport": true
      },
      "nearby_places": [
        "charminar",
        "laadbazaar",
        "meccamasjid"
      ],
      "sources": [
        {
          "type": "official",
          "name": "Telangana Tourism",
          "url": "https://www.tourism.telangana.gov.in/attractions/chowmahalla-palace"
        }
      ],
      "confidence_score": 0.91
    },
    {
      "id": "salarjungmuseum",
      "name": "Salar Jung Museum",
      "category": [
        "Museum",
        "Culture",
        "History"
      ],
      "area": "Dar-ul-Shifa",
      "location": {
        "latitude": 17.3713,
        "longitude": 78.4804
      },
      "timings": {
        "opening": null,
        "closing": null,
        "closed_days": [
          "Friday"
        ],
        "status": "partially_verified",
        "last_verified": "2026-09-07"
      },
      "cost": {
        "entry": null,
        "parking": null,
        "currency": "INR",
        "status": "needs_verification"
      },
      "visit": {
        "recommended_duration_minutes": 150,
        "best_time": "Morning",
        "crowd": "medium"
      },
      "access": {
        "car": "moderate",
        "bike": "moderate",
        "walking": "easy",
        "public_transport": true
      },
      "nearby_places": [
        "charminar",
        "chowmahalla_palace"
      ],
      "sources": [
        {
          "type": "official",
          "name": "Telangana Tourism",
          "url": "https://www.tourism.telangana.gov.in/attractions/salar-jung-museum"
        }
      ],
      "confidence_score": 0.9
    },
    {
      "id": "falaknuma_palace",
      "name": "Falaknuma Palace",
      "category": [
        "Heritage",
        "Luxury",
        "History"
      ],
      "area": "Falaknuma",
      "location": {
        "latitude": 17.3319,
        "longitude": 78.4677
      },
      "timings": {
        "opening": null,
        "closing": null,
        "status": "needs_verification"
      },
      "cost": {
        "entry": null,
        "parking": null,
        "status": "variable"
      },
      "visit": {
        "recommended_duration_minutes": 120,
        "crowd": "low_to_medium"
      },
      "access": {
        "car": "easy",
        "bike": "easy",
        "walking": "easy",
        "public_transport": false
      },
      "nearby_places": [
        "charminar"
      ],
      "local_tips": [
        "Treat the attraction primarily as a premium heritage/luxury experience.",
        "Verify access rules and package requirements before recommending."
      ],
      "sources": [
        {
          "type": "official",
          "name": "Telangana Tourism",
          "url": "https://www.tourism.telangana.gov.in/attractions/falaknuma-palace"
        }
      ],
      "confidence_score": 0.82
    },
    {
      "id": "lumbini_park",
      "name": "Lumbini Park",
      "category": [
        "Park",
        "Family",
        "Leisure"
      ],
      "area": "Hussain Sagar",
      "location": {
        "latitude": 17.4052,
        "longitude": 78.4732
      },
      "timings": {
        "opening": "09:00",
        "closing": "21:00",
        "status": "official",
        "last_verified": "2026-09-07"
      },
      "cost": {
        "entry": {
          "adult": 10,
          "child": 5
        },
        "parking": null,
        "currency": "INR"
      },
      "visit": {
        "recommended_duration_minutes": 120,
        "crowd": "medium"
      },
      "activities": [
        "Boating",
        "Interactive waterfall",
        "Floral clock",
        "Cafeteria"
      ],
      "access": {
        "car": "moderate",
        "bike": "moderate",
        "walking": "easy",
        "public_transport": true
      },
      "nearby_places": [
        "ntr_gardens",
        "necklace_road",
        "hussain_sagar"
      ],
      "sources": [
        {
          "type": "government",
          "name": "HMDA",
          "url": "https://www.hmda.gov.in/bpp1/"
        }
      ],
      "confidence_score": 0.94
    },
    {
      "id": "ntr_gardens",
      "name": "NTR Gardens",
      "category": [
        "Park",
        "Family",
        "Leisure"
      ],
      "area": "Hussain Sagar",
      "location": {
        "latitude": 17.4105,
        "longitude": 78.4698
      },
      "timings": {
        "opening": "09:00",
        "closing": "21:00",
        "status": "official",
        "last_verified": "2026-09-07"
      },
      "cost": {
        "entry": {
          "adult": 20,
          "child": 10
        },
        "currency": "INR"
      },
      "visit": {
        "recommended_duration_minutes": 120,
        "crowd": "medium"
      },
      "access": {
        "car": "moderate",
        "bike": "moderate",
        "walking": "easy",
        "public_transport": true
      },
      "nearby_places": [
        "lumbini_park",
        "necklace_road",
        "hussain_sagar"
      ],
      "sources": [
        {
          "type": "government",
          "name": "HMDA",
          "url": "https://www.hmda.gov.in/bpp2/"
        }
      ],
      "confidence_score": 0.93
    },
    {
      "id": "sanjeevaiah_park",
      "name": "Sanjeevaiah Park",
      "category": [
        "Park",
        "Nature",
        "Leisure"
      ],
      "area": "Necklace Road",
      "location": {
        "latitude": 17.4248,
        "longitude": 78.4736
      },
      "timings": {
        "opening": "05:00",
        "closing": "20:00",
        "status": "official_source_available",
        "last_verified": "2026-09-07"
      },
      "cost": {
        "walker_morning": 2,
        "adult": 10,
        "child": 5,
        "currency": "INR"
      },
      "visit": {
        "recommended_duration_minutes": 90,
        "best_time": "Early morning",
        "crowd": "low_to_medium"
      },
      "nearby_places": [
        "necklace_road",
        "hussain_sagar"
      ],
      "sources": [
        {
          "type": "government",
          "name": "HMDA",
          "url": "https://www.hmda.gov.in/bpp6/"
        }
      ],
      "confidence_score": 0.91
    },
    {
      "id": "hussain_sagar",
      "name": "Hussain Sagar",
      "category": [
        "Lake",
        "Nature",
        "Leisure",
        "Photography"
      ],
      "area": "Central Hyderabad",
      "location": {
        "latitude": 17.4239,
        "longitude": 78.4738
      },
      "visit": {
        "recommended_duration_minutes": 90,
        "best_time": "Sunset / evening",
        "crowd": "medium_to_high"
      },
      "access": {
        "car": "moderate",
        "bike": "easy",
        "walking": "easy",
        "public_transport": true
      },
      "nearby_places": [
        "ntr_gardens",
        "lumbini_park",
        "sanjeevaiah_park",
        "necklace_road"
      ],
      "activities": [
        "Lake views",
        "Photography",
        "Boating areas",
        "Sunset"
      ],
      "sources": [
        {
          "type": "official",
          "name": "Telangana Tourism"
        }
      ],
      "confidence_score": 0.88
    },
    {
      "id": "necklace_road",
      "name": "Necklace Road",
      "category": [
        "Leisure",
        "Photography",
        "Nature"
      ],
      "area": "Hussain Sagar",
      "location": {
        "latitude": 17.422,
        "longitude": 78.476
      },
      "visit": {
        "recommended_duration_minutes": 120,
        "best_time": "Evening / sunset",
        "crowd": "medium"
      },
      "access": {
        "car": "moderate",
        "bike": "easy",
        "walking": "easy",
        "public_transport": true
      },
      "nearby_places": [
        "hussain_sagar",
        "ntr_gardens",
        "lumbini_park",
        "sanjeevaiah_park"
      ],
      "sources": [
        {
          "type": "government",
          "name": "HMDA",
          "url": "https://www.hmda.gov.in/bpp-online-booking/"
        }
      ],
      "confidence_score": 0.86
    },
    {
      "id": "shilparamam",
      "name": "Shilparamam",
      "category": [
        "Culture",
        "Shopping",
        "Arts"
      ],
      "area": "Madhapur",
      "location": {
        "latitude": 17.452,
        "longitude": 78.376
      },
      "timings": {
        "opening": null,
        "closing": null,
        "status": "needs_verification"
      },
      "cost": {
        "entry": null,
        "status": "needs_verification",
        "currency": "INR"
      },
      "visit": {
        "recommended_duration_minutes": 150,
        "best_time": "Evening",
        "crowd": "medium"
      },
      "access": {
        "car": "easy",
        "bike": "easy",
        "walking": "easy",
        "public_transport": true
      },
      "nearby_places": [
        "hitec_city",
        "durgam_cheruvu"
      ]
    },
    {
      "id": "birla_mandir",
      "name": "Birla Mandir",
      "category": [
        "Spiritual",
        "Architecture",
        "Photography"
      ],
      "area": "Hill Fort",
      "location": {
        "latitude": 17.4062,
        "longitude": 78.4691
      },
      "timings": {
        "opening": null,
        "closing": null,
        "status": "needs_verification"
      },
      "visit": {
        "recommended_duration_minutes": 90,
        "best_time": "Morning or evening"
      },
      "access": {
        "car": "moderate",
        "bike": "moderate",
        "walking": "moderate",
        "public_transport": true
      },
      "nearby_places": [
        "lumbini_park",
        "ntr_gardens"
      ]
    },
    {
      "id": "qutb_shahi_tombs",
      "name": "Qutb Shahi Tombs",
      "category": [
        "Heritage",
        "History",
        "Photography"
      ],
      "area": "Ibrahim Bagh",
      "location": {
        "latitude": 17.395,
        "longitude": 78.397
      },
      "timings": {
        "opening": null,
        "closing": null,
        "status": "needs_verification"
      },
      "visit": {
        "recommended_duration_minutes": 120,
        "best_time": "Morning / late afternoon"
      },
      "access": {
        "car": "easy",
        "bike": "easy",
        "walking": "moderate",
        "public_transport": true
      },
      "nearby_places": [
        "golconda_fort"
      ]
    },
    {
      "id": "durgam_cheruvu",
      "name": "Durgam Cheruvu",
      "category": [
        "Lake",
        "Photography",
        "Leisure",
        "Modern Hyderabad"
      ],
      "area": "Madhapur",
      "location": {
        "latitude": 17.434,
        "longitude": 78.381
      },
      "visit": {
        "recommended_duration_minutes": 90,
        "best_time": "Evening",
        "crowd": "medium"
      },
      "access": {
        "car": "easy",
        "bike": "easy",
        "walking": "easy",
        "public_transport": true
      },
      "nearby_places": [
        "shilparamam",
        "hitec_city"
      ]
    },
    {
      "id": "nehr_zoopark",
      "name": "Nehru Zoological Park",
      "category": [
        "Family",
        "Nature",
        "Wildlife"
      ],
      "area": "Bahadurpura",
      "location": {
        "latitude": 17.3496,
        "longitude": 78.4512
      },
      "timings": {
        "opening": null,
        "closing": null,
        "closed_days": [],
        "status": "needs_verification"
      },
      "visit": {
        "recommended_duration_minutes": 240,
        "best_time": "Morning",
        "crowd": "medium"
      },
      "access": {
        "car": "easy",
        "bike": "easy",
        "walking": "difficult",
        "public_transport": true
      }
    },
    {
      "id": "laadbazaar",
      "name": "Laad Bazaar",
      "category": [
        "Shopping",
        "Culture",
        "Food"
      ],
      "area": "Charminar",
      "location": {
        "latitude": 17.3617,
        "longitude": 78.4734
      },
      "visit": {
        "recommended_duration_minutes": 120,
        "best_time": "Evening",
        "crowd": "high"
      },
      "access": {
        "car": "difficult",
        "bike": "moderate",
        "walking": "easy",
        "public_transport": true
      },
      "nearby_places": [
        "charminar",
        "chowmahalla_palace",
        "meccamasjid"
      ],
      "local_tips": [
        "Best explored on foot.",
        "Expect market crowds."
      ]
    },
    {
      "id": "mecca_masjid",
      "name": "Mecca Masjid",
      "category": [
        "Spiritual",
        "Heritage",
        "Architecture"
      ],
      "area": "Old City",
      "location": {
        "latitude": 17.3609,
        "longitude": 78.473
      },
      "visit": {
        "recommended_duration_minutes": 60
      },
      "access": {
        "car": "difficult",
        "bike": "moderate",
        "walking": "easy",
        "public_transport": true
      },
      "nearby_places": [
        "charminar",
        "laadbazaar",
        "chowmahalla_palace"
      ]
    },
    {
      "id": "hitec_city",
      "name": "HITEC City",
      "category": [
        "Modern Hyderabad",
        "Business",
        "Photography"
      ],
      "area": "Madhapur",
      "location": {
        "latitude": 17.4435,
        "longitude": 78.3772
      },
      "access": {
        "car": "easy",
        "bike": "easy",
        "walking": "easy",
        "public_transport": true
      },
      "nearby_places": [
        "durgam_cheruvu",
        "shilparamam"
      ]
    },
    {
      "id": "jalaram_temple_area",
      "name": "Jubilee Hills / Banjara Hills",
      "category": [
        "Food",
        "Shopping",
        "Modern Hyderabad",
        "Nightlife"
      ],
      "area": "West Hyderabad",
      "location": {
        "latitude": 17.425,
        "longitude": 78.407
      },
      "access": {
        "car": "easy",
        "bike": "easy",
        "walking": "moderate",
        "public_transport": true
      },
      "local_tips": [
        "Useful area for restaurants, cafes and premium stays.",
        "Traffic can be significant during peak periods."
      ]
    }
  ],
  "transport": {
    "metro": {
      "operator": "Hyderabad Metro Rail",
      "fare_chart": [
        {
          "distance_km": "0-2",
          "fare_inr": 11
        },
        {
          "distance_km": ">2-4",
          "fare_inr": 17
        },
        {
          "distance_km": ">4-6",
          "fare_inr": 28
        },
        {
          "distance_km": ">6-9",
          "fare_inr": 37
        },
        {
          "distance_km": ">9-12",
          "fare_inr": 47
        },
        {
          "distance_km": ">12-15",
          "fare_inr": 51
        },
        {
          "distance_km": ">15-18",
          "fare_inr": 56
        },
        {
          "distance_km": ">18-21",
          "fare_inr": 61
        },
        {
          "distance_km": ">21-24",
          "fare_inr": 65
        },
        {
          "distance_km": ">24",
          "fare_inr": 69
        }
      ],
      "stations": [
        "Miyapur",
        "JNTU College",
        "KPHB Colony",
        "Kukatpally",
        "Balanagar",
        "Moosapet",
        "Bharat Nagar",
        "Erragadda",
        "ESI Hospital",
        "SR Nagar",
        "Ameerpet",
        "Punjagutta",
        "Irrum Manzil",
        "Khairatabad",
        "Lakdi-ka-pul",
        "Assembly",
        "Nampally",
        "Gandhi Bhavan",
        "Osmania Medical College",
        "MG Bus Station",
        "Malakpet",
        "New Market",
        "Musarambagh",
        "Dilsukhnagar",
        "Chaitanyapuri",
        "Victoria Memorial",
        "LB Nagar"
      ],
      "source": {
        "name": "L&T Hyderabad Metro",
        "url": "https://ltmetro.com/fare-ticketing/"
      },
      "last_verified": "2026-09-07"
    },
    "airport_bus": {
      "operator": "TGSRTC",
      "service": "Pushpak",
      "routes": [
        {
          "route_code": "AL",
          "from": "JBS",
          "to": "RGIA",
          "fare_inr": 350,
          "via": [
            "Sangeeth",
            "Tarnaka",
            "Uppal X Road",
            "Nagole",
            "LB Nagar",
            "Balapur X Road",
            "Pahadisharif"
          ]
        },
        {
          "route_code": "AA",
          "from": "Secunderabad",
          "to": "RGIA",
          "fare_inr": 350,
          "via": [
            "Paradise",
            "Rani Gunj",
            "Secretariat",
            "Nampally",
            "Afzalgunj",
            "Bahadurpur",
            "Aramghar",
            "Shamshabad"
          ]
        },
        {
          "route_code": "AC",
          "from": "JBS",
          "to": "RGIA",
          "fare_inr": 350,
          "via": [
            "Secunderabad",
            "Begumpet",
            "Panjagutta",
            "Banjara Hills",
            "Masab Tank",
            "Mehdipatnam",
            "Aramghar",
            "Shamshabad"
          ]
        },
        {
          "route_code": "AJ",
          "from": "Miyapur X Road",
          "to": "RGIA",
          "fare_inr": 350,
          "via": [
            "Hyder Nagar",
            "Nizampet",
            "JNTU",
            "Shilparamam",
            "Mindspace",
            "Bio-Diversity",
            "Gachibowli",
            "ORR"
          ]
        },
        {
          "route_code": "AK",
          "from": "Lingampally",
          "to": "RGIA",
          "fare_inr": 350,
          "via": [
            "Allwyn X Roads",
            "Kondapur",
            "Kothaguda",
            "Botanical Garden",
            "Gachibowli",
            "ORR"
          ]
        }
      ],
      "return_fare_notes": "TGSRTC currently lists ₹400 for the corresponding RGIA return routes.",
      "source": {
        "name": "TGSRTC",
        "url": "https://tgsrtc.telangana.gov.in/reservation-special-bus-timing"
      },
      "last_verified": "2026-09-07"
    },
    "city_bus": {
      "operator": "TGSRTC",
      "coverage": "starter_route_dataset",
      "routes": [
        {
          "route_number": "8A",
          "origin": "Chandrayangutta X Road",
          "destination": "Secunderabad Railway Station",
          "major_stops": [
            "Charminar",
            "Salar Jung Museum",
            "Abids",
            "Tank Bund",
            "Secunderabad Railway Station"
          ]
        },
        {
          "route_number": "5M",
          "origin": "Mehdipatnam",
          "destination": "Secunderabad Bus Station",
          "major_stops": [
            "Mehdipatnam",
            "Lakdi-ka-pul",
            "Abids",
            "Secunderabad"
          ]
        }
      ],
      "important_note": "Do not treat this as a complete city-bus network. Expand with verified TGSRTC route data before production."
    }
  },
  "route_connections": [
    {
      "from": "charminar",
      "to": "chowmahalla_palace",
      "distance_km": 0.7,
      "walking_minutes": 10,
      "driving_minutes": 5,
      "transport": [
        "walking",
        "auto",
        "bike"
      ],
      "status": "approximate"
    },
    {
      "from": "charminar",
      "to": "salarjungmuseum",
      "distance_km": 2.0,
      "walking_minutes": 25,
      "driving_minutes": 10,
      "transport": [
        "auto",
        "cab",
        "bus",
        "bike"
      ],
      "status": "approximate"
    },
    {
      "from": "charminar",
      "to": "golconda_fort",
      "distance_km": 10,
      "driving_minutes": 30,
      "transport": [
        "car",
        "bike",
        "cab",
        "bus"
      ],
      "status": "approximate"
    },
    {
      "from": "golconda_fort",
      "to": "qutb_shahi_tombs",
      "distance_km": 2.5,
      "driving_minutes": 10,
      "transport": [
        "car",
        "bike",
        "cab"
      ],
      "status": "approximate"
    },
    {
      "from": "lumbini_park",
      "to": "ntr_gardens",
      "distance_km": 0.8,
      "walking_minutes": 12,
      "driving_minutes": 4,
      "transport": [
        "walking",
        "bike",
        "auto"
      ],
      "status": "approximate"
    },
    {
      "from": "ntr_gardens",
      "to": "necklace_road",
      "distance_km": 1.5,
      "walking_minutes": 20,
      "driving_minutes": 5,
      "transport": [
        "walking",
        "bike",
        "car"
      ],
      "status": "approximate"
    },
    {
      "from": "hitec_city",
      "to": "durgam_cheruvu",
      "distance_km": 3,
      "driving_minutes": 10,
      "transport": [
        "metro",
        "car",
        "bike",
        "cab"
      ],
      "status": "approximate"
    },
    {
      "from": "hitec_city",
      "to": "shilparamam",
      "distance_km": 5,
      "driving_minutes": 15,
      "transport": [
        "car",
        "bike",
        "cab",
        "bus"
      ],
      "status": "approximate"
    },
    {
      "from": "charminar",
      "to": "lumbini_park",
      "distance_km": 4,
      "driving_minutes": 15,
      "transport": [
        "car",
        "bike",
        "auto",
        "cab"
      ],
      "status": "approximate"
    },
    {
      "from": "golconda_fort",
      "to": "hussain_sagar",
      "distance_km": 9,
      "driving_minutes": 30,
      "transport": [
        "car",
        "bike",
        "cab"
      ],
      "status": "approximate"
    }
  ],
  "food_zones": [
    {
      "id": "old_city_food_zone",
      "name": "Hyderabad Old City",
      "areas": [
        "Charminar",
        "Moghalpura",
        "Shalibanda"
      ],
      "specialties": [
        "Hyderabadi Biryani",
        "Haleem",
        "Irani Chai",
        "Osmania Biscuit",
        "Street Food"
      ],
      "price_range_per_person": "₹100-₹500",
      "status": "approximate"
    },
    {
      "id": "banjara_jubilee_food_zone",
      "name": "Banjara Hills / Jubilee Hills",
      "specialties": [
        "Cafes",
        "Restaurants",
        "Desserts",
        "International Cuisine"
      ],
      "price_range_per_person": "₹200-₹1500",
      "status": "approximate"
    }
  ],
  "stay_areas": [
    {
      "id": "old_city",
      "name": "Old City",
      "best_for": [
        "Heritage",
        "Food",
        "Shopping"
      ],
      "transport": [
        "Bus",
        "Auto",
        "Taxi"
      ],
      "budget_per_night": "₹800-₹3500",
      "status": "approximate"
    },
    {
      "id": "banjara_hills",
      "name": "Banjara Hills",
      "best_for": [
        "Food",
        "Shopping",
        "Premium stays"
      ],
      "budget_per_night": "₹1500-₹10000+",
      "status": "approximate"
    },
    {
      "id": "hitech_city",
      "name": "HITEC City",
      "best_for": [
        "Business",
        "Modern Hyderabad",
        "Metro access"
      ],
      "budget_per_night": "₹1500-₹10000+",
      "status": "approximate"
    }
  ],
  "local_knowledge": [],
  "businesses": [],
  "student_contributions": [],
  "data_quality": {
    "official_sources": [
      "Telangana Tourism",
      "HMDA",
      "L&T Hyderabad Metro",
      "TGSRTC"
    ],
    "rules": [
      "Never present approximate information as exact.",
      "Every dynamic field should have lastVerified.",
      "Prefer recent verified local reports over old generic data.",
      "Conflicting local reports should be displayed rather than silently discarded.",
      "Current road/access/crowd information should be treated as dynamic.",
      "Student contributions must remain separate from official government information."
    ]
  }
} as const;
