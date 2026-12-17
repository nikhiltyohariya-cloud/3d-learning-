export interface ChapterHinglishExplainer {
  tagline: string;
  storyExplainer: string;
  timelineNarration: string;
}

export interface TopicHinglishExplainer {
  intro: string;
  points: string[];
  examTip: string;
}

export const CHAPTER_HINGLISH: Record<string, ChapterHinglishExplainer> = {
  'theme-01-harappa': {
    tagline: '2600 BCE · Bharat ki pehli planned shehri sabhyata — Citadel, Great Bath aur 90° Grid Streets',
    storyExplainer:
      'Harappan Civilisation duniya ki sabse advanced Bronze Age urban sabhyataon mein se ek thi. Mohenjodaro do hisson mein bata tha: upar wala Citadel (jahan Great Bath aur Warehouse jaise public/ritual buildings the) aur neeche wala Lower Town (jahan common log grid-pattern sadkon aur covered naaliyon ke saath rehte the).',
    timelineNarration:
      '2600 BCE mein Mature Harappan phase shuru hua, 2500 BCE mein Mohenjodaro ka Great Bath bana, 1900 BCE mein urban decline aaya, aur 1924 mein John Marshall ne duniya ko iski khoj batayi.',
  },
  'theme-02-kings': {
    tagline: '600 BCE – 600 CE · 16 Mahajanapadas se Magadha, Ashoka ka Dhamma aur Gupta Land Grants',
    storyExplainer:
      'Is chapter mein hum dekhte hain ki kaise 600 BCE mein iron tools aur sikkon ke saath bade states bane aur Magadha sabse takatwar bana. 1838 mein James Prinsep ne Brahmi aur Kharosthi scripts padh kar Ashoka ke edicts ka raaz khola, aur aage Mauryan administration se Gupta period ke Agrahara land grants tak kahani badhti hai.',
    timelineNarration:
      '600 BCE mein 16 Mahajanapadas bane, 321 BCE mein Chandragupta Maurya ne samrajya banaya, Ashoka ne Dhamma chalaya, aur 1838 mein James Prinsep ne Brahmi script decipher ki.',
  },
  'theme-03-kinship': {
    tagline: '600 BCE – 600 CE · Mahabharata ka Critical Edition, Gotra Rules aur Varna vs Jati',
    storyExplainer:
      'Sirf kitabi niyam dekh kar purane samaj ko nahi samjha ja sakta. V.S. Sukthankar ne 1919 mein Mahabharata ka Critical Edition banana shuru kiya aur dikhaya ki samaj mein rules fix nahi the—jaise Dharmashastras patriliny aur exogamy maante the, par Satavahana kings apni maa ke naam (metronymics) se jaane jaate the.',
    timelineNarration:
      '500 BCE se Dharmasutras likhe gaye, 200 BCE–200 CE mein Manusmriti aayi, 400 CE tak Mahabharata 1 lakh shlokon tak pahunchi, aur 1919–1966 mein Sukthankar ne Critical Edition poora kiya.',
  },
  'theme-04-sanchi': {
    tagline: '600 BCE – 600 CE · Buddha, Mahavira, Sanchi Stupa aur Bhopal ki Begums ka yogdan',
    storyExplainer:
      '6th century BCE ek intellectual kranti ka daur tha jab Buddha aur Mahavira ne Vedic yagyon aur janm-aadharit bhedbhav par sawal uthaye. Sanchi ka Great Stupa is vichar ka patthar mein bana roop hai, jise Amaravati ke barbad hone ke baad bhi Bhopal ki Shahjehan Begum aur Sultan Jehan Begum ne bachaye rakha.',
    timelineNarration:
      '6th century BCE mein Buddha aur Mahavira ne naye darshan diye, 3rd century BCE mein Ashoka ne Sanchi Stupa ki neev rakhi, aur 1818 mein khoj ke baad Bhopal ki Begums ne iska sanrakshan kiya.',
  },
  'theme-05-travellers': {
    tagline: '10th – 17th Century CE · Al-Biruni, Ibn Battuta aur François Bernier ki nazar se Bharat',
    storyExplainer:
      'Teen videshi musafir—Uzbekistan se Al-Biruni (11th C), Morocco se Ibn Battuta (14th C), aur France se François Bernier (17th C)—alag-alag irade se Bharat aaye. Al-Biruni ne Sanskrit padh kar Kitab-ul-Hind likhi, Ibn Battuta ne Delhi aur daak system ki taarif ki, aur Bernier ne Mughal zameen par Europe se tulna karke galat myth banaya.',
    timelineNarration:
      '1017 mein Al-Biruni aaye, 1333 mein Ibn Battuta Delhi ke Qazi bane, aur 1656 mein François Bernier Mughal darbar mein pahunch kar Travels in the Mughal Empire likh gaye.',
  },
  'theme-06-bhakti': {
    tagline: '8th – 18th Century CE · Alvars, Nayanars, Basavanna, Chishti Sufis, Kabir, Nanak & Mirabai',
    storyExplainer:
      'Bhakti aur Sufi andolan ne bhagwan tak pahunchne ka rasta aam insaan ki bhasha mein khol diya. South mein Alvars aur Nayanars, Karnataka mein Basavanna ke Lingayats, aur North mein Chishti Khanqahs, Kabir, Guru Nanak aur Mirabai ne jaat-paat tod kar prem aur barabari ka sandesh diya.',
    timelineNarration:
      '6th–9th century mein Tamil Alvars-Nayanars ubhre, 12th century mein Basavanna aaye, 13th–14th century mein Chishti Sufis ne Khanqahs khole, aur 15th–16th century mein Kabir-Nanak-Mirabai ke bhajan goonje.',
  },
  'theme-07-vijayanagara': {
    tagline: '1336 – 1565 CE · Hampi ka Royal Centre, Mahanavami Dibba, Amara-Nayakas & Vitthala Mandir',
    storyExplainer:
      'Tungabhadra nadi ke kinare Harihara aur Bukka ne Vijayanagara basaya, jo Krishnadevaraya ke samay shikharon par pahuncha. Iski 7 walls kheti ko bhi andar gher leti thi, Amara-Nayaka commanders sena chalate the, aur Royal Centre mein Mahanavami Dibba aur Lotus Mahal shaan badhate the.',
    timelineNarration:
      '1336 mein Vijayanagara bana, 1509–1529 mein Krishnadevaraya ka golden era raha, 1565 mein Talikota yuddh mein shehar ujada, aur 1800 mein Colin Mackenzie ne Hampi ka pehla map banaya.',
  },
  'theme-08-mughal': {
    tagline: '16th – 17th Century CE · Ain-i Akbari, Khud-kashta vs Pahi-kashta, Zamindars & Silver Flow',
    storyExplainer:
      'Mughal samrajya ki asli taqat uske gaon aur kheti mein thi, jiska poora hisaab Abul Fazl ki Ain-i Akbari mein milta hai. Kisan Kharif-Rabi ugaate the, Panchayat gaon chalati thi, Zamindar milkiyat aur sena rakhte the, aur global trade se itni chandi aayi ki Silver Rupya poore desh mein chal pada.',
    timelineNarration:
      '1556–1605 mein Akbar ne Zabti revenue system set kiya, 1598 mein Abul Fazl ne Ain-i Akbari poori ki, aur 1650–1700 ke beech vyapar se bhari matra mein chandi Bharat aayi.',
  },
  'theme-09-colonial': {
    tagline: '1793 – 1875 CE · Permanent Settlement, Jotedars, Rajmahal ke Santhal aur Deccan Riots',
    storyExplainer:
      'East India Company ne Bengal mein 1793 ka Permanent Settlement laagu kiya, jisme Sunset Law ke chakkar mein purane Zamindar doobne lage aur gaon ke ameer Jotedars taqatwar ho gaye. Udhar Rajmahal ki pahadiyon mein Paharias (hoe) aur Santhals (plough) ke beech takrav hua, aur 1855 ka Santhal Hul aur 1875 ke Deccan Riots phoot pade.',
    timelineNarration:
      '1793 mein Permanent Settlement aaya, 1813 mein Fifth Report Parliament mein gayi, 1832 mein Santhals ko Damin-i-Koh mila, 1855 mein Santhal Hul hua, aur 1875 mein Deccan ke kisanon ne bahi-khate jalaye.',
  },
  'theme-10-1857': {
    tagline: '1857 – 1858 CE · Awadh Annexation, Meerut se Delhi, Kranti ke Nayak aur 1857 ki Tasveerein',
    storyExplainer:
      '1856 mein Awadh chheen lene se Nawab, Taluqdar, kisan aur sipahi—sab Angrezon ke khilaf ekjut ho gaye. 10 May 1857 ko Meerut se shuru hui bagawat Bahadur Shah Zafar, Rani Lakshmibai, Nana Sahib aur Shah Mal ke netritva mein aam janata ka yuddh ban gayi, jise British paintings aur Indian kavitaon ne alag-alag tarah se dikhaya.',
    timelineNarration:
      '1856 mein Awadh annex hua, 10 May 1857 ko Meerut mein mutiny bhadki, 25 Aug 1857 ko Azamgarh Proclamation aaya, aur 1858 mein EIC hat kar British Crown ka shasan shuru hua.',
  },
  'theme-11-gandhi': {
    tagline: '1915 – 1948 CE · BHU Speech, Non-Cooperation, Dandi Salt March aur Quit India Movement',
    storyExplainer:
      '1915 mein South Africa se laut kar Gandhiji ne elite politics ko gaon-garibon ka mass movement bana diya. Champaran-Kheda se shuru karke Non-Cooperation (Charkha), 1930 ke Dandi Namak Satyagraha aur 1942 ke Quit India ("Karo ya Maro") tak har kadam ne Angrezi hukumat ki neev hila di.',
    timelineNarration:
      '1915–16 mein BHU speech hui, 1917–18 mein Champaran-Kheda satyagraha, 1920–22 mein NCM, 12 March 1930 ko Dandi March, aur 8 August 1942 ko Quit India se 1947 ki Azadi mili.',
  },
  'theme-12-constitution': {
    tagline: '1946 – 1950 CE · Constituent Assembly Debates, Objectives Resolution, 3 Lists aur Bhasha Vivad',
    storyExplainer:
      'Partition aur dango ke dard ke beech Constituent Assembly ne 165 din khuli bahas karke Bharat ka Samvidhan banaya. Nehru ke Objectives Resolution se shuru ho kar Dr. B.R. Ambedkar ki Drafting Committee ne Separate Electorates hataye, strong Centre ke saath 3 Lists banayi, aur Hindi-English language compromise nikala.',
    timelineNarration:
      '9 Dec 1946 ko pehli baithak hui, 13 Dec 1946 ko Nehru ne Objectives Resolution rakha, 26 Nov 1949 ko Samvidhan adopt hua, aur 26 Jan 1950 ko Bharat Republic bana.',
  },
};

