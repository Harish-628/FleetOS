export interface CircuitItem {
  id: string;
  category: 'kerala' | 'temple' | 'corporate';
  titleEn: string;
  titleTa: string;
  duration: string;
  durationTa: string;
  routeStops: string[];
  routeStopsTa: string[];
  idealGroup: string;
  idealGroupTa: string;
  highlightEn: string;
  highlightTa: string;
  terrainBadgeEn: string;
  terrainBadgeTa: string;
  recommendedDays: number;
}

export interface CoachSpecCategory {
  id: 'cabin' | 'luggage' | 'safety';
  labelEn: string;
  labelTa: string;
  taglineEn: string;
  taglineTa: string;
  features: {
    titleEn: string;
    titleTa: string;
    descEn: string;
    descTa: string;
    metric?: string;
  }[];
}

export const BRAND_CONFIG = {
  brandName: 'VINOTH TRAVELS',
  brandSubtitle: 'A New Era of Private Group Travel • Namakkal',
  brandTitleTamil: 'வினோத் டிராவல்ஸ்',
  vehicleClass: '23-Seater Executive Tour Coach',
  vehicleClassTamil: '23 நபர் சொகுசு ஏசி சுற்றுலா பஸ்',
  vehicleDesignation: 'Executive Push-Back Seating Coach',
  vehicleDesignationTamil: 'சாய்ந்து அமரும் சொகுசு புஷ்-பேக் இருக்கைகள்',
  registrationNumber: 'TN 37 AW 6052',
  baseHubs: 'Namakkal & Tiruchengode, Tamil Nadu',
  baseHubsTamil: 'நாமக்கல் & திருச்செங்கோடு, தமிழ்நாடு',
  conciergePhone: '+919876543210',
  conciergePhoneDisplay: '+91 98765 43210',
  conciergeWhatsApp: '919876543210',
  operatingPermits: 'All South India (TN • KL • KA • AP • PY)',
  operatingPermitsTamil: 'தென்னிந்திய அனைத்து மாநில அனுமதி (TN • KL • KA • AP • PY)',
  seatingCapacity: 23,
  seatingLayout: '2x1 & 2x2 Ergonomic Push-Back Layout',
  seatingLayoutTamil: 'அதிக இடவசதி கொண்ட பிரத்யேக புஷ்-பேக் அமைப்பு',
  luggageType: 'Full-Span Heavy-Duty Overhead Racks & Rear Bay',
  luggageTypeTamil: 'முழு நீள உட்புற லக்கேஜ் ரேக் & பின்புற லக்கேஜ் அறை',
  chauffeurStandard: 'Owner-Operated Precision & Ghat Road Master Chauffeur',
  chauffeurStandardTamil: 'உரிமையாளரே இயக்கும் பாதுகாப்பு & மலைப்பாதை ஓட்டுனர் அனுபவம்',
  launchYear: '2026',
};

