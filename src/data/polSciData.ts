import { SubjectChapter } from '../types/cbse';
import { buildSubjectChapter, seg } from './chapterBuilder';

export const POLSCI_CHAPTERS: SubjectChapter[] = [
  // BOOK 1: CONTEMPORARY WORLD POLITICS (7 Chapters)
  buildSubjectChapter({
    id: 'pol-01-bipolarity',
    subject: 'political-science',
    themeNumber: 1,
    part: 'world-politics',
    partLabel: 'Book I · World Politics',
    eraLabel: '1945 – 1991 CE',
    yearSortKey: 1991,
    chapterCode: 'Pol Ch 01',
    title: 'The End of Bipolarity',
    shortTitle: 'End of Bipolarity',
    overview: 'Collapse of the USSR into 15 republics, Gorbachev’s reforms, Shock Therapy, and India-Russia relations.',
    dioramaKind: 'bipolar-spheres',
    accentHex: '#06b6d4',
    timelineEvents: [
      { date: '1917', title: 'Russian Socialist Revolution', detail: 'Bolsheviks establish the USSR as a single-party socialist state.' },
      { date: '1985', title: 'Gorbachev Introduces Glasnost & Perestroika', detail: 'Political openness and economic restructuring accelerate republic nationalism.' },
      { date: '9 Nov 1989', title: 'Fall of the Berlin Wall', detail: 'Symbolic collapse of the Iron Curtain dividing East and West Europe.' },
      { date: 'Dec 1991', title: 'Dissolution of USSR into 15 Republics', detail: 'Russia, Ukraine, and Belarus declare USSR disbanded; CIS formed.' },
    ],
    hinglish: {
      tagline: '1945–1991 · Cold War ka ant, USSR ke 15 tukde, Shock Therapy aur India-Russia dosti',
      storyExplainer:
        'Second World War ke baad duniya USA aur USSR ke beech 2 camps mein bati thi. Mikhail Gorbachev ke Glasnost-Perestroika sudharon ke baad 1991 mein USSR bikhar kar 15 deshon mein toot gaya, aur post-communist countries par "Shock Therapy" laagu hui.',
      timelineNarration:
        '1917 mein USSR bana, 1985 mein Gorbachev ne reforms laaye, 1989 mein Berlin Wall giri, aur December 1991 mein Soviet Union 15 republics mein toot gaya.',
    },
    topics: [
      {
        id: 'ussr-collapse-gorbachev',
        title: 'Disintegration of USSR & Gorbachev’s Reforms',
        subtitle: 'Glasnost · Perestroika · 1991 Collapse',
        marksTag: '5 Marks Favourite',
        intro: 'Internal economic stagnation, bureaucratic authoritarianism, and Baltic/Russian nationalism caused the USSR’s sudden collapse in 1991.',
        threeMarkPoints: [
          [seg('Soviet system became '), seg('bureaucratic & authoritarian', true), seg(' under one-party Communist control.')],
          [seg('Mikhail Gorbachev (1985)', true), seg(' launched '), seg('Perestroika', true), seg(' (restructuring) and '), seg('Glasnost', true), seg(' (openness).')],
          [seg('1991 Dec', true), seg(': Yeltsin-led Russia, Ukraine & Belarus disbanded USSR into '), seg('15 republics', true), seg('.')],
        ],
        fiveMarkPoints: [
          [seg('Afghanistan intervention (1979–89)', true), seg(' and arms race with USA drained Soviet resources while consumer goods lagged.')],
        ],
        mnemonicTitle: 'GP-15',
        mnemonic: 'Gorbachev -> Glasnost + Perestroika -> 1989 Berlin Wall -> 1991 15 Republics',
        mcq: {
          question: 'Which two reform policies were introduced by Mikhail Gorbachev in the USSR in 1985?',
          options: ['Shock Therapy & Glasnost', 'Perestroika & Glasnost', 'New Deal & Marshall Plan', 'Glasnost & Containment'],
          correctIndex: 1,
          explanation: 'Gorbachev introduced Perestroika (economic restructuring) and Glasnost (political openness).',
        },
        hinglish: {
          intro: '1991 mein USSR kisi bahari hamle se nahi balki apni hi kamzor economy, corruption aur Gorbachev ke sudden reforms ki wajah se bikhra.',
          points: [
            'Soviet system ek hi Communist Party ke neeche bureaucratic aur authoritarian ho gaya tha—citizens ko bolne ki azaadi nahi thi.',
            '1985 mein Gorbachev ne Perestroika (economic restructuring) aur Glasnost (khulapan) shuru kiya, par azaadi ka swad milte hi republics alag hone lage.',
            'December 1991 mein Russia, Ukraine aur Belarus ne USSR samapt karke 15 independent republics aur CIS banaya.',
          ],
          examTip: 'Board keyword: Perestroika + Glasnost (1985) aur "9 Nov 1989 Berlin Wall fall".',
        },
      },
      {
        id: 'shock-therapy-india-russia',
        title: 'Shock Therapy & India–Russia Relations',
        subtitle: '90% Industrial Sale · Multipolar Vision',
        marksTag: '5 Marks',
        intro: 'World Bank–IMF backed Shock Therapy transitioned post-Soviet states abruptly to capitalism, triggering massive inflation and oligarchies.',
        threeMarkPoints: [
          [seg('Shock Therapy', true), seg(' meant abrupt privatisation: state farms dissolved and '), seg('90% of industries', true), seg(' sold at throwaway prices ("largest garage sale").')],
          [seg('Russian Rouble collapsed', true), seg('; collective farm disbanding caused severe food shortages and rise of mafia.')],
          [seg('India & Russia', true), seg(' share a '), seg('Multipolar World', true), seg(' vision, with '), seg('80+ bilateral agreements (2001)', true), seg(', defence hardware, and space/cryogenic cooperation.')],
        ],
        fiveMarkPoints: [
          [seg('Russia inherited USSR’s '), seg('UNSC permanent seat', true), seg(' and backed India on Kashmir, energy, and nuclear supply.')],
        ],
        mnemonicTitle: 'GARAGE-80',
        mnemonic: 'Shock Therapy = 90% Garage Sale + Rouble crash | India-Russia = 80 Agreements (2001)',
        mcq: {
          question: 'Why was the post-1991 privatisation of Russian industries famously called the "largest garage sale in history"?',
          options: [
            'Only car factories were auctioned',
            'Nearly 90% of state industries were undervalued and sold to private individuals/citizens for vouchers',
            'USA bought all Soviet military bases',
            'Foreign banks shut down all garages in Moscow',
          ],
          correctIndex: 1,
          explanation: 'State-controlled enterprises were undervalued and sold off cheaply, concentrating wealth among oligarchs.',
        },
        hinglish: {
          intro: 'Shock Therapy ka matlab tha raaton-raat communism se capitalism par koodna—jisse Russia ki economy aur gareebon ki haalat aur kharab ho gayi.',
          points: [
            'Lagbhag 90% sarkari udyog aune-paune daamon mein bech diye gaye—isse "largest garage sale in history" kaha gaya.',
            'Russian Rouble ki value gir gayi, inflation badha, aur social welfare khatam ho gaya.',
            'Bharat aur Russia aaj bhi "Multipolar World" mein vishwas rakhte hain aur 2001 ke 80+ bilateral agreements ke saath defence-energy partners hain.',
          ],
          examTip: '"Largest garage sale in history" + "90% state industries" phrase zaroor likhna.',
        },
      },
    ],
  }),

  buildSubjectChapter({
    id: 'pol-02-centres',
    subject: 'political-science',
    themeNumber: 2,
    part: 'world-politics',
    partLabel: 'Book I · World Politics',
    eraLabel: '1957 – Present',
    yearSortKey: 1992,
    chapterCode: 'Pol Ch 02',
    title: 'Contemporary Centres of Power',
    shortTitle: 'Centres of Power',
    overview: 'Rise of the European Union (EU), ASEAN Way, China’s Open Door policy, and India-China-Japan-Korea dynamics.',
    dioramaKind: 'regional-blocs',
    accentHex: '#06b6d4',
    timelineEvents: [
      { date: '1957 / 1992', title: 'EEC to Maastricht Treaty (EU)', detail: 'European Union founded with common currency Euro and supranational institutions.' },
      { date: '8 Aug 1967', title: 'ASEAN Bangkok Declaration', detail: '5 founding Southeast Asian nations establish ASEAN; later ASEAN Regional Forum (1994).' },
      { date: '1978', title: 'Deng Xiaoping’s Open Door Policy', detail: 'China shifts to Four Modernisations and SEZs, becoming global manufacturing hub.' },
    ],
    hinglish: {
      tagline: '1957–Present · EU ka Euro, ASEAN Way, China ki Open Door policy aur Japan-South Korea',
      storyExplainer:
        'US dominance ko takkar dene ke liye duniya mein naye power centres ubhre: Europe mein European Union, Southeast Asia mein ASEAN (jiska motto informal aur cooperative "ASEAN Way" hai), aur Asia mein Deng Xiaoping ke reforms se China.',
      timelineNarration:
        '1957 mein European integration shuru hua, 1967 mein ASEAN bana, 1978 mein China ne Open Door apnaya, aur 1992 mein Maastricht Treaty se EU bana.',
    },
    topics: [
      {
        id: 'eu-asean-way',
        title: 'European Union & The ASEAN Way',
        subtitle: 'Maastricht (1992) · 3 Pillars of ASEAN (2003)',
        marksTag: '5 Marks',
        intro: 'EU acts like a supranational state with the Euro, whereas ASEAN builds consensus through non-confrontational dialogue.',
        threeMarkPoints: [
          [seg('EU (Maastricht Treaty, 1992)', true), seg(' has its own flag, anthem, founding date, and '), seg('Euro', true), seg('; France holds a UNSC seat.')],
          [seg('ASEAN (1967 Bangkok Declaration)', true), seg(' founders: Indonesia, Malaysia, Philippines, Singapore, Thailand (now 10 members).')],
          [seg('Three ASEAN Pillars (2003)', true), seg(': Security, Economic, and Socio-Cultural Community; '), seg('ASEAN Way', true), seg(' emphasises informal consensus.')],
        ],
        fiveMarkPoints: [
          [seg('India signed '), seg('FTAs with Singapore, Thailand & ASEAN', true), seg(' under its Look East / Act East policy.')],
        ],
        mnemonicTitle: 'IMS-PT',
        mnemonic: 'ASEAN 5 Founders: Indonesia · Malaysia · Singapore · Philippines · Thailand (1967)',
        mcq: {
          question: 'Which treaty formally established the European Union in February 1992?',
          options: ['Treaty of Rome', 'Maastricht Treaty', 'Schengen Agreement', 'Bangkok Declaration'],
          correctIndex: 1,
          explanation: 'The Treaty of Maastricht (1992) formally created the European Union.',
        },
        hinglish: {
          intro: 'EU ek supranational organisation hai jiske paas apna flag-anthem-Euro hai, jabki ASEAN bina kisi confrontation ke sahmati ("ASEAN Way") se kaam karta hai.',
          points: [
            '1992 ki Maastricht Treaty se European Union bana; EU duniya ki sabse badi economies mein se ek hai.',
            '1967 Bangkok Declaration se 5 deshon ne ASEAN banaya; 2003 mein Security, Economic aur Socio-Cultural 3 pillars bane.',
            'India ne Look East / Act East policy ke tahat ASEAN ke saath Free Trade Agreement (FTA) sign kiya hai.',
          ],
          examTip: 'ASEAN founders trick: IMS-PT (Indonesia, Malaysia, Singapore, Philippines, Thailand).',
        },
      },
      {
        id: 'china-japan-korea',
        title: 'Rise of China, Japan & South Korea',
        subtitle: 'Open Door (1978) · SEZs · India–China Relations',
        marksTag: '5 Marks Favourite',
        intro: 'Deng Xiaoping’s Open Door policy transformed China into an economic superpower via phased agricultural and industrial privatisation.',
        threeMarkPoints: [
          [seg('Zhou Enlai (1973)', true), seg(' proposed '), seg('Four Modernisations', true), seg(' (agriculture, industry, science, military).')],
          [seg('Deng Xiaoping (1978)', true), seg(' launched '), seg('Open Door Policy', true), seg(': farms privatised (1982), industry (1998), and '), seg('SEZs', true), seg(' created.')],
          [seg('Japan', true), seg(' (Article 9 peace constitution, G7/OECD) and '), seg('South Korea', true), seg(' ("Miracle on the Han River") are key Asian tech hubs.')],
        ],
        fiveMarkPoints: [
          [seg('India–China ties', true), seg(' shifted from 1962 border conflict to '), seg('Rajiv Gandhi’s 1988 visit', true), seg(' and expanding trade despite border/CPEC friction.')],
        ],
        mnemonicTitle: '78-OPEN-SEZ',
        mnemonic: '1973 Four Modernisations · 1978 Deng Open Door · 1982 Farms · 1998 Industry + SEZs',
        mcq: {
          question: 'Who announced the "Open Door" policy in China in December 1978?',
          options: ['Mao Zedong', 'Zhou Enlai', 'Deng Xiaoping', 'Xi Jinping'],
          correctIndex: 2,
          explanation: 'Deng Xiaoping announced the Open Door policy and economic reforms in China in 1978.',
        },
        hinglish: {
          intro: 'Russia ki Shock Therapy ke ulta, China ne dhire-dhire step-by-step apni economy kholi aur duniya ki factory ban gaya.',
          points: [
            '1973 mein Zhou Enlai ne Four Modernisations (agriculture, industry, science, military) ka plan rakha.',
            '1978 mein Deng Xiaoping ne Open Door Policy laayi—1982 mein kheti aur 1998 mein industry privatise ki gayi aur Special Economic Zones (SEZs) bane.',
            'Japan (high tech, Article 9) aur South Korea ("Miracle on the Han River") bhi Asia ke bade power centres hain.',
          ],
          examTip: 'Year fix rakho: 1978 Open Door (Deng) aur 1988 Rajiv Gandhi ka China daura.',
        },
      },
    ],
  }),

  buildSubjectChapter({
    id: 'pol-03-south-asia',
    subject: 'political-science',
    themeNumber: 3,
    part: 'world-politics',
    partLabel: 'Book I · World Politics',
    eraLabel: '1947 – Present',
    yearSortKey: 1995,
    chapterCode: 'Pol Ch 03',
    title: 'Contemporary South Asia',
    shortTitle: 'Contemporary South Asia',
    overview: 'Democracy vs military rule in Pakistan & Bangladesh, Nepal’s monarchy-to-republic shift, Sri Lanka’s ethnic conflict, and SAARC.',
    dioramaKind: 'regional-blocs',
    accentHex: '#06b6d4',
    timelineEvents: [
      { date: '1971', title: 'Liberation of Bangladesh', detail: 'Sheikh Mujibur Rahman’s Awami League wins; East Pakistan becomes independent Bangladesh.' },
      { date: '1985', title: 'SAARC Established in Dhaka', detail: 'South Asian Association for Regional Cooperation formed; SAFTA signed in 2004 (effective 2006).' },
      { date: '2008', title: 'Nepal Abolishes Monarchy', detail: 'Maoist-democratic alliance turns Nepal into a secular democratic republic.' },
    ],
    hinglish: {
      tagline: '1947–Present · Pakistan, Bangladesh, Nepal, Sri Lanka mein Democracy ka safar aur SAARC',
      storyExplainer:
        'South Asia mein har desh ka political safar alag raha: Bharat aur Sri Lanka ne lagatar democracy bachaye rakhi, Pakistan aur Bangladesh mein sena aur loktantra ka sangharsh chala, aur Nepal 2008 mein rajshahi hata kar republic bana.',
      timelineNarration:
        '1971 mein Bangladesh azaad hua, 1985 mein SAARC bana, 2004 mein SAFTA sign hua, aur 2008 mein Nepal republic ghoshit hua.',
    },
    topics: [
      {
        id: 'pakistan-bangladesh-nepal',
        title: 'Pakistan, Bangladesh & Nepal Transitions',
        subtitle: 'Military Rule · 1971 Liberation · Seven Party Alliance',
        marksTag: '5 Marks',
        intro: 'Despite military coups in Pakistan and early instability in Bangladesh and Nepal, public aspiration across South Asia strongly favours democracy.',
        threeMarkPoints: [
          [seg('Pakistan', true), seg(' alternated between elected leaders (Bhutto, Benazir, Sharif) and military rulers (Ayub, Yahya, Zia, Musharraf) due to '), seg('clergy, military & landed elite', true), seg('.')],
          [seg('Bangladesh (1971)', true), seg(': Sheikh Mujib led protest against West Pakistani domination; parliamentary democracy restored in 1991.')],
          [seg('Nepal (2006–08)', true), seg(': '), seg('Seven Party Alliance (SPA)', true), seg(', Maoists, and social activists forced King Gyanendra out; republic in 2008.')],
        ],
        fiveMarkPoints: [
          [seg('India–Pakistan peace efforts', true), seg(' include Tashkent (1966), Shimla (1972), and Lahore Bus Summit (1999), alongside Indus Waters Treaty (1960).')],
        ],
        mnemonicTitle: 'PBN-SPA',
        mnemonic: 'Pakistan (Military-Clergy-Landlords) · Bangladesh (1971 Mujib) · Nepal (2006 SPA + 2008 Republic)',
        mcq: {
          question: 'Which alliance led the pro-democracy movement against King Gyanendra in Nepal in 2006?',
          options: ['United Front', 'Seven Party Alliance (SPA)', 'SAARC Democratic Bloc', 'Awami League'],
          correctIndex: 1,
          explanation: 'The Seven Party Alliance (SPA), along with Maoists and social activists, led the 2006 democracy uprising in Nepal.',
        },
        hinglish: {
          intro: 'South Asia ke logon mein democracy ki chahat gehri hai, bhale hi Pakistan aur Nepal mein sena ya rajaon ne rukawat daali ho.',
          points: [
            'Pakistan mein military, clergy aur landed aristocracy ke gathjod ne baar-baar elected sarkarein girayin.',
            '1971 mein Sheikh Mujibur Rahman ke netritva mein East Pakistan azaad hokar Bangladesh bana.',
            'Nepal mein 2006 ke Seven Party Alliance (SPA) andolan ke baad 2008 mein rajshahi khatam hui.',
          ],
          examTip: 'Indus Waters Treaty (1960) aur Shimla Agreement (1972) dates zaroor yaad rakhna.',
        },
      },
      {
        id: 'sri-lanka-saarc',
        title: 'Sri Lanka Ethnic Conflict & SAARC/SAFTA',
        subtitle: 'Sinhala vs Tamils · IPKF (1987) · Regional Trade',
        marksTag: '3 & 5 Marks',
        intro: 'Sri Lanka retained high human development despite the prolonged LTTE civil war, while SAARC struggles due to bilateral tensions.',
        threeMarkPoints: [
          [seg('Sinhala-majority politics', true), seg(' alienated Sri Lankan Tamils, giving rise to militant '), seg('LTTE (1983–2009)', true), seg('.')],
          [seg('India–Sri Lanka Accord (1987)', true), seg(' sent the Indian Peace Keeping Force ('), seg('IPKF', true), seg('), withdrawn in 1989.')],
          [seg('SAARC (1985)', true), seg(' & '), seg('SAFTA (signed 2004, active 2006)', true), seg(' aim for South Asian free trade, stalled by Indo-Pak mistrust.')],
        ],
        fiveMarkPoints: [
          [seg('Sri Lanka became the first developing country to control population growth and liberalise early while maintaining democracy.')],
        ],
        mnemonicTitle: 'SL-SAFTA',
        mnemonic: 'Sri Lanka: Sinhala vs LTTE (1983–2009) · 1987 IPKF | SAARC (1985) -> SAFTA (2004/2006)',
        mcq: {
          question: 'When did the South Asian Free Trade Area (SAFTA) agreement come into effect?',
          options: ['1985', '1995', '2006', '2014'],
          correctIndex: 2,
          explanation: 'SAFTA was signed in January 2004 at Islamabad and came into effect on 1 January 2006.',
        },
        hinglish: {
          intro: 'Sri Lanka mein Sinhala aur Tamil samudayon ke beech tanav se LTTE civil war chhida, par aaj bhi uska HDI aur democracy mazboot hai.',
          points: [
            '1983 se 2009 tak Sri Lanka mein LTTE (Tamil Eelam ki maang) ke saath lamba civil war chala.',
            '1987 mein India ne IPKF (Peace Keeping Force) bheji par 1989 mein wapas bula li gayi.',
            '1985 mein SAARC bana aur 2006 mein SAFTA laagu hua, par India-Pakistan tanav se regional trade poori tarah nahi khul paya.',
          ],
          examTip: 'SAARC = 1985 (Dhaka), SAFTA signed = 2004, effective = 1 Jan 2006.',
        },
      },
    ],
  }),

  buildSubjectChapter({
    id: 'pol-04-un',
    subject: 'political-science',
    themeNumber: 4,
    part: 'world-politics',
    partLabel: 'Book I · World Politics',
    eraLabel: '1945 – Present',
    yearSortKey: 1997,
    chapterCode: 'Pol Ch 04',
    title: 'International Organisations',
    shortTitle: 'International Organisations',
    overview: 'Evolution of the United Nations, UNSC permanent seat reform criteria, India’s claim, and IMF / World Bank / WTO.',
    dioramaKind: 'globe-council',
    accentHex: '#06b6d4',
    timelineEvents: [
      { date: '24 Oct 1945', title: 'United Nations Founded', detail: '51 states sign UN Charter in San Francisco after World War II (League of Nations successor).' },
      { date: '1995', title: 'World Trade Organization (WTO) Created', detail: 'Replaces GATT to set global trade rules across 160+ nations.' },
      { date: '2005', title: 'UN 60th Anniversary Reform Review', detail: 'Debate on expanding UNSC permanent members and Human Rights Council creation.' },
    ],
    hinglish: {
      tagline: '1945–Present · United Nations, UNSC Veto Power Reform, Bharat ki daavedari aur IMF-WTO',
      storyExplainer:
        'Second World War ke baad shanti banaye rakhne ke liye 24 Oct 1945 ko United Nations bana. Aaj sabse badi bahas yeh hai ki UN Security Council mein sirf 5 Veto countries (US, UK, France, Russia, China) kyun rahein—Bharat jaise bade loktantra ko bhi permanent seat milni chahiye.',
      timelineNarration:
        '24 October 1945 ko UN bana, 1995 mein GATT ki jagah WTO aaya, aur 2005 ke summit mein UNSC reforms par jor diya gaya.',
    },
    topics: [
      {
        id: 'unsc-reform-india',
        title: 'UN Security Council Reform & India’s Claim',
        subtitle: '5 Veto Powers · 1997 Criteria · India’s Case',
        marksTag: '5 Marks Favourite',
        intro: 'Cold War’s end prompted calls to make the 15-member UN Security Council more representative of Asia, Africa, and Latin America.',
        threeMarkPoints: [
          [seg('UNSC has 5 Permanent (P5: US, UK, France, Russia, China) with '), seg('Veto power', true), seg(' and 10 Non-Permanent members elected for 2 years.')],
          [seg('India’s claim', true), seg(': most populous nation, world’s largest democracy, top '), seg('UN Peacekeeping contributor', true), seg(', and growing economy.')],
          [seg('Critics question whether expansion dilutes consensus or who else (Brazil, Germany, Japan) gets seats.')],
        ],
        fiveMarkPoints: [
          [seg('Kofi Annan’s 1997 inquiry', true), seg(' proposed criteria: major economic/military power, big population, democracy/human rights respect, and diversity.')],
        ],
        mnemonicTitle: 'P5-10-INDIA',
        mnemonic: '5 Permanent (Veto) + 10 Non-Permanent (2 yrs) | India: Population + Democracy + Peacekeeping + Economy',
        mcq: {
          question: 'For how many years are the 10 non-permanent members of the UN Security Council elected?',
          options: ['1 year', '2 years', '4 years', '5 years'],
          correctIndex: 1,
          explanation: 'The 10 non-permanent members of the UNSC are elected by the General Assembly for two-year terms.',
        },
        hinglish: {
          intro: 'UNSC mein 5 Veto wale desh 1945 ki power dikhate hain, aaj ki reality nahi—isliye Bharat permanent seat ka sabse mazboot daavedar hai.',
          points: [
            'UNSC mein 5 Permanent (US, UK, France, Russia, China) aur 10 Non-Permanent (2 saal ke liye) members hote hain.',
            'Kofi Annan ki 1997 criteria ke mutabik major economic/military power, badi population aur democracy zaroori hai.',
            'Bharat duniya ki sabse badi democracy, top UN Peacekeeping contributor aur fast-growing economy hone ke naate seat deserve karta hai.',
          ],
          examTip: 'Non-permanent term = 2 years; Veto sirf P5 ke paas hota hai.',
        },
      },
      {
        id: 'imf-world-bank-wto',
        title: 'IMF, World Bank, WTO & Amnesty',
        subtitle: 'Global Economic Governance · Human Rights NGOs',
        marksTag: '3 Marks',
        intro: 'Beyond the UN General Assembly and Security Council, specialised economic and NGO agencies shape global finance, trade, and rights.',
        threeMarkPoints: [
          [seg('IMF (International Monetary Fund)', true), seg(' oversees global financial stability—G7 nations control over '), seg('40% of votes', true), seg('.')],
          [seg('World Bank (1944)', true), seg(' provides loans/grants to developing nations for human development and infrastructure.')],
          [seg('WTO (1995, successor to GATT)', true), seg(' sets global trade rules; '), seg('Amnesty International & Human Rights Watch', true), seg(' monitor rights.')],
        ],
        fiveMarkPoints: [
          [seg('In a unipolar/multipolar world, the UN remains indispensable as a talking shop to prevent wars and tackle pandemics/climate.')],
        ],
        mnemonicTitle: 'I-W-W-A',
        mnemonic: 'IMF (Finance/Votes) · World Bank (1944 Loans) · WTO (1995 Trade) · Amnesty/HRW (Rights)',
        mcq: {
          question: 'Which organisation replaced GATT in 1995 to regulate international trade?',
          options: ['IMF', 'World Bank', 'WTO (World Trade Organization)', 'IAEA'],
          correctIndex: 2,
          explanation: 'The World Trade Organization (WTO) was established in 1995 as the successor to GATT.',
        },
        hinglish: {
          intro: 'Sirf UN hi nahi, IMF, World Bank aur WTO jaise economic institutions bhi duniya ki rajneeti aur vyapar ko control karte hain.',
          points: [
            'IMF duniya ki financial system par nazar rakhta hai, par ismein G7 ke ameer deshon ka voting weight bahut zyada hai.',
            'World Bank (1944) gareeb aur vikas-sheel deshon ko education, health aur roads ke liye loan deta hai.',
            'WTO (1995, GATT ke baad) international trade ke rules banata hai, aur Amnesty International human rights par reports nikalti hai.',
          ],
          examTip: 'GATT -> WTO transition year: 1995.',
        },
      },
    ],
  }),

  buildSubjectChapter({
    id: 'pol-05-security',
    subject: 'political-science',
    themeNumber: 5,
    part: 'world-politics',
    partLabel: 'Book I · World Politics',
    eraLabel: '1968 – Present',
    yearSortKey: 1999,
    chapterCode: 'Pol Ch 05',
    title: 'Security in the Contemporary World',
    shortTitle: 'Contemporary Security',
    overview: 'Traditional military security vs non-traditional threats (terrorism, climate, epidemics), disarmament treaties, and India’s 4-pillar strategy.',
    dioramaKind: 'globe-council',
    accentHex: '#06b6d4',
    timelineEvents: [
      { date: '1968 / 1972 / 1992', title: 'NPT, BWC & CWC Disarmament Treaties', detail: 'Non-Proliferation (1968), Biological (1972), and Chemical Weapons (1992) conventions.' },
      { date: '1994', title: 'UNDP Human Development Report', detail: 'Coins broad "Human Security" framework ("Freedom from Want & Freedom from Fear").' },
      { date: '1998', title: 'India Conducts Pokhran-II Nuclear Tests', detail: 'India asserts credible minimum deterrence & No First Use doctrine.' },
    ],
    hinglish: {
      tagline: '1968–Present · Traditional (Military) vs Non-Traditional (Human) Security & India ki 4 Strategies',
      storyExplainer:
        'Security ka matlab sirf border par sena rakhna nahi hai (Traditional Security). Aaj terrorism, global warming, garibi aur mahamari jaise khatre poori manavta par hain (Non-Traditional / Human Security), jisse ladne ke liye global cooperation zaroori hai.',
      timelineNarration:
        '1968 mein NPT aur 1972 mein BWC sign hui, 1994 mein UNDP ne Human Security concept diya, aur 1998 mein Bharat ne Pokhran-II nuclear tests kiye.',
    },
    topics: [
      {
        id: 'traditional-vs-nontraditional',
        title: 'Traditional vs Non-Traditional Security',
        subtitle: 'Deterrence · Confidence Building · Human Security',
        marksTag: '5 Marks Favourite',
        intro: 'Traditional security protects state sovereignty from military attack, whereas non-traditional security protects people from hunger, disease, and climate.',
        threeMarkPoints: [
          [seg('Traditional External', true), seg(' relies on '), seg('deterrence, defence, Balance of Power, and alliance building', true), seg('.')],
          [seg('Cooperative Security', true), seg(' uses '), seg('Arms Control', true), seg(' (ABM, START), '), seg('Disarmament', true), seg(' (BWC 1972, CWC 1992), and '), seg('CBMs', true), seg('.')],
          [seg('Non-Traditional ("Human Security")', true), seg(' covers terrorism, human rights, global poverty, migration, and epidemics.')],
        ],
        fiveMarkPoints: [
          [seg('India rejected '), seg('NPT (1968)', true), seg(' as discriminatory because it let P5 keep nukes while barring others.')],
        ],
        mnemonicTitle: 'D-B-A-C',
        mnemonic: 'Traditional = Deterrence · Balance of Power · Alliances · Confidence Building (CBMs)',
        mcq: {
          question: 'Which treaty of 1972 banned the production and possession of biological weapons?',
          options: ['NPT', 'BWC (Biological Weapons Convention)', 'START-I', 'CTBT'],
          correctIndex: 1,
          explanation: 'The 1972 Biological Weapons Convention (BWC) banned biological weapons across 155+ countries.',
        },
        hinglish: {
          intro: 'Traditional Security ka focus desh ki border aur sena par hota hai, jabki Non-Traditional Security aam insaan ki jaan aur bhookh-beemari se suraksha dekhti hai.',
          points: [
            'Traditional tools: Deterrence (yuddh rokna), Balance of Power, Alliances aur Confidence Building Measures (CBMs).',
            'Disarmament treaties: BWC (1972 Biological) aur CWC (1992 Chemical) — India ne NPT (1968) ko bhedbhav-purn keh kar sign nahi kiya.',
            'Non-Traditional threats: Terrorism, climate change, refugees aur epidemics jinhe akele ek desh nahi rok sakta.',
          ],
          examTip: 'BWC = 1972, CWC = 1992, NPT = 1968 yaad rakho.',
        },
      },
      {
        id: 'india-security-strategy',
        title: 'India’s Four-Pronged Security Strategy',
        subtitle: 'Military · International Norms · Internal Unity · Economy',
        marksTag: '5 Marks',
        intro: 'India balances military preparedness (including nuclear deterrence) with strengthening global norms, democratic unity, and poverty reduction.',
        threeMarkPoints: [
          [seg('1. Strengthening Military Capabilities', true), seg(': facing neighbours led to '), seg('1974 & 1998 nuclear tests', true), seg('.')],
          [seg('2. Strengthening International Norms', true), seg(': supporting '), seg('NAM, UN Peacekeeping & Kyoto Protocol', true), seg('.')],
          [seg('3. Internal Security & Democratic Unity', true), seg(' + '), seg('4. Economic Growth', true), seg(' to lift citizens out of poverty.')],
        ],
        fiveMarkPoints: [
          [seg('India’s '), seg('No First Use', true), seg(' nuclear doctrine underscores defensive deterrence rather than aggression.')],
        ],
        mnemonicTitle: 'M-I-I-E',
        mnemonic: 'India Security: Military · International Norms · Internal Unity · Economic Development',
        mcq: {
          question: 'Which nuclear policy principle does India formally follow since its 1998 tests?',
          options: ['First Strike Pre-emption', 'No First Use (Credible Minimum Deterrence)', 'Complete Unilateral Disarmament', 'NATO Nuclear Sharing'],
          correctIndex: 1,
          explanation: 'India maintains a policy of Credible Minimum Deterrence and No First Use.',
        },
        hinglish: {
          intro: 'Bharat ne apni suraksha ke liye sirf hathiyar hi nahi, balki diplomacy, democracy aur arthik vikas ko bhi barabar importance di hai.',
          points: [
            '1. Military Power: 1974 aur 1998 nuclear tests aur No First Use doctrine.',
            '2. Global Institutions: NAM, UN Peacekeeping aur Kyoto Protocol jaise rules ko support.',
            '3. Internal Security: Nagaland, Mizoram, Kashmir aur Punjab mein democratic dialogue se shaanti.',
            '4. Economic Development: Garibi aur inequality kam karke desh ko andar se mazboot karna.',
          ],
          examTip: '4 Pillars trick: MIIE (Military, International, Internal, Economy).',
        },
      },
    ],
  }),

  buildSubjectChapter({
    id: 'pol-06-environment',
    subject: 'political-science',
    themeNumber: 6,
    part: 'world-politics',
    partLabel: 'Book I · World Politics',
    eraLabel: '1972 – Present',
    yearSortKey: 2002,
    chapterCode: 'Pol Ch 06',
    title: 'Environment & Natural Resources',
    shortTitle: 'Environment & Resources',
    overview: 'Rio Earth Summit (1992), Global Commons, Common but Differentiated Responsibilities (CBDR), and Indigenous rights.',
    dioramaKind: 'earth-canopy',
    accentHex: '#06b6d4',
    timelineEvents: [
      { date: '1972', title: 'Club of Rome "Limits to Growth"', detail: 'Highlights rapid depletion of global resources under unchecked industrial growth.' },
      { date: 'June 1992', title: 'Rio Earth Summit (Agenda 21)', detail: '170 states adopt Sustainable Development and recognise North-South CBDR divide.' },
      { date: '1997 / 2002', title: 'Kyoto Protocol & India Ratification', detail: 'Sets binding emission targets for industrialised countries; India ratifies in 2002.' },
    ],
    hinglish: {
      tagline: '1972–Present · Rio Summit (1992), Global Commons, CBDR, Kyoto Protocol aur Sacred Groves',
      storyExplainer:
        'Paryavaran bachane par ameer "Global North" aur garib "Global South" deshon mein bada matbhed hai. Rio Summit (1992) mein tay hua ki kyunki ameer deshon ne zyada pollution failaya hai, unki zimmedari bhi zyada hogi (CBDR).',
      timelineNarration:
        '1972 mein Limits to Growth report aayi, June 1992 mein Rio Earth Summit hua, 1997 mein Kyoto Protocol bana, aur 2002 mein Bharat ne ise ratify kiya.',
    },
    topics: [
      {
        id: 'rio-cbdr-kyoto',
        title: 'Rio Summit (1992), CBDR & Kyoto Protocol',
        subtitle: 'Global North vs South · Agenda 21 · India’s Stance',
        marksTag: '5 Marks Favourite',
        intro: 'Common but Differentiated Responsibilities (CBDR) acknowledges that industrialised nations bear historical responsibility for emissions.',
        threeMarkPoints: [
          [seg('Rio Earth Summit (1992)', true), seg(' produced '), seg('Agenda 21', true), seg(' and exposed North (ozone/warming focus) vs South (development/poverty) divide.')],
          [seg('CBDR (Common but Differentiated Responsibilities)', true), seg(': all states must protect Earth, but developed states owe larger cuts.')],
          [seg('Kyoto Protocol (1997)', true), seg(' exempted developing nations like '), seg('India and China', true), seg(' from binding cuts; India ratified in '), seg('2002', true), seg('.')],
        ],
        fiveMarkPoints: [
          [seg('India’s initiatives: '), seg('Auto Fuel Policy', true), seg(', '), seg('Energy Conservation Act (2001)', true), seg(', and National Mission on Biodiesel.')],
        ],
        mnemonicTitle: 'RIO-92-CBDR',
        mnemonic: '1992 Rio (Agenda 21) -> CBDR (North caused more -> pays more) -> 1997 Kyoto -> 2002 India Ratifies',
        mcq: {
          question: 'What does the principle of CBDR agreed upon at the 1992 Rio Earth Summit stand for?',
          options: [
            'Carbon Banking & Direct Reduction',
            'Common but Differentiated Responsibilities',
            'Climate Board for Developing Regions',
            'Coastal Biodiversity Regulation',
          ],
          correctIndex: 1,
          explanation: 'CBDR stands for Common but Differentiated Responsibilities, enshrined in Principle 7 of the Rio Declaration.',
        },
        hinglish: {
          intro: 'Global South ka saaf kehna hai ki jab Global North ne 200 saal tak factories chala kar carbon badhaya, toh ab vikas-sheel deshon par barabar bojh nahi daala ja sakta.',
          points: [
            '1992 Rio Earth Summit mein Agenda 21 aur Sustainable Development par sahmati bani.',
            'CBDR (Common but Differentiated Responsibilities): Zimmedari sabki hai, par ameer deshon ko zyada emission kam karna hoga.',
            '1997 Kyoto Protocol mein India-China ko binding cuts se chhoot mili; Bharat ne 2002 mein isse ratify kiya.',
          ],
          examTip: 'CBDR ka full form aur "India ratified Kyoto in 2002" 100% yaad rakho.',
        },
      },
      {
        id: 'global-commons-sacred',
        title: 'Global Commons, Resource Geopolitics & Sacred Groves',
        subtitle: 'Antarctica · Outer Space · Indigenous Peoples',
        marksTag: '3 & 5 Marks',
        intro: 'Global commons lie outside sovereign jurisdiction (atmosphere, Antarctica, ocean floor, outer space), while local sacred groves preserve biodiversity.',
        threeMarkPoints: [
          [seg('Global Commons', true), seg(' are governed by treaties like '), seg('Antarctic Treaty (1959)', true), seg(' and '), seg('Montreal Protocol (1987)', true), seg('.')],
          [seg('Resource Geopolitics', true), seg(': oil and fresh water ("Water Wars") drive major strategic rivalries.')],
          [seg('Sacred Groves', true), seg(' ('), seg('Devarai / Orans', true), seg(') and '), seg('Indigenous Movements', true), seg(' (Narmada Bachao, Chipko) protect traditional habitats.')],
        ],
        fiveMarkPoints: [
          [seg('UN defines Indigenous peoples (approx. 30 crore worldwide) as descendants of original inhabitants preserving distinct cultures.')],
        ],
        mnemonicTitle: 'A-A-O-O',
        mnemonic: '4 Global Commons: Atmosphere · Antarctica · Ocean Floor · Outer Space',
        mcq: {
          question: 'Which 1987 international agreement successfully phased out ozone-depleting substances?',
          options: ['Kyoto Protocol', 'Montreal Protocol', 'Paris Accord', 'Club of Rome Pact'],
          correctIndex: 1,
          explanation: 'The 1987 Montreal Protocol protected the stratospheric ozone layer by phasing out CFCs.',
        },
        hinglish: {
          intro: 'Jo cheezein kisi ek desh ki nahi balki poori manavta ki hain unhe Global Commons kehte hain—jaise Atmosphere, Antarctica, Ocean floor aur Outer Space.',
          points: [
            '1959 Antarctic Treaty aur 1987 Montreal Protocol (Ozone layer bachane ke liye) global commons ke liye bane.',
            'Oil aur Water jaise resources ke liye deshon mein ladai hoti hai ("Water Wars").',
            'Bharat mein Sacred Groves (Devarai/Orans) aur Chipko/Narmada Bachao jaise andolanon ne jungle aur adivasiyon ke haq bachaye.',
          ],
          examTip: '4 Global Commons: AAOO (Atmosphere, Antarctica, Ocean floor, Outer space).',
        },
      },
    ],
  }),

  buildSubjectChapter({
    id: 'pol-07-globalisation',
    subject: 'political-science',
    themeNumber: 7,
    part: 'world-politics',
    partLabel: 'Book I · World Politics',
    eraLabel: '1991 – Present',
    yearSortKey: 2004,
    chapterCode: 'Pol Ch 07',
    title: 'Globalisation',
    shortTitle: 'Globalisation',
    overview: 'Four-dimensional flows, political/economic/cultural consequences of globalisation, India’s 1991 reforms, and World Social Forum.',
    dioramaKind: 'globe-council',
    accentHex: '#06b6d4',
    timelineEvents: [
      { date: '1991', title: 'India’s LPG Economic Reforms', detail: 'India reduces trade barriers and opens markets following balance-of-payments crisis.' },
      { date: '1999', title: 'WTO Seattle Protests', detail: 'Anti-globalisation activists protest unfair trade rules imposed on developing economies.' },
      { date: '2001 / 2004', title: 'World Social Forum (Porto Alegre & Mumbai)', detail: 'Global coalition unites against neo-liberal globalisation ("Another World is Possible").' },
    ],
    hinglish: {
      tagline: '1991–Present · 4 Flows of Globalisation, Cultural Homogenisation vs Heterogenisation aur WSF',
      storyExplainer:
        'Globalisation ka matlab sirf vyapar nahi, balki Ideas, Capital, Goods aur People ka poori duniya mein aana-jana hai. Iske political, economic aur cultural dono tarah ke asar hote hain—ek taraf McDonaldization (homogenisation) hai toh doosri taraf Khadi-Masala-Kurta fusion (heterogenisation).',
      timelineNarration:
        '1991 mein Bharat ne LPG reforms kiye, 1999 mein WTO Seattle protests hue, 2001 mein pehla World Social Forum Brazil mein aur 2004 mein Mumbai mein hua.',
    },
    topics: [
      {
        id: 'flows-consequences',
        title: 'Four Flows & Three Consequences',
        subtitle: 'Political · Economic · Cultural Homogenisation vs Heterogenisation',
        marksTag: '5 Marks Favourite',
        intro: 'Globalisation reshapes state capacity, creates economic winners/losers, and simultaneously standardises and diversifies culture.',
        threeMarkPoints: [
          [seg('4 Flows', true), seg(': Ideas, Capital, Commodities, and People across borders.')],
          [seg('Political', true), seg(': shifts from welfare state to minimalist state, yet modern tech also '), seg('enhances state surveillance/capacity', true), seg('.')],
          [seg('Cultural', true), seg(': '), seg('Homogenisation', true), seg(' ("McDonaldization") vs '), seg('Heterogenisation', true), seg(' (e.g., masala burger / kurta with blue jeans).')],
        ],
        fiveMarkPoints: [
          [seg('Economic critics warn of a '), seg('"re-colonisation of India"', true), seg(' without adequate '), seg('social safety nets', true), seg('.')],
        ],
        mnemonicTitle: 'I-C-C-P',
        mnemonic: '4 Flows: Ideas · Capital · Commodities · People | Culture = Homogenisation vs Heterogenisation',
        mcq: {
          question: 'Which term describes cultures becoming more distinct through creative mixing rather than uniform Westernisation?',
          options: ['Cultural Homogenisation', 'Cultural Heterogenisation', 'Cultural Protectionism', 'Neo-Liberalism'],
          correctIndex: 1,
          explanation: 'Cultural heterogenisation describes how external influences blend with local traditions to produce diverse cultural combinations.',
        },
        hinglish: {
          intro: 'Globalisation ka matlab 4 flows hain—Ideas, Capital, Commodities aur People—jinse rajneeti, economy aur sanskriti teeno badalte hain.',
          points: [
            'Political impact: Sarkarein welfare kam karke market par chhodti hain, par naye tech se state aur takatwar bhi hua hai.',
            'Economic impact: Trade aur jobs badhe hain, par social safety net ke bina gareebon par maar padti hai.',
            'Cultural impact: Ek taraf Westernisation (Homogenisation) badha, par doosri taraf Kurta + Jeans jaisa mix (Heterogenisation) bhi hua.',
          ],
          examTip: '4 Flows: ICCP (Ideas, Capital, Commodities, People).',
        },
      },
      {
        id: 'india-resistance-wsf',
        title: 'India’s Reforms & Resistance (WSF)',
        subtitle: '1991 Liberalisation · Left & Right Critique · World Social Forum',
        marksTag: '3 & 5 Marks',
        intro: 'India’s 1991 reforms dismantled the license raj, sparking both Left economic critiques and Right cultural resistance alongside the World Social Forum.',
        threeMarkPoints: [
          [seg('1991 Balance of Payments crisis', true), seg(' led India to adopt deregulation, lower tariffs, and FDI.')],
          [seg('Left Wing', true), seg(' fears corporate dominance harming farmers; '), seg('Right Wing', true), seg(' fears erosion of traditional values/swadeshi.')],
          [seg('World Social Forum (WSF)', true), seg(' began in '), seg('Porto Alegre (2001)', true), seg(' and met in '), seg('Mumbai (2004)', true), seg('.')],
        ],
        fiveMarkPoints: [
          [seg('Indian Social Forum', true), seg(' and farmers’ groups protest patenting of neem/turmeric by MNCs.')],
        ],
        mnemonicTitle: 'WSF-01-04',
        mnemonic: '1991 LPG Reforms · 1999 Seattle WTO · 2001 WSF Porto Alegre · 2004 WSF Mumbai',
        mcq: {
          question: 'Where was the fourth World Social Forum (WSF) held in 2004?',
          options: ['New Delhi', 'Mumbai', 'Geneva', 'Nairobi'],
          correctIndex: 1,
          explanation: 'The 4th World Social Forum was hosted in Mumbai in January 2004.',
        },
        hinglish: {
          intro: 'Globalisation ka virodh duniya bhar mein alag-alag vichardharaon ne kiya hai—Bharat mein Left aur Right dono ne ispar sawal uthaye.',
          points: [
            '1991 ke financial crisis ke baad Bharat ne trade aur foreign investment ke darwaze khole.',
            'Leftists ko dar tha ki MNCs garib kisanon ko barbaad karengi; Rightists ne Western TV aur culture par chinta jatayi.',
            'World Social Forum (2001 Porto Alegre, 2004 Mumbai) neo-liberal globalisation ke khilaf ek bada global manch bana.',
          ],
          examTip: 'WSF: 1st = Porto Alegre (2001), 4th = Mumbai (2004).',
        },
      },
    ],
  }),

  // BOOK 2: POLITICS IN INDIA SINCE INDEPENDENCE (8 Chapters)
  buildSubjectChapter({
    id: 'pol-08-nation',
    subject: 'political-science',
    themeNumber: 8,
    part: 'india-politics',
    partLabel: 'Book II · Indian Politics',
    eraLabel: '1947 – 1956 CE',
    yearSortKey: 1947,
    chapterCode: 'Pol Ch 08',
    title: 'Challenges of Nation-Building',
    shortTitle: 'Nation-Building',
    overview: 'Nehru’s Tryst with Destiny, Three Challenges, Partition trauma, Sardar Patel’s integration of 565 princely states, and SRC 1956.',
    dioramaKind: 'parliament-pillars',
    accentHex: '#38bdf8',
    timelineEvents: [
      { date: '14–15 Aug 1947', title: 'Independence & "Tryst with Destiny"', detail: 'Nehru addresses Constituent Assembly; Partition displaces ~80 lakh people.' },
      { date: '1947–1948', title: 'Integration of 565 Princely States', detail: 'Sardar Patel persuades rulers to sign Instrument of Accession (Junagadh, Hyderabad, Manipur).' },
      { date: '1953 / 1956', title: 'Andhra Creation & States Reorganisation Act', detail: 'Potti Sriramulu’s fast leads to Andhra; SRC (Fazl Ali) reorganises 14 states + 6 UTs.' },
    ],
    hinglish: {
      tagline: '1947–1956 · Azaadi ki 3 Chunautiyan, Partition, Sardar Patel aur 565 Riyasatein, Bhashai Rajya',
      storyExplainer:
        '15 August 1947 ko Bharat azaad toh hua par saath mein Batwara (Partition) aur 565 Princely States ko jodne ki mushkil aayi. Sardar Patel ne sujh-bujh se Hyderabad-Junagadh-Manipur ko Bharat mein milaya aur 1956 mein linguistic states bane.',
      timelineNarration:
        '1947 mein Partition ke saath azaadi mili, 1947–48 mein Sardar Patel ne 565 riyasatein jodi, 1953 mein pehla bhashai rajya Andhra bana, aur 1956 mein States Reorganisation Act paas hua.',
    },
    topics: [
      {
        id: 'three-challenges-partition',
        title: 'Three Challenges & Partition Displacement',
        subtitle: 'Unity · Democracy · Development · Two-Nation Theory',
        marksTag: '5 Marks',
        intro: 'Independent India faced three urgent challenges simultaneously while surviving the traumatic displacement of 80 lakh people during Partition.',
        threeMarkPoints: [
          [seg('Three Challenges', true), seg(': (1) Shaping a united yet diverse nation, (2) Establishing '), seg('Democracy', true), seg(', (3) Inclusive economic development.')],
          [seg('Two-Nation Theory', true), seg(' by Muslim League created Pakistan from Muslim-majority areas—leaving '), seg('Punjab & Bengal bifurcated', true), seg('.')],
          [seg('Khan Abdul Ghaffar Khan ("Frontier Gandhi")', true), seg(' opposed Partition; ~5–10 lakh died and 80 lakh migrated.')],
        ],
        fiveMarkPoints: [
          [seg('Partition divided not just territories, but also government assets—even chairs, typewriters, and police instruments.')],
        ],
        mnemonicTitle: 'U-D-D-47',
        mnemonic: '3 Challenges: Unity · Democracy · Development | Frontier Gandhi = Khan Abdul Ghaffar Khan',
        mcq: {
          question: 'Who was popularly known as "Frontier Gandhi" for opposing the Two-Nation Theory in NWFP?',
          options: ['Maulana Abul Kalam Azad', 'Khan Abdul Ghaffar Khan', 'Muhammad Ali Jinnah', 'Zakir Husain'],
          correctIndex: 1,
          explanation: 'Khan Abdul Ghaffar Khan, leader of the Khudai Khidmatgars in NWFP, staunchly opposed Partition.',
        },
        hinglish: {
          intro: 'Azaad Bharat ke saamne pehle hi din 3 badi chunautiyan thi—desh ko ek rakhna, democracy chalana aur sabka vikas karna.',
          points: [
            'Two-Nation Theory ki wajah se Punjab aur Bengal ke 2 tukde hue aur lagbhag 80 lakh log ghar chhodne ko majboor hue.',
            'NWFP ke neta Khan Abdul Ghaffar Khan ("Frontier Gandhi") ne Partition ka sabse zyada virodh kiya tha.',
            'Sirf zameen hi nahi, sarkari table-kursi aur railway tak ka batwara karna pada.',
          ],
          examTip: '3 Challenges yaad rakho: Unity, Democracy, Inclusive Development.',
        },
      },
      {
        id: 'patel-states-reorganisation',
        title: 'Sardar Patel & States Reorganisation (1956)',
        subtitle: 'Instrument of Accession · Hyderabad · Potti Sriramulu',
        marksTag: '5 Marks Favourite',
        intro: 'Sardar Vallabhbhai Patel integrated 565 princely states, while linguistic movements forced the creation of Andhra and the 1956 States Reorganisation Act.',
        threeMarkPoints: [
          [seg('Sardar Patel', true), seg(' negotiated '), seg('Instrument of Accession', true), seg('; '), seg('Operation Polo (Sept 1948)', true), seg(' ended Nizam/Razakar rule in Hyderabad.')],
          [seg('Manipur (Bodhachandra Singh)', true), seg(' was first Indian territory to hold elections on '), seg('universal adult franchise (June 1948)', true), seg('.')],
          [seg('Potti Sriramulu', true), seg(' fasted 56 days for Andhra (1952); '), seg('SRC (1953) & Act (1956)', true), seg(' formed '), seg('14 States & 6 UTs', true), seg('.')],
        ],
        fiveMarkPoints: [
          [seg('Linguistic reorganisation strengthened rather than weakened Indian unity by accommodating regional identities.')],
        ],
        mnemonicTitle: '14-6-56',
        mnemonic: 'Patel -> Operation Polo (Hyderabad) · Manipur (1948 Adult Franchise) · Sriramulu (Andhra) -> 1956 (14 States, 6 UTs)',
        mcq: {
          question: 'Which princely state was the first part of India to hold an election based on universal adult franchise in June 1948?',
          options: ['Hyderabad', 'Junagadh', 'Manipur', 'Travancore'],
          correctIndex: 2,
          explanation: 'Maharaja Bodhachandra Singh of Manipur held elections in June 1948 under universal adult franchise.',
        },
        hinglish: {
          intro: 'Sardar Patel ki diplomacy se 565 riyasatein Bharat mein aayin, aur baad mein bhasha ke aadhar par rajyon ka punargathan hua.',
          points: [
            'Hyderabad mein Nizam ke Razakaron ke atyachar rokne ke liye September 1948 mein Indian Army ne Operation Polo chalaya.',
            'June 1948 mein Manipur Bharat ka pehla hissa bana jahan Universal Adult Franchise se election hue.',
            'Potti Sriramulu ke 56-din ke anshan ke baad 1953 mein Andhra bana aur 1956 SRC Act ne 14 States + 6 UTs banaye.',
          ],
          examTip: 'Operation Polo = Hyderabad (1948); SRC 1956 = 14 States + 6 UTs.',
        },
      },
    ],
  }),

  buildSubjectChapter({
    id: 'pol-09-one-party',
    subject: 'political-science',
    themeNumber: 9,
    part: 'india-politics',
    partLabel: 'Book II · Indian Politics',
    eraLabel: '1952 – 1962 CE',
    yearSortKey: 1952,
    chapterCode: 'Pol Ch 09',
    title: 'Era of One-Party Dominance',
    shortTitle: 'One-Party Dominance',
    overview: 'India’s first 3 General Elections (Sukumar Sen), "Congress System" coalition umbrella, and early opposition (CPI, Jana Sangh, Swatantra).',
    dioramaKind: 'parliament-pillars',
    accentHex: '#38bdf8',
    timelineEvents: [
      { date: 'Jan 1950 / Oct 1951', title: 'Election Commission & First General Election', detail: 'Sukumar Sen oversees massive 17-crore voter exercise (1951–52); Congress wins 364/489 seats.' },
      { date: '1957', title: 'Second Election & First Communist Govt in Kerala', detail: 'CPI led by E.M.S. Namboodiripad forms world’s first democratically elected Communist government.' },
      { date: '1959', title: 'Swatantra Party Founded', detail: 'C. Rajagopalachari launches market-oriented opposition party.' },
    ],
    hinglish: {
      tagline: '1952–1962 · Sukumar Sen ke pehle elections, Congress Rainbow Coalition, aur Kerala mein CPI ki jeet',
      storyExplainer:
        'Azaadi ke baad 1952, 1957 aur 1962 ke teeno chunavon mein Congress jeeti—par yeh ek-party tanashahi nahi thi, balki free & fair elections mein jeet thi. Rajni Kothari ne isse "Congress System" kaha jisme andar hi alag-alag vichar aur factions maujood the.',
      timelineNarration:
        '1951–52 mein Sukumar Sen ne pehla election karaya, 1957 mein Kerala mein duniya ki pehli elected Communist sarkar bani, aur 1959 mein C. Rajagopalachari ne Swatantra Party banayi.',
    },
    topics: [
      {
        id: 'first-elections-congress-system',
        title: 'First Three Elections & Congress System',
        subtitle: 'Sukumar Sen · 364/489 Seats · Umbrella Coalition',
        marksTag: '5 Marks Favourite',
        intro: 'Unlike one-party states like China or Cuba, Congress dominance in India emerged under open multi-party democratic competition.',
        threeMarkPoints: [
          [seg('Sukumar Sen', true), seg(' (first Chief Election Commissioner) conducted the 1951–52 election across '), seg('17 crore voters', true), seg(' (~85% illiterate).')],
          [seg('Congress won 364 (1952), 371 (1957), and 361 (1962) seats—with ~45% vote share amplified by '), seg('First-Past-the-Post', true), seg(' system.')],
          [seg('Rajni Kothari’s "Congress System"', true), seg(': Congress acted as a social & ideological '), seg('rainbow coalition', true), seg(' absorbing both Left and Right factions.')],
        ],
        fiveMarkPoints: [
          [seg('Internal '), seg('factions', true), seg(' acted like built-in opposition balancing power before splits occurred in the late 1960s.')],
        ],
        mnemonicTitle: '364-371-361',
        mnemonic: 'Sukumar Sen (1952: 364, 1957: 371, 1962: 361) · Rainbow Coalition · First-Past-the-Post',
        mcq: {
          question: 'Who was the first Chief Election Commissioner of independent India?',
          options: ['B.R. Ambedkar', 'Sukumar Sen', 'T.N. Seshan', 'K.M. Munshi'],
          correctIndex: 1,
          explanation: 'Sukumar Sen served as India’s first Chief Election Commissioner from 1950 to 1958.',
        },
        hinglish: {
          intro: '1952 ke pehle chunav ko duniya ke kai akhbaron ne "sabse bada jua" kaha tha, par Sukumar Sen ne isse safal bana kar itihas rach diya.',
          points: [
            '17 crore voters (jinmein 85% padh-likh nahi sakte the) ke liye alag-alag ballot boxes use kiye gaye.',
            'Congress ko sirf ~45% votes mile par First-Past-the-Post system ki wajah se 364, 371 aur 361 seats milin.',
            'Congress ke andar hi rich-poor aur left-right sab factions the, isliye isse "Rainbow Coalition" kaha gaya.',
          ],
          examTip: 'Seat tally 364 -> 371 -> 361 aur First CEC = Sukumar Sen yaad rakho.',
        },
      },
      {
        id: 'early-opposition-parties',
        title: 'Emergence of Opposition: CPI, Jana Sangh & Swatantra',
        subtitle: 'Kerala 1957 · Shyama Prasad Mukherjee · C. Rajagopalachari',
        marksTag: '3 & 5 Marks',
        intro: 'Vibrant early opposition parties kept democratic debate alive and laid the ideological foundations of modern Indian politics.',
        threeMarkPoints: [
          [seg('CPI (1957 Kerala)', true), seg(': '), seg('E.M.S. Namboodiripad', true), seg(' led the world’s first democratically elected Communist govt (dismissed via Article 356 in 1959).')],
          [seg('Bharatiya Jana Sangh (1951)', true), seg(' led by '), seg('Shyama Prasad Mukherjee', true), seg(' stood for "One Country, One Culture, One Nation" and Hindi.')],
          [seg('Swatantra Party (1959)', true), seg(' led by '), seg('C. Rajagopalachari', true), seg(' opposed licence raj, state planning, and non-alignment with USSR.')],
        ],
        fiveMarkPoints: [
          [seg('Socialist Party', true), seg(' (Jayaprakash Narayan, Acharya Narendra Dev, Ram Manohar Lohia) championed democratic socialism.')],
        ],
        mnemonicTitle: 'C-J-S-S',
        mnemonic: '1957 CPI (Kerala EMS) · 1951 Jana Sangh (Mukherjee) · 1959 Swatantra (Rajaji) · Socialists (JP/Lohia)',
        mcq: {
          question: 'Who founded the Bharatiya Jana Sangh in 1951?',
          options: ['Deendayal Upadhyaya', 'Shyama Prasad Mukherjee', 'Atal Bihari Vajpayee', 'C. Rajagopalachari'],
          correctIndex: 1,
          explanation: 'Shyama Prasad Mukherjee was the founder-president of the Bharatiya Jana Sangh in 1951.',
        },
        hinglish: {
          intro: 'Seats kam hone ke baad bhi Socialist Party, CPI, Jana Sangh aur Swatantra Party ne Congress sarkar par democratic check rakha.',
          points: [
            '1957 mein Kerala mein E.M.S. Namboodiripad ke netritva mein duniya ki pehli elected Communist sarkar bani.',
            '1951 mein Shyama Prasad Mukherjee ne Bharatiya Jana Sangh banayi ("Ek Desh, Ek Sanskriti, Ek Rashtra").',
            '1959 mein C. Rajagopalachari ne free-market wali Swatantra Party shuru ki.',
          ],
          examTip: 'Kerala 1957 = E.M.S. Namboodiripad (CPI); Swatantra 1959 = C. Rajagopalachari.',
        },
      },
    ],
  }),

  buildSubjectChapter({
    id: 'pol-10-planning',
    subject: 'political-science',
    themeNumber: 10,
    part: 'india-politics',
    partLabel: 'Book II · Indian Politics',
    eraLabel: '1950 – 1970 CE',
    yearSortKey: 1956,
    chapterCode: 'Pol Ch 10',
    title: 'Politics of Planned Development',
    shortTitle: 'Planned Development',
    overview: 'Bombay Plan (1944), Planning Commission (1950), First vs Second Five-Year Plans (Mahalanobis), Green & White Revolutions.',
    dioramaKind: 'industrial-hub',
    accentHex: '#38bdf8',
    timelineEvents: [
      { date: '1944 / 1950', title: 'Bombay Plan & Planning Commission', detail: 'Industrialists endorse state-led planning (1944); Planning Commission formed (1950, later NITI Aayog 2015).' },
      { date: '1951 / 1956', title: 'First (Agriculture) & Second (Heavy Industry) Plans', detail: 'K.N. Raj drafts 1st Plan ("hasten slowly"); P.C. Mahalanobis drives 2nd Plan rapid industrialisation.' },
      { date: '1965–70', title: 'Green Revolution & White Revolution (Amul)', detail: 'HYV wheat-rice self-sufficiency in Punjab-Haryana-West UP; Verghese Kurien leads Operation Flood.' },
    ],
    hinglish: {
      tagline: '1950–1970 · Planning Commission, 1st & 2nd Five-Year Plans (Mahalanobis), Green & White Revolution',
      storyExplainer:
        'Azaadi ke baad Bharat ne US ke pure capitalism aur USSR ke pure socialism ke beech "Mixed Economy" chuni. Pehla Five-Year Plan kheti par aur Doosra P.C. Mahalanobis ke model par heavy industry par tha, phir 1960s mein Green aur White Revolutions ne desh ko anaaj aur doodh mein aatmanirbhar banaya.',
      timelineNarration:
        '1950 mein Planning Commission bana, 1951 mein 1st Plan (Agriculture), 1956 mein 2nd Plan (Heavy Industry), aur 1960s ke daur mein Green aur White Revolutions aaye.',
    },
    topics: [
      {
        id: 'five-year-plans-mixed',
        title: 'First Two Five-Year Plans & Mixed Economy',
        subtitle: 'Bombay Plan · K.N. Raj · P.C. Mahalanobis',
        marksTag: '5 Marks',
        intro: 'India balanced private enterprise and public-sector heavy industry through five-year planning modelled partly on Soviet experience.',
        threeMarkPoints: [
          [seg('Bombay Plan (1944)', true), seg(': leading Indian industrialists jointly urged state investment in industry.')],
          [seg('First Plan (1951–56)', true), seg(' by economist '), seg('K.N. Raj', true), seg(' focused on '), seg('agriculture, dams (Bhakra Nangal), and land reforms', true), seg('.')],
          [seg('Second Plan (1956–61)', true), seg(' by '), seg('P.C. Mahalanobis', true), seg(' prioritised '), seg('heavy industries', true), seg(' (steel, railways, power) and import tariffs.')],
        ],
        fiveMarkPoints: [
          [seg('Critics like '), seg('J.C. Kumarappa', true), seg(' pushed rural Gandhian economy, while '), seg('Charan Singh', true), seg(' warned of "urban bias".')],
        ],
        mnemonicTitle: '1-RAJ-AG | 2-MAHA-IND',
        mnemonic: '1st Plan (1951) = K.N. Raj (Agriculture) | 2nd Plan (1956) = P.C. Mahalanobis (Heavy Industry)',
        mcq: {
          question: 'Who was the chief architect of India’s Second Five-Year Plan (1956–61) emphasising heavy industries?',
          options: ['K.N. Raj', 'P.C. Mahalanobis', 'J.C. Kumarappa', 'M.S. Swaminathan'],
          correctIndex: 1,
          explanation: 'Statistician P.C. Mahalanobis designed the Second Five-Year Plan stressing rapid heavy industrialisation.',
        },
        hinglish: {
          intro: '1951 mein K.N. Raj ne dheere-dheere kheti badhane par dhyan diya, par 1956 mein P.C. Mahalanobis ne tez heavy industrialisation ka raasta chuna.',
          points: [
            '1944 ke Bombay Plan mein bade udyogpatiyon ne khud sarkari planning ki maang ki thi.',
            'First Plan (1951–56): Agriculture, Bhakra Nangal dam aur irrigation par focus.',
            'Second Plan (1956–61): P.C. Mahalanobis ke model par steel plants, electricity aur import tariffs.',
          ],
          examTip: '1st = K.N. Raj (Agri) | 2nd = Mahalanobis (Industry).',
        },
      },
      {
        id: 'green-white-revolutions',
        title: 'Green Revolution & White Revolution',
        subtitle: 'HYV Seeds · Regional Inequality · Verghese Kurien',
        marksTag: '5 Marks',
        intro: 'Mid-1960s food crises forced adoption of Green Revolution HYV seeds, while Gujarat’s Amul cooperative sparked Operation Flood.',
        threeMarkPoints: [
          [seg('Green Revolution', true), seg(' introduced '), seg('HYV seeds, fertilisers, pesticides & subsidised irrigation', true), seg(' mainly in '), seg('Punjab, Haryana & Western UP', true), seg('.')],
          [seg('Positive', true), seg(': boosted wheat output & built food self-sufficiency; '), seg('Negative', true), seg(': favoured rich farmers & widened regional disparities.')],
          [seg('White Revolution (1970 Operation Flood)', true), seg(' led by '), seg('Verghese Kurien ("Milkman of India")', true), seg(' empowered rural dairy cooperatives (Amul).')],
        ],
        fiveMarkPoints: [
          [seg('Bihar famine (1965–67) & "ship-to-mouth" US PL-480 dependence pushed India toward rapid food security.')],
        ],
        mnemonicTitle: 'PHW-KUR',
        mnemonic: 'Green = Punjab-Haryana-West UP (HYV Wheat) | White = Operation Flood (Verghese Kurien, Amul)',
        mcq: {
          question: 'Who is celebrated as the "Milkman of India" for leading Operation Flood and the Amul cooperative model?',
          options: ['M.S. Swaminathan', 'Verghese Kurien', 'Chaudhary Charan Singh', 'K.N. Raj'],
          correctIndex: 1,
          explanation: 'Dr. Verghese Kurien spearheaded Operation Flood (White Revolution) through the Amul dairy cooperative in Anand, Gujarat.',
        },
        hinglish: {
          intro: '1965–67 ke sookhe ke baad Bharat ko US se gehu mangwana padta tha—jisse nikalne ke liye Green aur White Revolutions laayi gayi.',
          points: [
            'Green Revolution mein HYV seeds, khaad aur sinchai se Punjab-Haryana-West UP mein gehu ki paidawar record badhi.',
            'Isse desh anaaj mein self-sufficient bana, par ameer kisan aur states zyada aage badh gaye.',
            '1970 mein Verghese Kurien ne Operation Flood (White Revolution) se Amul cooperative banakar gaon-gaon doodh kranti laayi.',
          ],
          examTip: 'Operation Flood (1970) = Verghese Kurien (Amul, Anand).',
        },
      },
    ],
  }),

  buildSubjectChapter({
    id: 'pol-11-external',
    subject: 'political-science',
    themeNumber: 11,
    part: 'india-politics',
    partLabel: 'Book II · Indian Politics',
    eraLabel: '1947 – 1999 CE',
    yearSortKey: 1962,
    chapterCode: 'Pol Ch 11',
    title: 'India’s External Relations',
    shortTitle: 'External Relations',
    overview: 'Nehru’s Non-Alignment (NAM), Panchsheel (1954), 1962 China War, 1965 & 1971 Pakistan Wars, and India’s Nuclear Policy.',
    dioramaKind: 'globe-council',
    accentHex: '#38bdf8',
    timelineEvents: [
      { date: '29 April 1954', title: 'Panchsheel Agreement with China', detail: 'Nehru and Zhou Enlai sign Five Principles of Peaceful Coexistence.' },
      { date: 'Oct 1962', title: 'Sino-Indian Border War', detail: 'China invades Aksai Chin & NEFA; triggers V.K. Krishna Menon’s resignation.' },
      { date: '1965 / Dec 1971', title: 'Indo-Pak Wars & Liberation of Bangladesh', detail: 'Tashkent (1966) and Shimla Agreement (1972) after India’s decisive 1971 victory.' },
    ],
    hinglish: {
      tagline: '1947–1999 · Non-Alignment (NAM), Panchsheel (1954), 1962 China War, 1971 Bangladesh & Nuclear Policy',
      storyExplainer:
        'Cold War ke daur mein Nehru ne kisi military camp mein jaane ki jagah Non-Aligned Movement (NAM) chuna. Par 1962 mein China ke saath yuddh, 1965 aur 1971 mein Pakistan ke saath yuddh (Bangladesh ka janam) aur 1974-1998 ke nuclear tests ne Bharat ki videsh neeti ko paripakva banaya.',
      timelineNarration:
        '1954 mein Panchsheel sign hua, 1961 mein Belgrade NAM Summit, 1962 mein China war, 1971 mein Bangladesh liberation aur 1974-1998 mein nuclear tests hue.',
    },
    topics: [
      {
        id: 'nam-panchsheel-1962',
        title: 'Non-Alignment, Panchsheel & 1962 China War',
        subtitle: 'Bandung (1955) · Belgrade (1961) · Aksai Chin & Tibet',
        marksTag: '5 Marks Favourite',
        intro: 'India stayed independent of US and USSR military blocs via NAM, though Tibet asylum (1959) and Aksai Chin disputes sparked the 1962 war.',
        threeMarkPoints: [
          [seg('Nehru’s three objectives', true), seg(': preserve hard-earned sovereignty, protect territorial integrity, promote rapid economic development.')],
          [seg('Panchsheel (1954)', true), seg(' & '), seg('Bandung (1955)', true), seg(' led to '), seg('First NAM Summit at Belgrade (1961)', true), seg('.')],
          [seg('1962 War', true), seg(': sparked over '), seg('Dalai Lama’s 1959 asylum', true), seg(' & '), seg('Aksai Chin / McMahon Line', true), seg('; CPI split in 1964 (CPI vs CPI-M).')],
        ],
        fiveMarkPoints: [
          [seg('1962 setback spurred India’s '), seg('Department of Defence Production (1962)', true), seg(' and rapid military modernisation.')],
        ],
        mnemonicTitle: '54-55-61-62',
        mnemonic: '1954 Panchsheel · 1955 Bandung · 1959 Dalai Lama · 1961 Belgrade NAM · 1962 War -> 1964 CPI Split',
        mcq: {
          question: 'Where was the first summit of the Non-Aligned Movement (NAM) held in September 1961?',
          options: ['Bandung', 'New Delhi', 'Belgrade', 'Cairo'],
          correctIndex: 2,
          explanation: 'The first NAM summit took place in Belgrade (Yugoslavia) in 1961, co-founded by Nehru, Tito, Nasser, Sukarno, and Nkrumah.',
        },
        hinglish: {
          intro: 'Nehru ne kisi military bloc (NATO/Warsaw) se door reh kar NAM apnaya, par Tibet aur border vivad ke chalte 1962 mein China ne hamla kar diya.',
          points: [
            '29 April 1954 ko Nehru aur Zhou Enlai ne Panchsheel (5 principles) sign kiya, aur 1961 mein Belgrade mein pehla NAM Summit hua.',
            '1959 mein Dalai Lama ko Bharat mein sharan milne aur Aksai Chin sadak ke mudde par rishte bigde.',
            'October 1962 ke yuddh ke baad Defence Minister V.K. Krishna Menon ne isteefa diya aur 1964 mein CPI do hisson (CPI & CPI-M) mein bat gayi.',
          ],
          examTip: '1954 Panchsheel -> 1961 Belgrade -> 1962 War -> 1964 CPI Split.',
        },
      },
      {
        id: 'pakistan-wars-nuclear',
        title: '1965 & 1971 Wars and India’s Nuclear Policy',
        subtitle: 'Tashkent · Shimla (1972) · Pokhran 1974 & 1998',
        marksTag: '5 Marks',
        intro: 'India defeated Pakistan in 1971 alongside its 20-year Soviet Treaty, while maintaining a defensive "No First Use" nuclear doctrine.',
        threeMarkPoints: [
          [seg('1965 War', true), seg(' ended with '), seg('Tashkent Agreement (Jan 1966)', true), seg(' signed by Lal Bahadur Shastri & Ayub Khan.')],
          [seg('1971 Bangladesh War', true), seg(': India signed '), seg('20-year Treaty of Peace & Friendship with USSR (Aug 1971)', true), seg(', won decisively, and signed '), seg('Shimla Agreement (July 1972)', true), seg('.')],
          [seg('Nuclear Policy', true), seg(': Homi J. Bhabha pioneered program; '), seg('Pokhran-I (1974)', true), seg(' "peaceful explosion" & '), seg('Pokhran-II (1998)', true), seg(' tests with '), seg('No First Use', true), seg('.')],
        ],
        fiveMarkPoints: [
          [seg('India opposed '), seg('NPT (1968) and CTBT', true), seg(' as discriminatory because nuclear weapon states kept their arsenals.')],
        ],
        mnemonicTitle: 'TS-74-98',
        mnemonic: '1965 -> Tashkent (1966) | 1971 -> USSR Treaty + Shimla (1972) | Nuclear: 1974 & 1998 (NFU)',
        mcq: {
          question: 'Which agreement was signed between Indira Gandhi and Zulfikar Ali Bhutto on 3 July 1972?',
          options: ['Tashkent Agreement', 'Shimla Agreement', 'Lahore Declaration', 'Indus Waters Treaty'],
          correctIndex: 1,
          explanation: 'Indira Gandhi and Zulfikar Ali Bhutto signed the Shimla Agreement in July 1972 following the 1971 war.',
        },
        hinglish: {
          intro: '1965 mein Tashkent, 1971 mein Bangladesh ki azaadi + Shimla Agreement, aur 1974-1998 ke nuclear tests ne Bharat ko strategic power banaya.',
          points: [
            '1965 yuddh ke baad Shastriji ne Jan 1966 mein Tashkent Agreement sign kiya.',
            '1971 mein India ne USSR ke saath 20-saal ki Friendship Treaty ki aur 90,000 Pakistani soldiers ke surrender ke baad Bangladesh azaad hua.',
            'Homi Bhabha ke start kiye nuclear program se 1974 aur 1998 mein Pokhran tests hue; India "No First Use" follow karta hai.',
          ],
          examTip: 'Tashkent = Jan 1966 (Shastri) | Shimla = July 1972 (Indira Gandhi).',
        },
      },
    ],
  }),

  buildSubjectChapter({
    id: 'pol-12-congress-split',
    subject: 'political-science',
    themeNumber: 12,
    part: 'india-politics',
    partLabel: 'Book II · Indian Politics',
    eraLabel: '1964 – 1971 CE',
    yearSortKey: 1969,
    chapterCode: 'Pol Ch 12',
    title: 'Challenges to & Restoration of Congress System',
    shortTitle: 'Congress Split & 1971',
    overview: '1967 "Political Earthquake", SVD coalitions & Aya Ram Gaya Ram, 1969 Syndicate split, and Indira Gandhi’s 1971 "Garibi Hatao" sweep.',
    dioramaKind: 'parliament-pillars',
    accentHex: '#38bdf8',
    timelineEvents: [
      { date: '1964 / 1966', title: 'Nehru & Shastri Succession', detail: 'Lal Bahadur Shastri ("Jai Jawan Jai Kisan") leads 1964–66; Indira Gandhi becomes PM in 1966.' },
      { date: '1967', title: 'Fourth Election ("Political Earthquake")', detail: 'Congress loses 9 states; Lohia coins "Non-Congressism"; defections spark "Aya Ram, Gaya Ram".' },
      { date: '1969 / 1971', title: 'Congress Split & "Garibi Hatao" Victory', detail: 'V.V. Giri wins 1969 Presidential poll; Congress(R) wins 352 seats in 1971.' },
    ],
    hinglish: {
      tagline: '1964–1971 · 1967 Political Earthquake, Syndicate vs Indira, 1969 Split & 1971 Garibi Hatao',
      storyExplainer:
        'Nehru aur Shastriji ke nidhan ke baad 1967 ke election mein Congress 9 states haar gayi ("Political Earthquake"). Phir 1969 mein President election par Indira Gandhi aur purane "Syndicate" ke beech Congress toot gayi, aur 1971 mein "Garibi Hatao" ke naare se Indira ne 352 seats jeet kar system restore kiya.',
      timelineNarration:
        '1966 mein Indira PM bani, 1967 mein Congress 9 states haari, 1969 mein Congress(O) aur Congress(R) mein split hua, aur 1971 mein Indira Gandhi ne 352 seats jeetin.',
    },
    topics: [
      {
        id: '1967-earthquake-defection',
        title: '1967 Election Earthquake & Non-Congressism',
        subtitle: 'Lohia’s Non-Congressism · SVD Coalitions · Aya Ram Gaya Ram',
        marksTag: '5 Marks',
        intro: 'Economic distress and monsoon failures caused Congress to lose 9 states in 1967, ushering in coalition politics and rapid defections.',
        threeMarkPoints: [
          [seg('Ram Manohar Lohia', true), seg(' coined '), seg('"Non-Congressism"', true), seg(' uniting diverse opposition parties against Congress rule.')],
          [seg('Congress narrowly held Lok Sabha (283 seats) but lost '), seg('9 states', true), seg('; DMK won a clear majority in '), seg('Madras (Tamil Nadu)', true), seg('.')],
          [seg('"Aya Ram, Gaya Ram"', true), seg(' (Haryana MLA Gaya Lal switching parties thrice in a fortnight) highlighted rampant defections.')],
        ],
        fiveMarkPoints: [
          [seg('Samyukt Vidhayak Dal (SVD)', true), seg(' non-Congress coalitions governed states despite deep ideological contradictions.')],
        ],
        mnemonicTitle: '67-NON-SVD',
        mnemonic: '1967: Lohia Non-Congressism · Lost 9 States · DMK in Madras · Aya Ram Gaya Ram (Gaya Lal)',
        mcq: {
          question: 'Which socialist leader formulated the strategy of "Non-Congressism" prior to the 1967 elections?',
          options: ['Jayaprakash Narayan', 'Ram Manohar Lohia', 'K. Kamaraj', 'Morarji Desai'],
          correctIndex: 1,
          explanation: 'Ram Manohar Lohia coined "Non-Congressism", arguing Congress rule was undemocratic and opposed to the interests of ordinary poor people.',
        },
        hinglish: {
          intro: '1967 ke election ko "Political Earthquake" kaha gaya kyunki pehli baar Congress ka gadh 9 states mein toot gaya aur coalition sarkarein (SVD) banin.',
          points: [
            'Ram Manohar Lohia ne "Non-Congressism" strategy di taaki opposition votes na batein.',
            'DMK Madras mein jeet kar pehli non-Congress regional party sarkar bani.',
            'Haryana ke MLA Gaya Lal ke 15 din mein 3 baar party badalne se "Aya Ram, Gaya Ram" muhavara bana.',
          ],
          examTip: 'DMK = 1st regional non-Congress single-party state govt (1967).',
        },
      },
      {
        id: '1969-split-garibi-hatao',
        title: '1969 Congress Split & 1971 Restoration',
        subtitle: 'Syndicate · V.V. Giri Conscience Vote · Bank Nationalisation',
        marksTag: '5 Marks Favourite',
        intro: 'Indira Gandhi outmanoeuvred the veteran Syndicate in the 1969 Presidential poll, nationalised 14 banks, abolished Privy Purses, and swept 1971.',
        threeMarkPoints: [
          [seg('The Syndicate', true), seg(' (K. Kamaraj, Nijalingappa, S.K. Patil, Atulya Ghosh, Sanjiva Reddy) nominated '), seg('N. Sanjiva Reddy', true), seg(' for President (1969).')],
          [seg('Indira Gandhi backed '), seg('V.V. Giri', true), seg(' via a '), seg('"conscience vote"', true), seg(', splitting the party into '), seg('Congress (O)', true), seg(' and '), seg('Congress (R)', true), seg('.')],
          [seg('1971 Election', true), seg(': against Grand Alliance’s '), seg('"Indira Hatao"', true), seg(', Indira’s '), seg('"Garibi Hatao"', true), seg(' won '), seg('352 seats', true), seg(' (+23 CPI).')],
        ],
        fiveMarkPoints: [
          [seg('Indira Gandhi '), seg('nationalised 14 banks', true), seg(' and ended '), seg('Privy Purses', true), seg('—restoring dominance through centralised leadership rather than old party machinery.')],
        ],
        mnemonicTitle: 'SPLIT-69-352',
        mnemonic: '1969: Syndicate (Reddy) vs Indira (V.V. Giri) -> Cong(O) vs Cong(R) | 1971: Garibi Hatao (352 Seats)',
        mcq: {
          question: 'Who defeated the official Congress Syndicate candidate N. Sanjiva Reddy in the 1969 Presidential election?',
          options: ['Zakir Husain', 'V.V. Giri', 'Fakhruddin Ali Ahmed', 'B.D. Jatti'],
          correctIndex: 1,
          explanation: 'Independent candidate V.V. Giri, backed by Indira Gandhi’s call for a "conscience vote", won in 1969.',
        },
        hinglish: {
          intro: '1969 mein Indira Gandhi ne Syndicate ke candidate ko harwa kar apni alag Congress(R) banayi aur garibon ke naare se 1971 mein landslide jeet haasil ki.',
          points: [
            'Syndicate ne N. Sanjiva Reddy ko President candidate banaya, par Indira ne V.V. Giri ke liye "conscience vote" mangwa kar unhe jita diya.',
            '14 Banks ka nationalisation aur Rajaon ke Privy Purses khatam karke Indira ne pro-poor image banayi.',
            '1971 mein opposition ke "Indira Hatao" ke jawab mein "Garibi Hatao" bol kar Congress(R) ne 352 seats jeetin.',
          ],
          examTip: 'Cong(O) = Organisation (Syndicate) | Cong(R) = Requisitionists (Indira).',
        },
      },
    ],
  }),

  buildSubjectChapter({
    id: 'pol-13-emergency',
    subject: 'political-science',
    themeNumber: 13,
    part: 'india-politics',
    partLabel: 'Book II · Indian Politics',
    eraLabel: '1973 – 1977 CE',
    yearSortKey: 1975,
    chapterCode: 'Pol Ch 13',
    title: 'The Crisis of Democratic Order',
    shortTitle: '1975 Emergency',
    overview: 'Kesavananda Bharati (1973), Gujarat/Bihar JP Movements, Allahabad HC verdict, 1975 National Emergency, Shah Commission, and 1977 Janata victory.',
    dioramaKind: 'parliament-pillars',
    accentHex: '#38bdf8',
    timelineEvents: [
      { date: '1973 / 1974', title: 'Kesavananda Bharati & JP Bihar Movement', detail: 'SC defines Basic Structure; Railway Strike (1974) & JP’s call for "Total Revolution".' },
      { date: '25 June 1975', title: 'National Emergency Proclaimed (Art. 352)', detail: 'Following Allahabad High Court verdict (12 June 1975), press censorship & MISA arrests begin.' },
      { date: 'March 1977', title: 'Janata Party Forms First Non-Congress Govt', detail: 'Morarji Desai becomes PM; Shah Commission investigates Emergency excesses.' },
    ],
    hinglish: {
      tagline: '1973–1977 · JP Total Revolution, 25 June 1975 Emergency, Shah Commission & Janata Party Win',
      storyExplainer:
        '1974 ke Gujarat-Bihar chhatra andolan (JP Movement) aur Railway Strike ke beech 12 June 1975 ko Allahabad HC ne Indira Gandhi ka chunav radd kar diya. 25 June 1975 ko "internal disturbance" par Emergency lagi, par March 1977 ke chunav mein janata ne Morarji Desai ki Janata Party ko jita kar loktantra wapas laya.',
      timelineNarration:
        '1973 mein Kesavananda Bharati case aaya, 1974 mein JP Total Revolution, 25 June 1975 ko Emergency lagi, aur March 1977 mein pehli non-Congress sarkar bani.',
    },
    topics: [
      {
        id: 'jp-movement-emergency-1975',
        title: 'Road to Emergency (1973–75) & Consequences',
        subtitle: 'Kesavananda Bharati · JP Movement · Article 352',
        marksTag: '5 Marks Favourite',
        intro: 'Judicial friction, student unrest under Jayaprakash Narayan, and the 1975 Allahabad High Court verdict culminated in the 21-month Emergency.',
        threeMarkPoints: [
          [seg('Kesavananda Bharati Case (1973)', true), seg(': Supreme Court ruled Parliament cannot alter the '), seg('Basic Structure of the Constitution', true), seg('; '), seg('A.N. Ray', true), seg(' superseded 3 senior judges as CJI.')],
          [seg('Gujarat Navnirman & Bihar Movement (1974)', true), seg(' led by '), seg('Jayaprakash Narayan', true), seg(' demanded '), seg('Total Revolution', true), seg('; George Fernandes led 1974 Railway Strike.')],
          [seg('12 June 1975', true), seg(': Justice Jagmohan Lal Sinha invalidates Indira’s 1971 Rai Bareli election -> '), seg('25 June 1975 Emergency (Art. 352)', true), seg('.')],
        ],
        fiveMarkPoints: [
          [seg('Press censorship, MISA preventive detentions, and '), seg('42nd Amendment', true), seg(' curtailed rights; '), seg('Shah Commission (1977)', true), seg(' exposed forced sterilisations and Turkman Gate demolitions.')],
        ],
        mnemonicTitle: '73-KB-74-JP-75',
        mnemonic: '1973 Kesavananda (Basic Structure) · 1974 JP Total Revolution · 25 June 1975 Art. 352 · Shah Commission',
        mcq: {
          question: 'Which constitutional doctrine did the Supreme Court establish in the 1973 Kesavananda Bharati case?',
          options: ['Doctrine of Pleasure', 'Basic Structure Doctrine', 'Preventive Detention', 'Uniform Civil Code'],
          correctIndex: 1,
          explanation: 'In Kesavananda Bharati (1973), the Supreme Court held that Parliament cannot amend the Basic Structure of the Constitution.',
        },
        hinglish: {
          intro: '1975 ki Emergency achanak nahi lagi—1973 se sarkar-nyaypalika takrav, mehangai aur JP andolan ne mahaul garam kar diya tha.',
          points: [
            '1973 Kesavananda Bharati case mein SC ne Basic Structure rule diya, par sarkar ne 3 senior judges ko chhod A.N. Ray ko CJI banaya.',
            '1974 mein Bihar students ke bulave par Jayaprakash Narayan ne "Total Revolution" (Sampoorna Kranti) ka naara diya.',
            '12 June 1975 ko Allahabad HC ke faisle ke baad 25 June 1975 ko Article 352 ke tahat Emergency lagi, jiski jaanch baad mein Shah Commission ne ki.',
          ],
          examTip: '44th Amendment ne "internal disturbance" ko "armed rebellion" se replace kiya!',
        },
      },
      {
        id: '1977-janata-lessons',
        title: '1977 Elections, Janata Government & Lessons',
        subtitle: 'Morarji Desai · 44th Amendment · Democratic Resilience',
        marksTag: '3 & 5 Marks',
        intro: 'Voters decisively rejected authoritarianism in March 1977, installing India’s first non-Congress central government and tightening Emergency safeguards.',
        threeMarkPoints: [
          [seg('March 1977', true), seg(': '), seg('Janata Party', true), seg(' + allies won '), seg('330/542 seats', true), seg(' (Congress fell to 154; lost every seat in UP, Bihar, Delhi, Haryana, Punjab).')],
          [seg('Morarji Desai', true), seg(' became first non-Congress PM (later Charan Singh); coalition fell in 1979 over internal rivalries.')],
          [seg('Lessons', true), seg(': '), seg('44th Amendment', true), seg(' restricted Emergency to '), seg('"armed rebellion"', true), seg(' + written Cabinet advice.')],
        ],
        fiveMarkPoints: [
          [seg('Emergency proved Indian democracy could neither be easily extinguished nor permanently suspended by any ruler.')],
        ],
        mnemonicTitle: '330-44-ARM',
        mnemonic: '1977: Janata 330 seats (Morarji Desai PM) | Lesson: 44th Amendment -> "Armed Rebellion" + Written Cabinet advice',
        mcq: {
          question: 'Who became India’s first non-Congress Prime Minister after the March 1977 General Elections?',
          options: ['Chaudhary Charan Singh', 'Morarji Desai', 'Jayaprakash Narayan', 'Jagjivan Ram'],
          correctIndex: 1,
          explanation: 'Morarji Desai headed the Janata Party government as India’s first non-Congress Prime Minister in March 1977.',
        },
        hinglish: {
          intro: '1977 ke chunav ne dikha diya ki Bharat ka aam voter loktantra ka sabse bada rakhwala hai.',
          points: [
            'March 1977 mein Janata Party gathbandhan ne 330 seats jeetin aur North India mein Congress saaf ho gayi.',
            'Morarji Desai desh ke pehle non-Congress PM bane, par aapsi kheenchtan se 1979 mein sarkar gir gayi aur 1980 mein Indira wapas aayin.',
            'Sabak: 44th Amendment ne rule banaya ki ab sirf "armed rebellion" aur Cabinet ke written advice par hi Emergency lag sakti hai.',
          ],
          examTip: 'First non-Congress PM = Morarji Desai (1977).',
        },
      },
    ],
  }),

  buildSubjectChapter({
    id: 'pol-14-regional',
    subject: 'political-science',
    themeNumber: 14,
    part: 'india-politics',
    partLabel: 'Book II · Indian Politics',
    eraLabel: '1947 – Present',
    yearSortKey: 1985,
    chapterCode: 'Pol Ch 14',
    title: 'Regional Aspirations',
    shortTitle: 'Regional Aspirations',
    overview: 'Democratic accommodation of Jammu & Kashmir, Punjab (Anandpur Sahib & 1985 Accord), North-East (Mizoram, Assam), and Dravidian politics.',
    dioramaKind: 'federal-mosaic',
    accentHex: '#38bdf8',
    timelineEvents: [
      { date: '1973 / 1985', title: 'Anandpur Sahib Resolution & Punjab Accord', detail: 'Rajiv Gandhi and Harchand Singh Longowal sign 1985 Accord to restore peace in Punjab.' },
      { date: '1985 / 1986', title: 'Assam Accord & Mizo Peace Accord', detail: 'AASU signs Assam Accord (1985); Rajiv Gandhi & Laldenga end 20-year Mizoram insurgency (1986).' },
      { date: '2019', title: 'Reorganisation of Jammu & Kashmir', detail: 'Special status under Article 370 abolished; two UTs (J&K and Ladakh) created.' },
    ],
    hinglish: {
      tagline: '1947–Present · Punjab Accord (1985), Mizo Peace (Laldenga), Assam Accord & Kashmir / Dravidian Politics',
      storyExplainer:
        'Bharat mein regional maange uthna desh-virodhi nahi balki federal democracy ka hissa hai. Punjab mein 1985 ke Rajiv-Longowal Accord, Mizoram mein Laldenga ke saath 1986 ke shanti samjhaute aur Assam Accord ne sabit kiya ki bandook nahi balki dialogue hi asli hal hai.',
      timelineNarration:
        '1973 mein Anandpur Sahib Resolution aaya, 1985 mein Punjab aur Assam Accords sign hue, aur 1986 mein Mizo Accord ne Mizoram ko rajya banaya.',
    },
    topics: [
      {
        id: 'punjab-kashmir-accords',
        title: 'Punjab Accord (1985) & Jammu & Kashmir',
        subtitle: 'Operation Blue Star · Rajiv-Longowal · Article 370',
        marksTag: '5 Marks',
        intro: 'Democratic dialogue in Punjab (1985 Accord) contrasted with militancy challenges in Kashmir until peaceful electoral participation resumed.',
        threeMarkPoints: [
          [seg('Punjab', true), seg(': '), seg('Anandpur Sahib Resolution (1973)', true), seg(' sought autonomy; militancy led to '), seg('Operation Blue Star (June 1984)', true), seg(' and Indira’s assassination.')],
          [seg('Punjab Accord (July 1985)', true), seg(' signed by '), seg('Rajiv Gandhi & Harchand Singh Longowal', true), seg(' (Chandigarh transfer, water tribunal, AFSPA review).')],
          [seg('Jammu & Kashmir', true), seg(': Maharaja Hari Singh’s Instrument of Accession (Oct 1947) + Art. 370; '), seg('abolished on 5 Aug 2019', true), seg(' creating J&K and Ladakh UTs.')],
        ],
        fiveMarkPoints: [
          [seg('Sikkim merged peacefully in '), seg('1975', true), seg(' as the 22nd state after a popular referendum and assembly resolution.')],
        ],
        mnemonicTitle: 'RL-85-SIK',
        mnemonic: '1973 Anandpur -> 1984 Blue Star -> 1985 Rajiv-Longowal Accord | Sikkim = 22nd State (1975)',
        mcq: {
          question: 'Which leader signed the 1985 Punjab Accord alongside Prime Minister Rajiv Gandhi?',
          options: ['Master Tara Singh', 'Sant Harchand Singh Longowal', 'Parkash Singh Badal', 'Surjit Singh Barnala'],
          correctIndex: 1,
          explanation: 'Akali Dal President Sant Harchand Singh Longowal signed the 1985 Punjab Accord with Rajiv Gandhi.',
        },
        hinglish: {
          intro: 'Punjab mein 1984 ki trasadi ke baad 1985 ke Rajiv-Longowal samjhaute ne dhire-dhire loktantra aur shaanti bahal ki.',
          points: [
            '1973 ke Anandpur Sahib Resolution mein Akali Dal ne federalism aur zyada state powers maangi thi.',
            'June 1984 Operation Blue Star ke baad July 1985 mein Rajiv Gandhi aur Harchand Singh Longowal ne Punjab Accord sign kiya.',
            'Kashmir mein 1947 Instrument of Accession ke baad 5 August 2019 ko Article 370 hatakar J&K aur Ladakh 2 UTs banaye gaye.',
          ],
          examTip: 'Sikkim = 22nd state (1975); Punjab Accord = July 1985.',
        },
      },
      {
        id: 'northeast-mizo-assam',
        title: 'North-East: Mizo Accord (1986) & Assam Movement',
        subtitle: 'Laldenga · AASU (1979–85) · Accommodation Lesson',
        marksTag: '5 Marks Favourite',
        intro: 'North-East aspirations revolved around autonomy, cultural identity against outsiders, and development—resolved best via negotiated accords.',
        threeMarkPoints: [
          [seg('Mizoram (1986)', true), seg(': '), seg('Laldenga’s MNF', true), seg(' waged 20-year insurgency; '), seg('1986 Accord with Rajiv Gandhi', true), seg(' made Mizoram a full state with Laldenga as CM.')],
          [seg('Assam Movement (1979–85)', true), seg(' by '), seg('AASU', true), seg(' opposed illegal immigration; '), seg('Assam Accord (1985)', true), seg(' birthed the '), seg('Asom Gana Parishad (AGP)', true), seg('.')],
          [seg('Dravidian Movement', true), seg(' led by '), seg('E.V. Ramasami (Periyar)', true), seg(' & C.N. Annadurai shifted from anti-Hindi protest into mainstream electoral federal power.')],
        ],
        fiveMarkPoints: [
          [seg('Lesson: '), seg('Power-sharing & dialogue', true), seg(' convert secessionist threats into loyal Indian states.')],
        ],
        mnemonicTitle: 'MA-85-86',
        mnemonic: '1985 Assam Accord (AASU -> AGP) · 1986 Mizo Accord (Laldenga CM) · Periyar (Dravidian Self-Respect)',
        mcq: {
          question: 'Which historic peace accord ended a 20-year insurgency in 1986 and made Laldenga Chief Minister?',
          options: ['Assam Accord', 'Shillong Accord', 'Mizoram Peace Accord', 'Naga Peace Accord'],
          correctIndex: 2,
          explanation: 'The 1986 Mizoram Peace Accord signed between Rajiv Gandhi and Laldenga granted statehood to Mizoram.',
        },
        hinglish: {
          intro: 'Mizoram ka 1986 Peace Accord poori duniya ke liye ek misaal hai ki kaise ek rebel leader CM bankar shaanti laa sakta hai.',
          points: [
            'Mizo National Front ke Laldenga ne 20 saal ki bagawat chhod kar 1986 mein Rajiv Gandhi se Mizo Accord sign kiya.',
            'Assam mein AASU ke 6-saal ke andolan ke baad 1985 Assam Accord hua aur Asom Gana Parishad (AGP) sarkar mein aayi.',
            'South mein Periyar ke Dravidian andolan ne bhi alag desh ki maang chhod kar democratic federalism ko mazboot kiya.',
          ],
          examTip: '1985 = Assam Accord (AASU -> AGP) | 1986 = Mizo Accord (Laldenga).',
        },
      },
    ],
  }),

  buildSubjectChapter({
    id: 'pol-15-coalition',
    subject: 'political-science',
    themeNumber: 15,
    part: 'india-politics',
    partLabel: 'Book II · Indian Politics',
    eraLabel: '1989 – Present',
    yearSortKey: 1991,
    chapterCode: 'Pol Ch 15',
    title: 'Recent Developments in Indian Politics',
    shortTitle: 'Recent Developments',
    overview: 'End of Congress System (1989), Mandal Commission (27% OBC), Ayodhya verdict, 1991 LPG reforms, and Coalition Era (NDA/UPA).',
    dioramaKind: 'federal-mosaic',
    accentHex: '#38bdf8',
    timelineEvents: [
      { date: '1989 / 1990', title: 'Coalition Era & Mandal Implementation', detail: 'National Front forms govt; V.P. Singh implements 27% OBC reservation (upheld in Indira Sawhney 1992).' },
      { date: '1991 / 1992', title: 'LPG Reforms & Babri Masjid Demolition', detail: 'Narasimha Rao & Manmohan Singh open Indian economy; Dec 1992 Ayodhya demolition.' },
      { date: '2014 / 2019', title: 'BJP Single-Party Majority & Broad Consensus', detail: 'Shift from coalition dependence to NDA governance with broad consensus on economic reforms & welfare.' },
    ],
    hinglish: {
      tagline: '1989–Present · 5 Bade Badlav: Coalition Era, Mandal 27% OBC, Mandir Politics, 1991 LPG & Consensus',
      storyExplainer:
        '1989 ke baad Indian politics ek naye daur mein enter hui jahan koi ek party akeli majority nahi paati thi. Mandal Commission (OBC 27%), Ram Janmabhoomi mudda, 1991 LPG reforms aur NDA-UPA coalitions ne Bharat ki politics ka chehra hamesha ke liye badal diya.',
      timelineNarration:
        '1989 mein Coalition Era shuru hua, 1990 mein Mandal 27% OBC quota laagu hua, 1991 mein LPG reforms aaye, aur 2014–2019 mein single-party majority wapas lauti.',
    },
    topics: [
      {
        id: '1989-mandal-ayodhya',
        title: 'Five Major Developments, Mandal & Ayodhya',
        subtitle: '1989 End of Congress Dominance · 27% OBC · 1992',
        marksTag: '5 Marks Favourite',
        intro: 'Between 1989 and 1993, coalition politics, OBC reservation, economic liberalisation, and communal mobilisation reshaped Indian democracy.',
        threeMarkPoints: [
          [seg('Five Shifts post-1989', true), seg(': (1) End of Congress system, (2) '), seg('Mandal issue (OBC 27%)', true), seg(', (3) 1991 New Economic Policy, (4) '), seg('Ayodhya dispute', true), seg(', (5) Assassination of Rajiv Gandhi (1991).')],
          [seg('Mandal Commission (B.P. Mandal)', true), seg(' implemented by '), seg('V.P. Singh (Aug 1990)', true), seg('; upheld by SC in '), seg('Indira Sawhney Case (Nov 1992)', true), seg('.')],
          [seg('6 Dec 1992', true), seg(': Babri Masjid demolition; Supreme Court’s '), seg('Nov 2019 verdict', true), seg(' allotted site for Ram Temple & 5 acres for mosque.')],
        ],
        fiveMarkPoints: [
          [seg('BAMCEF (1978)', true), seg(' & '), seg('Kanshi Ram’s BSP (1984)', true), seg(' empowered Bahujan / Dalit political assertion across North India.')],
        ],
        mnemonicTitle: 'C-M-E-A-R',
        mnemonic: '5 Shifts post-1989: Congress decline · Mandal (1990) · Economic LPG (1991) · Ayodhya (1992) · Rajiv assassination',
        mcq: {
          question: 'In which landmark 1992 judgment did the Supreme Court uphold the 27% OBC reservation recommended by the Mandal Commission?',
          options: ['Kesavananda Bharati Case', 'Indira Sawhney Case', 'Minerva Mills Case', 'Golaknath Case'],
          correctIndex: 1,
          explanation: 'In the November 1992 Indira Sawhney judgment, the Supreme Court upheld the 27% OBC reservation with the creamy layer exclusion.',
        },
        hinglish: {
          intro: '1989 ke baad Bharat mein 5 bade badlav aaye jinhe aaj "Mandal, Mandir aur Market" ke naam se bhi samjha jata hai.',
          points: [
            '1989 mein Congress system khatam hua aur Coalition Era (National Front, United Front, NDA, UPA) shuru hua.',
            'Aug 1990 mein V.P. Singh ne Mandal Commission ka 27% OBC quota laagu kiya, jise Nov 1992 Indira Sawhney case mein SC ne sahi maana.',
            '1984 mein Kanshi Ram ne BSP banayi aur Dec 1992 Ayodhya ghatna ke baad 2019 mein SC ne aakhri faisla diya.',
          ],
          examTip: 'Indira Sawhney Case (Nov 1992) = 27% OBC reservation upheld.',
        },
      },
      {
        id: 'coalition-consensus',
        title: 'Coalition Era & Four-Point Broad Consensus',
        subtitle: 'NDA (1998–2004) · UPA (2004–14) · 2014/2019 Shift',
        marksTag: '3 & 5 Marks',
        intro: 'Despite fierce electoral rivalry between NDA and UPA, Indian political parties converged on four foundational areas of consensus.',
        threeMarkPoints: [
          [seg('Coalition Era (1989–2014)', true), seg(': regional parties (DMK, TDP, RJD, JD-U, Shiv Sena) became kingmakers in '), seg('NDA (Vajpayee)', true), seg(' and '), seg('UPA (Manmohan Singh)', true), seg('.')],
          [seg('Four Areas of Consensus', true), seg(': (1) New Economic Policy, (2) Backward Caste claims, (3) Role of State/Regional parties, (4) '), seg('Pragmatic alliances over ideology', true), seg('.')],
          [seg('2014 & 2019', true), seg(': BJP won absolute single-party majorities (282 & 303 seats) yet retained the NDA coalition.')],
        ],
        fiveMarkPoints: [
          [seg('Coalition politics made governance more inclusive of regional aspirations and social diversity.')],
        ],
        mnemonicTitle: '4-CONSENSUS',
        mnemonic: 'Consensus on: Economic Reforms · Backward Classes · Regional Parties · Pragmatic Power-Sharing',
        mcq: {
          question: 'Which four areas form the "growing consensus" among major Indian political parties post-1989?',
          options: [
            'Single-party rule, Socialism, Hindi imposition, Isolationism',
            'New Economic Policy, OBC political claims, State party role, Pragmatic coalitions',
            'Presidential system, Monarchy, License Raj, Secessionism',
            'Abolition of states, Military alliances, Closed trade, Two-party ban',
          ],
          correctIndex: 1,
          explanation: 'Despite ideological rivalries, most parties agreed on economic reforms, OBC empowerment, state parties’ importance, and pragmatic coalitions.',
        },
        hinglish: {
          intro: '1989 se 2014 tak har sarkar coalition se chali, par itne jhagdon ke baad bhi 4 bade muddon par sabhi parties mein sahmati ban gayi.',
          points: [
            '1. New Economic Policy (LPG) ko har sarkar ne aage badhaya.',
            '2. Backward Castes (OBC/Dalit) ki political hissedari sabne accept ki.',
            '3. Regional parties (DMK, TDP, JD-U etc.) ka desh chalane mein bada role maana gaya.',
            '4. Ideology se zyada practical power-sharing coalitions ko importance mili.',
          ],
          examTip: '4 Consensus points board exam ke 5-mark question mein seedhe pooche jaate hain!',
        },
      },
    ],
  }),
];