export const TOPIC_HINGLISH: Record<string, TopicHinglishExplainer> = {
  'citadel-mound': {
    intro:
      'Mohenjodaro ka western hissa chhota par ooncha tha jise Citadel kehte the—yahan pakki mitti ke platforms bana kar khaas public buildings rakhi gayi thi.',
    points: [
      'Citadel ko mud-brick ke oonche platforms par banaya gaya tha taaki baadh (flood) se bacha ja sake aur ek boundary wall se isse Lower Town se alag kiya gaya.',
      'Saari Harappan eentein (bricks) chahe Gujarat ki hon ya Punjab ki, ek hi standard 1:2:4 ratio (thickness : width : length) mein banti thi.',
      'Foundation banane mein hi lagbhag 40 lakh (4 million) person-days ki mehnat lagi—isse pata chalta hai ki koi strong authority labour mobilize kar rahi thi.',
      'Exception yaad rakho: Dholavira aur Lothal mein poora shehar fortified tha aur andar bhi deewarein thi.',
    ],
    examTip: 'CITADEL trick: Clay platforms · Isolated wall · Topographical west · 1:2:4 brick ratio.',
  },
  'great-bath': {
    intro:
      'Citadel ke andar bana Great Bath ek sankra, seedhiyon wala paani ka tank tha jiska use kisi khaas religious ya ritual snan ke liye hota tha.',
    points: [
      'Is rectangular tank mein North aur South dono taraf se seedhiyan (steps) utarti thi aur kinaron par rooms the—jinmein se ek room mein bada sa kuan (well) tha.',
      'Paani leak na ho iske liye bricks ko edge par set karke gypsum mortar se watertight seal kiya gaya tha.',
      'Iske paas hi Great Warehouse mila hai jiske neeche ke brick blocks aaj bhi bache hain par upar ki lakdi (wooden) structure sadh chuki hai.',
    ],
    examTip: 'Exam mein "Gypsum mortar" aur "North-South steps + Ritual bath" underline karna mat bhoolna!',
  },
  'lower-town': {
    intro:
      'Lower Town aam logon ka residential area tha jahan pehle grid-pattern sadkein aur covered naaliyan banayi gayi aur phir unke kinare ghar banaye gaye.',
    points: [
      'Sadkein aur galiyan lagbhag 90° (right angles) par kat-ti thi; har ghar ki kam se kam ek deewar street drain se judi hoti thi.',
      'Ghar ek beech ke courtyard ke charon taraf bante the; privacy ke liye ground floor par street ki taraf khidkiyan (windows) nahi hoti thi.',
      'Covered drains mein removable limestone/brick slabs aur sump pits the taaki safai ho sake; Ernest Mackay ne isse ancient world ka sabse complete system kaha.',
      'Mohenjodaro mein ~700 kuen (wells) mile hain aur Mesopotamia ke texts mein Harappa ko "Meluhha" kaha gaya hai.',
    ],
    examTip: 'Keyword alert: 90° Grid + Zero ground windows + Removable drain covers + 700 Wells + Meluhha.',
  },
  'magadha-prinsep': {
    intro:
      '1830s mein James Prinsep ne Brahmi aur Kharosthi scripts padh kar bataya ki "Piyadassi" asal mein Raja Ashoka hi the—yahin se Indian history ka modern adhyayan shuru hua.',
    points: [
      '6th century BCE mein 16 Mahajanapadas ubhre, jinmein Magadha (aaj ka Bihar) sabse powerful bana.',
      'Magadha ki jeet ke 4 bade kaaran: upjaau Ganga kheti, Jharkhand ki iron mines (hathiyar/tools), jangalon ke haathi (elephants), aur Bimbisara-Ajatasattu jaise tez raja.',
      'Ganga aur uski sahayak nadiyon se sasta aur tez transport bhi Magadha ko milta tha.',
    ],
    examTip: 'MIFE formula: Mines (Iron) · Irrigation (Ganga) · Forests (Elephants) · Energetic Kings.',
  },
  'mauryan-administration': {
    intro:
      'Mauryan Empire ko 5 political centres se chalaya jata tha aur Ashoka ne samrajya jodne ke liye Dhamma ka rasta chuna.',
    points: [
      'Capital Pataliputra ke alawa 4 provincial centres the: Taxila, Ujjayini, Tosali, aur Suvarnagiri (gold mine route).',
      'Megasthenes ke mutabik sena chalane ke liye 1 committee aur 6 subcommittees thi (navy, transport, infantry, cavalry, chariots, elephants).',
      'Ashoka ne Dhamma Mahamattas appoint kiye taaki ahimsa, bado ka samman aur dharmik sahishnuta faile.',
      'Baad mein Gupta period mein Samantas aur Harishena ki Prayaga Prashasti aayi; queen Prabhavati Gupta ne niyamon ke khilaf ja kar Agrahara land grant diya.',
    ],
    examTip: '5 Centres trick: PUTTS = Pataliputra, Ujjayini, Taxila, Tosali, Suvarnagiri.',
  },
  'mahabharata-critical': {
    intro:
      '1919 mein Sanskrit scholar V.S. Sukthankar ne poore Bharat se Mahabharata ki pandulipiyan (manuscripts) jama karke 47 saal mein Critical Edition taiyar kiya.',
    points: [
      'Kashmir se Kerala tak alag-alag scripts mein likhe Sanskrit versions ko compare karke common verses main text mein rakhe gaye.',
      '13,000 pages ke is edition mein aadhe se zyada hissa sirf footnotes mein regional variations dikhane mein gaya—isse pata chala ki samaj ek jaisa nahi tha.',
      'Mahabharata ke content ko do parts mein dekhte hain: Narrative (kahaniyan) aur Didactic (samajik updesh/niyam).',
      '1951–52 mein archaeologist B.B. Lal ne Hastinapura mein khudai karke 5 levels dhoondhe.',
    ],
    examTip: 'Yaad rakho: 1919 V.S. Sukthankar · 47 years · 13,000 pages · B.B. Lal (Hastinapura).',
  },
  'varna-kinship': {
    intro:
      'Brahmanical kitabon mein patriliny, exogamy aur 4 Varnas likhe the, par asli zindagi mein Satavahanas aur Jatis ne kai exceptions dikhaye.',
    points: [
      'Gotra rules ke mutabik shaadi ke baad aurat ko pati ka gotra apnana padta tha aur same gotra mein shaadi mana thi (Exogamy).',
      'Exception: Satavahana raniyon ne apne pita ka gotra rakha (Gotami, Vasithi) aur rajaon ke naam maa se jude the (Metronymics).',
      'Manusmriti ke anusar aurat shaadi mein mile tohfe yaani Stridhana par apna haq rakh sakti thi.',
      'Varna sirf 4 the par Jati ki koi limit nahi thi—naye guilds (shrenis, jaise Mandasor silk weavers) aur forest tribes ko Jati bana kar samaj mein joda jata tha.',
    ],
    examTip: 'Contrast clear rakho: Varna = fixed (4), Jati = flexible & unlimited!',
  },
  'sanchi-architecture': {
    intro:
      'Shuruat mein Stupa mitti ka gol tila (funerary mound) hota tha jisme Buddha ke avshesh (relics) rakhe jate the; Sanchi mein yeh vishal cosmic monument ban gaya.',
    points: [
      'Anda: semi-circular stone dome. Harmika: dome ke upar balcony jaisa ghera (abode of gods). Yashti & Chhatri: central mast aur upar chhatri.',
      'Chaaro taraf Vedika (railing) aur 4 dishaon mein khubsurat nakashi wale Torana gateways banaye gaye.',
      'Sanchi isliye bach gaya jabki Amaravati lut gaya kyunki Bhopal ki Shahjehan Begum aur Sultan Jehan Begum ne Angrezon/French ko plaster casts le jaane diye par originals nahi.',
      'Shuruat mein Buddha ko murti se nahi balki symbols se dikhaya jata tha: Empty Seat (meditation), Stupa (Mahaparinibbana), Wheel (Sarnath first sermon).',
    ],
    examTip: 'Bottom-to-Top order: Vedika -> Torana -> Anda -> Harmika -> Yashti -> Chhatri.',
  },
  'buddha-mahavira': {
    intro:
      'Jainism aur Buddhism dono ne Vedic rituals aur janm ke aadhar par bhedbhav ko thukraya aur insaan ke apne karm (action) ko sabse bada maana.',
    points: [
      'Jainism (24 Tirthankaras, Mahavira): Poori duniya mein praan hain—patthar aur paani mein bhi jeevan hai; Ahimsa par sabse zyada zor.',
      'Buddhism (Tripitaka): Duniya kshanik (anicca) aur aatma-rahit (anatta) hai; dukh (dukkha) se mukti Middle Path se milti hai.',
      'Ananda ke samjhane par Buddha ne mahilaon ko Sangha mein liya—Mahapajapati Gotami pehli bhikkhuni bani.',
      'Baad mein Mahayana ne Buddha ki murti pooja aur Bodhisattvas ko apnaya aur purani parampara ko Hinayana kaha.',
    ],
    examTip: 'First Bhikkhuni = Mahapajapati Gotami (mediated by Ananda).',
  },
  'al-biruni-ibn': {
    intro:
      'Al-Biruni ne kitabon ke zariye Bharat ka darshan aur vigyan samjha, jabki Ibn Battuta ne 14th century ke shehron aur bazaaron ka aankhon-dekha haal likha.',
    points: [
      'Al-Biruni ki Arabic kitab Kitab-ul-Hind (80 chapters) ek fixed pattern par chalti hai: sawal -> Sanskrit granthon ka example -> doosri cultures se tulna.',
      'Unhone 3 barriers bataye: Sanskrit ki mushkil bhasha, alag dharmik vichar, aur logon ki insularity; saath hi caste pollution ke concept ko natural nahi maana.',
      'Moroccan traveller Ibn Battuta ki Rihla mein Delhi sabse bada shehar bataya gaya, paan-nariyal ka zikr hai, aur Muhammad bin Tughlaq ne unhe Qazi banaya.',
      'Ibn Battuta Indian postal system dekh kar hairan the: Uluq (ghode wali daak, har 4 meel par) aur Dawa (paidal daak, 1 meel mein 3 stations—ghode se bhi tez!).',
    ],
    examTip: 'Uluq = Horse post (4 miles) | Dawa = Foot post (3 stations/mile, faster!).',
  },
  'bernier-crown': {
    intro:
      'French doctor François Bernier ne har cheez mein Europe ko behtar aur Mughal Bharat ko pichhda dikhaya, jisse Europe mein galat dharna bani.',
    points: [
      'Bernier ne daava kiya ki Mughal Badshah saari zameen ka maalik hai ("Crown ownership"), jisse kisan zameen mein invest nahi karte aur koi middle class nahi hai.',
      'Unhone Mughal shehron ko sirf "Camp Towns" kaha jo shahi darbar ke bharose chalte the.',
      'Unki kitabon se Montesquieu ne "Oriental Despotism" aur Karl Marx ne "Asiatic Mode of Production" ka siddhant banaya.',
      'Asli Mughal records (Abul Fazl ki Ain-i Akbari) isse galat sabit karte hain—revenue zameen ka kiraya nahi balki fasal par tax tha.',
    ],
    examTip: 'Bernier -> Montesquieu (Oriental Despotism) -> Marx (Asiatic Mode) -> Refuted by Ain-i Akbari.',
  },
  'alvars-virashaivas': {
    intro:
      'South India mein Bhakti andolan ne Sanskrit ki jagah local Tamil aur Kannada bhashaon ko apnaya aur har jaati-mahila ko jagah di.',
    points: [
      'Alvars (Vishnu bhakt) aur Nayanars (Shiva bhakt) ghoom-ghoom kar bhajan gaate the; Nalayira Divyaprabandham ko "Tamil Veda" kaha gaya.',
      'Women saints: Andal (Alvar) aur Karaikkal Ammaiyar (Nayanar tapasvi) ne samaj ke niyamon ko chunauti di.',
      '12th century Karnataka mein Basavanna ne Virashaiva/Lingayat andolan chalaya—inhone caste system aur punarjanm ko mana kiya aur dafnane ki pratha rakhi.',
      'Chola rajaon ne Thanjavur-Chidambaram mein bade mandir banwa kar saints ko support kiya.',
    ],
    examTip: 'Saguna = with form (Mirabai) | Nirguna = formless God (Kabir, Nanak).',
  },
  'chishti-kabir-nanak': {
    intro:
      'Chishti Sufis ki Khanqah aur Kabir-Nanak-Mirabai ki kavitaon ne alag-alag dharmon ko prem aur langar ke zariye ek saath baitha diya.',
    points: [
      'Delhi mein Shaikh Nizamuddin Auliya ki Khanqah (Ghiyaspur) mein bina bhedbhav ke langar chalta tha aur Sultan se le kar yogi tak aate the.',
      'Dargah ki yatra (Ziyarat) aur Qawwali/Sama sangeet se ruhani mahaul banta tha (jaise Ajmer mein Khwaja Muinuddin Chishti).',
      'Kabir ke dohe Kabir Bijak, Kabir Granthavali aur Adi Granth mein milte hain jahan Alakh, Nirakar aur Allah ek hi divine ke naam hain.',
      'Baba Guru Nanak ne Shabad aur sangat-pangat chalaya (Guru Arjan ne Adi Granth compile kiya); Mirabai ne Raidas ko guru maan kar Krishna ko apna sab kuch maana.',
    ],
    examTip: 'Adi Granth Sahib compiled by 5th Sikh Guru: Guru Arjan Dev ji (1604).',
  },
  'royal-centre-dibba': {
    intro:
      'Vijayanagara ke south-west mein Royal Centre tha jahan Mahanavami Dibba aur Lotus Mahal jaise shahi aur Indo-Islamic mahal bane the.',
    points: [
      'Mahanavami Dibba 11,000 sq ft base par 40 ft ooncha stepped platform tha jahan Dussehra/Navaratri par parade aur Nayakas se nazrana liya jata tha.',
      'Lotus Mahal (British travellers ka diya naam) mein Indo-Islamic arches hain—shayad yeh raja ki council chamber thi.',
      'Persian ambassador Abdur Razzaq 7 fortification walls dekh kar dang reh gaya kyunki inke andar kheti ke khet aur jangal bhi ghere gaye the taaki gherabandi mein anaaj na khatam ho.',
      'Royal Centre ke Hazara Rama Temple ki deewaron par Ramayana ki kahaniyan tarashi gayi hain.',
    ],
    examTip: 'Abdur Razzaq = 7 walls enclosing farms! Hiriya Canal + Kamalapuram Tank = Water supply.',
  },
  'amara-nayaka-sacred': {
    intro:
      'Vijayanagara ki sena Amara-Nayaka system par chalti thi aur raja Virupaksha aur Vitthala mandiron ke zariye apni shakti dikhate the.',
    points: [
      'Amara-Nayakas (Delhi Sultanate ke Iqta system se inspired) military commanders the jinhe tax vasooli ke ilake milte the; badle mein woh raja ko ghode-haathi aur annual tribute dete the.',
      'Tungabhadra ke patthrile northern tat par Sacred Centre mein Virupaksha aur Vitthala mandir (jisme iconic Stone Chariot hai) bane.',
      'Vijayanagara ke raja khud ko Virupaksha ka pratinidhi maante the aur Kannada mein "Shri Virupaksha" ke naam se shahi aadesh sign karte the.',
      'Krishnadevaraya ne oonche Raya Gopurams aur pillared Mandapas banwaye; 1800 mein Colin Mackenzie ne Hampi ka pehla map banaya.',
    ],
    examTip: 'Royal orders signed as "Shri Virupaksha" | Famous monument = Vitthala Stone Chariot.',
  },
  'ain-peasants': {
    intro:
      'Mughal kisan do tarah ke the—Khud-kashta aur Pahi-kashta—aur unki zindagi Kharif-Rabi fasalon aur Village Panchayat ke ird-gird ghoomti thi.',
    points: [
      'Khud-kashta woh kisan the jo apne hi gaon mein rehte aur apni zameen jot-te the; Pahi-kashta doosre gaon se contract par kheti karne aate the.',
      'Mughal sarkar Jins-i Kamil ("perfect crops" jaise cotton aur sugarcane) par zor deti thi kyunki unse zyada cash tax milta tha.',
      'Village Panchayat ka mukhiya Muqaddam ya Mandal hota tha jo common fund sambhalta aur flood/famine mein madad karta tha.',
      'Abul Fazl ki Ain-i Akbari (Akbar Nama ka 3rd part, 5 books) humein is agrarian system ka sabse bada statistical data deti hai.',
    ],
    examTip: 'Jins-i Kamil = High-value cash crops (Cotton & Sugarcane). Panchayat head = Muqaddam.',
  },
  'zamindars-silver': {
    intro:
      'Zamindar gaon ke takatwar bhoomi-maali the jo apni Milkiyat zameen rakhte the aur state ke liye tax vasoolte the, jabki global trade se chandi ke sikke desh bhar mein faile.',
    points: [
      'Zamindaron ke paas private land (Milkiyat) aur chhote qile (qilachas) hote the, aur badle mein woh Mughalon ko sena dete the.',
      'Revenue ke do steps yaad rakho: Jama (kitna tax tay hua/assessed) aur Hasil (asal mein kitna vasool hua/collected), jise Amil-guzar dekhta tha.',
      '1690 ke aaspaas Italian musafir Giovanni Careri ne likha ki duniya bhar ki chandi (silver) ghoom kar Bharat mein aati hai aur yahin ruk jati hai.',
    ],
    examTip: 'Jama = Assessed tax | Hasil = Collected tax | Currency = Silver Rupya (Careri account).',
  },
  'permanent-jotedars': {
    intro:
      '1793 mein Lord Cornwallis ka Permanent Settlement Bengal ke zamindaron par bhari pada—jiska poora fayda gaon ke ameer Jotedars ne uthaya.',
    points: [
      'Fixed high tax aur strict Sunset Law (sooraj doobne se pehle tax jama na karne par zameen neelam!) ki wajah se Burdwan jaise bade zamindar default karne lage.',
      'Jotedars (North Bengal ke rich ryots) gaon mein rehte the, kisanon ko karz dete the aur jaan-boojh kar rent rok kar neelam hui zamindari khud kharid lete the.',
      'Zamindaron ne bachne ke liye apni maa-patni ke naam benami (farzi) kharidari ki aur lathiyals (lathait) rakhe.',
      '1813 ki Fifth Report mein British Parliament ke critics ne EIC monopoly khatam karne ke liye zamindaron ki halat badha-chadha kar dikhayi; 1875 mein Bombay Deccan (Supa) mein Ryots ne karz ke bahi-khate jala diye.',
    ],
    examTip: '1793 Permanent Settlement · Sunset Law · Jotedars win · 1813 Fifth Report · 1875 Deccan Supa.',
  },
  'paharia-santhal': {
    intro:
      'Rajmahal ki pahadiyon mein Paharias (kudali/hoe se jhoom kheti karne wale) aur Santhals (hal/plough se forest saaf karne wale) ke beech Angrezon ki policy se bada takrav hua.',
    points: [
      'Paharias jangal mein shifting cultivation (hoe) karte the aur plains par chhape maarte the; Augustus Cleveland ne unhe pacify karne ki koshish ki.',
      'Angrezon ne forest saaf karke settled kheti badhane ke liye Santhals (plough) ko bulaya aur 1832 mein unhe "Damin-i-Koh" ilaqa diya.',
      'Par bhari colonial tax aur dikus (outsider moneylenders) ke karz se tang aakar 1855–56 mein Sidhu aur Kanhu Murmu ke netritva mein Santhal Hul (kranti) hui.',
      'Kranti dabane ke baad British sarkar ko 5,500 sq miles ka alag Santhal Pargana banana pada.',
    ],
    examTip: 'Hoe (Paharias) vs Plough (Santhals) · 1832 Damin-i-Koh · 1855–56 Santhal Hul (Sidhu-Kanhu).',
  },
  'awadh-cherry': {
    intro:
      '1851 mein Dalhousie ne kaha Awadh ek pakka hua cherry hai jo ek din hamare munh mein girega—1856 mein iske annexation ne har varg ko 1857 ke vidroh mein jhonk diya.',
    points: [
      '1856 mein "misgovernment" ka bahana bana kar Nawab Wajid Ali Shah ko Calcutta bhej diya gaya aur Summary Settlement se Taluqdars ke qile chheen kar kisanon par zyada lagan thop diya gaya.',
      'Awadh ko "Nursery of the Bengal Army" kehte the, isliye Enfield cartridges ka gussa sipahiyon se seedha gaon-gaon fail gaya.',
      '10 May 1857 ko Meerut se shuru hokar 11 May ko Delhi mein Bahadur Shah Zafar ko leader chuna gaya; Kanpur mein Nana Sahib, Jhansi mein Rani Lakshmibai, Lucknow mein Begum Hazrat Mahal, Arrah mein Kunwar Singh aur Barout mein Shah Mal lade.',
    ],
    examTip: '10 May Meerut -> 11 May Delhi | Barout (84 villages) = Shah Mal | Awadh = Nursery of Bengal Army.',
  },
  'visual-representations-1857': {
    intro:
      '1857 ki ladai sirf maidan mein nahi balki chitron aur kavitaon mein bhi ladi gayi—British art ne Angrezon ko hero dikhaya aur Indian poetry ne Jhansi ki Rani ko amar kiya.',
    points: [
      'Thomas Jones Barker ki painting "Relief of Lucknow" (1859) mein Campbell, Outram aur Havelock ko Residency bachate hue hero dikhaya gaya.',
      'Joseph Noel Paton ki "In Memoriam" (1859) mein bina khoon-kharaba dikhaye English mahilaon aur bachon ko majboor dikha kar British janata mein badle ki aag bhadkayi gayi.',
      'Punch magazine ke cartoons ne "British Lion’s Vengeance" jaise chitron se kathor saza ki maang ki.',
      'Iske ulat, Subhadra Kumari Chauhan ki kavita "Khoob lari mardani woh toh Jhansi wali rani thi" ne deshbhakti ko ghar-ghar pahunchaya.',
    ],
    examTip: 'Barker = Relief of Lucknow | Paton = In Memoriam | Subhadra Kumari Chauhan = Jhansi ki Rani.',
  },
  'ncm-chauri': {
    intro:
      '1915 mein Bharat lautne ke baad Gandhiji ne 1916 ke BHU speech se lekar 1922 ke Non-Cooperation tak azaadi ki ladai ko aam janata aur Charkha se jod diya.',
    points: [
      'Feb 1916 BHU speech mein Gandhiji ne kaha ki azaadi tab tak adhoori hai jab tak kisanon aur mazdooron ko saath na liya jaye.',
      '1917 Champaran (indigo), 1918 Ahmedabad (mill workers) aur Kheda (crop failure) se unki mass leadership pakki hui.',
      '1919 ke Rowlatt Act aur Jallianwala Bagh (13 April) ke baad Ali brothers ke Khilafat andolan ke saath mil kar 1920 mein Non-Cooperation shuru hua.',
      'Charkha self-reliance ka pratik bana, par Feb 1922 mein Chauri Chaura mein police station jalne par Gandhiji ne ahimsa ke liye andolan wapas le liya.',
    ],
    examTip: 'Chronology: 1916 BHU -> 1917 Champaran -> 1918 Amd/Kheda -> 1919 Rowlatt -> 1920 NCM -> 1922 Chauri Chaura.',
  },
  'dandi-quit-india': {
    intro:
      '1929 ke Lahore Purna Swaraj ke baad Gandhiji ne 1930 mein Salt (namak) jaisi har ghar ki cheez ko chuna aur 1942 mein Quit India ka aakhri aahwan kiya.',
    points: [
      'Dec 1929 Lahore Session (Jawaharlal Nehru) mein Purna Swaraj tay hua aur 26 January 1930 ko pehla Independence Day manaya gaya.',
      '12 March – 6 April 1930 tak Sabarmati se Dandi (240 miles) chal kar namak kanoon toda gaya; Kamaladevi Chattopadhyay ne mahilaon ko shamil karne ki salah di.',
      '8 August 1942 ko Quit India Movement ("Do or Die") shuru hua jisme Satara aur Medinipur mein Prati Sarkar (parallel governments) bani.',
      'Itihaskar Gandhiji ko public speeches, Harijan writings, private letters aur Fortnightly police reports se samajhte hain.',
    ],
    examTip: 'Kamaladevi Chattopadhyay -> Women in Salt Satyagraha | Satara/Medinipur -> Prati Sarkar (1942).',
  },
  'objectives-voices': {
    intro:
      '13 December 1946 ko Jawaharlal Nehru ke Objectives Resolution ne Bharat ke Samvidhan ki aatma tay ki—Independent Sovereign Republic jahan sabko barabar adhikar milein.',
    points: [
      'Assembly ke 6 bade sutradhar the: Nehru, Patel, Rajendra Prasad, Dr. B.R. Ambedkar (Drafting Chair), K.M. Munshi, aur Alladi Krishnaswami Aiyar.',
      'Constitutional Advisor B.N. Rau aur Chief Draughtsman S.N. Mukherjee ne technical draft taiyar karne mein bada role nibhaya.',
      'B. Pocker Bahadur ne Separate Electorates maange par Sardar Patel, R.V. Dhulekar aur Begum Aizaas Rasul ne isse desh todne wala "zahar" kaha.',
      'N.G. Ranga ne garib kisanon ko asli minority bataya, Jaipal Singh ne Adivasis ke liye aur Hansa Mehta ne mahilaon ke equal rights ke liye aawaz uthayi.',
    ],
    examTip: 'Drafting Chair = Ambedkar | Constitutional Advisor = B.N. Rau | 13 Dec 1946 = Objectives Resolution.',
  },
  'centre-state-language': {
    intro:
      'Partition ke baad desh ko ek rakhne ke liye Assembly ne strong Centre ke saath 3 Lists banayi aur bhasha vivad par ek samajhdari bhara samjhauta kiya.',
    points: [
      '3 Lists: Union List (sirf Centre), State List (States), aur Concurrent List (dono, par takrav mein Centre upar).',
      'K. Santhanam ne chetavni di ki saara paisa Centre rakh lega toh states kamzor pad jayenge, phir bhi Nehru-Ambedkar ne ekta ke liye strong Centre chuna.',
      'Bhasha par Gandhiji Hindustani (Hindi+Urdu) chahte the; G. Durgabai (Madras) ne South India par Hindi thopne ke khatre se aagah kiya.',
      'Munshi-Ayyangar formula: Hindi in Devanagari "official" language (national nahi) hogi aur 15 saal tak English official kaam mein chalti rahegi.',
    ],
    examTip: 'Hindi = Official Language (NOT National) + English for 15 years (Munshi-Ayyangar formula).',
  },
};