export const COACH_SPECS: CoachSpecCategory[] = [
  {
    id: 'cabin',
    labelEn: 'Cabin & Seating',
    labelTa: 'உட்புறம் & இருக்கைகள்',
    taglineEn: 'Crafted for zero-fatigue long-distance touring with wide aisles and superior knee clearance.',
    taglineTa: 'நீண்ட தூர பயணத்திலும் சோர்வில்லாத சொகுசு புஷ்-பேக் இருக்கைகள் மற்றும் அகலமான நடைபாதை.',
    features: [
      {
        titleEn: '23 Executive Push-Back Recliners',
        titleTa: '23 ஆடம்பர புஷ்-பேக் இருக்கைகள்',
        descEn: 'High-density contoured cushioning with 135-degree backrest recline, padded armrests, and ample legroom engineered for multi-day tours.',
        descTa: '135-டிகிரி சாயும் புஷ்-பேக் வசதி, மென்மையான கைப்பிடிகள் மற்றும் முழங்கால் இடைவெளி கொண்ட பிரீமியம் இருக்கைகள்.',
        metric: '135° Recline',
      },
      {
        titleEn: 'Dual-Zone Air Conditioning',
        titleTa: 'சக்திவாய்ந்த ஏசி குளிரூட்டி',
        descEn: 'Rapid-chill roof-mounted climate control maintaining a constant 22°C even during peak Tamil Nadu summer highway journeys.',
        descTa: 'கோடை காலத்திலும் இதமான 22°C குளுமையை உடனடியாக வழங்கும் அதிநவீன ரூஃப்-மவுண்டட் ஏசி யூனிட்.',
        metric: 'Dual-Zone High CFM',
      },
      {
        titleEn: 'Individual Device Fast-Charging',
        titleTa: 'தனிநபர் மொபைல் சார்ஜிங் போர்ட்கள்',
        descEn: 'Dedicated USB charging ports accessible from every row to keep smartphones and cameras charged throughout the circuit.',
        descTa: 'ஒவ்வொரு இருக்கை வரிசையிலும் ஸ்மார்ட்போன் மற்றும் கேமராக்களுக்கான பிரத்யேக ஃபாஸ்ட் சார்ஜிங் போர்ட்கள்.',
        metric: 'Row-Wise Access',
      },
      {
        titleEn: 'Acoustic Soundproofing & Ambient Lights',
        titleTa: 'சத்தமில்லாத கேபின் & மென்மையான விளக்குகள்',
        descEn: 'Heavy vibration dampening and warm glare-free night reading lamps for peaceful rest during overnight highway runs.',
        descTa: 'சாலை இரைச்சலை குறைக்கும் ஒலித்தடுப்பு மற்றும் இரவு நேர அமைதியான பயணத்திற்கு மென்மையான கண் கூசாத விளக்குகள்.',
        metric: 'Whisper-Quiet',
      },
    ],
  },
  {
    id: 'luggage',
    labelEn: 'Luggage & Storage',
    labelTa: 'லக்கேஜ் & உடைமை வசதிகள்',
    taglineEn: 'Dedicated dual-storage architecture that keeps the passenger cabin completely clutter-free.',
    taglineTa: 'பயணிகள் அமரும் இடத்தில் எந்த சுமையுமின்றி, அனைத்து உடமைகளையும் பாதுகாப்பாக வைக்க இருவகை லக்கேஜ் அமைப்புகள்.',
    features: [
      {
        titleEn: 'Interior Overhead Parcel Racks',
        titleTa: 'உட்புற மேல்புற கேரியர் ரேக்',
        descEn: 'Continuous full-span racks running above all seats for backpacks, handbags, water bottles, and immediate travel essentials.',
        descTa: 'கைப்பைகள், தண்ணீர் பாட்டில்கள் மற்றும் அவசியப் பொருட்களை அருகில் வைக்க இருக்கைகளுக்கு மேலே உள்ள முழு நீள ரேக்.',
        metric: 'Full Cabin Span',
      },
      {
        titleEn: 'Spacious Rear Luggage Hold',
        titleTa: 'பிரத்யேக பின்புற லக்கேஜ் அறை',
        descEn: 'Dedicated weather-sealed luggage compartment easily accommodating large trolley suitcases, wedding boxes, and heavy yatra bags.',
        descTa: 'திருமண உடமைகள், பெரிய டிராலி சூட்கேஸ்கள் மற்றும் யாத்திரை பொருட்களை எளிதாக ஏற்றும் பிரத்யேக பின்புற அறை.',
        metric: '25+ Trolleys Capacity',
      },
      {
        titleEn: 'Heavy-Duty Exterior Roof Carrier',
        titleTa: 'கூடுதல் பாதுகாப்புடன் கூடிய ரூஃப் கேரியர்',
        descEn: 'Reinforced top roof carrier with waterproof tarpaulin tie-downs for extra bags during extended 7-day family expeditions.',
        descTa: 'நீண்ட 7-நாள் சுற்றுலாக்களில் கூடுதல் உடமைகளை மழைநீர் புகாமல் மூடி எடுத்துச்செல்ல உறுதியான ரூஃப் கேரியர்.',
        metric: 'Reinforced Steel',
      },
      {
        titleEn: '100% Clutter-Free Cabin Aisle',
        titleTa: 'சுத்தமான தடங்கலற்ற நடைபாதை',
        descEn: 'Strict zero-aisle-baggage standard ensuring safe, unobstructed walking space for elderly family members and children.',
        descTa: 'முதியவர்கள் மற்றும் குழந்தைகள் எளிதாக நடந்து செல்ல ஏதுவாக நடைபாதையில் லக்கேஜ் வைக்காத பிரத்யேக கட்டமைப்பு.',
        metric: 'Zero Obstruction',
      },
    ],
  },
  {
    id: 'safety',
    labelEn: 'Safety & Permits',
    labelTa: 'பாதுகாப்பு & அனுமதி சான்றிதழ்கள்',
    taglineEn: 'Owner-maintained commercial transport compliance with verified South India tourist permits.',
    taglineTa: 'தென்னிந்திய அனைத்து மாநில சுற்றுலா அனுமதிகள், இன்சூரன்ஸ் மற்றும் உரிய அரசு தகுதிச்சான்றுகளுடன்.',
    features: [
      {
        titleEn: 'All South India Tourist Permit',
        titleTa: 'தென்னிந்திய அனைத்து மாநில அனுமதி',
        descEn: 'Seamless inter-state transit across Tamil Nadu, Kerala, Karnataka, Andhra Pradesh, and Puducherry without border hassles.',
        descTa: 'தமிழ்நாடு, கேரளா, கர்நாடகா, ஆந்திரா மற்றும் பாண்டிச்சேரி மாநிலங்களுக்கு தடையற்ற விரைவு சுற்றுலா அனுமதி.',
        metric: 'TN • KL • KA • AP',
      },
      {
        titleEn: 'Air/Parabolic Touring Suspension',
        titleTa: 'சொகுசு சஸ்பென்ஷன் கட்டமைப்பு',
        descEn: 'Tuned heavy-duty suspension smoothing out potholes and providing rock-solid stability across ghat hairpin bends.',
        descTa: 'கரடுமுரடான சாலைகளிலும், மலைப்பாதை வளைவுகளிலும் குலுங்காத அதிர்வு குறைப்பு சஸ்பென்ஷன் தொழில்நுட்பம்.',
        metric: 'High Stability',
      },
      {
        titleEn: 'GPS Tracking & Certified Speed Governor',
        titleTa: 'ஜிபிஎஸ் கண்காணிப்பு & வேகக் கட்டுப்பாடு',
        descEn: 'Real-time telemetry monitoring and RTO-mandated speed regulation for disciplined, worry-free group journeys.',
        descTa: 'அரசு விதிகளுக்கு உட்பட்ட வேகக் கட்டுப்பாடு மற்றும் குடும்பத்தினர் அறியும் நேரடி ஜிபிஎஸ் பாதுகாப்பு வசதி.',
        metric: 'RTO Certified',
      },
      {
        titleEn: 'Emergency First-Aid & Fire Extinguishers',
        titleTa: 'முதலுதவி & தீயணைப்பு பாதுகாப்பு',
        descEn: 'Commercial emergency medical kit, certified multi-point fire extinguishers, and emergency exit windows.',
        descTa: 'அவசரகால முதலுதவி பெட்டி, தீயணைப்பு கருவிகள் மற்றும் அவசர வழி கண்ணாடிகள் கொண்ட முழுமையான பாதுகாப்பு.',
        metric: '100% Compliant',
      },
    ],
  },
];

