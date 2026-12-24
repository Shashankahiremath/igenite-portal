// Authentic Dataset for 8 Religions / Faiths & Cultural Heritage in India
// Reference: National Commission for Minorities (NCM Act 1992), Ministry of Minority Affairs (MoMA),
// Ministry of Culture, and Historical Heritage of India.

export const RELIGIONS_FAITHS_DATA = [
  {
    id: 'hinduism',
    title: 'Hinduism',
    nativeTitle: 'सनातन धर्म (Hinduism)',
    category: 'indic',
    symbol: '🪷',
    symbolName: 'Sacred Lotus (Padma)',
    themeColor: '#ea580c',
    secondaryColor: '#f97316',
    gradient: 'linear-gradient(180deg, #ea580c 0%, #c2410c 100%)',
    bgTint: 'rgba(234, 88, 12, 0.08)',
    borderTint: 'rgba(234, 88, 12, 0.35)',
    tag: 'MAJORITY RELIGION',
    tagType: 'majority',
    populationNote: '~79.8% of India (~96.6 Crore citizens)',
    historyOverview: 'One of the world’s most ancient continuous spiritual traditions, originating over 5,000 years ago along the sacred Indus and Saraswati river basins. Known as Sanatana Dharma (the Eternal Cosmic Order), it synthesizes Vedic, Upanishadic, and Bhakti traditions across all regions of Bharat.',
    coreTeaching: 'Hinduism is the oldest religion of India. It is a way of life that teaches dharma, karma, truth and devotion.',
    philosophy: 'Dharma (righteous duty), Karma (universal cause and effect), Moksha (spiritual liberation), Ahimsa (non-violence), and Satya (universal truth).',
    architecture: 'Vedic Temple Architecture with Nagara, Dravidian, and Vesara Shikhars featuring soaring Gopurams and pillared Mandapas.',
    prominentSites: [
      { name: 'Kashi Vishwanath', location: 'Varanasi, Uttar Pradesh', highlight: 'Ancient Jyotirlinga on the banks of Ganga' },
      { name: 'Kedarnath & Badrinath', location: 'Uttarakhand', highlight: 'Himalayan Chardham pilgrimage sanctorums' },
      { name: 'Somnath & Dwarka', location: 'Gujarat', highlight: 'Western seashore sacred Jyotirlinga and Krishna Dham' },
      { name: 'Meenakshi Amman & Tirupati', location: 'Tamil Nadu & Andhra Pradesh', highlight: 'Dravidian architectural wonders' }
    ],
    sacredTexts: ['Vedas (Rig, Sama, Yajur, Atharva)', 'Upanishads', 'Bhagavad Gita', 'Ramayana & Mahabharata'],
    keyFestivals: ['Diwali', 'Holi', 'Navratri / Durga Puja', 'Maha Shivratri', 'Kumbh Mela', 'Makar Sankranti'],
    schemesAndWelfare: [
      {
        name: 'PRASHAD Pilgrimage Rejuvenation',
        desc: 'Central infrastructure development for sacred pilgrimage destinations across India (Ministry of Tourism)',
        portal: 'https://tourism.gov.in/'
      },
      {
        name: 'Central Sanskrit University Scholarships',
        desc: 'Direct merit scholarships & stipends for students of Vedic studies, Sanskrit literature & classical philosophy',
        portal: 'https://www.sanskrit.nic.in/'
      },
      {
        name: 'State Senior Citizen Teerth Darshan',
        desc: 'Subsidized rail & accommodation pilgrimages for senior citizens offered by states like Karnataka, MP, UP & Gujarat',
        portal: 'https://www.myscheme.gov.in/'
      }
    ]
  },
  {
    id: 'islam',
    title: 'Islam',
    nativeTitle: 'الْإِسْلَام (Islam)',
    category: 'abrahamic',
    symbol: '☪',
    symbolName: 'Crescent & Star',
    themeColor: '#15803d',
    secondaryColor: '#16a34a',
    gradient: 'linear-gradient(180deg, #15803d 0%, #166534 100%)',
    bgTint: 'rgba(21, 128, 61, 0.08)',
    borderTint: 'rgba(21, 128, 61, 0.35)',
    tag: 'RELIGIOUS MINORITY',
    tagType: 'minority',
    populationNote: '~14.2% of India (~17.2 Crore citizens - NCM Notified)',
    historyOverview: 'Arrived in India during the 7th century CE through Arab merchant voyages along the Malabar Coast of Kerala, home to the historic Cheraman Juma Mosque built in 629 CE. Over centuries, it blossomed through Sufi traditions (Chishti, Suhrawardi) into an integral part of India’s cultural and architectural tapestry.',
    coreTeaching: 'Islam teaches faith in one God (Allah), peace, charity, equality and brotherhood.',
    philosophy: 'Tawhid (monotheism), Salat (daily prayer), Zakat (mandatory welfare charity for the underprivileged), Sawm (Ramadan discipline), and universal brotherhood.',
    architecture: 'Indo-Islamic Architecture with Grand Domes, Soaring Minarets, Calligraphic Inscriptions, and Geometric Arches.',
    prominentSites: [
      { name: 'Ajmer Sharif Dargah', location: 'Ajmer, Rajasthan', highlight: 'Sufi shrine of Hazrat Khwaja Moinuddin Chishti' },
      { name: 'Hazratbal Shrine', location: 'Srinagar, Jammu & Kashmir', highlight: 'Sacred shrine overlooking the serene Dal Lake' },
      { name: 'Jama Masjid & Nizamuddin Dargah', location: 'Delhi', highlight: 'Historic Mughal congregational mosque and Sufi sanctuary' },
      { name: 'Cheraman Juma Mosque', location: 'Kodungallur, Kerala', highlight: 'Oldest mosque in India built in 629 CE' }
    ],
    sacredTexts: ['The Holy Quran', 'Hadith (Prophetic Traditions)'],
    keyFestivals: ['Eid ul-Fitr', 'Eid ul-Adha (Bakrid)', 'Milad un-Nabi', 'Muharram'],
    schemesAndWelfare: [
      {
        name: 'Pre-Matric & Post-Matric Minority Scholarships',
        desc: 'Central scholarship assistance on NSP (replaces earlier Begum Hazrat Mahal scheme after MAEF merger)',
        portal: 'https://scholarships.gov.in/'
      },
      {
        name: 'PM VIKAS (Pradhan Mantri Virasat Ka Samvardhan)',
        desc: 'Integrated skilling, entrepreneurship & artisan heritage scheme (merged Seekho aur Kamao, USTTAD, Hamari Dharohar, Nai Roshni & Nai Manzil)',
        portal: 'https://minorityaffairs.gov.in/'
      },
      {
        name: 'NMDFC Concessional Microfinance',
        desc: 'Subsidized 3%–6% term loans for notified minority artisans, self-help groups & entrepreneurs',
        portal: 'https://www.nmdfc.org/'
      },
      {
        name: 'Karnataka SSP Cat-2B Minority Quota',
        desc: 'State reservation and tuition fee reimbursement under Karnataka State SSP portal',
        portal: 'https://ssp.postmatric.karnataka.gov.in/'
      }
    ]
  },
  {
    id: 'christianity',
    title: 'Christianity',
    nativeTitle: 'मसीही धर्म (Christianity)',
    category: 'abrahamic',
    symbol: '✝',
    symbolName: 'The Holy Cross',
    themeColor: '#1d4ed8',
    secondaryColor: '#2563eb',
    gradient: 'linear-gradient(180deg, #1d4ed8 0%, #1e3a8a 100%)',
    bgTint: 'rgba(29, 78, 216, 0.08)',
    borderTint: 'rgba(29, 78, 216, 0.35)',
    tag: 'RELIGIOUS MINORITY',
    tagType: 'minority',
    populationNote: '~2.3% of India (~2.8 Crore citizens - NCM Notified)',
    historyOverview: 'Rooted in antiquity dating back to Saint Thomas the Apostle, who arrived at Muziris (Kerala) in 52 CE. India’s Christian heritage spans ancient Saint Thomas Christian traditions, Portuguese Baroque architecture in Goa, and extensive modern contributions in pioneering schools, colleges, and charitable healthcare across India.',
    coreTeaching: 'Christianity is based on the teachings of Jesus Christ which emphasize love, compassion and forgiveness.',
    philosophy: 'The Gospel of Grace, love for neighbor (Agape), compassionate service to the sick and marginalized, forgiveness, and eternal hope.',
    architecture: 'Gothic, Baroque, and Portuguese Cathedral Architecture with towering Spires, Ribbed Vaults, and Stained Glass Windows.',
    prominentSites: [
      { name: 'Basilica of Bom Jesus', location: 'Old Goa', highlight: 'UNESCO World Heritage holding mortal remains of St. Francis Xavier' },
      { name: 'San Thome Cathedral Basilica', location: 'Chennai, Tamil Nadu', highlight: 'Built over the sacred tomb of St. Thomas the Apostle' },
      { name: 'Basilica of Our Lady of Good Health', location: 'Velankanni, Tamil Nadu', highlight: 'Renowned Marian pilgrimage center visited by millions' },
      { name: 'Medak Cathedral', location: 'Telangana', highlight: 'Monumental Gothic cathedral with magnificent stained glass' }
    ],
    sacredTexts: ['The Holy Bible (Old and New Testaments)'],
    keyFestivals: ['Christmas', 'Easter', 'Good Friday', 'Pentecost'],
    schemesAndWelfare: [
      {
        name: 'Post-Matric Minority Scholarship (MoMA)',
        desc: 'Tuition fee reimbursement plus maintenance allowance for notified minority students in higher education via NSP',
        portal: 'https://scholarships.gov.in/'
      },
      {
        name: 'Merit-cum-Means Professional Scholarship',
        desc: 'Grants for professional & technical degree programs (Engineering, MBBS, MBA) for notified minorities',
        portal: 'https://scholarships.gov.in/'
      },
      {
        name: 'National Overseas Scholarship / Education Loans',
        desc: 'Note: Padho Pardesh & Naya Savera were discontinued from 2022–23; check active Vidya Lakshmi loans & MoMA notices',
        portal: 'https://minorityaffairs.gov.in/'
      }
    ]
  },
  {
    id: 'sikhism',
    title: 'Sikhism',
    nativeTitle: 'ਸਿੱਖ ਧਰਮ (Sikhism)',
    category: 'indic',
    symbol: '☬',
    symbolName: 'Khanda',
    themeColor: '#d97706',
    secondaryColor: '#f59e0b',
    gradient: 'linear-gradient(180deg, #d97706 0%, #b45309 100%)',
    bgTint: 'rgba(217, 119, 6, 0.08)',
    borderTint: 'rgba(217, 119, 6, 0.35)',
    tag: 'RELIGIOUS MINORITY',
    tagType: 'minority',
    populationNote: '~1.7% of India (~2.1 Crore citizens - NCM Notified)',
    historyOverview: 'Founded in the late 15th century by Guru Nanak Dev Ji in Punjab. Propounded strict monotheism, universal equality irrespective of caste or social status, and selfless seva. The sacred lineage of 10 Gurus established the Khalsa panth in 1699 and conferred eternal Guruship upon the holy Sri Guru Granth Sahib Ji.',
    coreTeaching: 'Sikhism teaches belief in one God, honesty, service to humanity and equality for all.',
    philosophy: 'Naam Japna (mindful remembrance of the Creator), Kirat Karo (honest, ethical work), Vand Chhako (community sharing), and unconditional Langar (community free kitchen).',
    architecture: 'Golden Gurdwara Architecture with White Marble Pavilions, Gold-leaf Domes, and Sacred Water Sarovars.',
    prominentSites: [
      { name: 'Sri Harmandir Sahib (Golden Temple)', location: 'Amritsar, Punjab', highlight: 'Spiritual center of Sikhism surrounded by the Amrit Sarovar' },
      { name: 'Takht Sri Patna Sahib', location: 'Patna, Bihar', highlight: 'Sacred birthplace of the tenth master, Guru Gobind Singh Ji' },
      { name: 'Takht Sri Hazur Sahib', location: 'Nanded, Maharashtra', highlight: 'Hallowed place where Guru Gobind Singh Ji breathed his last' },
      { name: 'Takht Sri Keshgarh Sahib', location: 'Anandpur Sahib, Punjab', highlight: 'Historic birthplace of the Khalsa panth in 1699' }
    ],
    sacredTexts: ['Sri Guru Granth Sahib Ji (Eternal Living Guru)', 'Dasam Granth'],
    keyFestivals: ['Gurpurab (Guru Nanak Jayanti)', 'Baisakhi (Khalsa Day)', 'Guru Gobind Singh Jayanti', 'Hola Mohalla'],
    schemesAndWelfare: [
      {
        name: 'Merit-cum-Means Professional Scholarship',
        desc: 'Grants up to ₹20,000/yr for professional & technical degree programs (B.Tech, MBBS, MBA)',
        portal: 'https://scholarships.gov.in/'
      },
      {
        name: 'Seva Bhoj Central Yojana',
        desc: '100% reimbursement of Central GST on food items purchased by charitable Gurdwaras for Langar',
        portal: 'https://indiaculture.gov.in/'
      },
      {
        name: 'PM VIKAS Artisan & Craft Support',
        desc: 'Preservation of traditional craftsmanship, master artisan training & market linkages (subsumed earlier USTTAD scheme)',
        portal: 'https://minorityaffairs.gov.in/'
      }
    ]
  },
  {
    id: 'buddhism',
    title: 'Buddhism',
    nativeTitle: 'बौद्ध धर्म (Buddhism)',
    category: 'indic',
    symbol: '☸',
    symbolName: 'Dharmachakra (Wheel of Dharma)',
    themeColor: '#7c3aed',
    secondaryColor: '#8b5cf6',
    gradient: 'linear-gradient(180deg, #7c3aed 0%, #5b21b6 100%)',
    bgTint: 'rgba(124, 58, 237, 0.08)',
    borderTint: 'rgba(124, 58, 237, 0.35)',
    tag: 'RELIGIOUS MINORITY',
    tagType: 'minority',
    populationNote: '~0.7% of India (~84 Lakh citizens - NCM Notified)',
    historyOverview: 'Originated in 6th century BCE Magadha (Bihar) when Prince Siddhartha Gautama attained supreme Enlightenment under the Bodhi tree at Bodh Gaya. Disseminated across Asia through Emperor Ashoka’s rock edicts and historic ancient monastic universities like Nalanda, Vikramashila, and Taxila.',
    coreTeaching: 'Buddhism teaches the path of peace, wisdom and enlightenment through the life of Gautam Buddha.',
    philosophy: 'The Four Noble Truths, the Noble Eightfold Path (Ashtangika Marga), Karuna (universal compassion), Pratītyasamutpāda (interdependent origination), and Nirvana.',
    architecture: 'Ancient Hemispherical Stupas with carved Toranas, Rock-cut Chaitya prayer halls, and Monastic Viharas.',
    prominentSites: [
      { name: 'Mahabodhi Temple Complex', location: 'Bodh Gaya, Bihar', highlight: 'UNESCO World Heritage site marking place of Buddha’s Enlightenment' },
      { name: 'Dhamek Stupa & Deer Park', location: 'Sarnath, Uttar Pradesh', highlight: 'Site of first sermon (Dharmachakra Pravartana)' },
      { name: 'Great Stupa of Sanchi', location: 'Madhya Pradesh', highlight: 'Oldest stone structure in India commissioned by Emperor Ashoka' },
      { name: 'Ajanta & Ellora Buddhist Caves', location: 'Maharashtra', highlight: 'Magnificent rock-cut monasteries with ancient frescoes' }
    ],
    sacredTexts: ['Tripitaka (Vinaya, Sutta, Abhidhamma)', 'Dhammapada', 'Jataka Tales'],
    keyFestivals: ['Buddha Purnima (Vesak)', 'Losar (Tibetan New Year)', 'Hemis Festival', 'Dhammachakra Pravartan Din'],
    schemesAndWelfare: [
      {
        name: 'Buddhist Circuit Swadesh Darshan',
        desc: 'Dedicated world-class connectivity and research hubs across Bodh Gaya, Sarnath, Kushinagar, Nalanda',
        portal: 'https://tourism.gov.in/'
      },
      {
        name: 'Central Institute of Buddhist Studies Fellowship',
        desc: 'Stipends for Pali, Tibetan & Buddhist philosophy research scholars in Leh, Ladakh and Varanasi',
        portal: 'https://www.cibs.ac.in/'
      },
      {
        name: 'National Minorities Education Assistance',
        desc: 'Pre-matric and post-matric fee scholarships on National Scholarship Portal',
        portal: 'https://scholarships.gov.in/'
      }
    ]
  },
  {
    id: 'jainism',
    title: 'Jainism',
    nativeTitle: 'जैन धर्म (Jainism)',
    category: 'indic',
    symbol: '✋',
    symbolName: 'Ahimsa Hand with Wheel',
    themeColor: '#be123c',
    secondaryColor: '#e11d48',
    gradient: 'linear-gradient(180deg, #be123c 0%, #9f1239 100%)',
    bgTint: 'rgba(190, 18, 60, 0.08)',
    borderTint: 'rgba(190, 18, 60, 0.35)',
    tag: 'RELIGIOUS MINORITY',
    tagType: 'minority',
    populationNote: '~0.4% of India (~45 Lakh citizens - NCM Notified 2014)',
    historyOverview: 'One of the most profound ascetic and philosophical traditions of antiquity, guided by 24 Tirthankaras (spiritual victors) culminating in Bhagwan Mahavira (6th century BCE). Known for an uncompromising commitment to Ahimsa (universal non-violence) and fostering business integrity, philanthropy, and animal welfare institutions across India.',
    coreTeaching: 'Jainism teaches ahimsa (non-violence), truth, self-discipline and respect for all living beings.',
    philosophy: 'Ahimsa (supreme non-injury to any sentient being), Anekantavada (multiplicity of truth and intellectual tolerance), Aparigraha (non-possessiveness), and Satya (absolute truth).',
    architecture: 'Intricately Carved Pure White Marble Temples with Pillared Mandapas, Ceiling Rosettes, and Holy Mountain Sanctuaries.',
    prominentSites: [
      { name: 'Dilwara Temples', location: 'Mount Abu, Rajasthan', highlight: 'Finest marble filigree craftsmanship in the world' },
      { name: 'Palitana Shatrunjaya Hills', location: 'Bhavnagar, Gujarat', highlight: 'Over 800 intricately carved Jain temples on sacred hills' },
      { name: 'Ranakpur Jain Temple', location: 'Pali, Rajasthan', highlight: 'Masterpiece supported by 1,444 individually carved marble pillars' },
      { name: 'Gommateshwara Bahubali Statue', location: 'Shravanabelagola, Karnataka', highlight: '57-foot monolithic statue and site of Mahamastakabhisheka' }
    ],
    sacredTexts: ['Agama Sutras (Ardhamagadhi Prakrit)', 'Tattvartha Sutra', 'Samayik'],
    keyFestivals: ['Mahavir Janma Kalyanak', 'Paryushan Parva', 'Diwali (Nirvana of Mahavira)', 'Kshamavani (Universal Forgiveness Day)'],
    schemesAndWelfare: [
      {
        name: 'Minority Professional & Technical Grant',
        desc: 'Financial support for Jain students in Engineering, Medicine, CA, Law and Management',
        portal: 'https://scholarships.gov.in/'
      },
      {
        name: 'Prakrit & Jainology University Chairs',
        desc: 'UGC-supported academic research chairs and fellowships for classical Jain literature and manuscripts',
        portal: 'https://www.ugc.gov.in/'
      },
      {
        name: 'NMDFC Concessional MSME Loans',
        desc: 'Low-interest entrepreneurial and start-up credit lines for Jain youth & women-led enterprises',
        portal: 'https://www.nmdfc.org/'
      }
    ]
  },
  {
    id: 'zoroastrianism',
    title: 'Zoroastrianism (Parsi)',
    nativeTitle: 'पारसी धर्म (Zoroastrianism)',
    category: 'zoroastrian',
    symbol: '🔥',
    symbolName: 'Atashdan (Sacred Eternal Fire)',
    themeColor: '#b45309',
    secondaryColor: '#d97706',
    gradient: 'linear-gradient(180deg, #b45309 0%, #78350f 100%)',
    bgTint: 'rgba(180, 83, 9, 0.08)',
    borderTint: 'rgba(180, 83, 9, 0.35)',
    tag: 'RELIGIOUS MINORITY',
    tagType: 'minority',
    populationNote: '57,264 citizens (2011 Census • Special National Demographic Protection)',
    historyOverview: 'Ancient monotheistic faith revealed by Prophet Zarathustra in ancient Persia. Seeking religious sanctuary, Zoroastrians arrived at Sanjan in Gujarat during the 8th–10th century CE. Celebrated for their legendary contributions to India’s freedom struggle (Dadabhai Naoroji, Pherozeshah Mehta), nuclear research (Homi Bhabha), industrialization (Tata, Godrej), and boundless civic philanthropy.',
    coreTeaching: 'Zoroastrianism teaches purity of thoughts, words and deeds and worship of Ahura Mazda.',
    philosophy: 'Humata, Hukhta, Huvarshta ("Good Thoughts, Good Words, Good Deeds"), veneration of pure natural elements (Fire, Water, Earth), and righteous action (Asha).',
    architecture: 'Sacred Fire Temples (Atash Behram & Agiary) with Persian Porticos, Winged Bull Sculptures, and Sacred Eternal Altars.',
    prominentSites: [
      { name: 'Iranshah Atash Behram', location: 'Udvada, Gujarat', highlight: 'Oldest consecrated holy fire continuously burning for over 1,200 years' },
      { name: 'Wadiaji Atash Behram', location: 'Mumbai, Maharashtra', highlight: 'Premier historic sanctuary of the Parsi community' },
      { name: 'Navsari Atash Behram', location: 'Navsari, Gujarat', highlight: 'Sacred historic headquarters of the Parsi priesthood' },
      { name: 'Anjuman Atash Behram', location: 'Dhobi Talao, Mumbai', highlight: 'Major consecrated fire temple and communal center' }
    ],
    sacredTexts: ['The Avesta', 'Gathas of Prophet Zarathustra', 'Yasna & Vendidad'],
    keyFestivals: ['Navroz (Jamshedi Navroz)', 'Khordad Sal (Birth of Zarathustra)', 'Pateti (Repentance Day)', 'Zarthost No Deeso'],
    schemesAndWelfare: [
      {
        name: 'Jiyo Parsi Central Demographic Scheme',
        desc: 'Direct DBT support: ₹8,000/mo childcare (up to 18 yrs), ₹10,000/mo elderly care (60+), medical care up to ₹6L infertility / ₹4L childbearing / ₹2.5L post-natal, and ₹2L marriage incentive',
        portal: 'https://www.myscheme.gov.in/'
      },
      {
        name: 'Everlasting Flame Cultural Project',
        desc: 'Ministry of Culture grants for Parsi heritage documentation, museum preservation and academic studies',
        portal: 'https://indiaculture.gov.in/'
      },
      {
        name: 'Minority Higher Education & PM VIKAS',
        desc: 'Post-Matric/MCM scholarships on NSP and skilling under PM VIKAS (Padho Pardesh was discontinued from 2022–23)',
        portal: 'https://minorityaffairs.gov.in/'
      }
    ]
  },
  {
    id: 'maratha',
    title: 'Maratha Spirit',
    nativeTitle: 'मराठा अस्मिता व स्वराज्य वारसा (Maratha Spirit)',
    category: 'heritage',
    symbol: '🚩',
    symbolName: 'Bhagwa Dhwaj & Rajmudra',
    themeColor: '#c2410c',
    secondaryColor: '#ea580c',
    gradient: 'linear-gradient(180deg, #c2410c 0%, #9a3412 100%)',
    bgTint: 'rgba(194, 65, 12, 0.08)',
    borderTint: 'rgba(194, 65, 12, 0.35)',
    tag: 'CULTURAL HERITAGE',
    tagType: 'heritage',
    populationNote: 'National Historic Pride & Chhatrapati Shivaji Maharaj Legacy',
    historyOverview: 'A foundational cultural, military, and spiritual epoch championed by Chhatrapati Shivaji Maharaj in 1674. Deeply rooted in the egalitarian Bhakti movement of Saints Dnyaneshwar, Tukaram, and Eknath, it established "Hindavi Swarajya" — sovereign self-rule grounded in agrarian justice, religious tolerance, women’s protection, and fearless national self-respect.',
    coreTeaching: 'The Maratha spirit represents bravery, self-respect, sacrifice, justice and protection of dharma and swabhiman.',
    philosophy: 'Hindavi Swarajya (sovereign self-rule for the welfare of the people), Janhit (welfare of farmers and commoners), military valor, Swabhiman, and absolute respect for all faiths and places of worship.',
    architecture: 'Impregnable Hill and Marine Forts of the Western Ghats (Sahyadris), Stone Bastions, and Equestrian Memorials.',
    prominentSites: [
      { name: 'Raigad Fort', location: 'Mahad, Maharashtra', highlight: 'Sovereign capital of Hindavi Swarajya and site of Shivaji Maharaj’s Coronation' },
      { name: 'Shivneri Fort', location: 'Junnar, Maharashtra', highlight: 'Birthplace of Chhatrapati Shivaji Maharaj nestled in the Sahyadris' },
      { name: 'Sindhudurg Marine Fort', location: 'Malvan, Maharashtra', highlight: 'Impregnable naval fortress built on Kurte island in the Arabian Sea' },
      { name: 'Pratapgad & Sinhagad Forts', location: 'Satara & Pune, Maharashtra', highlight: 'Legendary battlegrounds of Maratha valor and sacrifice' }
    ],
    sacredTexts: ['Ajnapatra (Royal Edict on Statecraft)', 'Chhatrapati Rajmudra Seal', 'Sant Tukaram Abhangas', 'Dnyaneshwari'],
    keyFestivals: ['Shiv Jayanti (19 February)', 'Gudi Padwa', 'Maharashtra Day (1 May)', 'Vijayadashami (Shastra Puja)'],
    schemesAndWelfare: [
      {
        name: 'SARTHI Research & Training Institute',
        desc: 'Chhatrapati Shahu Maharaj Research Training and Human Development Institute fellowships, M.Phil/Ph.D funding & UPSC stipends',
        portal: 'https://sarthi-maharashtragov.in/'
      },
      {
        name: 'Annasaheb Patil Interest-Free Credit',
        desc: 'Zero-interest business term loans up to ₹15 Lakhs for Maratha youth self-employment and startup ventures',
        portal: 'https://mahaswayam.gov.in/'
      },
      {
        name: 'Maratha Military Landscapes (UNESCO World Heritage)',
        desc: '12 historic Maratha forts (incl. Raigad, Shivneri, Sindhudurg, Pratapgad & Gingee) inscribed on the UNESCO World Heritage List on 11 July 2025 as India’s 44th property',
        portal: 'https://asi.nic.in/'
      }
    ]
  }
];

export const NATIONAL_UNITY_STATEMENT = {
  quote: 'India is a land of unity in diversity. We respect all religions and faiths and believe in "Vasudhaiva Kutumbakam" (The world is one family).',
  sanskrit: 'उदारचरितानां तु वसुधैव कुटुम्बकम्',
  constitutionalSafeguards: [
    {
      article: 'Article 14',
      title: 'Equality Before Law',
      desc: 'The State shall not deny to any person equality before the law or equal protection of the laws.'
    },
    {
      article: 'Article 15',
      title: 'Prohibition of Discrimination',
      desc: 'Prohibits discrimination against any citizen on grounds only of religion, race, caste, sex, or place of birth.'
    },
    {
      article: 'Article 25',
      title: 'Freedom of Conscience',
      desc: 'All persons are equally entitled to freedom of conscience and the right to freely profess, practice, and propagate religion.'
    },
    {
      article: 'Article 29 & 30',
      title: 'Protection of Minorities',
      desc: 'Guarantees minorities the right to conserve their distinct language, script, or culture and establish educational institutions.'
    }
  ]
};
