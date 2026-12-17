import { SubjectChapter } from '../types/cbse';
import { buildSubjectChapter, seg } from './chapterBuilder';

export const GEOGRAPHY_CHAPTERS: SubjectChapter[] = [
  // BOOK 1: FUNDAMENTALS OF HUMAN GEOGRAPHY (Ch 1-8)
  buildSubjectChapter({
    id: 'geo-01-nature',
    subject: 'geography',
    themeNumber: 1,
    part: 'human-geo',
    partLabel: 'Book I · Human Geo',
    eraLabel: 'Ch 01 · Concepts',
    yearSortKey: 1,
    chapterCode: 'Geo Ch 01',
    title: 'Human Geography: Nature and Scope',
    shortTitle: 'Nature & Scope',
    overview: 'Relationship between physical environment and human societies: Determinism, Possibilism, and Neodeterminism.',
    dioramaKind: 'earth-canopy',
    accentHex: '#10b981',
    timelineEvents: [
      { date: '1882', title: 'Ratzel’s Anthropogeographie', detail: 'Formulates Environmental Determinism: nature dictates human action.' },
      { date: '1920s', title: 'Vidal de la Blache’s Possibilism', detail: 'Nature offers possibilities; humans actively choose and modify.' },
      { date: '1950s', title: 'Griffith Taylor’s Neodeterminism', detail: 'Stop-and-Go Determinism: humans are like traffic controllers.' },
      { date: '1970s', title: 'Humanistic, Radical & Behavioural Schools', detail: 'Shift toward social justice, welfare, and lived perception.' },
    ],
    hinglish: {
      tagline: 'Determinism (Nature boss) · Possibilism (Insaan boss) · Stop-and-Go Neodeterminism',
      storyExplainer:
        'Human Geography padhti hai ki insaan aur nature kaise ek-doosre ko shape karte hain. Ratzel ke Determinism mein nature supreme hai, Vidal de la Blache ke Possibilism mein insaan creative hai, aur Griffith Taylor ka Neodeterminism kehta hai: nature ki traffic lights dekho, limit cross mat karo!',
      timelineNarration:
        '1882 mein Ratzel ka Determinism, phir Vidal de la Blache ka Possibilism, Griffith Taylor ka Stop-and-Go Neodeterminism, aur 1970s mein Welfare-Humanistic schools aaye.',
    },
    topics: [
      {
        id: 'determinism-possibilism',
        title: 'Environmental Determinism vs Possibilism',
        subtitle: 'Ratzel · Ellen Semple · Vidal de la Blache',
        marksTag: '3 & 5 Marks',
        intro: 'Early human geography debated whether nature controls human life or humans reshape nature using technology.',
        threeMarkPoints: [
          [seg('Environmental Determinism', true), seg(' (Ratzel, '), seg('Ellen C. Semple', true), seg('): primitive humans feared and obeyed nature ("naturalisation of humans").')],
          [seg('Possibilism', true), seg(' ('), seg('Vidal de la Blache', true), seg('): nature provides possibilities and humans create cultural landscapes ("humanisation of nature").')],
          [seg('Technology', true), seg(' loosens environmental shackles—e.g. health resorts, space heating, and hydroponics.')],
        ],
        fiveMarkPoints: [
          [seg('Examples: '), seg('Benda tribe (Abujhmad)', true), seg(' reflects determinism, whereas '), seg('Trondheim winter glasshouses', true), seg(' show possibilism.')],
        ],
        mnemonicTitle: 'DP-RV',
        mnemonic: 'Determinism = Ratzel (Nature rules) | Possibilism = Vidal (Human chooses)',
        mcq: {
          question: 'Which French geographer pioneered the concept of "Possibilism" in Human Geography?',
          options: ['Friedrich Ratzel', 'Paul Vidal de la Blache', 'Griffith Taylor', 'Ellen C. Semple'],
          correctIndex: 1,
          explanation: 'Paul Vidal de la Blache championed Possibilism, emphasising human agency and cultural landscapes.',
        },
        hinglish: {
          intro: 'Purane samay mein insaan nature se darta tha (Determinism); aaj technology se insaan ne nature par apni chhaap chhodi hai (Possibilism).',
          points: [
            'Determinism (Ratzel, Ellen Semple): Isse "Naturalisation of Humans" kehte hain—jaise Abujhmad ke Benda tribe jungle ke hisaab se jeete hain.',
            'Possibilism (Vidal de la Blache): Isse "Humanisation of Nature" kehte hain—jaise Norway ke barfeele Trondheim mein heated offices aur tropical fruits ugaye jaate hain.',
            'Technology ke badhne se "Necessity" se "Freedom" ki taraf shift hota hai.',
          ],
          examTip: '"Naturalisation of Humans" aur "Humanisation of Nature" NCERT keywords zaroor underline karo.',
        },
      },
      {
        id: 'neodeterminism-schools',
        title: 'Neodeterminism & Modern Geographic Schools',
        subtitle: 'Griffith Taylor · Traffic Lights · 1970s Schools',
        marksTag: '5 Marks',
        intro: 'Griffith Taylor proposed a middle path ("Stop and Go Determinism") warning against ecological overshoot.',
        threeMarkPoints: [
          [seg('Neodeterminism / Stop-and-Go Determinism', true), seg(' by '), seg('Griffith Taylor', true), seg(' compares nature to a '), seg('traffic controller', true), seg('—red stops, amber prepares, green allows safe progress.')],
          [seg('1970s emergence of '), seg('Welfare/Humanistic, Radical (Marxian), and Behavioural', true), seg(' schools of thought.')],
          [seg('Modern sub-fields: '), seg('Electoral, Medical, Cultural, and Military Geography', true), seg('.')],
        ],
        fiveMarkPoints: [
          [seg('Ignoring nature’s red signals causes '), seg('greenhouse warming, ozone depletion, and receding glaciers', true), seg('.')],
        ],
        mnemonicTitle: 'WRB-GT',
        mnemonic: 'Griffith Taylor = Stop & Go Traffic Light | 1970s = Welfare, Radical, Behavioural',
        mcq: {
          question: 'Who coined the term "Stop and Go Determinism" (Neodeterminism)?',
          options: ['Griffith Taylor', 'Halford Mackinder', 'David Harvey', 'Carl Sauer'],
          correctIndex: 0,
          explanation: 'Australian geographer Griffith Taylor introduced Neodeterminism using the traffic-control analogy.',
        },
        hinglish: {
          intro: 'Griffith Taylor ne kaha na nature puri tarah boss hai na insaan—dono ke beech balance zaroori hai!',
          points: [
            'Neodeterminism = "Stop and Go Determinism": Jaise traffic policeman gaadi ki disha nahi badalta, bas speed aur red/green signal control karta hai.',
            'Agar insaan nature ki Red Light ignore karega, toh global warming aur glacier melt jaise nuksan honge.',
            '1970s mein 3 naye schools aaye: Welfare/Humanistic (housing, health), Radical (Marxian poverty analysis), aur Behavioural (mental maps).',
          ],
          examTip: 'Traffic light analogy (Red-Amber-Green) 3-mark answer ko topper level bana deti hai.',
        },
      },
    ],
  }),

  buildSubjectChapter({
    id: 'geo-02-population',
    subject: 'geography',
    themeNumber: 2,
    part: 'human-geo',
    partLabel: 'Book I · Human Geo',
    eraLabel: 'Ch 02 · World Pop',
    yearSortKey: 2,
    chapterCode: 'Geo Ch 02',
    title: 'The World Population: Distribution, Density & Growth',
    shortTitle: 'World Population',
    overview: 'Uneven global population density, push-pull migration factors, and the 3-stage Demographic Transition Theory.',
    dioramaKind: 'demographic-terrain',
    accentHex: '#10b981',
    timelineEvents: [
      { date: 'Stage I', title: 'High Fluctuating Stage', detail: 'High Birth Rate & High Death Rate; slow population growth (agrarian societies).' },
      { date: 'Stage II', title: 'Expanding Stage', detail: 'Death Rate falls sharply via sanitation/medicine while Birth Rate remains high; population explodes.' },
      { date: 'Stage III', title: 'Low Fluctuating Stage', detail: 'Both Birth Rate & Death Rate are low; urbanised, educated population stabilises.' },
      { date: 'Malthus 1798', title: 'Thomas Malthus Theory', detail: 'Population grows faster than food supply, risking positive checks.' },
    ],
    hinglish: {
      tagline: '90% log 10% zameen par · Push vs Pull Factors · Demographic Transition ke 3 Stages',
      storyExplainer:
        'Duniya ki 90% aabadi sirf 10% land area par rehti hai! Is chapter mein hum dekhte hain kyun log migrate karte hain (Push aur Pull factors) aur har desh kaise Demographic Transition ke 3 stages—High Birth/Death se Stable low Birth/Death tak—guzarta hai.',
      timelineNarration:
        'Demographic Transition Theory mein Stage I (High CBR & CDR), Stage II (Population Explosion), aur Stage III (Low & Stable growth) aate hain.',
    },
    topics: [
      {
        id: 'density-migration-factors',
        title: 'Population Density Factors & Migration',
        subtitle: 'Geographical · Economic · Push & Pull',
        marksTag: '5 Marks',
        intro: 'Climate, terrain, water, minerals, and urbanisation govern where the world’s 8 billion people live.',
        threeMarkPoints: [
          [seg('George B. Cressey', true), seg(': Asia has many places where people are few and few places where people are very many.')],
          [seg('Geographical factors: '), seg('Availability of water, landforms (plains), climate, and fertile soils', true), seg('.')],
          [seg('Migration: '), seg('Push factors', true), seg(' (unemployment, war, disasters) drive people out; '), seg('Pull factors', true), seg(' (jobs, wages, peace) attract them—e.g. '), seg('Kobe-Osaka belt', true), seg('.')],
        ],
        fiveMarkPoints: [
          [seg('Population Change Formula: '), seg('(Births − Deaths) + (In-migration − Out-migration)', true), seg('.')],
        ],
        mnemonicTitle: 'W-LCS',
        mnemonic: 'Water, Landforms, Climate, Soils + Minerals/Urbanisation (Push Out, Pull In)',
        mcq: {
          question: 'Which of the following is a "Pull Factor" of migration?',
          options: ['Political turmoil', 'Epidemics and droughts', 'Better job opportunities and security', 'Lack of agricultural land'],
          correctIndex: 2,
          explanation: 'Pull factors attract migrants to a destination via jobs, higher wages, education, and peace.',
        },
        hinglish: {
          intro: 'Duniya ke 60% log sirf 10 sabse bade deshon mein rehte hain—kyunki paani, samtal maidan aur rozgar wahin milta hai.',
          points: [
            'Geographical factors: Paani (river valleys), samtal zameen (plains), suhana mausam, aur upjau mitti.',
            'Economic/Cultural factors: Minerals (Katanga Zambia copper belt), Urbanisation, aur Katra/Varanasi jaise religious centres.',
            'Push Factors (majboori): Garibi, yudh, bekar mausam; Pull Factors (aakarshan): Jobs, security, aur better lifestyle.',
          ],
          examTip: 'Kobe-Osaka (Japan) aur Katanga-Zambia copper belt examples answer mein zaroor daalein.',
        },
      },
      {
        id: 'demographic-transition',
        title: 'Demographic Transition Theory (3 Stages)',
        subtitle: 'High Fluctuating · Expanding · Low Fluctuating',
        marksTag: '5 Marks Favourite',
        intro: 'Describes how societies transition from high-fertility, high-mortality agrarian life to low-fertility, urbanised stability.',
        threeMarkPoints: [
          [seg('Stage I (High Fluctuating)', true), seg(': High birth & death rates due to epidemics and low literacy; slow growth (e.g., '), seg('Bangladesh earlier / rainforest tribes', true), seg(').')],
          [seg('Stage II (Expanding)', true), seg(': Fertility starts high, '), seg('mortality drops sharply', true), seg(' via healthcare/sanitation—causing rapid net growth (e.g., '), seg('Peru, Sri Lanka, Kenya', true), seg(').')],
          [seg('Stage III (Low Fluctuating)', true), seg(': Both birth & death rates are low; urbanised, educated society controls family size (e.g., '), seg('Canada, Japan, USA', true), seg(').')],
        ],
        fiveMarkPoints: [
          [seg('Thomas Malthus (1798)', true), seg(' warned that population growth outpaces food production, triggering famine/disease checks unless controlled.')],
        ],
        mnemonicTitle: 'HEL-3',
        mnemonic: 'Stage 1 = High-High | Stage 2 = Expanding (Death drops) | Stage 3 = Low-Low Stable',
        mcq: {
          question: 'In which stage of the Demographic Transition Theory does the population experience the sharpest natural increase?',
          options: ['Stage I (High Fluctuating)', 'Stage II (Expanding)', 'Stage III (Low Fluctuating)', 'Pre-agrarian equilibrium'],
          correctIndex: 1,
          explanation: 'In Stage II, death rates decline rapidly while birth rates stay high initially, producing a wide gap.',
        },
        hinglish: {
          intro: 'Demographic Transition Theory dikhati hai ki har desh 3 stages mein apni population growth change karta hai.',
          points: [
            'Stage 1: Birth rate aur Death rate dono bahut zyada (bimari, anpadhta)—aabadi dheere badhti hai.',
            'Stage 2 (Population Explosion): Medical suvidha se Death rate tezi se girti hai par Birth rate high rehti hai—jaise Kenya aur Peru.',
            'Stage 3: Education aur urbanization ki wajah se Birth aur Death rate dono kam ho kar aabadi stable ho jaati hai (Japan, Canada).',
          ],
          examTip: '3-stage diagram (CBR & CDR curves) exam sheet par zaroor draw karein!',
        },
      },
    ],
  }),

  buildSubjectChapter({
    id: 'geo-03-human-dev',
    subject: 'geography',
    themeNumber: 3,
    part: 'human-geo',
    partLabel: 'Book I · Human Geo',
    eraLabel: 'Ch 03 · HDI & Bhutan',
    yearSortKey: 3,
    chapterCode: 'Geo Ch 03',
    title: 'Human Development',
    shortTitle: 'Human Development',
    overview: 'Growth vs Development, Mahbub-ul-Haq & Amartya Sen, the 4 Pillars, and UNDP Human Development Index.',
    dioramaKind: 'parliament-pillars',
    accentHex: '#10b981',
    timelineEvents: [
      { date: '1990', title: 'First UNDP Human Development Report', detail: 'Dr Mahbub-ul-Haq creates the Human Development Index (HDI).' },
      { date: '1998', title: 'Amartya Sen’s Nobel Contribution', detail: 'Defines development as expanding human freedoms and capabilities.' },
      { date: '1972/2008', title: 'Bhutan’s Gross National Happiness (GNH)', detail: 'Official indicator balancing spiritual, ecological, and material well-being.' },
      { date: 'Annual', title: 'HDI Scoring (0 to 1)', detail: 'Measures Health (Life Expectancy), Education (Literacy/Schooling), and Resources (GNI PPP).' },
    ],
    hinglish: {
      tagline: 'Growth = Quantity | Development = Quality · 4 Pillars (ESPE) · Mahbub-ul-Haq & Amartya Sen',
      storyExplainer:
        'Sirf GDP ya city ki population badhna "Growth" hai, par logo ki health, education aur freedom badhna "Development" hai! Dr Mahbub-ul-Haq aur Amartya Sen ne 1990 mein HDI shuru kiya, aur Bhutan ne duniya ko GNH (Gross National Happiness) diya.',
      timelineNarration:
        '1990 mein pehli UNDP HDI report aayi, Amartya Sen ne Capability approach di, aur Bhutan ne Gross National Happiness ko benchmark banaya.',
    },
    topics: [
      {
        id: 'growth-vs-dev-pillars',
        title: 'Growth vs Development & The 4 Pillars',
        subtitle: 'Equity · Sustainability · Productivity · Empowerment',
        marksTag: '5 Marks Favourite',
        intro: 'Human development rests on four equal pillars ensuring opportunities reach everyone without harming future generations.',
        threeMarkPoints: [
          [seg('Growth is quantitative & value-neutral', true), seg(' (can be + or −), whereas '), seg('Development is qualitative & always positive', true), seg(' (requires meaningful improvement).')],
          [seg('Four Pillars: '), seg('Equity', true), seg(' (equal access regardless of gender/caste), '), seg('Sustainability', true), seg(' (continuity of resources for future generations).')],
          [seg('Productivity', true), seg(' (building human capabilities via health/skills) & '), seg('Empowerment', true), seg(' (power to make choices through good governance).')],
        ],
        fiveMarkPoints: [
          [seg('Four Approaches: '), seg('Income, Welfare, Basic Needs (ILO 6 needs), and Capability Approach (Prof. Amartya Sen)', true), seg('.')],
        ],
        mnemonicTitle: 'E-S-P-E',
        mnemonic: '4 Pillars: Equity · Sustainability · Productivity · Empowerment | Approaches: IWBC',
        mcq: {
          question: 'Which approach to Human Development was championed by Nobel Laureate Prof. Amartya Sen?',
          options: ['Income Approach', 'Basic Needs Approach', 'Capability Approach', 'Trickle-Down Approach'],
          correctIndex: 2,
          explanation: 'Amartya Sen argued that building human capabilities in health, education, and access expands real freedoms.',
        },
        hinglish: {
          intro: 'Growth sirf number badhati hai, par Human Development insaan ki life quality aur choices badhati hai.',
          points: [
            'Growth vs Development: Kisi shehar ki population 10 lakh se 20 lakh hona Growth hai; par schools aur hospitals sudharna Development hai.',
            '4 Pillars (ESPE): Equity (sabko barabar mauka), Sustainability (aane wali generation ke liye resources bachana), Productivity (skill & health), Empowerment (apne faisle lene ki taqat).',
            '4 Approaches: Income, Welfare, Basic Needs (ILO ke 6 items), aur Amartya Sen ki Capability Approach.',
          ],
          examTip: '4 Pillars (ESPE) ko building ke 4 khambhon ki tarah diagram bana kar likhna.',
        },
      },
      {
        id: 'hdi-measurement-bhutan',
        title: 'Measuring HDI, HPI & Bhutan’s GNH',
        subtitle: 'Health · Knowledge · Purchasing Power · UNDP',
        marksTag: '3 & 5 Marks',
        intro: 'UNDP scores nations between 0 and 1 across longevity, education, and per-capita purchasing power.',
        threeMarkPoints: [
          [seg('HDI (1990)', true), seg(' devised by '), seg('Dr Mahbub-ul-Haq', true), seg(' averages 3 equally weighted (1/3 each) dimensions: '), seg('Life Expectancy, Adult Literacy/Schooling, and GNI per capita (PPP)', true), seg('.')],
          [seg('Human Poverty Index (HPI)', true), seg(' measures '), seg('shortfall', true), seg(' in human development (probability of not surviving till 40, illiteracy, lack of clean water).')],
          [seg('Bhutan', true), seg(' is the only country to officially measure progress via '), seg('Gross National Happiness (GNH)', true), seg('.')],
        ],
        fiveMarkPoints: [
          [seg('High-HDI nations (e.g. Norway, Switzerland, Sri Lanka vs larger economies) invest heavily in '), seg('social sector & non-military spending', true), seg('.')],
        ],
        mnemonicTitle: 'HDI-1/3',
        mnemonic: '1/3 Health (Life Expectancy) + 1/3 Knowledge (Schooling) + 1/3 Resources (PPP USD)',
        mcq: {
          question: 'Which country is famous for officially adopting Gross National Happiness (GNH) as its measure of progress?',
          options: ['Norway', 'Bhutan', 'Costa Rica', 'Sri Lanka'],
          correctIndex: 1,
          explanation: 'Bhutan officially uses Gross National Happiness (GNH), valuing ecological and cultural well-being alongside GDP.',
        },
        hinglish: {
          intro: '1990 mein Pakistani economist Dr Mahbub-ul-Haq ne UNDP ke liye pehla Human Development Index banaya.',
          points: [
            'HDI ke 3 equal hisse (1/3 weight each): Health (Life expectancy), Education (literacy + school years), aur Resources (Purchasing Power Parity in US Dollars).',
            'Score 0 se 1 ke beech hota hai: 0.800 se upar Very High HDI maana jaata hai (e.g., Norway).',
            'HPI (Human Poverty Index) kamiyon ko naapta hai (40 saal se pehle maut ka khatra, saaf paani ki kami), aur Bhutan GNH (Happiness) naapta hai!',
          ],
          examTip: 'HDI vs HPI difference ("Attainment vs Shortfall") aur 1/3 weightage zaroor mention karein.',
        },
      },
    ],
  }),

  buildSubjectChapter({
    id: 'geo-04-primary',
    subject: 'geography',
    themeNumber: 4,
    part: 'human-geo',
    partLabel: 'Book I · Human Geo',
    eraLabel: 'Ch 04 · Primary Sector',
    yearSortKey: 4,
    chapterCode: 'Geo Ch 04',
    title: 'Primary Activities',
    shortTitle: 'Primary Activities',
    overview: 'Red-collar work directly tied to nature: Gathering, Pastoral Nomadism, Shifting Cultivation, Plantations, and Mining.',
    dioramaKind: 'primary-terrace',
    accentHex: '#10b981',
    timelineEvents: [
      { date: 'Nomadism', title: 'Pastoral Nomadism & Transhumance', detail: 'Seasonal movement with herds (Gujjars, Bakarwals, Gaddis, Bhotiyas).' },
      { date: 'Slash & Burn', title: 'Primitive Subsistence Agriculture', detail: 'Called Jhuming (NE India), Milpa (Central America), and Ladang (Indonesia).' },
      { date: 'Colonial Era', title: 'Plantation Agriculture', detail: 'Large estates introduced by Europeans (Tea, Coffee, Cocoa, Rubber).' },
      { date: '1917 / 20th C', title: 'Collective Farming (Kolkhoz)', detail: 'USSR pooled land & labour to boost efficiency and end farmer shortages.' },
    ],
    hinglish: {
      tagline: 'Red-Collar Workers · Transhumance · Jhuming/Milpa/Ladang · Plantation & Mining',
      storyExplainer:
        'Primary activities woh kaam hain jo seedhe zameen, jungle, paani aur minerals se jude hain—inhein karne walon ko "Red-Collar Workers" kehte hain. Gathering aur Pastoral Nomadism se lekar Rice-dominated Intensive farming, European Plantations, Kolkhoz aur Open-cast mining tak sab ismein aata hai.',
      timelineNarration:
        'Ancient gathering se Transhumance (Gujjars, Gaddis), Shifting cultivation (Jhuming, Milpa, Ladang), European plantations, aur USSR ke Kolkhoz model tak farming evolve hui.',
    },
    topics: [
      {
        id: 'gathering-pastoral-subsistence',
        title: 'Gathering, Pastoralism & Subsistence Farming',
        subtitle: 'Transhumance · Jhuming/Milpa · Intensive Paddy',
        marksTag: '5 Marks Favourite',
        intro: 'Primary societies range from Amazonian gatherers and transhumant mountain herders to densely farmed Monsoon Asian rice plains.',
        threeMarkPoints: [
          [seg('Pastoral Nomadism vs Commercial Livestock Rearing', true), seg(': Nomadism depends on nature & '), seg('Transhumance', true), seg(' (Gujjars, Bakarwals, Gaddis); commercial ranching uses fixed fenced pastures & one animal type.')],
          [seg('Primitive Subsistence (Shifting)', true), seg(' names: '), seg('Jhuming', true), seg(' (NE India), '), seg('Milpa', true), seg(' (Central America/Mexico), '), seg('Ladang', true), seg(' (Indonesia/Malaysia).')],
          [seg('Intensive Subsistence Agriculture', true), seg(' splits into '), seg('Wet Paddy-dominated', true), seg(' (tiny plots, high yield per unit area, low per-person productivity) & non-paddy (wheat/soybean).')],
        ],
        fiveMarkPoints: [
          [seg('Gathering', true), seg(' also yields commercial NTFPs like '), seg('balata, chicle (chewing gum), tannin, and quinine', true), seg('.')],
        ],
        mnemonicTitle: 'JML-T',
        mnemonic: 'Jhuming (India) · Milpa (Mexico) · Ladang (Malaysia) | Transhumance = Seasonal Mountain Move',
        mcq: {
          question: 'Shifting cultivation in Indonesia and Malaysia is locally known as:',
          options: ['Milpa', 'Jhuming', 'Ladang', 'Roca'],
          correctIndex: 2,
          explanation: 'Ladang is the Southeast Asian name for slash-and-burn shifting cultivation.',
        },
        hinglish: {
          intro: 'Nature ke sabse kareeb primary kaam hain—gathering, pashupalan (pastoralism), aur guzare ki kheti.',
          points: [
            'Transhumance: Pahadon par mausam ke hisaab se charwahon ka upar-neeche jaana—jaise Himalayas mein Gujjars, Bakarwals, Gaddis, Bhotiyas.',
            'Shifting Cultivation ke alag naam (MCQ favourite!): NE India mein Jhuming, Mexico mein Milpa, Malaysia/Indonesia mein Ladang.',
            'Intensive Paddy Farming (Monsoon Asia): Zameen ke chhote tukde par bahut zyada labour lagakar high per-acre yield nikaali jaati hai.',
          ],
          examTip: 'Pastoral Nomadism vs Commercial Livestock Rearing ka 5-point table exam mein bahut baar aata hai.',
        },
      },
      {
        id: 'plantation-cooperative-mining',
        title: 'Plantation, Co-operative, Kolkhoz & Mining',
        subtitle: 'Single-Crop Estates · Truck Farming · Shaft vs Surface',
        marksTag: '5 Marks',
        intro: 'Capital-intensive farming (plantations, market gardening, dairy) and mineral extraction fuel global industry.',
        threeMarkPoints: [
          [seg('Plantation Agriculture', true), seg(': introduced by Europeans in tropics (French cocoa/coffee in W Africa, British tea in India/Sri Lanka, Dutch sugarcane in Indonesia); '), seg('single-crop specialisation & cheap labour', true), seg('.')],
          [seg('Truck Farming', true), seg(' (vegetables grown overnight-truck distance from cities) & '), seg('Kolkhoz', true), seg(' (Soviet collective farming) vs '), seg('Co-operative farming', true), seg(' (Denmark success).')],
          [seg('Mining Methods: '), seg('Surface/Open-cast mining', true), seg(' (cheapest, safest, shallow ores) vs '), seg('Underground/Shaft mining', true), seg(' (deep ores, costly lifts, poison gas/flooding risk).')],
        ],
        fiveMarkPoints: [
          [seg('Mediterranean Agriculture', true), seg(' specialises in '), seg('viticulture (grapes for wine)', true), seg(', olives, and figs.')],
        ],
        mnemonicTitle: 'KDC-SO',
        mnemonic: 'Kolkhoz (USSR Collective) · Denmark (Co-op) · Chicle/Plantations · Surface vs Open-cast',
        mcq: {
          question: 'Why is the term "Truck Farming" used for specialised vegetable cultivation near cities?',
          options: [
            'Heavy tractors are called trucks',
            'Distance of farms from urban markets is governed by overnight truck travel',
            'Vegetables are sold exclusively inside truck depots',
            'Only grain trucks carry fertilisers',
          ],
          correctIndex: 1,
          explanation: 'Truck farming relies on overnight truck transport to deliver fresh vegetables to urban markets by morning.',
        },
        hinglish: {
          intro: 'Jab kheti sirf pet bharne ke liye nahi balki market mein munafe aur factory ke liye ho, tab Plantation aur Dairy farming aati hai.',
          points: [
            'Plantation Agriculture: Colonial powers ne shuru ki—bade estates, ek hi fasal (Tea/Coffee/Rubber), high capital aur transport network (Brazil mein Fazendas).',
            'Co-operative Farming (Denmark sabse successful) mein kisan apni zameen ke maalik rehte hain; Kolkhoz (USSR) mein zameen pool kar di jaati thi.',
            'Mining: Opar ki satah par "Open-cast mining" sasti aur safe hai, jabki gehre minerals ke liye "Shaft mining" mehngi aur risky hoti hai.',
          ],
          examTip: 'Co-operative (voluntary, Denmark) vs Collective/Kolkhoz (state-pooled, USSR) distinction zaroor yaad rakho.',
        },
      },
    ],
  }),

  buildSubjectChapter({
    id: 'geo-05-secondary',
    subject: 'geography',
    themeNumber: 5,
    part: 'human-geo',
    partLabel: 'Book I · Human Geo',
    eraLabel: 'Ch 05 · Manufacturing',
    yearSortKey: 5,
    chapterCode: 'Geo Ch 05',
    title: 'Secondary Activities',
    shortTitle: 'Secondary Activities',
    overview: 'Transforming raw materials into higher-value goods: location factors, footloose industries, and high-tech technopolies.',
    dioramaKind: 'industrial-hub',
    accentHex: '#10b981',
    timelineEvents: [
      { date: '18th C', title: 'Industrial Revolution Mechanisation', detail: 'Shift from cottage crafts to steam-powered assembly lines.' },
      { date: 'Location', title: 'Weberian Least-Cost Factors', detail: 'Raw materials, power, market, transport, and skilled labour.' },
      { date: 'Modern', title: 'Rise of Footloose & High-Tech Parks', detail: 'Road-accessible, clean component industries cluster into Technopolies.' },
      { date: 'Heavy Core', title: 'Ruhr Valley & Iron-Steel Belts', detail: 'Coalfields anchored heavy manufacturing before port shifts.' },
    ],
    hinglish: {
      tagline: 'Value Addition · Footloose Industries · High-Tech Technopolis (Silicon Valley)',
      storyExplainer:
        'Secondary activities raw material mein "value add" karti hain—jaise cotton se kapda ya iron ore se steel banana! Ismein factory kahan lagegi (raw material, power, market), Footloose industries (jo kahin bhi lag sakti hain), aur White-Collar Technopolies ka poora logic samjhaya gaya hai.',
      timelineNarration:
        'Cottage craft se mechanised factory, Ruhr coalfield steel belts, aur phir clean High-Tech Technopolies (Silicon Valley) tak industry ka safar chala.',
    },
    topics: [
      {
        id: 'location-footloose-scale',
        title: 'Industrial Location & Footloose Industries',
        subtitle: 'Raw Material · Market · Agglomeration · Size',
        marksTag: '5 Marks Favourite',
        intro: 'Industries locate where production and distribution costs stay lowest, balancing raw-material weight loss against market access.',
        threeMarkPoints: [
          [seg('Weight-losing industries', true), seg(' (sugar, iron & steel, pulp) locate near '), seg('raw materials', true), seg('; perishable/fragile goods locate near '), seg('markets', true), seg('.')],
          [seg('Footloose Industries', true), seg(': Not tied to specific raw materials; use lightweight components, produce in small quantities, emit zero pollution, and rely on '), seg('road accessibility', true), seg('.')],
          [seg('Agglomeration Economies', true), seg(': Clustering of feeder & main factories to share utilities and transport.')],
        ],
        fiveMarkPoints: [
          [seg('Classification by Size: '), seg('Household/Cottage', true), seg(' (family artisans, local raw material), '), seg('Small-Scale', true), seg(' (semi-skilled labour, power machines), and '), seg('Large-Scale', true), seg(' (global markets, mass assembly).')],
        ],
        mnemonicTitle: 'RMP-LA',
        mnemonic: 'Raw Material · Market · Power · Labour · Agglomeration + Transport',
        mcq: {
          question: 'Which statement accurately defines a "Footloose Industry"?',
          options: [
            'Must locate exclusively beside coal mines',
            'Depends on lightweight component parts and road transport rather than heavy raw materials',
            'Uses only manual family craft tools',
            'Requires deep coastal harbours for blast furnaces',
          ],
          correctIndex: 1,
          explanation: 'Footloose industries are largely independent of heavy raw material sites and depend on component supply and good roads.',
        },
        hinglish: {
          intro: 'Factory hawa mein nahi lagti—cost kam rakhne ke liye 5-6 location factors dekhne padte hain.',
          points: [
            'Weight-losing raw material (jaise ganna/sugarcane, iron ore) ke paas hi factory lagti hai taaki bhaari kachra dhona na pade.',
            'Footloose Industries (jaise watch/electronics assembly): Kisi khaas mine ya source par dependent nahi hotin, pollution kam aur sirf achhi roads chahiye.',
            'Size ke hisaab se 3 types: Cottage (ghar mein, family labour), Small-scale (local power machine), aur Large-scale (mass assembly, worldwide export).',
          ],
          examTip: 'Footloose Industries ke 4 points alag se 3-mark question mein aate hain.',
        },
      },
      {
        id: 'high-tech-steel-cotton',
        title: 'High-Tech Technopolies, Iron-Steel & Textiles',
        subtitle: 'Silicon Valley · White-Collar R&D · Basic Industry',
        marksTag: '5 Marks',
        intro: 'Modern knowledge economies revolve around R&D-heavy Technopolies alongside foundational iron-steel and textile chains.',
        threeMarkPoints: [
          [seg('High-Tech Industry', true), seg(': Intensive '), seg('R&D', true), seg(', robotics, CAD, neat green campuses, and high '), seg('white-collar professional', true), seg(' share—known regionally as '), seg('Technopolies', true), seg(' (e.g. Silicon Valley, Silicon Forest Seattle).')],
          [seg('Iron & Steel ("Basic Industry")', true), seg(': Provides machinery/steel to all other industries; traditional location near coal/iron (Ruhr, Great Lakes, Jamshedpur) shifting to '), seg('coastal ports', true), seg(' for imported ore.')],
          [seg('Cotton Textiles', true), seg(' operate in three sub-sectors: '), seg('Handloom, Powerloom, and Mill sector', true), seg('.')],
        ],
        fiveMarkPoints: [
          [seg('Ownership types: '), seg('Public Sector, Private Sector, and Joint Sector', true), seg(' (managed jointly by state & private firms).')],
        ],
        mnemonicTitle: 'TECH-3',
        mnemonic: 'White-Collar R&D + Robotics + Green Campus = Technopolis (Silicon Valley / Seattle)',
        mcq: {
          question: 'Why is the Iron and Steel industry termed a "Basic Industry"?',
          options: [
            'It uses the simplest cottage tools',
            'It supplies raw steel and machine inputs required by almost all other industries',
            'It employs only agricultural labourers',
            'It produces strictly perishable consumer snacks',
          ],
          correctIndex: 1,
          explanation: 'Because every machine tool, transport vehicle, and factory structure depends on steel, it forms the industrial backbone.',
        },
        hinglish: {
          intro: 'Aaj ki duniya mein heavy dhuen wali factories ke saath saaf-suthri High-Tech "Technopolies" economy chala rahi hain.',
          points: [
            'High-Tech Industry: Robotics, CAD designing, R&D par focus, aur yahan blue-collar se zyada white-collar engineers kaam karte hain (Silicon Valley, Seattle).',
            'Iron & Steel ko "Basic Industry" kehte hain kyunki har doosri machine isi ke steel se banti hai.',
            'Cotton Textile ke 3 hisse: Handloom (labour intensive), Powerloom (semi-automated), aur Mill sector (capital intensive, fine cloth).',
          ],
          examTip: 'Technopolis example (Silicon Valley near San Francisco, Silicon Forest near Seattle) zaroor likhein.',
        },
      },
    ],
  }),

  buildSubjectChapter({
    id: 'geo-06-tertiary',
    subject: 'geography',
    themeNumber: 6,
    part: 'human-geo',
    partLabel: 'Book I · Human Geo',
    eraLabel: 'Ch 06 · Services & IT',
    yearSortKey: 6,
    chapterCode: 'Geo Ch 06',
    title: 'Tertiary and Quaternary Activities',
    shortTitle: 'Tertiary & Quaternary',
    overview: 'Service economies, Wholesale vs Retail trade, Tourism, Medical Tourism, KPO/BPO outsourcing, and the Digital Divide.',
    dioramaKind: 'literary-prism',
    accentHex: '#10b981',
    timelineEvents: [
      { date: 'Tertiary', title: 'Commercial Output of Services', detail: 'Trade, transport, communication, and consumer services.' },
      { date: 'Quaternary', title: 'Knowledge & Information Sector', detail: 'R&D, software, tax consultancy, and university research.' },
      { date: 'Quinary', title: 'Gold-Collar Decision Makers', detail: 'Top executives, policy advisors, and chief scientists.' },
      { date: '2000s', title: 'BPO, KPO & Digital Divide', detail: 'India emerges as a global hub for IT outsourcing and medical tourism.' },
    ],
    hinglish: {
      tagline: 'Tertiary (Services) · Quaternary (Knowledge) · Quinary (Gold-Collar) · KPO vs BPO',
      storyExplainer:
        'Aaj developed deshon mein 70% se zyada log factory nahi balki Service Sector mein kaam karte hain! Is chapter mein retail-wholesale, Medical Tourism (India jaise deshon mein sasta world-class ilaaj), BPO vs high-skill KPO, aur Digital Divide samjhaya gaya hai.',
      timelineNarration:
        'Tertiary services se badhkar economy Quaternary knowledge aur Quinary Gold-Collar decision-makers tak pahunchi, jismein India outsourcing aur medical tourism hub bana.',
    },
    topics: [
      {
        id: 'trade-transport-tourism',
        title: 'Trade, Tourism & Medical Tourism',
        subtitle: 'Periodic Markets · Chain Stores · Healthcare Hub',
        marksTag: '3 & 5 Marks',
        intro: 'Tertiary services bridge producers and consumers via trade networks, transport nodes, and climate/heritage tourism.',
        threeMarkPoints: [
          [seg('Retail vs Wholesale', true), seg(': Retail sells directly to consumers (fixed shops, '), seg('Departmental stores, Chain stores, Mail-order', true), seg('); wholesale buys in bulk directly from manufacturers.')],
          [seg('Rural Marketing Centres', true), seg(' & '), seg('Periodic Markets', true), seg(' (weekly/bi-weekly haats) serve dispersed rural populations.')],
          [seg('Medical Tourism', true), seg(': When medical treatment is combined with international tourism—countries like '), seg('India, Thailand, Singapore, Malaysia', true), seg(' offer world-class care at a fraction of Western costs.')],
        ],
        fiveMarkPoints: [
          [seg('Tourism factors: '), seg('Demand (paid holidays/income) & Transport (air/highway access)', true), seg(', attracting visitors to Mediterranean coasts, Alps, and Goa.')],
        ],
        mnemonicTitle: 'RMP-TM',
        mnemonic: 'Retail (Chain/Dept) · Medical Tourism (India/Thailand) · Periodic Haats',
        mcq: {
          question: 'Which term describes travelling abroad specifically to combine healthcare/surgery with leisure travel?',
          options: ['Ecotourism', 'Medical Tourism', 'Pilgrimage Service', 'Chain Merchandising'],
          correctIndex: 1,
          explanation: 'Medical Tourism combines overseas medical treatment with tourism in countries offering high quality at lower cost.',
        },
        hinglish: {
          intro: 'Tertiary sector koi physical cheez nahi banata, balki skilled service deta hai—jaise doctors, teachers, traders aur tourism.',
          points: [
            'Retail Trading seedhe customer ko bechti hai (Chain Stores, Consumer Co-operatives); Wholesale manufacturers se bulk mein maal uthati hai.',
            'Gaon mein "Periodic Markets" (hafte ya 15 din mein ek baar lagne wale haat) lagte hain.',
            'Medical Tourism: America/Europe ke log saste aur world-class ilaj ke liye India, Thailand, Singapore aate hain!',
          ],
          examTip: 'Medical Tourism aur Departmental vs Chain Stores difference frequently poochha jaata hai.',
        },
      },
      {
        id: 'quaternary-quinary-kpo',
        title: 'Quaternary, Quinary (Gold-Collar) & KPO/BPO',
        subtitle: 'Knowledge Sector · Outsourcing · Digital Divide',
        marksTag: '5 Marks Favourite',
        intro: 'Information-centric jobs split between routine BPOs and high-skill KPOs while uneven ICT access creates a Digital Divide.',
        threeMarkPoints: [
          [seg('Quaternary Activities', true), seg(' involve collection, production, and dissemination of '), seg('information & R&D', true), seg(' (not tied to resources or environment).')],
          [seg('Quinary ("Gold-Collar")', true), seg(' professions are the highest decision-makers: senior business executives, government officials, research scientists, and financial/legal consultants.')],
          [seg('KPO vs BPO', true), seg(': '), seg('KPO (Knowledge Process Outsourcing)', true), seg(' requires deep domain expertise (R&D, e-learning, IP research, legal); '), seg('BPO', true), seg(' handles routine call/back-office processes.')],
        ],
        fiveMarkPoints: [
          [seg('Digital Divide', true), seg(': Uneven distribution of ICT opportunities between developed vs developing nations and metro cities vs rural interiors.')],
        ],
        mnemonicTitle: 'QQ-KB-DD',
        mnemonic: 'Quaternary = Info | Quinary = Gold-Collar | KPO = High-Skill Knowledge | Digital Divide',
        mcq: {
          question: 'Which professionals are categorised as "Gold-Collar" workers?',
          options: ['Assembly-line factory operators', 'Top policy executives, research scientists & legal advisors (Quinary)', 'Seasonal pastoral nomads', 'Retail shop assistants'],
          correctIndex: 1,
          explanation: 'Quinary activities are performed by high-level decision makers and specialists termed "Gold-Collar" professionals.',
        },
        hinglish: {
          intro: 'Service sector ke sabse upar aate hain knowledge workers (Quaternary) aur policy decision makers (Quinary).',
          points: [
            'Quaternary = Information + Research (tax consultants, software developers, statisticians).',
            'Quinary = "Gold-Collar" professionals (top executives, chief scientists, policy advisors).',
            'BPO vs KPO: BPO routine customer care hai, par KPO (Knowledge Process Outsourcing) mein high skill chahiye—jaise IP legal research, banking analytics, pharma R&D. ICT ki kami ko Digital Divide kehte hain.',
          ],
          examTip: 'KPO vs BPO + "Gold-Collar" + "Digital Divide" teeno short notes ke liye ready rakho.',
        },
      },
    ],
  }),

  buildSubjectChapter({
    id: 'geo-07-transport',
    subject: 'geography',
    themeNumber: 7,
    part: 'human-geo',
    partLabel: 'Book I · Human Geo',
    eraLabel: 'Ch 07 · Global Links',
    yearSortKey: 7,
    chapterCode: 'Geo Ch 07',
    title: 'Transport and Communication',
    shortTitle: 'Global Transport',
    overview: 'Trans-continental railways, Suez & Panama Canals, Rhine Waterway, Big Inch pipeline, and Cyberspace.',
    dioramaKind: 'corridor-canal',
    accentHex: '#10b981',
    timelineEvents: [
      { date: '1869', title: 'Suez Canal Opens (Egypt)', detail: 'Sea-level canal without locks linking Mediterranean & Red Seas; cuts India–Europe distance.' },
      { date: '1905', title: 'Trans-Siberian Railway', detail: 'World’s longest double-tracked electrified rail (9,332 km, St. Petersburg to Vladivostok).' },
      { date: '1914', title: 'Panama Canal Opens', detail: '6-lock system connecting Atlantic & Pacific Oceans across Central America.' },
      { date: 'Modern', title: 'Rhine Waterway & Big Inch Pipeline', detail: 'World’s busiest river highway & Gulf-to-NE USA oil pipeline.' },
    ],
    hinglish: {
      tagline: 'Trans-Siberian (9332 km) · Suez (1869, No Locks) vs Panama (1914, 6 Locks) · Rhine',
      storyExplainer:
        'Transport duniya ki arteries hai! Is chapter mein world ki sabse lambi railways (Trans-Siberian aur Trans-Canadian), Europe aur India ko paas laane wali Suez Canal (1869), locks wali Panama Canal (1914), aur busiest Rhine River highway map-based detail mein milte hain.',
      timelineNarration:
        '1869 mein Suez Canal khuli, 1905 mein 9,332 km Trans-Siberian Rail poori hui, aur 1914 mein 6-lock wali Panama Canal ne Atlantic aur Pacific ko joda.',
    },
    topics: [
      {
        id: 'trans-railways-highways',
        title: 'Trans-Continental Railways & Highways',
        subtitle: 'Trans-Siberian · Trans-Canadian · Pan-American',
        marksTag: '5 Marks Map + Theory',
        intro: 'Long trans-continental rail arteries opened up vast Asian, North American, and Australian interiors for resource trade.',
        threeMarkPoints: [
          [seg('Trans-Siberian Railway', true), seg(': '), seg('St. Petersburg to Vladivostok (9,332 km)', true), seg('—world’s longest double-tracked electrified rail connecting Asian Siberia to Europe via Ural wheat/coal belts.')],
          [seg('Trans-Canadian Railway', true), seg(': '), seg('Halifax to Vancouver (7,050 km)', true), seg('—built in 1886, called Canada’s "economic artery" carrying wheat & pulp.')],
          [seg('Australian Trans-Continental', true), seg(' (Perth–Sydney) & '), seg('Orient Express', true), seg(' (Paris–Istanbul).')],
        ],
        fiveMarkPoints: [
          [seg('Border/Trans-continental highways: '), seg('Pan-American Highway', true), seg(' (Alaska to Chile), '), seg('Stuart Highway', true), seg(' (Australia), and Europe’s dense '), seg('Autobahn', true), seg(' network.')],
        ],
        mnemonicTitle: 'SV-HV-PS',
        mnemonic: 'Siberian: St Petersburg–Vladivostok | Canadian: Halifax–Vancouver | Australian: Perth–Sydney',
        mcq: {
          question: 'Which railway line stretches 9,332 km from St. Petersburg to Vladivostok as the longest trans-continental rail route?',
          options: ['Trans-Canadian Railway', 'Orient Express', 'Trans-Siberian Railway', 'Union-Pacific Railway'],
          correctIndex: 2,
          explanation: 'The Trans-Siberian Railway connects St. Petersburg on the Baltic coast to Vladivostok on the Pacific.',
        },
        hinglish: {
          intro: 'Trans-continental railways ek continent ke ek samudra ko doosre samudra se jodti hain—CBSE map question mein pakka aati hain!',
          points: [
            'Trans-Siberian Railway (Russia): St. Petersburg se Vladivostok (9,332 km)—duniya ki sabse lambi rail line.',
            'Trans-Canadian Railway: Halifax (East) se Vancouver (West) tak 7,050 km—ise Canada ki "economic artery" kehte hain (wheat + timber).',
            'Australian Trans-Continental: Perth ko Sydney se jodti hai; highways mein Pan-American aur Trans-Canadian Highways main hain.',
          ],
          examTip: 'End terminals (St. Petersburg–Vladivostok & Halifax–Vancouver) map aur 1-marker ke liye rat lo!',
        },
      },
      {
        id: 'suez-panama-rhine',
        title: 'Suez vs Panama Canal, Rhine & Pipelines',
        subtitle: 'Lockless 1869 · 6-Lock 1914 · Big Inch · Cyberspace',
        marksTag: '5 Marks Favourite',
        intro: 'Ocean canals, navigable European rivers, and underground pipelines slash global freight costs and transit times.',
        threeMarkPoints: [
          [seg('Suez Canal (1869, Egypt)', true), seg(': ~160 km '), seg('sea-level canal without locks', true), seg(' linking '), seg('Port Said (Mediterranean) & Port Suez (Red Sea)', true), seg('; reduces Liverpool–Colombo distance vastly.')],
          [seg('Panama Canal (1914)', true), seg(': ~72 km canal with '), seg('six lock systems', true), seg(' linking '), seg('Colon (Atlantic) & Panama City (Pacific)', true), seg('; saves 13,000 km around Cape Horn.')],
          [seg('Rhine Waterway', true), seg(' (Basel to Rotterdam, world’s busiest river), '), seg('Big Inch Pipeline', true), seg(' (Gulf of Mexico to NE USA), and '), seg('Cyberspace', true), seg(' (instant global digital exchange).')],
        ],
        fiveMarkPoints: [
          [seg('North Atlantic Sea Route ("Big Trunk Route")', true), seg(' links NE USA & NW Europe—handling '), seg('one-fourth of world foreign trade', true), seg('.')],
        ],
        mnemonicTitle: 'SP-BL',
        mnemonic: 'Suez = 1869, No Locks (Said-Suez) | Panama = 1914, 6 Locks (Colon-Panama) | Big Trunk = N Atlantic',
        mcq: {
          question: 'Which pair correctly distinguishes the Suez Canal from the Panama Canal?',
          options: [
            'Suez has 8 locks; Panama is sea-level',
            'Suez is a sea-level canal without locks; Panama uses a 6-lock system',
            'Both are freshwater rivers in Europe',
            'Panama connects the Red Sea to the Mediterranean',
          ],
          correctIndex: 1,
          explanation: 'Suez (1869) is lock-free at sea level, whereas Panama (1914) uses 6 locks across the Gatun Lake elevation.',
        },
        hinglish: {
          intro: 'Suez aur Panama Canals ne duniya ke samudri rasto ko hazaaron kilometre chhota kar diya.',
          points: [
            'Suez Canal (1869): Egypt mein Port Said (Mediterranean) ko Port Suez (Red Sea) se jodti hai—yeh sea-level par hai, ismein koi Locks nahi hain!',
            'Panama Canal (1914): Colon (Atlantic) ko Panama City (Pacific) se jodti hai—pahad paar karne ke liye 6 Locks lagte hain.',
            'North Atlantic Sea Route ko "Big Trunk Route" kehte hain; Europe ki Rhine nadi duniya ka sabse busy river route hai, aur "Big Inch" USA ki famous oil pipeline hai.',
          ],
          examTip: 'Suez vs Panama comparison (Year, Terminal Ports, Locks Yes/No) 5-mark question ke liye gold standard hai.',
        },
      },
    ],
  }),

  buildSubjectChapter({
    id: 'geo-08-trade',
    subject: 'geography',
    themeNumber: 8,
    part: 'human-geo',
    partLabel: 'Book I · Human Geo',
    eraLabel: 'Ch 08 · World Trade',
    yearSortKey: 8,
    chapterCode: 'Geo Ch 08',
    title: 'International Trade',
    shortTitle: 'International Trade',
    overview: 'Silk Road to WTO (1995), Balance of Trade, Dumping, Free Trade critiques, and Entrepot/Outport classification.',
    dioramaKind: 'globe-council',
    accentHex: '#10b981',
    timelineEvents: [
      { date: 'Ancient', title: 'Silk Route (6,000 km)', detail: 'Connected Rome and China through silk, wool, and precious metals.' },
      { date: '1948', title: 'GATT Established', detail: 'General Agreement on Tariffs and Trade lowers customs barriers.' },
      { date: '1 Jan 1995', title: 'WTO Replaces GATT', detail: 'World Trade Organization (HQ: Geneva) rules on goods, services & IP.' },
      { date: 'Regional', title: 'ASEAN, EU, NAFTA, OPEC Blocs', detail: 'Regional trade blocs boost intra-regional tariff-free trade.' },
    ],
    hinglish: {
      tagline: 'GATT (1948) -> WTO (1995 Geneva) · Balance of Trade · Dumping & Entrepot Ports',
      storyExplainer:
        'Purane Silk Route aur Slave Trade se lekar aaj ke WTO aur Regional Blocs tak global trade poori tarah badal chuka hai. Ismein Balance of Trade, Dumping (sasta maal phenk kar local market todna), aur Singapore/Rotterdam jaise Entrepot Ports samjhaye gaye hain.',
      timelineNarration:
        'Ancient Silk Route ke baad 1948 mein GATT bana, aur 1 January 1995 ko Geneva-headquartered WTO ne trade rules sambhale.',
    },
    topics: [
      {
        id: 'basis-bot-dumping',
        title: 'Basis, Balance of Trade & Dumping',
        subtitle: 'Favourable vs Unfavourable BoT · Bilateral/Multilateral',
        marksTag: '3 & 5 Marks',
        intro: 'Differences in resources, population size, economic development, and transport drive nations to exchange surpluses.',
        threeMarkPoints: [
          [seg('Five Bases of Trade', true), seg(': Difference in '), seg('national resources', true), seg(', '), seg('population factors', true), seg(', '), seg('stage of economic development', true), seg(', '), seg('foreign investment', true), seg(', and '), seg('transport', true), seg('.')],
          [seg('Balance of Trade (BoT)', true), seg(' = Exports − Imports. '), seg('Favourable (+)', true), seg(' when Exports > Imports; '), seg('Unfavourable (−)', true), seg(' when Imports > Exports.')],
          [seg('Dumping', true), seg(': Selling a commodity in two countries at prices unrelated to production cost to capture foreign markets.')],
        ],
        fiveMarkPoints: [
          [seg('Silk Route (6,000 km)', true), seg(' from Rome to China and '), seg('Slave Trade (15th–19th C)', true), seg(' illustrate early global exchange.')],
        ],
        mnemonicTitle: 'R-P-E-I-T',
        mnemonic: 'Bases of Trade: Resources · Population · Economic Stage · Investment · Transport',
        mcq: {
          question: 'When is a country’s Balance of Trade considered "Favourable" or positive?',
          options: [
            'When value of imports exceeds exports',
            'When value of exports exceeds imports',
            'When tariffs exceed 100%',
            'When only bilateral trade occurs',
          ],
          correctIndex: 1,
          explanation: 'A positive/favourable Balance of Trade occurs when a country earns more from exports than it spends on imports.',
        },
        hinglish: {
          intro: 'Har desh sab kuch khud nahi bana sakta—isiliye Resources aur Technology ke difference se International Trade hota hai.',
          points: [
            '5 Bases: National resources (geology/climate), Population diversity/size, Economic stage, Foreign investment, aur Transport.',
            'Balance of Trade = Exports minus Imports. Agar Export > Import toh Positive/Favourable; agar Import > Export toh Negative (debt badhta hai).',
            'Dumping: Foreign market par kabza karne ke liye apna samaan loss par ya alag rate par bechna.',
          ],
          examTip: 'Negative Balance of Trade ke disadvantages aur Dumping ki definition 2-3 markers mein aati hai.',
        },
      },
      {
        id: 'wto-ports-classification',
        title: 'WTO, Free Trade & Classification of Ports',
        subtitle: 'Geneva 1995 · Entrepot · Outport · Packet Station',
        marksTag: '5 Marks Favourite',
        intro: 'Ports act as the gateways of international trade—specialising as entrepots, oil/naval ports, outports, and packet ferries.',
        threeMarkPoints: [
          [seg('WTO (1 Jan 1995, Geneva)', true), seg(' replaced '), seg('GATT (1948)', true), seg('; sets global rules for goods, services & telecom, though criticised for favouring rich nations.')],
          [seg('Entrepot Ports', true), seg(': Collection centres where goods from different countries are brought for re-export—e.g. '), seg('Singapore (Asia), Rotterdam (Europe), Copenhagen', true), seg('.')],
          [seg('Outports', true), seg(' (deep-water ports serving silted parent ports, e.g. '), seg('Piraeus for Athens', true), seg(') & '), seg('Packet Stations', true), seg(' (ferry mail/passengers across short waters, e.g. '), seg('Dover–Calais', true), seg(').')],
        ],
        fiveMarkPoints: [
          [seg('Ports of Call (Aden, Honolulu, Singapore)', true), seg(' refuel/water ships; '), seg('Oil Ports (Abadan, Maracaibo, Tripoli)', true), seg('; '), seg('Naval Ports (Kochi, Karwar)', true), seg('.')],
        ],
        mnemonicTitle: 'EPO-PN',
        mnemonic: 'Entrepot (Singapore) · Packet (Dover-Calais) · Outport (Piraeus) · Ports of Call (Aden) · Naval (Kochi)',
        mcq: {
          question: 'Which port serves as a classic "Entrepot Port" for collecting and re-exporting goods across Asia?',
          options: ['Kochi', 'Singapore', 'Abadan', 'Dover'],
          correctIndex: 1,
          explanation: 'Singapore (along with Rotterdam and Copenhagen) acts as a major entrepot re-export hub.',
        },
        hinglish: {
          intro: 'International trade ko control karti hai WTO aur usse ground par chalate hain specialised Ports!',
          points: [
            'GATT (1948) ko 1 Jan 1995 mein WTO banaya gaya (HQ Geneva). Criticism: Rich desh apni farm subsidies nahi hatate par gareeb deshon par markets kholne ka dabav daalte hain.',
            'Entrepot Ports (Re-export hubs): Singapore, Rotterdam, Copenhagen. Outports: Piraeus (Athens ke liye).',
            'Packet Stations (Ferry ports): Dover (UK) aur Calais (France). Ports of Call (Refuelling): Aden, Honolulu. Naval Ports: Kochi, Karwar.',
          ],
          examTip: 'Port types ke exact NCERT examples (Singapore, Dover-Calais, Piraeus, Abadan, Kochi) yaad rakho.',
        },
      },
    ],
  }),

  // BOOK 2: INDIA: PEOPLE AND ECONOMY (Ch 9-17)
  buildSubjectChapter({
    id: 'geo-09-india-pop',
    subject: 'geography',
    themeNumber: 9,
    part: 'india-geo',
    partLabel: 'Book II · India',
    eraLabel: '1901 – 2011 Census',
    yearSortKey: 9,
    chapterCode: 'Geo Ch 09',
    title: 'India Population: Distribution, Density, Growth & Composition',
    shortTitle: 'India Population',
    overview: '2011 Census density extremes, the 4 Phases of Population Growth (1901–present), Beti Bachao, and occupational structure.',
    dioramaKind: 'demographic-terrain',
    accentHex: '#34d399',
    timelineEvents: [
      { date: '1901–1921', title: 'Phase I: Stagnant Growth', detail: 'High birth & death rates; 1911–21 saw negative growth due to influenza/famines.' },
      { date: '1921–1951', title: 'Phase II: Steady Growth', detail: 'Improved sanitation & transport lowered mortality; "Year of Great Divide" (1921).' },
      { date: '1951–1981', title: 'Phase III: Population Explosion', detail: 'Rapid fall in death rate with high fertility; 2.2% annual growth.' },
      { date: '1981–Present', title: 'Phase IV: Declining Growth Rate', detail: 'Slowing birth rates due to rising marriage age & female literacy; 2011 Census: 382/sq km.' },
    ],
    hinglish: {
      tagline: '2011 Density: 382/sq km (Bihar 1106 vs Arunachal 17) · 4 Growth Phases · Beti Bachao',
      storyExplainer:
        'India ki population story ko 1901 se 4 stages mein samjha jaata hai: Stagnant, Steady, Explosion (1951–81), aur ab Slowdown! Saath hi UP-Maharashtra mein sabse zyada log, Bihar mein highest density (1,106), aur National Youth Policy (2014) & Beti Bachao Beti Padhao is chapter ke pillars hain.',
      timelineNarration:
        'Phase I (1901–21 stagnant/negative), Phase II (1921–51 steady), Phase III (1951–81 explosion), aur Phase IV (1981 ke baad dheema growth rate).',
    },
    topics: [
      {
        id: 'india-density-phases',
        title: 'Spatial Density & 4 Phases of Growth',
        subtitle: 'Census 2011 (382/sq km) · 1921 Divide · Explosion',
        marksTag: '5 Marks Favourite',
        intro: 'Physiography, river deltas, and industrial corridors create steep density contrasts across Indian states.',
        threeMarkPoints: [
          [seg('2011 Density: 382 persons/sq km', true), seg('—highest state: '), seg('Bihar (1,106)', true), seg(', West Bengal (1,028), Kerala (860); lowest: '), seg('Arunachal Pradesh (17)', true), seg(', NCT Delhi highest UT (11,320).')],
          [seg('Four Phases: '), seg('Phase I (1901–21)', true), seg(' Stagnant/negative; '), seg('Phase II (1921–51)', true), seg(' Steady after 1921 Great Divide.')],
          [seg('Phase III (1951–81)', true), seg(' Population Explosion (2.2% p.a. via mortality drop + developmental works); '), seg('Phase IV (1981–Present)', true), seg(' decelerating birth rates.')],
        ],
        fiveMarkPoints: [
          [seg('10 states', true), seg(' (UP, Maharashtra, Bihar, WB, etc.) account for ~'), seg('76% of India’s population', true), seg('.')],
        ],
        mnemonicTitle: 'S-S-E-D',
        mnemonic: '1901-21 Stagnant · 1921-51 Steady · 1951-81 Explosion · 1981+ Declining Rate',
        mcq: {
          question: 'According to Census 2011, which Indian state recorded the highest population density?',
          options: ['Uttar Pradesh', 'West Bengal', 'Bihar', 'Kerala'],
          correctIndex: 2,
          explanation: 'Bihar topped Indian states in 2011 with 1,106 persons per sq km (ahead of West Bengal at 1,028).',
        },
        hinglish: {
          intro: 'India ki aabadi poore desh mein ek barabar nahi faili—plains aur coastal areas mein bheed hai, hills aur desert mein kam.',
          points: [
            '2011 Census Density = 382 per sq km. Sabse zyada state Bihar (1,106) aur sabse kam Arunachal Pradesh (17); UP sabse zyada population wala state.',
            '4 Phases: 1901–21 (Stagnant/Negative), 1921–51 (Steady), 1951–81 (Population Explosion—2.2% growth), 1981–Present (Birth rate neeche girne laga).',
            'Reason for Phase IV slowdown: Shaadi ki umar badhna aur female education.',
          ],
          examTip: '4 Phases ke exact year brackets (1901–21, 21–51, 51–81, 81–present) answer mein highlight karein.',
        },
      },
      {
        id: 'india-composition-youth',
        title: 'Linguistic, Religious & Occupational Composition',
        subtitle: '4 Language Families · Work Participation · NYP 2014',
        marksTag: '3 & 5 Marks',
        intro: 'India’s population structure reveals 68.8% rural share, four linguistic families, and 54.6% primary-sector workers.',
        threeMarkPoints: [
          [seg('4 Linguistic Families (Grierson)', true), seg(': '), seg('Indo-European/Aryan (~73%)', true), seg(', '), seg('Dravidian (~20%)', true), seg(', '), seg('Austric/Nishada (~1.38%)', true), seg(', '), seg('Sino-Tibetan/Kirata (~0.85%)', true), seg('.')],
          [seg('Occupational Groups (2011)', true), seg(': Main Workers (>183 days), Marginal Workers (<183 days), Non-Workers (~60.2%); '), seg('54.6%', true), seg(' work in primary/agriculture.')],
          [seg('National Youth Policy (2014)', true), seg(' targets youth aged '), seg('15–29 years', true), seg('; '), seg('Beti Bachao–Beti Padhao', true), seg(' & '), seg('Skill India (2015)', true), seg(' address gender & skill gaps.')],
        ],
        fiveMarkPoints: [
          [seg('Rural-Urban divide (2011): '), seg('68.8% rural vs 31.16% urban', true), seg('; Himachal Pradesh is ~90% rural while Goa/Mizoram are >50% urban.')],
        ],
        mnemonicTitle: 'IDAS-54',
        mnemonic: 'Languages: Indo-Aryan (73), Dravidian (20), Austric, Sino-Tibetan | 54.6% Farmers',
        mcq: {
          question: 'Which age group is defined as "Youth" under India’s National Youth Policy (NYP-2014)?',
          options: ['10–19 years', '15–29 years', '18–35 years', '13–24 years'],
          correctIndex: 1,
          explanation: 'NYP-2014 defines youth as persons in the 15–29 years age bracket.',
        },
        hinglish: {
          intro: 'India ki diversity iski bhashaon, gaon-shehar ke ratio aur kaam karne wale workforce mein dikhti hai.',
          points: [
            '4 Bhasha Parivar: Indo-Aryan (73%), Dravidian (20%, South India), Austric (tribal belts), aur Sino-Tibetan (Himalayan/NE).',
            'Workforce: Main worker (saal mein 183+ din kaam), Marginal (<183 din), Non-worker (~60%). Lagbhag 54.6% workers abhi bhi kheti (cultivators + agri-labour) mein hain.',
            'Gender discrimination aur youth energy ko channel karne ke liye Beti Bachao–Beti Padhao aur National Youth Policy (2014, 15–29 yrs) laayi gayi.',
          ],
          examTip: 'Main Worker (>183 days) aur 4 Language Families ka percentage MCQ aur 3-marker dono mein aata hai.',
        },
      },
    ],
  }),

  buildSubjectChapter({
    id: 'geo-10-settlements',
    subject: 'geography',
    themeNumber: 10,
    part: 'india-geo',
    partLabel: 'Book II · India',
    eraLabel: 'Ch 10 · Settlements',
    yearSortKey: 10,
    chapterCode: 'Geo Ch 10',
    title: 'Human Settlements in India',
    shortTitle: 'Human Settlements',
    overview: '4 rural settlement types (Clustered to Dispersed), Ancient/Medieval/Modern Indian towns, and Census classification.',
    dioramaKind: 'federal-mosaic',
    accentHex: '#34d399',
    timelineEvents: [
      { date: '2500 BCE', title: 'Ancient Towns (>2,000 yrs)', detail: 'Varanasi, Prayag (Allahabad), Pataliputra (Patna), Madurai.' },
      { date: 'Medieval', title: 'Fort & Princely Headquarters', detail: 'Delhi, Hyderabad, Jaipur, Lucknow, Agra, Nagpur.' },
      { date: 'Colonial', title: 'Port, Hill & Cantonment Towns', detail: 'Surat, Mumbai, Shimla, Ambala, Jalandhar, Jamshedpur.' },
      { date: 'Smart Cities', title: 'Urban Tiers (Class I–VI)', detail: 'Cities (>1 lakh), Million-plus cities, and Mega Cities (>5 million).' },
    ],
    hinglish: {
      tagline: 'Clustered · Semi-Clustered · Hamleted (Panna/Para) · Dispersed | Census Town Rules',
      storyExplainer:
        'Bharat ke gaon aur shehar alag-alag geography aur caste/security reasons se bane hain. Gaon 4 tarah ke hote hain (Clustered, Semi-clustered, Hamleted, Dispersed) aur shehron ko unki age (Ancient/Medieval/Modern), size (Class I–VI) aur function (Cantonment, Mining, Industrial) se baanta jaata hai.',
      timelineNarration:
        '2000 saal purane Varanasi-Patna jaise Ancient towns se medieval Jaipur-Lucknow, colonial hill/cantonment towns aur aaj ki Million-plus Smart Cities tak shahari vikas hua.',
    },
    topics: [
      {
        id: 'rural-settlement-types',
        title: 'Four Types of Rural Settlements in India',
        subtitle: 'Clustered · Semi-Clustered · Hamleted · Dispersed',
        marksTag: '5 Marks Favourite',
        intro: 'Terrain, fertility, water scarcity, and social structure shape how closely or widely rural houses are grouped.',
        threeMarkPoints: [
          [seg('Clustered (Agglomerated)', true), seg(': Compact living area distinct from farms; found in '), seg('fertile alluvial plains', true), seg(' (Ganga) and security-driven '), seg('Bundelkhand/Nagaland', true), seg(' or water-scarce '), seg('Rajasthan', true), seg('.')],
          [seg('Semi-Clustered', true), seg(': Fragmentation of a large village where dominant groups hold the core and weaker sections live on the outskirts ('), seg('Gujarat, Rajasthan', true), seg(').')],
          [seg('Hamleted', true), seg(': Village split into physically separate units sharing one name—locally called '), seg('panna, para, palli, nagla, dhani', true), seg(' (middle/lower Ganga plain, Chhattisgarh).')],
        ],
        fiveMarkPoints: [
          [seg('Dispersed (Isolated)', true), seg(': Isolated huts on remote hill slopes or jungles in '), seg('Meghalaya, Uttarakhand, Himachal Pradesh, and Kerala', true), seg('.')],
        ],
        mnemonicTitle: 'CSHD-P',
        mnemonic: 'Clustered (Plains/Security) · Semi-Clustered (Segregation) · Hamleted (Panna/Para) · Dispersed (Hills)',
        mcq: {
          question: 'Rural settlements locally fragmented into units called "panna", "para", "palli", "nagla", or "dhani" belong to which type?',
          options: ['Clustered', 'Semi-Clustered', 'Hamleted', 'Dispersed'],
          correctIndex: 2,
          explanation: 'Hamleted settlements split into several separate clusters bearing local names like panna, para, palli, nagla, and dhani.',
        },
        hinglish: {
          intro: 'Gaon ka design batata hai wahan ki zameen, paani aur samaj kaisa hai.',
          points: [
            'Clustered (Ghane gaon): Sab ghar ek jagah paas-paas, khet bahar—fertile plains aur security (Bundelkhand/Nagaland) ya paani ki kami (Rajasthan) ki wajah se.',
            'Semi-Clustered: Caste/social stratification ki wajah se gaon ka ek hissa centre se thoda alag bas jaata hai (Gujarat, Rajasthan).',
            'Hamleted: Ek gaon kayi chhote tukdon mein bat jaata hai jinhein panna, para, palli, nagla ya dhani kehte hain. Dispersed: Pahadi/jungle ilakon (Uttarakhand, Meghalaya, Kerala) mein door-door bane ghar.',
          ],
          examTip: 'Hamleted ke 5 local names (panna, para, palli, nagla, dhani) board mein favourite MCQ hain!',
        },
      },
      {
        id: 'urban-evolution-functional',
        title: 'Evolution, Size Classes & Functional Towns',
        subtitle: 'Ancient · Census Class I · Garrison · Smart Cities',
        marksTag: '5 Marks',
        intro: 'India classifies urban centres by historical era, population tiers, and dominant economic or administrative role.',
        threeMarkPoints: [
          [seg('Historical Towns: '), seg('Ancient', true), seg(' (Varanasi, Prayag, Patna, Madurai), '), seg('Medieval', true), seg(' (Delhi, Jaipur, Lucknow, Hyderabad), '), seg('Modern', true), seg(' (Mumbai, Surat, Jamshedpur, Chandigarh).')],
          [seg('Urban Thresholds', true), seg(': '), seg('Class I City', true), seg(' (>1 lakh), '), seg('Metropolitan City', true), seg(' (1–5 million), '), seg('Mega City', true), seg(' (>5 million, e.g. Greater Mumbai, Delhi, Kolkata).')],
          [seg('Functional Specialisation', true), seg(': '), seg('Garrison/Cantonment', true), seg(' (Ambala, Jalandhar, Mhow), '), seg('Mining', true), seg(' (Raniganj, Jharia, Singrauli), '), seg('Educational', true), seg(' (Roorkee, Pilani).')],
        ],
        fiveMarkPoints: [
          [seg('Smart Cities Mission', true), seg(' promotes core infrastructure, sustainable clean environments, and citizen-friendly smart solutions.')],
        ],
        mnemonicTitle: 'AMM-GME',
        mnemonic: 'History: Ancient-Medieval-Modern | Functions: Garrison (Ambala), Mining (Jharia), Edu (Roorkee)',
        mcq: {
          question: 'Which of the following cities is classified by the Indian Census as a Garrison (Cantonment) Town?',
          options: ['Singrauli', 'Ambala', 'Varanasi', 'Roorkee'],
          correctIndex: 1,
          explanation: 'Ambala, Jalandhar, Mhow, Babina, and Udhampur emerged primarily as Garrison/Cantonment towns.',
        },
        hinglish: {
          intro: 'Bharat ke shehar itihas ke hisaab se 3 daur mein bane aur kaam ke hisaab se alag-alag categories mein bante hain.',
          points: [
            'History: Ancient (Varanasi, Prayag, Madurai), Medieval (Delhi, Jaipur, Agra), Modern (Surat, Mumbai, Jamshedpur, Chandigarh).',
            'Population Size: 1 lakh+ ko City (Class I), 10–50 lakh ko Metropolitan, aur 50 lakh+ ko Mega City kehte hain.',
            'Function ke hisaab se: Administrative (Chandigarh), Garrison/Army (Ambala, Mhow), Mining (Jharia, Raniganj), Industrial (Bhilai, Modinagar), Tourist (Nainital, Shimla).',
          ],
          examTip: 'Har functional category (Garrison, Mining, Educational, Tourist) ka kam se kam 2 Indian examples yaad rakhein.',
        },
      },
    ],
  }),

  buildSubjectChapter({
    id: 'geo-11-land-agri',
    subject: 'geography',
    themeNumber: 11,
    part: 'india-geo',
    partLabel: 'Book II · India',
    eraLabel: 'Ch 11 · Land & Agri',
    yearSortKey: 11,
    chapterCode: 'Geo Ch 11',
    title: 'Land Resources and Agriculture',
    shortTitle: 'Land & Agriculture',
    overview: '9 Land-use categories, Common Property Resources (CPRs), Kharif-Rabi-Zaid seasons, and challenges of Indian farmers.',
    dioramaKind: 'primary-terrace',
    accentHex: '#34d399',
    timelineEvents: [
      { date: '9 Categories', title: 'Land Revenue Records', detail: 'Separates Reporting Area from Geographical Area; tracks Fallow & NSA.' },
      { date: 'Kharif/Rabi/Zaid', title: 'Three Cropping Seasons', detail: 'Monsoon Rice/Cotton, Winter Wheat/Mustard, and Summer Zaid crops.' },
      { date: '1960s', title: 'Green Revolution (HYV + Irrigation)', detail: 'Boosted Punjab-Haryana wheat/rice output and food security.' },
      { date: '21st C', title: 'Dryland & Fragmentation Reforms', detail: 'Addressing small holdings, soil salinity, and rural indebtedness.' },
    ],
    hinglish: {
      tagline: '9 Land-Use Categories · CPRs · Kharif-Rabi-Zaid · Aus-Aman-Boro · Farmer Problems',
      storyExplainer:
        'Zameen badh nahi sakti par shehar aur kheti dono ko chahiye! Is chapter mein hum 9 land-use categories, gaon ki saanjhi zameen (CPRs), teen cropping seasons (Kharif, Rabi, Zaid), Green Revolution aur Indian farmers ki chhoti holdings & debt jaise problems padhte hain.',
      timelineNarration:
        'Revenue records ki 9 land categories aur Kharif-Rabi-Zaid cycle ke saath 1960s ki Green Revolution ne food security di, par dryland aur fragmentation challenges ab bhi hain.',
    },
    topics: [
      {
        id: 'land-use-cpr',
        title: 'Land-Use Categories & Common Property Resources',
        subtitle: 'Fallow Land · Net Sown Area · CPRs',
        marksTag: '3 & 5 Marks',
        intro: 'Tracking how India allocates forests, non-agricultural urban land, fallow cycles, and shared village commons.',
        threeMarkPoints: [
          [seg('Current Fallow', true), seg(' (uncultivated for ≤1 agricultural year) vs '), seg('Fallow other than Current Fallow', true), seg(' (1–5 years) vs '), seg('Culturable Waste-Land', true), seg(' (>5 years uncultivated).')],
          [seg('Fastest rising categories since 1950–51: '), seg('Area under Non-agricultural Uses', true), seg(' (urban/infra) & '), seg('Forests', true), seg(' (via demarcation); declining: barren & pasture lands.')],
          [seg('Common Property Resources (CPRs)', true), seg(' (panchayat pastures, village forests, water bodies) sustain '), seg('landless/marginal families & women', true), seg(' for fodder and fuelwood.')],
        ],
        fiveMarkPoints: [
          [seg('Cropping Intensity (%) = (Gross Cropped Area ÷ Net Sown Area) × 100', true), seg('—higher in irrigated Punjab/Haryana.')],
        ],
        mnemonicTitle: 'CF-CW-NSA',
        mnemonic: 'Current Fallow (≤1 yr) | Other Fallow (1–5 yrs) | Culturable Waste (>5 yrs)',
        mcq: {
          question: 'Land left uncultivated for more than 5 agricultural years is categorised in Indian land records as:',
          options: ['Current Fallow', 'Fallow other than Current Fallow', 'Culturable Waste-Land', 'Barren Unculturable Land'],
          correctIndex: 2,
          explanation: 'Land left fallow for over 5 years is termed Culturable Waste-Land and can be reclaimed for cultivation.',
        },
        hinglish: {
          intro: 'India ke Land Revenue department zameen ko 9 hisson mein ginta hai taaki patta chale zameen kahan badh ya ghat rahi hai.',
          points: [
            'Current Fallow (1 saal ya kam khali), Other Fallow (1 se 5 saal khali), aur Culturable Waste (5 saal se zyada khali zameen).',
            '1950 se ab tak "Non-agricultural land" (roads, cities, factories) aur demarcated Forest area sabse zyada badhe hain.',
            'CPRs (Common Property Resources): Gaon ke charagah aur talab jin par kisi ek ka haq nahi, sabse zyada garib aur landless log fodder/fuel ke liye use karte hain.',
          ],
          examTip: 'Cropping Intensity formula aur 3 fallow land time periods exam mein zaroor poochhe jaate hain.',
        },
      },
      {
        id: 'seasons-crops-problems',
        title: 'Cropping Seasons, Crops & Agricultural Problems',
        subtitle: 'Kharif/Rabi/Zaid · Aus-Aman-Boro · Dryland Issues',
        marksTag: '5 Marks Favourite',
        intro: 'India’s monsoon cycle creates three seasonal windows, yet rain-fed dependence and tiny plots constrain farm incomes.',
        threeMarkPoints: [
          [seg('Three Seasons (N India)', true), seg(': '), seg('Kharif', true), seg(' (Jun–Sep: Rice, Cotton, Bajra), '), seg('Rabi', true), seg(' (Oct–Mar: Wheat, Gram, Mustard), '), seg('Zaid', true), seg(' (Apr–Jun: Watermelon, Cucumber, Fodder).')],
          [seg('West Bengal Rice', true), seg(' harvests three crops a year: '), seg('Aus, Aman, and Boro', true), seg('. '), seg('Dryland farming', true), seg(' (<75 cm rain) grows Ragi, Bajra, Moong.')],
          [seg('Core Problems', true), seg(': '), seg('Erratic monsoon dependence', true), seg(', '), seg('low productivity', true), seg(', '), seg('small & fragmented landholdings', true), seg(', '), seg('over-irrigation salinity', true), seg(', and '), seg('indebtedness', true), seg('.')],
        ],
        fiveMarkPoints: [
          [seg('Green Revolution', true), seg(' used HYV seeds + fertilisers + irrigation in Punjab/Haryana/W-UP, widening '), seg('regional disparities', true), seg(' in rain-fed belts.')],
        ],
        mnemonicTitle: 'KRZ-AAB',
        mnemonic: 'Kharif (Rainy) · Rabi (Winter) · Zaid (Summer) | WB Rice = Aus, Aman, Boro',
        mcq: {
          question: 'What are the three successive rice crops grown in a single agricultural year in West Bengal?',
          options: ['Kharif, Rabi, Zaid', 'Aus, Aman, Boro', 'Jhum, Milpa, Roca', 'Samba, Kuruvai, Thaladi'],
          correctIndex: 1,
          explanation: 'Warm humid conditions allow West Bengal farmers to grow three paddy crops: Aus, Aman, and Boro.',
        },
        hinglish: {
          intro: 'India ke alag-alag mausam farmers ko 3 cropping seasons dete hain, par 60% se zyada kheti aaj bhi monsoon par tiki hai.',
          points: [
            'Seasons: Kharif (June–Sept, Rice/Cotton), Rabi (Oct–March, Wheat/Mustard), Zaid (Summer, Melons/Vegetables). West Bengal mein chawal ki 3 fasalein: Aus, Aman, Boro.',
            'Dryland vs Wetland Farming: 75 cm se kam baarish wale areas mein Ragi/Jowar/Bajra (drought-resistant) ugaya jaata hai.',
            'Indian Farmers ki problems: Monsoon par nirbharta, chhote aur bikhre khet (fragmentation), karz (indebtedness), aur Green Revolution belts mein soil salinity.',
          ],
          examTip: 'Problems of Indian Agriculture (5-mark question) mein 5 sub-headings zaroor banana.',
        },
      },
    ],
  }),

  buildSubjectChapter({
    id: 'geo-12-water',
    subject: 'geography',
    themeNumber: 12,
    part: 'india-geo',
    partLabel: 'Book II · India',
    eraLabel: 'Ch 12 · Water Crisis',
    yearSortKey: 12,
    chapterCode: 'Geo Ch 12',
    title: 'Water Resources in India',
    shortTitle: 'Water Resources',
    overview: '1,869 bcm potential vs 1,122 bcm utilisable water, Watershed Management (Ralegan Siddhi, Haryali), and Rainwater Harvesting.',
    dioramaKind: 'watershed-valley',
    accentHex: '#34d399',
    timelineEvents: [
      { date: 'Availability', title: '4% of World Water, 16% Population', detail: 'Utilisable water is 1,122 bcm (690 surface + 432 replenishable ground).' },
      { date: '1974 / 1986', title: 'Water Prevention & Environment Acts', detail: 'Legal frameworks to curb industrial/agricultural effluent into rivers.' },
      { date: 'Case Study', title: 'Ralegan Siddhi (Maharashtra)', detail: 'Anna Hazare-led watershed revival turned drought village self-reliant.' },
      { date: '2015–Present', title: 'Jal Kranti Abhiyan & Haryali', detail: 'Community watershed projects (Neeru-Meeru, Arvary Pani Sansad).' },
    ],
    hinglish: {
      tagline: '1,122 bcm Utilisable Water · Agriculture 89% · Haryali, Neeru-Meeru & Ralegan Siddhi',
      storyExplainer:
        'Duniya ke 16% log India mein hain par fresh water sirf 4%! Sabse zyada paani (89% surface, 92% ground) agriculture mein lagta hai, aur Punjab-Haryana-TN mein groundwater khatam ho raha hai. Isliye Watershed Management (Ralegan Siddhi, Haryali, Neeru-Meeru) aur Rainwater Harvesting hi bachav hai.',
      timelineNarration:
        'India ke 1,122 bcm utilisable paani ke sanrakshan ke liye 1974/1986 Acts ke baad Haryali, Neeru-Meeru, Ralegan Siddhi aur 2015 mein Jal Kranti Abhiyan shuru hua.',
    },
    topics: [
      {
        id: 'water-availability-depletion',
        title: 'Water Availability, Demand & Pollution',
        subtitle: '690+432 bcm · Fluoride/Arsenic · Ganga/Yamuna',
        marksTag: '3 & 5 Marks',
        intro: 'Agricultural pumping and untreated sewage/industrial effluents threaten India’s finite surface and groundwater reserves.',
        threeMarkPoints: [
          [seg('Total Utilisable Water = 1,122 bcm', true), seg(' (690 bcm Surface + 432 bcm Groundwater); agriculture consumes '), seg('89% of surface & 92% of groundwater', true), seg('.')],
          [seg('Over-exploitation', true), seg(' in Punjab, Haryana, Rajasthan & Tamil Nadu causes water-table fall, '), seg('fluoride', true), seg(' (Rajasthan/Maharashtra) and '), seg('arsenic', true), seg(' (West Bengal/Bihar) contamination.')],
          [seg('Most polluted river stretches: '), seg('Yamuna (Delhi–Etawah), Ganga (Kanpur–Varanasi), Sabarmati, Gomti, Musi', true), seg('.')],
        ],
        fiveMarkPoints: [
          [seg('Weak enforcement of '), seg('Water (Prevention & Control of Pollution) Act 1974', true), seg(' and '), seg('Water Cess Act 1977', true), seg(' allowed industrial dumping.')],
        ],
        mnemonicTitle: '1122-FA',
        mnemonic: '690 Surface + 432 Ground = 1,122 bcm | Overuse toxins: Fluoride (Raj) & Arsenic (WB)',
        mcq: {
          question: 'Over-withdrawal of groundwater in West Bengal and Bihar has led to dangerous concentrations of which toxin?',
          options: ['Lead', 'Arsenic', 'Mercury', 'Uranium'],
          correctIndex: 1,
          explanation: 'Excess groundwater extraction has mobilised Arsenic in West Bengal and Bihar, and Fluoride in Rajasthan/Maharashtra.',
        },
        hinglish: {
          intro: 'India ko baarish se paani milta zaroor hai, par over-use aur river pollution se saaf paani ki kami badh rahi hai.',
          points: [
            'Total utilisable water = 1,122 bcm (690 surface + 432 ground). 89% surface aur 92% ground water sirf kheti (irrigation) mein jaata hai.',
            'Punjab-Haryana mein borewell zyada chalne se paani neeche gaya; Rajasthan/Maharashtra mein Fluoride aur WB/Bihar mein Arsenic zeher badha.',
            'Yamuna (Delhi se Etawah) aur Ganga (Kanpur se Varanasi) desh ki sabse zyada polluted stretches hain.',
          ],
          examTip: 'Fluoride (Rajasthan/MH) vs Arsenic (WB/Bihar) MCQ mein har saal aata hai.',
        },
      },
      {
        id: 'watershed-rainwater-harvesting',
        title: 'Watershed Management & Rainwater Harvesting',
        subtitle: 'Haryali · Neeru-Meeru · Arvary · Ralegan Siddhi',
        marksTag: '5 Marks Favourite',
        intro: 'Community-led percolation tanks, check dams, and rooftop harvesting recharge aquifers sustainably.',
        threeMarkPoints: [
          [seg('Watershed Management', true), seg(': Efficient conservation of surface & groundwater via '), seg('percolation tanks & recharge wells', true), seg('—e.g. '), seg('Haryali (Central)', true), seg(', '), seg('Neeru-Meeru (AP)', true), seg(', '), seg('Arvary Pani Sansad (Alwar, Raj)', true), seg('.')],
          [seg('Ralegan Siddhi (Ahmednagar, MH)', true), seg(': Community watershed + ban on open grazing + '), seg('shramdaan', true), seg(' ended chronic drought.')],
          [seg('Rainwater Harvesting', true), seg(': Traditional '), seg('Kund or Tanka', true), seg(' in Rajasthan; '), seg('Tamil Nadu made rooftop rainwater harvesting compulsory', true), seg(' for all buildings.')],
        ],
        fiveMarkPoints: [
          [seg('Jal Kranti Abhiyan (2015–16)', true), seg(' created one '), seg('Jal Gram', true), seg(' in each water-stressed district with Sujalam-Sufalam conservation.')],
        ],
        mnemonicTitle: 'HNA-RT',
        mnemonic: 'Haryali (Centre) · Neeru-Meeru (AP) · Arvary (Alwar) · Ralegan Siddhi (MH) · TN Rooftop Law',
        mcq: {
          question: 'Which Indian state became the first to make rooftop rainwater harvesting structures mandatory for all buildings?',
          options: ['Rajasthan', 'Maharashtra', 'Tamil Nadu', 'Gujarat'],
          correctIndex: 2,
          explanation: 'Tamil Nadu mandated rainwater harvesting structures for every building across the state.',
        },
        hinglish: {
          intro: 'Bade dams ki jagah ab gaon-gaon mein chhote check-dams aur baarish ke paani ko zameen mein utarna sabse smart tareeka hai!',
          points: [
            'Watershed Schemes: Centre ka "Haryali", Andhra Pradesh ka "Neeru-Meeru" (Water & You), aur Alwar Rajasthan ka "Arvary Pani Sansad".',
            'Ralegan Siddhi Case Study (Maharashtra): Anna Hazare aur gaon walon ne shramdaan, check-dams aur tree-planting se sukha khatam kiya.',
            'Rainwater Harvesting: Rajasthan mein underground "Kund / Tanka"; Tamil Nadu pehla state bana jahan har building par rooftop harvesting compulsory hai.',
          ],
          examTip: 'Ralegan Siddhi + Neeru-Meeru + Arvary Pani Sansad teenon ke state matches yaad rakho.',
        },
      },
    ],
  }),

  buildSubjectChapter({
    id: 'geo-13-minerals',
    subject: 'geography',
    themeNumber: 13,
    part: 'india-geo',
    partLabel: 'Book II · India',
    eraLabel: 'Ch 13 · Minerals',
    yearSortKey: 13,
    chapterCode: 'Geo Ch 13',
    title: 'Mineral and Energy Resources',
    shortTitle: 'Minerals & Energy',
    overview: '3 Mineral Belts of India, Ferrous/Non-Ferrous mines (Bailadila, Khetri, Koraput), Coal/Oil, and Solar/Wind/Nuclear power.',
    dioramaKind: 'energy-grid',
    accentHex: '#34d399',
    timelineEvents: [
      { date: 'NE Belt', title: 'Chotanagpur & Odisha Plateau', detail: 'Iron ore, coal, manganese, bauxite, and mica concentration.' },
      { date: '1867 / 1974', title: 'Digboi Oilfield & Bombay High', detail: 'Assam’s Digboi and Mumbai High (offshore) drive petroleum output.' },
      { date: 'Gondwana', title: '80% Bituminous Coal in Damodar', detail: 'Jharia (largest), Raniganj (oldest), Bokaro, and Singrauli.' },
      { date: 'Renewables', title: 'Solar, Wind, Tidal & Bioenergy', detail: 'Bhavnagar/Rann solar parks, Muppandal wind, Okhla bio-waste.' },
    ],
    hinglish: {
      tagline: '3 Mineral Belts · Jharia/Raniganj Coal · Bombay High · Non-Conventional Solar/Wind',
      storyExplainer:
        'India ke minerals zyadatar Peninsula ki purani rocks mein Chotanagpur, South-West aur North-West belts mein milte hain. Is chapter mein Iron (Bailadila), Bauxite (Kalahandi), Copper (Khetri), Coal (Jharia-Raniganj), Oil (Digboi, Bombay High) aur clean Solar-Wind-Nuclear energy poora covered hai!',
      timelineNarration:
        'Damodar Valley ke Gondwana coal (Jharia, Raniganj), Digboi & Bombay High oilfields se lekar aaj ke clean Solar, Wind aur Nuclear plants tak India ka energy map banta hai.',
    },
    topics: [
      {
        id: 'mineral-belts-metallic',
        title: 'Three Mineral Belts & Metallic Minerals',
        subtitle: 'Chotanagpur · Iron Ore · Bauxite · Copper',
        marksTag: '5 Marks Map + Theory',
        intro: 'Peninsular crystalline rocks host 97% of India’s coal and major iron, bauxite, manganese, and copper deposits.',
        threeMarkPoints: [
          [seg('Three Mineral Belts', true), seg(': (1) '), seg('North-Eastern Plateau', true), seg(' (Chotanagpur-Odisha-WB), (2) '), seg('South-Western Plateau', true), seg(' (Karnataka-Goa-TN-Kerala), (3) '), seg('North-Western Belt', true), seg(' (Aravali Rajasthan–Gujarat).')],
          [seg('Iron Ore (Haematite/Magnetite)', true), seg(': '), seg('Mayurbhanj, Kendujhar, Bailadila (Chhattisgarh), Kudremukh & Ballari (Karnataka)', true), seg('.')],
          [seg('Odisha', true), seg(' is largest producer of '), seg('Bauxite', true), seg(' (Kalahandi, Sambalpur) & '), seg('Manganese', true), seg('; '), seg('Copper', true), seg(' in Singhbhum, '), seg('Balaghat (MP)', true), seg(', and '), seg('Jhunjhunu/Khetri (Raj)', true), seg('.')],
        ],
        fiveMarkPoints: [
          [seg('Mica', true), seg(' (insulator for electronics) in '), seg('Koderma–Gaya–Hazaribagh', true), seg(' (Jharkhand) and '), seg('Nellore (AP)', true), seg('.')],
        ],
        mnemonicTitle: '3-BELTS',
        mnemonic: 'NE (Chotanagpur) · SW (Karnataka-Goa) · NW (Aravali) | Copper = Khetri + Balaghat',
        mcq: {
          question: 'Bailadila mines in Chhattisgarh and Kudremukh in Karnataka are famous for which mineral?',
          options: ['Bauxite', 'Copper', 'Iron Ore', 'Mica'],
          correctIndex: 2,
          explanation: 'Bailadila and Kudremukh hold massive high-grade iron ore reserves.',
        },
        hinglish: {
          intro: 'India ke minerals teen main belts mein simte hain—khas kar Chotanagpur aur Odisha plateau mein.',
          points: [
            '3 Belts: North-Eastern (Jharkhand-Odisha-Chhattisgarh), South-Western (Karnataka-Goa), North-Western (Rajasthan-Gujarat Aravali).',
            'Iron Ore: Odisha (Mayurbhanj), Bailadila (CG), Ballari-Kudremukh (Karnataka).',
            'Odisha Bauxite aur Manganese mein #1 hai; Copper Singhbhum, Balaghat aur Khetri (Rajasthan) mein; Mica Hazaribagh-Koderma mein.',
          ],
          examTip: 'Map question ke liye Bailadila, Khetri, Mayurbhanj, aur Singhbhum ki exact state yaad rakho.',
        },
      },
      {
        id: 'conventional-nonconventional-energy',
        title: 'Coal, Petroleum & Non-Conventional Energy',
        subtitle: 'Jharia-Raniganj · Bombay High · Tarapur · Solar/Wind',
        marksTag: '5 Marks Favourite',
        intro: 'Exhaustible Gondwana coal and offshore crude must transition toward inexhaustible solar, wind, geothermal, and nuclear power.',
        threeMarkPoints: [
          [seg('Coal (80% Gondwana Bituminous)', true), seg(': '), seg('Jharia', true), seg(' (largest), '), seg('Raniganj', true), seg(' (oldest), Bokaro (Damodar valley); Tertiary lignite in '), seg('Neyveli (TN)', true), seg('.')],
          [seg('Petroleum', true), seg(': '), seg('Digboi, Naharkatiya (Assam)', true), seg(', '), seg('Ankaleshwar/Kalol (Gujarat)', true), seg(', and offshore '), seg('Mumbai High', true), seg('; natural gas along Hazira–Vijaipur–Jagdishpur (HVJ).')],
          [seg('Nuclear Plants', true), seg(': '), seg('Tarapur (MH), Rawatbhata (Raj), Kalpakkam (TN), Narora (UP), Kaiga (Kar), Kakrapar (Guj)', true), seg('.')],
        ],
        fiveMarkPoints: [
          [seg('Non-Conventional Renewables', true), seg(': '), seg('Solar', true), seg(' (7% cheaper than coal over time, Western India), '), seg('Wind', true), seg(' (Rajasthan, Gujarat, MH, Kar), '), seg('Geothermal', true), seg(' (Manikaran HP), '), seg('Bio-energy', true), seg(' (Okhla Delhi).')],
        ],
        mnemonicTitle: 'TRKN-KK',
        mnemonic: 'Nuclear: Tarapur · Rawatbhata · Kalpakkam · Narora · Kaiga · Kakrapar | Coal: Jharia/Raniganj',
        mcq: {
          question: 'Which is the largest coalfield in India, located in the Damodar Valley of Jharkhand?',
          options: ['Raniganj', 'Singareni', 'Jharia', 'Neyveli'],
          correctIndex: 2,
          explanation: 'Jharia (Jharkhand) is India’s largest coalfield, while Raniganj (WB) is the oldest.',
        },
        hinglish: {
          intro: 'Fossil fuels (Coal, Oil) khatam ho rahe hain aur pollution failate hain—isliye Clean Non-Conventional energy future hai.',
          points: [
            'Coal: Jharia sabse bada, Raniganj sabse purana; Neyveli (Tamil Nadu) mein Lignite coal milta hai.',
            'Oil: Assam (Digboi), Gujarat (Ankaleshwar), aur samudra mein Mumbai High.',
            '6 Nuclear Centres: Tarapur (MH), Rawatbhata (Raj), Kalpakkam (TN), Narora (UP), Kaiga (Kar), Kakrapar (Guj). Geothermal Manikaran (HP) mein hai.',
          ],
          examTip: 'Non-conventional energy ke advantages ("inexhaustible, eco-friendly, decentralised") 5-mark answer mein zaroor likhna.',
        },
      },
    ],
  }),

  buildSubjectChapter({
    id: 'geo-14-planning',
    subject: 'geography',
    themeNumber: 14,
    part: 'india-geo',
    partLabel: 'Book II · India',
    eraLabel: 'Ch 14 · Planning',
    yearSortKey: 14,
    chapterCode: 'Geo Ch 14',
    title: 'Planning and Sustainable Development in Indian Context',
    shortTitle: 'Planning & Sustainable Dev',
    overview: 'Sectoral vs Regional Planning, Target Area programmes, ITDP Bharmaur (Gaddi tribe), and Indira Gandhi Canal sustainability.',
    dioramaKind: 'corridor-canal',
    accentHex: '#34d399',
    timelineEvents: [
      { date: '1950–2015', title: 'Planning Commission -> NITI Aayog', detail: 'Shift from Five-Year Plans to cooperative federalism think-tank (1 Jan 2015).' },
      { date: '1970s', title: 'ITDP Bharmaur (Chamba, HP)', detail: 'Integrated Tribal Development Project uplifts transhumant Gaddi tribe.' },
      { date: '1987', title: 'Brundtland Report (Our Common Future)', detail: 'Defines Sustainable Development for present & future generations.' },
      { date: '1958–Present', title: 'Indira Gandhi Canal (Marusthali)', detail: 'Greened Thar desert across 2 Stages; now needs waterlogging solutions.' },
    ],
    hinglish: {
      tagline: 'ITDP Bharmaur (Gaddi Tribe) · Brundtland (1987) · Indira Gandhi Canal (Stage I & II)',
      storyExplainer:
        'Har region ek jaisa develop nahi hota—isliye NITI Aayog aur Target Area Planning laayi gayi! Is chapter ke do super-famous case studies hain: Himachal ka ITDP Bharmaur (Gaddi tribe ki literacy & roads sudhari) aur Thar Desert ki Indira Gandhi Canal (jahan greenery toh aayi par waterlogging bhi badhi).',
      timelineNarration:
        '1970s mein Bharmaur ITDP aur Drought Prone Area programmes shuru hue, 1987 mein Brundtland Sustainable Development report aayi, aur 2015 mein NITI Aayog bana.',
    },
    topics: [
      {
        id: 'target-area-bharmaur',
        title: 'Target Area Planning & ITDP Bharmaur Case Study',
        subtitle: 'Sectoral vs Regional · Gaddi Tribe · Chamba HP',
        marksTag: '5 Marks Favourite',
        intro: 'To arrest regional imbalances, India launched targeted area and group programmes like CADP, DPAP, and Tribal Sub-Plans.',
        threeMarkPoints: [
          [seg('Sectoral Planning', true), seg(' targets specific sectors (agriculture, power), whereas '), seg('Regional Planning', true), seg(' corrects spatial imbalances across backward zones.')],
          [seg('Target Area examples', true), seg(': '), seg('Command Area Development (CADP), Drought Prone Area Programme (DPAP, 4th Plan), Hill Area Development (5th Plan)', true), seg('.')],
          [seg('ITDP Bharmaur (Chamba, HP)', true), seg(': Uplifted the '), seg('Gaddi tribe', true), seg(' (Gaddiali speakers, transhumant pastoralists) via schools, healthcare, roads & cash crops—raising female literacy from '), seg('1.88% (1971) to 65% (2011)', true), seg('.')],
        ],
        fiveMarkPoints: [
          [seg('Decline of child marriage', true), seg(', narrowing gender gap, and shift from '), seg('pastoralism to sedentary farming/pulses', true), seg(' marked Bharmaur’s social gains.')],
        ],
        mnemonicTitle: 'B-GADDI',
        mnemonic: 'Bharmaur (Ravi/Budhil rivers, HP) -> Gaddi Tribe -> Female Literacy 1.88% to 65%',
        mcq: {
          question: 'Which transhumant tribal community benefited directly from the Integrated Tribal Development Project (ITDP) in Bharmaur?',
          options: ['Santhals', 'Gaddis', 'Bhils', 'Todas'],
          correctIndex: 1,
          explanation: 'The Gaddi tribe in Bharmaur tehsil (Chamba, Himachal Pradesh) saw huge gains in literacy and connectivity under ITDP.',
        },
        hinglish: {
          intro: 'Sirf developed regions par dhyan dene se gap badhta hai—isliye backward areas ke liye Target Area Planning shuru ki gayi.',
          points: [
            'Hill Area Development (5th Plan) aur Drought Prone Area Programme (DPAP, 4th Plan) backward regions ke liye hain.',
            'ITDP Bharmaur (Chamba, HP): Ravi aur Budhil nadiyon ke beech rehne wali "Gaddi" transhumant tribe ke liye schools, sadkein aur bijli banayi gayi.',
            'Social Impact: Bharmaur mein female literacy 1971 ke 1.88% se badhkar 2011 mein 65% ho gayi aur child marriage kam hui!',
          ],
          examTip: 'Bharmaur ke 3 achievements: Schools/Female literacy (1.88% -> 65%), Roads/Water, aur Cash crops shift.',
        },
      },
      {
        id: 'sustainable-ig-canal',
        title: 'Sustainable Development & Indira Gandhi Canal',
        subtitle: 'Brundtland (1987) · Marusthali Thar · 7 Measures',
        marksTag: '5 Marks Favourite',
        intro: 'Command-area irrigation transformed arid western Rajasthan but created waterlogging and salinity requiring strict ecological measures.',
        threeMarkPoints: [
          [seg('Brundtland Commission (1987, "Our Common Future")', true), seg(': Development that meets present needs without compromising future generations’ ability to meet theirs.')],
          [seg('Indira Gandhi Canal (formerly Rajasthan Canal)', true), seg(': Starts at '), seg('Harike Barrage (Punjab)', true), seg(', runs parallel to Pakistan border; '), seg('Stage I', true), seg(' (Ganganagar/Hanumangarh) & '), seg('Stage II', true), seg(' (Bikaner/Jaisalmer/Barmer lift & flow).')],
          [seg('Impact', true), seg(': Replaced gram/bajra/jowar with '), seg('wheat, cotton, groundnut & rice', true), seg('—but caused '), seg('waterlogging and soil salinity', true), seg('.')],
        ],
        fiveMarkPoints: [
          [seg('7 Eco-Sustainability Measures', true), seg(': Strict '), seg('protective irrigation in Stage I', true), seg(', '), seg('avoid water-intensive crops', true), seg(' (grow citrus/mustard), '), seg('CAD (lining channels/warabandi)', true), seg(', '), seg('reclaim waterlogged lands', true), seg(', '), seg('shelterbelts/afforestation', true), seg(', & subsidising poor allottees.')],
        ],
        mnemonicTitle: 'IG-7',
        mnemonic: 'Harike Barrage -> Stage I & II -> Waterlogging -> Protective Irrigation + Warabandi + Shelterbelts',
        mcq: {
          question: 'From which barrage in Punjab does the Indira Gandhi Canal originate?',
          options: ['Bhakra Dam', 'Harike Barrage', 'Nangal Dam', 'Ranjit Sagar Dam'],
          correctIndex: 1,
          explanation: 'The Indira Gandhi Canal originates at Harike Barrage in Punjab at the confluence of the Beas and Sutlej rivers.',
        },
        hinglish: {
          intro: '1987 ki Brundtland report ne kaha aisa vikas karo jo aaj ki zaroorat poori kare par kal ki peedhi ka haq na chheene!',
          points: [
            'Indira Gandhi Canal (Harike Barrage Punjab se Thar Desert tak): Stage I (Ganganagar-Hanumangarh) aur Stage II (Bikaner-Jaisalmer-Barmer).',
            'Positive + Negative Impact: Registaan hara-bhara hua aur cotton-wheat uga, par zyada paani lagane se "Waterlogging aur Salinity" ki samasya aa gayi.',
            'Sustainability ke 5 upay: Water-intensive crops (chawal/ganna) mat ugao, canals ki lining karo, Warabandi system lagao, aur sand dunes par shelterbelts lagao.',
          ],
          examTip: '5-mark question "Measures to promote sustainable development in IG Canal Command Area" har alternate year aata hai!',
        },
      },
    ],
  }),

  buildSubjectChapter({
    id: 'geo-15-india-transport',
    subject: 'geography',
    themeNumber: 15,
    part: 'india-geo',
    partLabel: 'Book II · India',
    eraLabel: 'Ch 15 · India Links',
    yearSortKey: 15,
    chapterCode: 'Geo Ch 15',
    title: 'Transport and Communication in India',
    shortTitle: 'India Transport',
    overview: 'Sher Shah Suri Marg to Golden Quadrilateral, Konkan Railway engineering, National Waterways (NW-1/2/3), and INSAT/IRS.',
    dioramaKind: 'industrial-hub',
    accentHex: '#34d399',
    timelineEvents: [
      { date: '1853', title: 'First Railway (Mumbai–Thane, 34 km)', detail: 'Launches India’s massive Broad/Metre/Narrow gauge network.' },
      { date: '1995 / 1998', title: 'NHAI & Konkan Railway (760 km)', detail: 'Roha to Mangalore line crosses 146 rivers & 91 tunnels.' },
      { date: 'NW-1, 2, 3', title: 'National Waterways Act', detail: 'Ganga (Prayagraj–Haldia), Brahmaputra (Sadiya–Dhubri), West Coast Canal.' },
      { date: '1983–Present', title: 'INSAT & IRS Satellites', detail: 'Remote sensing (NRSC Hyderabad) and Prasar Bharati/telecom boom.' },
    ],
    hinglish: {
      tagline: 'Golden Quadrilateral (5846 km) · Konkan Railway · NW-1/2/3 · Oil India Pipelines & INSAT/IRS',
      storyExplainer:
        'Bharat duniya ke sabse bade road aur rail networks mein se ek chalata hai! Golden Quadrilateral (Delhi-Mumbai-Chennai-Kolkata) se lekar pahadon mein bani Konkan Railway (760 km), Ganga NW-1 waterway, Naharkatiya-Barauni pipeline aur ISRO ke INSAT-IRS satellites tak sab is chapter mein hai.',
      timelineNarration:
        '1853 ki Mumbai-Thane train ke baad NHAI Golden Quadrilateral, 1998 ki Konkan Railway, National Waterways 1–5, aur ISRO ke INSAT/IRS networks ne desh ko joda.',
    },
    topics: [
      {
        id: 'nhai-gq-konkan',
        title: 'Roads, Golden Quadrilateral & Konkan Railway',
        subtitle: 'Sher Shah · NSEW Corridors · 3 Gauges',
        marksTag: '5 Marks Favourite',
        intro: 'High-speed express corridors, BRO border highways, and mountain rail engineering bind India’s diverse terrain.',
        threeMarkPoints: [
          [seg('Golden Quadrilateral (5,846 km)', true), seg(' links '), seg('Delhi–Mumbai–Chennai–Kolkata', true), seg('; '), seg('N-S Corridor', true), seg(' links Srinagar–Kanyakumari & '), seg('E-W Corridor', true), seg(' links Silchar–Porbandar ('), seg('NHAI', true), seg(').')],
          [seg('BRO (Border Roads Organisation, 1960)', true), seg(' built high-altitude '), seg('Manali–Leh road', true), seg(' & Atal Tunnel for strategic border connectivity.')],
          [seg('Konkan Railway (1998, 760 km)', true), seg(': '), seg('Roha (MH) to Mangalore (Kar)', true), seg(' across 146 rivers, 2,000 bridges, 91 tunnels (Asia’s longest 6.5 km tunnel at the time); built across Maharashtra, Goa, Karnataka.')],
        ],
        fiveMarkPoints: [
          [seg('Three Rail Gauges', true), seg(': '), seg('Broad Gauge (1.676 m)', true), seg(', '), seg('Metre Gauge (1.0 m)', true), seg(', and '), seg('Narrow Gauge (0.762/0.610 m)', true), seg(' in hills.')],
        ],
        mnemonicTitle: 'SP-SK-KR',
        mnemonic: 'EW: Silchar-Porbandar | NS: Srinagar-Kanyakumari | Konkan: Roha-Mangalore',
        mcq: {
          question: 'Which two terminal cities are connected by India’s East–West Corridor under NHAI?',
          options: ['Kolkata and Mumbai', 'Silchar and Porbandar', 'Guwahati and Kandla', 'Dibrugarh and Dwarka'],
          correctIndex: 1,
          explanation: 'The East–West Corridor links Silchar (Assam) in the east to Porbandar (Gujarat) in the west.',
        },
        hinglish: {
          intro: 'India ki sadkein (NH, SH, BRO) aur Railways har kone ko market se jodti hain.',
          points: [
            'Golden Quadrilateral (5,846 km, 4/6 lane): Delhi–Mumbai–Chennai–Kolkata. North-South: Srinagar se Kanyakumari; East-West: Silchar (Assam) se Porbandar (Gujarat).',
            'Konkan Railway (1998, 760 km): Roha se Mangalore—146 rivers aur 91 tunnels paar karti hai (Maharashtra, Goa, Karnataka ko faida).',
            '3 Rail Gauges: Broad (1.676 m, sabse zyada), Metre (1 m), aur Narrow (0.762/0.610 m, mountain railways).',
          ],
          examTip: 'NHAI corridors ke terminals (Silchar–Porbandar, Srinagar–Kanyakumari) aur Konkan Railway states yaad rakho.',
        },
      },
      {
        id: 'waterways-pipelines-satellites',
        title: 'National Waterways, Pipelines & Satellite Comm.',
        subtitle: 'NW-1/2/3 · HVJ & Salaya-Mathura · INSAT & IRS',
        marksTag: '5 Marks',
        intro: 'Energy-efficient inland waterways, leak-proof crude pipelines, and space satellites accelerate clean logistics and data.',
        threeMarkPoints: [
          [seg('National Waterways', true), seg(': '), seg('NW-1', true), seg(' Ganga (Prayagraj–Haldia, 1,620 km), '), seg('NW-2', true), seg(' Brahmaputra (Sadiya–Dhubri), '), seg('NW-3', true), seg(' West Coast Canal (Kottapuram–Kollam, Kerala).')],
          [seg('Pipelines', true), seg(': Asia’s first cross-country pipeline '), seg('Naharkatiya–Nunmati–Barauni', true), seg(', plus '), seg('Salaya–Koyali–Mathura', true), seg(' and '), seg('HVJ Gas Pipeline', true), seg('.')],
          [seg('Satellites', true), seg(': '), seg('INSAT', true), seg(' (1983, telecom, weather & DTH) vs '), seg('IRS', true), seg(' (Remote Sensing via NRSC Hyderabad for resource & disaster mapping).')],
        ],
        fiveMarkPoints: [
          [seg('Inland waterways', true), seg(' are the cheapest, fuel-efficient transport for bulky cargo, though seasonal river silting and diversion limit navigability.')],
        ],
        mnemonicTitle: 'PDK-II',
        mnemonic: 'NW-1: Prayagraj-Haldia | NW-2: Sadiya-Dhubri | NW-3: Kottapuram-Kollam | INSAT vs IRS',
        mcq: {
          question: 'Which river stretch forms National Waterway No. 1 (NW-1) of India?',
          options: ['Brahmaputra (Sadiya–Dhubri)', 'Ganga–Bhagirathi–Hooghly (Prayagraj–Haldia)', 'Godavari–Krishna Canal', 'Kottapuram–Kollam Canal'],
          correctIndex: 1,
          explanation: 'NW-1 spans 1,620 km from Prayagraj (Allahabad) to Haldia along the Ganga–Bhagirathi–Hooghly river system.',
        },
        hinglish: {
          intro: 'Road-rail se sasta hota hai Waterways aur Oil/Gas ke liye sabse safe hoti hain Pipelines!',
          points: [
            'NW-1: Ganga (Prayagraj–Haldia, 1620 km), NW-2: Brahmaputra (Sadiya–Dhubri, 891 km), NW-3: Kerala West Coast Canal (Kottapuram–Kollam).',
            'Pipelines: Naharkatiya–Barauni (Asia’s 1st), Salaya–Mathura, aur GAIL ki HVJ gas pipeline.',
            'Satellites: INSAT (TV, weather, telecom) aur IRS (ISRO Remote Sensing—forests, minerals, floods ki photo lena, data NRSC Hyderabad process karta hai).',
          ],
          examTip: 'INSAT vs IRS ka exact difference aur NW-1/2/3 terminals board mein regularly aate hain.',
        },
      },
    ],
  }),

  buildSubjectChapter({
    id: 'geo-16-india-trade',
    subject: 'geography',
    themeNumber: 16,
    part: 'india-geo',
    partLabel: 'Book II · India',
    eraLabel: 'Ch 16 · Ports & Trade',
    yearSortKey: 16,
    chapterCode: 'Geo Ch 16',
    title: 'International Trade of India',
    shortTitle: 'India Trade & Ports',
    overview: 'Shift from raw-material exports to manufactured/IT services, Trade Deficit, and 12 Major Ports of India.',
    dioramaKind: 'regional-blocs',
    accentHex: '#34d399',
    timelineEvents: [
      { date: '1950s–91', title: 'Primary Exports to Liberalisation', detail: 'Shift from jute/tea to engineering goods, gems, pharma, and IT.' },
      { date: 'West Coast', title: 'Kandla, Mumbai, JNPT, Marmagao, Kochi', detail: 'Kandla relieves Karachi loss; JNPT relieves congested Mumbai.' },
      { date: 'East Coast', title: 'Kolkata, Haldia, Paradip, Visakhapatnam, Chennai, Ennore, Tuticorin', detail: 'Visakhapatnam is land-locked deep natural harbour.' },
      { date: 'Air Cargo', title: '25 International Airports', detail: 'High-value, perishable cargo via Delhi, Mumbai, Bengaluru, Hyderabad.' },
    ],
    hinglish: {
      tagline: '95% Trade by Sea (Volume) · West Coast vs East Coast Ports · Kandla, JNPT, Vizag, Kochi',
      storyExplainer:
        'Bharat ka lagbhag 95% international trade volume ke hisaab se Samudri Ports se hota hai! Is chapter mein export-import ka badalta trend (traditional tea/jute se engineered goods/chemicals tak) aur West vs East Coast ke 12 Major Ports + unke Hinterlands samjhaye gaye hain.',
      timelineNarration:
        'Partition ke baad Karachi port jaane par Kandla bana, Mumbai bheed kam karne JNPT bana, aur aaj East–West coasts par 12 Major Ports aur 25 International Airports trade chalate hain.',
    },
    topics: [
      {
        id: 'india-trade-composition',
        title: 'Changing Composition & Direction of India’s Trade',
        subtitle: 'Imports vs Exports · Trade Deficit · Sea Share 95%',
        marksTag: '3 & 5 Marks',
        intro: 'Post-1991 liberalisation transformed India’s export basket toward engineering, refined petroleum, gems, and pharmaceuticals.',
        threeMarkPoints: [
          [seg('Exports Shift', true), seg(': Traditional '), seg('agriculture & allied share declined', true), seg(', while '), seg('manufactured goods (engineering, gems, chemicals, pharma)', true), seg(' and software jumped.')],
          [seg('Imports Rise', true), seg(': '), seg('Crude petroleum & products', true), seg(' top imports alongside capital machinery, gold/pearls, and electronics—causing an '), seg('unfavourable Balance of Trade', true), seg('.')],
          [seg('95% by volume (70% by value)', true), seg(' of India’s foreign trade moves via '), seg('ocean routes', true), seg('.')],
        ],
        fiveMarkPoints: [
          [seg('Trading Partners', true), seg(': Strong growth with '), seg('Asia-ASEAN, UAE, USA, China, and EU', true), seg(' thanks to liberal import duties and IT links.')],
        ],
        mnemonicTitle: 'EM-PC-95',
        mnemonic: 'Exports = Mfg (Engg/Gems/Pharma) | Imports = Petroleum/Machinery | 95% Sea Volume',
        mcq: {
          question: 'Which single category accounts for the largest share in India’s import bill?',
          options: ['Foodgrains', 'Petroleum and crude products', 'Cotton textiles', 'Leather footwear'],
          correctIndex: 1,
          explanation: 'Petroleum, crude oil, and allied energy products represent India’s largest import expenditure.',
        },
        hinglish: {
          intro: 'Azaadi ke baad India sirf kheti ka samaan export karta tha; aaj hum engineered machines, dawaiyan aur software bechte hain!',
          points: [
            'Exports: Traditional items (chai, jute) ka share ghata aur Manufacturing (engineering goods, gems & jewellery, chemicals) badha.',
            'Imports: Sabse zyada kharch Crude Petroleum par hota hai, saath mein machinery aur electronics—jisse Trade Deficit (Import > Export) rehta hai.',
            'Volume ke hisaab se 95% aur value ke hisaab se 70% trade Samudra (Sea Ports) ke raste hota hai.',
          ],
          examTip: '95% volume / 70% value sea-trade stat aur Petroleum import dominance zaroor likhna.',
        },
      },
      {
        id: 'major-ports-india',
        title: 'Major Seaports of West & East Coasts',
        subtitle: 'Kandla · JNPT · Kochi · Visakhapatnam · Kolkata-Haldia',
        marksTag: '5 Marks Map + Theory',
        intro: 'Each major Indian seaport serves a distinct industrial and mineral hinterland across India’s 7,517 km coastline.',
        threeMarkPoints: [
          [seg('West Coast Ports', true), seg(': '), seg('Deendayal/Kandla', true), seg(' (tidal port built after Karachi loss), '), seg('Mumbai', true), seg(' (largest natural harbour), '), seg('Jawaharlal Nehru Port / Nhava Sheva', true), seg(' (largest container satellite port), '), seg('Marmagao', true), seg(' (Goa iron ore), '), seg('New Mangalore', true), seg(' (Kudremukh ore), '), seg('Kochi', true), seg(' ("Queen of Arabian Sea", Vembanad Kayal).')],
          [seg('East Coast Ports', true), seg(': '), seg('Kolkata', true), seg(' (riverine Hooghly port, silting issue), '), seg('Haldia', true), seg(' (relieves Kolkata), '), seg('Paradip', true), seg(' (deepest, Odisha iron ore), '), seg('Visakhapatnam', true), seg(' (land-locked natural harbour), '), seg('Chennai', true), seg(' (oldest artificial port), '), seg('Ennore', true), seg(' & '), seg('Tuticorin', true), seg('.')],
          [seg('Hinterland', true), seg(': The inland economic catchment area from which a port draws exports and distributes imports.')],
        ],
        fiveMarkPoints: [
          [seg('Airport Cargo', true), seg(' handles high-value, low-volume perishables (electronics, diamonds, flowers) across '), seg('25 international airports', true), seg('.')],
        ],
        mnemonicTitle: 'K-M-J-M-N-K | K-H-P-V-C-E-T',
        mnemonic: 'West: Kandla-Mumbai-JNPT-Marmagao-Mangalore-Kochi | East: Kol-Haldia-Paradip-Vizag-Chennai-Ennore-Tuticorin',
        mcq: {
          question: 'Which West Coast port was developed in the Gulf of Kachchh to reduce pressure on Mumbai and compensate for the loss of Karachi Port in 1947?',
          options: ['Marmagao', 'New Mangalore', 'Kandla (Deendayal Port)', 'Kochi'],
          correctIndex: 2,
          explanation: 'Kandla in Gujarat was developed immediately after Partition to serve northwestern India in place of Karachi.',
        },
        hinglish: {
          intro: 'India ke 12 Major Ports West aur East Coasts par spread hain—aur inse 5-mark map + theory question pakka banta hai!',
          points: [
            'West Coast (Top to Bottom): Kandla (tidal, Karachi ke baad bana), Mumbai (sabse bada natural), JNPT (largest container satellite), Marmagao (Goa), New Mangalore (Karnataka), Kochi (Queen of Arabian Sea).',
            'East Coast (Top to Bottom): Kolkata (riverine, Hooghly silting problem), Haldia (satellite), Paradip (Odisha deep harbour), Visakhapatnam (land-locked harbour), Chennai (oldest artificial port), Ennore, Tuticorin.',
            'Port ke peeche ka poora industrial/market ilaka uska "Hinterland" kehlata hai.',
          ],
          examTip: 'Kandla (Tidal), Kolkata (Riverine), Visakhapatnam (Land-locked), Chennai (Oldest artificial) keywords pakka yaad rakho!',
        },
      },
    ],
  }),

  buildSubjectChapter({
    id: 'geo-17-issues',
    subject: 'geography',
    themeNumber: 17,
    part: 'india-geo',
    partLabel: 'Book II · India',
    eraLabel: 'Ch 17 · Eco Issues',
    yearSortKey: 17,
    chapterCode: 'Geo Ch 17',
    title: 'Geographical Perspective on Selected Issues & Problems',
    shortTitle: 'Pollution, Slums & Land',
    overview: 'Air/Water/Noise pollution, Namami Gange, Dharavi slums, Rural-Urban migration, and Jhabua Bhil wasteland restoration.',
    dioramaKind: 'earth-canopy',
    accentHex: '#34d399',
    timelineEvents: [
      { date: 'Namami Gange', title: 'Clean Ganga Mission', detail: 'Sewage treatment, river-surface cleaning, afforestation & industrial effluent check.' },
      { date: 'Urban Crisis', title: 'Solid Waste & Dharavi Slums', detail: 'Mumbai’s Dharavi embodies informal manufacturing amid severe housing shortage.' },
      { date: 'Daurala Case', title: 'Groundwater Revival near Meerut', detail: 'NGO-citizen action shut polluting drains & restored overhead tanks.' },
      { date: 'Jhabua (MP)', title: 'Bhil Community Watershed Revival', detail: 'Petlawad villagers reversed barren land via tree planting & pasture bans.' },
    ],
    hinglish: {
      tagline: 'Namami Gange · Daurala Revival · Dharavi Slums · Jhabua Bhil Land Restoration',
      storyExplainer:
        'Aakhiri chapter humein asli environmental problems aur unke grassroots solutions dikhata hai! Yamuna-Ganga pollution se ladne ke liye Namami Gange aur Meerut ka Daurala model, Mumbai ke Dharavi slums ki haqeeqat, aur MP ke Jhabua mein Bhil tribe dwara banjar zameen ko hara-bhara karne ki kahani ismein hai.',
      timelineNarration:
        'Industrial water/air pollution se ladne Daurala model aur Namami Gange aaye, urban poverty Dharavi case study mein dikhi, aur Jhabua ke Bhils ne land degradation ko haraya.',
    },
    topics: [
      {
        id: 'pollution-namami-daurala',
        title: 'Environmental Pollution, Namami Gange & Daurala',
        subtitle: 'Water/Air/Noise · Sewage · Citizen Revival',
        marksTag: '5 Marks',
        intro: 'Untreated urban sewage and industrial smoke degrade ecosystems, though initiatives like Namami Gange and Daurala prove revival is possible.',
        threeMarkPoints: [
          [seg('Water Pollution', true), seg(': Mostly caused by '), seg('organic & bacterial sewage', true), seg(' plus toxic industrial effluents (leather, pulp, textiles); '), seg('3/4th of surface water', true), seg(' faces contamination.')],
          [seg('Namami Gange Programme', true), seg(': Focuses on '), seg('sewage treatment plants, industrial monitoring, Ganga Gram, biodiversity, and river-front development', true), seg('.')],
          [seg('Air & Noise Pollution', true), seg(': Fossil fuel combustion triggers '), seg('smog & acid rain', true), seg('; noise above safe decibels causes stress around airports & highways.')],
        ],
        fiveMarkPoints: [
          [seg('Daurala Case (Meerut)', true), seg(': NGO + residents forced polluting distilleries to fix drains, desilt ponds, and restore clean groundwater.')],
        ],
        mnemonicTitle: 'NG-5-D',
        mnemonic: 'Namami Gange: Sewage + Industrial Monitor + Ganga Gram + Riverfront + Biodiversity | Daurala (Meerut)',
        mcq: {
          question: 'Which district’s rural residents partnered with NGOs to successfully restore industry-polluted groundwater as a famous NCERT case study?',
          options: ['Daurala (Meerut)', 'Ballari', 'Singrauli', 'Koraput'],
          correctIndex: 0,
          explanation: 'Daurala near Meerut (UP) reversed severe heavy-metal groundwater pollution through community–NGO intervention.',
        },
        hinglish: {
          intro: 'Factories aur cities ka bina treat kiya hua ganda paani aur dhuan hamari zameen, hawa aur nadiyon ko bimar kar raha hai.',
          points: [
            'Water pollution mein sabse bada role urban sewage aur leather/chemical/textile factories ka hai.',
            'Namami Gange ke main pillars: Sewage Treatment Plants (STPs), industrial effluent monitoring, Ganga Gram, aur afforestation.',
            'Daurala Case Study (Meerut, UP): Gaon walon aur NGO ne milkar polluting factory ke drains sudharwaye aur talaab saaf karwa ke groundwater bachaya!',
          ],
          examTip: 'Namami Gange ke 5 objectives aur Daurala case study board answer ko strong banate hain.',
        },
      },
      {
        id: 'slums-dharavi-jhabua',
        title: 'Urban Waste, Dharavi Slums & Jhabua Land Revival',
        subtitle: 'Solid Waste · Dharavi · Bhil Common Land',
        marksTag: '5 Marks Favourite',
        intro: 'Rapid rural-urban migration fuels slums and solid-waste mountains, while community watershed care restores degraded hills in Jhabua.',
        threeMarkPoints: [
          [seg('Urban Solid Waste', true), seg(': Uncollected plastic/industrial/medical garbage clogs drains and breeds flies—yet '), seg('50–80%', true), seg(' stays uncollected in small towns.')],
          [seg('Dharavi (Mumbai)', true), seg(': Asia’s largest slum with '), seg('only one main 90-ft road', true), seg(', poor sanitation, and cramped lanes—yet hosts thriving '), seg('leather, pottery, embroidery & recycling', true), seg(' workshops.')],
          [seg('Jhabua (MP) Case Study', true), seg(': '), seg('Bhil tribal communities', true), seg(' reversed severe deforestation & land degradation by fencing common pastures, planting trees, and practising '), seg('social fencing', true), seg(' under watershed management.')],
        ],
        fiveMarkPoints: [
          [seg('Two types of Land Degradation', true), seg(': Natural (gullies, wind erosion) vs '), seg('Human-induced (waterlogging, salinity, mining, shifting cultivation)', true), seg('.')],
        ],
        mnemonicTitle: 'DJ-BS',
        mnemonic: 'Dharavi = Cramped Slum + Informal Recycling | Jhabua = Bhil Tribe + Social Fencing Watershed',
        mcq: {
          question: 'In Jhabua district (Madhya Pradesh), which tribal community reversed land degradation using common-property "social fencing"?',
          options: ['Gaddi', 'Bhil', 'Santhal', 'Munda'],
          correctIndex: 1,
          explanation: 'The Bhil tribal community in Jhabua (Petlawad block) successfully regenerated degraded common lands.',
        },
        hinglish: {
          intro: 'Gaon se shehron ki taraf migration se slums badhte hain, par Jhabua dikhata hai ki agar community jaag jaye toh banjar zameen bhi hara jungle ban sakti hai.',
          points: [
            'Dharavi (Mumbai): Asia ka sabse bada slum—ek taraf bheed, sanitation ki kami aur 90-ft road, doosri taraf leather, pottery aur plastic recycling ka bada informal hub.',
            'Land Degradation ke causes: Soil erosion, waterlogging, salinity aur deforestation.',
            'Jhabua Case Study (MP): Bhil tribe ne sarkar ki madad se common pastures par tree lagaye aur "Social Fencing" (khud niyam banakar charai rokna) se poori zameen revive kar di!',
          ],
          examTip: 'Jhabua (Bhil tribe, MP) aur Dharavi case studies 5-mark board questions ke liye sabse important hain.',
        },
      },
    ],
  }),
];