export const SIGNATURE_CIRCUITS: CircuitItem[] = [
  {
    id: 'kerala-ghats',
    category: 'kerala',
    titleEn: 'Western Ghats & God’s Own Country',
    titleTa: 'கேரளா & மலைப்பாதை சுற்றுலா',
    duration: '4 to 7 Days',
    durationTa: '4 முதல் 7 நாட்கள்',
    routeStops: ['Namakkal', 'Munnar Tea Hills', 'Vagamon Pine Forest', 'Thekkady Periyar Lake', 'Alleppey Backwaters', 'Cochin Marine Drive'],
    routeStopsTa: ['நாமக்கல்', 'மூணார் மலை', 'வாகமண்', 'தேக்கடி', 'ஆலப்புழா படகு', 'கொச்சி'],
    idealGroup: '15 – 23 Passengers (Family & Friends)',
    idealGroupTa: '15 – 23 நபர்கள் (குடும்பம் & நண்பர்கள்)',
    highlightEn: 'Pristine misty mountain switchbacks driven by a ghats-experienced owner-chauffeur. Push-back seating ensures absolute relaxation through all 40+ hairpin bends.',
    highlightTa: 'மலைப்பாதைகளில் நீண்ட கால அனுபவமிக்க ஓட்டுநர். 40+ கொண்டை ஊசி வளைவுகளிலும் சோர்வில்லாத சொகுசு புஷ்-பேக் இருக்கைகள்.',
    terrainBadgeEn: 'Misty Ghat Roads & Waterways',
    terrainBadgeTa: 'குளிர்ந்த மலைப்பாதை & படகு இல்லம்',
    recommendedDays: 5,
  },
  {
    id: 'temple-yatra',
    category: 'temple',
    titleEn: 'Sacred South Temple Darshan Yatra',
    titleTa: 'தென்னிந்திய ஆன்மீக கோவில் யாத்திரை',
    duration: '3 to 6 Days',
    durationTa: '3 முதல் 6 நாட்கள்',
    routeStops: ['Namakkal / Tiruchengode', 'Tirupati Balaji', 'Sabarimala Sannidhanam', 'Madurai Meenakshi', 'Rameswaram Agnitheertham', 'Kanyakumari Sunset'],
    routeStopsTa: ['நாமக்கல் / திருச்செங்கோடு', 'திருப்பதி', 'சபரிமலை', 'மதுரை மீனாட்சி', 'ராமேஸ்வரம்', 'கன்னியாகுமரி'],
    idealGroup: '18 – 23 Devotees & Families',
    idealGroupTa: '18 – 23 பக்தர்கள் & குடும்பத்தினர்',
    highlightEn: 'Thoughtfully planned for elderly parents and multi-generational families. Abundant rear luggage bay easily stores irumudi, pooja offerings, and pilgrim baggage.',
    highlightTa: 'பெரியவர்கள் சிரமமின்றி பயணிக்க ஏற்ற வசதி. இருமுடி, பூஜை பொருட்கள் மற்றும் பைகளை வைக்க விசாலமான பின்புற லக்கேஜ் அறை.',
    terrainBadgeEn: 'Devotional Pilgrim Circuit',
    terrainBadgeTa: 'புனித ஆன்மீக யாத்திரை',
    recommendedDays: 4,
  },
  {
    id: 'wedding-corporate',
    category: 'corporate',
    titleEn: 'Wedding Entourage & Corporate Retreats',
    titleTa: 'திருமண விசேஷம் & அலுவலக குழுப் பயணம்',
    duration: '1 to 4 Days',
    durationTa: '1 முதல் 4 நாட்கள்',
    routeStops: ['Namakkal', 'Salem / Erode', 'Coimbatore Junction', 'Trichy International Airport', 'Bengaluru Hub'],
    routeStopsTa: ['நாமக்கல்', 'சேலம் / ஈரோடு', 'கோயம்புத்தூர்', 'திருச்சி', 'பெங்களூரு'],
    idealGroup: '15 – 23 VIP Guests & Executives',
    idealGroupTa: '15 – 23 உறவினர்கள் & சிறப்பு விருந்தினர்கள்',
    highlightEn: 'Punctual, spotless VIP fleet presentation. Ideal for transporting wedding guests between venues or executive corporate team outings with zero coordination stress.',
    highlightTa: 'சரியான நேரத்திற்கு வரும் சுத்தமான சொகுசு பஸ். திருமண விருந்தினர்கள் மற்றும் குழு பயணத்திற்கு மிகச் சிறந்த தேர்வு.',
    terrainBadgeEn: 'VIP Expressway & City Transfers',
    terrainBadgeTa: 'விசேஷம் & நகரப் பயணம்',
    recommendedDays: 2,
  },
];

export const QUICK_DESTINATIONS = {
  ta: ['மூணார் - கேரளா', 'திருப்பதி', 'சபரிமலை', 'ராமேஸ்வரம் - மதுரை', 'ஊட்டி / கொடைக்கானல்', 'திருமண விசேஷம்'],
  en: ['Munnar - Kerala', 'Tirupati', 'Sabarimala', 'Rameswaram - Madurai', 'Ooty / Kodaikanal', 'Wedding Event'],
};

export interface CoachGalleryItem {
  id: string;
  imageUrl: string;
  badgeEn: string;
  badgeTa: string;
  titleEn: string;
  titleTa: string;
  captionEn: string;
  captionTa: string;
}

export const COACH_GALLERY: CoachGalleryItem[] = [
  {
    id: 'exterior',
    imageUrl: '/images/coach-exterior.jpg',
    badgeEn: 'EXTERIOR • GHATS READY',
    badgeTa: 'வெளிப்புறத் தோற்றம்',
    titleEn: 'Commanding Highway & Hill Presence',
    titleTa: 'மலைப்பாதை & நெடுஞ்சாலைக்கு ஏற்ற கம்பீரத் தோற்றம்',
    captionEn: 'Built for smooth, stable climbs across Munnar, Valparai, Kolli Hills, and long South India highways.',
    captionTa: 'மூணார், வால்பாறை, கொல்லிமலை போன்ற மலைப்பாதைகளிலும் குலுங்காமல் சீராகச் செல்லும் உறுதியான வடிவமைப்பு.',
  },
  {
    id: 'interior',
    imageUrl: '/images/coach-interior.jpg',
    badgeEn: '23 PUSH-BACK SEATS',
    badgeTa: '23 புஷ்-பேக் இருக்கைகள்',
    titleEn: 'Plush Executive Cabin & Wide Aisle',
    titleTa: 'விசாலமான நடைபாதை & சாய்ந்து அமரும் ஏசி இருக்கைகள்',
    captionEn: '135° deep push-back cushioning, chilled dual-zone AC, and spotless sanitized interiors for zero-fatigue travel.',
    captionTa: '135° சாயும் மென்மையான இருக்கைகள், குளிர்ந்த ஏசி மற்றும் பெரியவர்கள் எளிதாக நடக்க அகலமான நடைபாதை.',
  },
  {
    id: 'luggage',
    imageUrl: '/images/coach-luggage.jpg',
    badgeEn: 'DEDICATED LUGGAGE BAYS',
    badgeTa: 'தனி லக்கேஜ் அறை',
    titleEn: '25+ Trolleys Capacity • Zero Cabin Clutter',
    titleTa: '25+ பெரிய பைகள் வைக்கும் தனி பின்புற அறை',
    captionEn: 'Deep weather-sealed rear luggage hold plus full-span overhead racks keep the walking aisle 100% clear.',
    captionTa: 'திருமணப் பெட்டிகள், இருமுடி மற்றும் டிராலி பைகளை பாதுகாப்பாக வைக்க விசாலமான பின்புற மற்றும் மேல்புற அறைகள்.',
  },
];

export interface TestimonialItem {
  id: string;
  nameEn: string;
  nameTa: string;
  locationEn: string;
  locationTa: string;
  tripEn: string;
  tripTa: string;
  quoteEn: string;
  quoteTa: string;
}

export const PASSENGER_TESTIMONIALS: TestimonialItem[] = [
  {
    id: 't1',
    nameEn: 'Subramanian & Family',
    nameTa: 'சுப்பிரமணியன் & குடும்பத்தினர்',
    locationEn: 'Namakkal',
    locationTa: 'நாமக்கல்',
    tripEn: '5-Day Munnar & Alleppey Tour',
    tripTa: '5 நாள் மூணார் - ஆலப்புழா சுற்றுலா',
    quoteEn: 'We traveled with 6 senior citizens and 4 kids. The push-back seats and smooth ghat driving made everyone comfortable. Zero hidden charges at the end.',
    quoteTa: '6 பெரியவர்கள் மற்றும் 4 குழந்தைகளுடன் பயணம் செய்தோம். மலைப்பாதையில் மிக மெதுவாகவும் பாதுகாப்பாகவும் ஓட்டினார்கள். சொன்ன கட்டணத்தைத் தவிர ஒரு ரூபாய் கூட அதிகம் கேட்கவில்லை.',
  },
  {
    id: 't2',
    nameEn: 'Karthikeyan P.',
    nameTa: 'கார்த்திகேயன்',
    locationEn: 'Tiruchengode',
    locationTa: 'திருச்செங்கோடு',
    tripEn: '4-Day Tirupati & Kalahasti Yatra',
    tripTa: '4 நாள் திருப்பதி ஆன்மீக யாத்திரை',
    quoteEn: 'The coach arrived 20 minutes early, spotless and chilled. All 22 of our bags fit easily in the rear luggage hold so the inside aisle stayed completely open.',
    quoteTa: 'சொன்ன நேரத்திற்கு 20 நிமிடம் முன்பே சுத்தமான ஏசி பஸ் வந்துவிட்டது. எங்கள் 22 பைகளையும் பின்புற அறையில் வைத்துவிட்டதால் உள்ளே கால் நீட்டி நிம்மதியாக பயணித்தோம்.',
  },
  {
    id: 't3',
    nameEn: 'Lakshmi Narayanan',
    nameTa: 'லட்சுமி நாராயணன்',
    locationEn: 'Erode / Salem',
    locationTa: 'ஈரோடு / சேலம்',
    tripEn: '2-Day Wedding Guest Charter',
    tripTa: '2 நாள் திருமண விசேஷப் பயணம்',
    quoteEn: 'Our relatives kept praising the clean interior and courteous owner-driver. Booking on WhatsApp took less than 5 minutes.',
    quoteTa: 'உறவினர்கள் அனைவரும் பஸ் சுத்தத்தையும் ஓட்டுநரின் மரியாதையான பேச்சையும் பாராட்டினார்கள். வாட்ஸ்அப்பிலேயே 5 நிமிடத்தில் முன்பதிவு முடிந்தது.',
  },
];
