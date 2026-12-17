import { SubjectChapter } from '../types/cbse';
import { buildSubjectChapter, seg } from './chapterBuilder';

export const ENGLISH_CHAPTERS: SubjectChapter[] = [
  // SECTION A: SHORT STORIES (Ch 1-5)
  buildSubjectChapter({
    id: 'eng-01-sell-dreams',
    subject: 'english-elective',
    themeNumber: 1,
    part: 'stories',
    partLabel: 'Short Stories',
    eraLabel: 'Story 01 · Márquez',
    yearSortKey: 1,
    chapterCode: 'Eng Ch 01',
    title: 'I Sell My Dreams — Gabriel García Márquez',
    shortTitle: 'I Sell My Dreams',
    overview: 'Magical realism in Havana & Vienna: Frau Frieda uses prophetic dreams to survive until a tidal wave hits.',
    dioramaKind: 'cinema-stage',
    accentHex: '#a78bfa',
    timelineEvents: [
      { date: 'Opening', title: 'Havana Hotel Riviera Wave', detail: 'A massive wave crashes into a car, revealing a woman wearing a gold snake ring.' },
      { date: '1930s Vienna', title: 'Frau Frieda’s Survival Pact', detail: 'Young Colombian sells her prophetic dreams to a superstitious Viennese family.' },
      { date: 'Barcelona', title: 'Pablo Neruda Dinner', detail: 'Frieda warns Neruda he dreamed of her; Neruda laughs off dream-selling.' },
      { date: 'Climax', title: 'Prophecy Fulfilled in Death', detail: 'The Havana wave claims the very woman who trusted only dreams.' },
    ],
    hinglish: {
      tagline: 'Magical Realism · Frau Frieda’s Snake Ring · Vienna to Pablo Neruda & Havana Wave',
      storyExplainer:
        'Gabriel García Márquez ki yeh kahani Magical Realism ka classic example hai! Frau Frieda apne sapne bech kar ameer Viennese parivar ke yahan raj karti hai—unke ghar ko bomb se bachati hai, Pablo Neruda se milti hai, aur aakhir mein Havana ke samudra ki ek wave uski zindagi aur gold snake ring ko saamne le aati hai.',
      timelineNarration:
        'Havana ke hotel car crash se flashback shuru hokar Vienna ke 1930s, Barcelona mein Neruda se mulaqat aur aakhir mein circle complete hota hai.',
    },
    topics: [
      {
        id: 'frau-frieda-magical-realism',
        title: 'Frau Frieda & Magical Realism',
        subtitle: 'Snake Ring · Vienna Survival · Prophetic Power',
        marksTag: '5 Marks Favourite',
        intro: 'Márquez blends everyday realism with uncanny prophecy to satirise superstition, exile, and human vulnerability.',
        threeMarkPoints: [
          [seg('Frau Frieda (from Quindío, Colombia)', true), seg(' transforms survival in exile into a profession by claiming '), seg('premonitory dreams', true), seg('.')],
          [seg('In Vienna, she secures food and lifelong wealth after her dream predicts a '), seg('family danger/death', true), seg('—earning control over the household.')],
          [seg('Gold Serpent Ring with emerald eyes', true), seg(' becomes the symbolic motif connecting her Vienna past to the fatal '), seg('Havana Riviera tidal wave', true), seg('.')],
        ],
        fiveMarkPoints: [
          [seg('Narrative frame', true), seg(': Begins and ends with the crashed car in Havana, using flashback to reveal Frieda’s enigmatic rise and ironic end.')],
        ],
        mnemonicTitle: 'FF-VNH',
        mnemonic: 'Frau Frieda (Snake Ring) -> Vienna Family -> Neruda (Barcelona) -> Havana Wave',
        mcq: {
          question: 'Which personal ornament helped the narrator recognise Frau Frieda’s body in the Havana hotel crash?',
          options: ['A pearl necklace', 'A gold ring shaped like a serpent with emerald eyes', 'A silver pocket watch', 'A Viennese brooch'],
          correctIndex: 1,
          explanation: 'The narrator recognised the unmistakable gold serpent ring with emerald eyes worn on her finger.',
        },
        hinglish: {
          intro: 'Frau Frieda ne apni "dreams bechne ki kala" ko exile mein survival aur power ka tool bana liya tha.',
          points: [
            'Vienna mein jab uske sapne ke mutabik ek family member ki maut hui, toh poore ghar ne uspar bharosa karke use apni "oracular guardian" bana liya.',
            'Gold Snake Ring with emerald eyes poori story ka central symbol hai.',
            'Irony: Jo aurat sabko aane wale khatre se bachati thi, khud Havana ki sudden sea wave mein car ke andar maari gayi.',
          ],
          examTip: 'Board answers mein "Magical Realism" aur "Gold Serpent Ring motif" zaroor underline karein.',
        },
      },
      {
        id: 'neruda-skepticism-craft',
        title: 'Pablo Neruda Episode & Narrative Irony',
        subtitle: 'Rational Poet vs Dream-Seller · Superstition',
        marksTag: '3 & 5 Marks',
        intro: 'Even Chile’s Nobel poet Neruda becomes entangled in the playful clash between poetic imagination and superstition.',
        threeMarkPoints: [
          [seg('At Barcelona', true), seg(', Frieda warns '), seg('Pablo Neruda', true), seg(' not to eat until she sleeps—then claims he dreamed of her.')],
          [seg('Neruda politely dismisses dream divination, insisting '), seg('"Only poetry is clairvoyant"', true), seg(', contrasting rational craft with superstition.')],
          [seg('The narrator refuses to reveal Frieda’s death in Havana only in memory of her '), seg('lonely exile and stubborn faith', true), seg('.')],
        ],
        fiveMarkPoints: [
          [seg('Theme', true), seg(': People buy dreams not because they are true, but because uncertainty in turbulent times creates a market for certainty.')],
        ],
        mnemonicTitle: 'POET-IRONY',
        mnemonic: 'Neruda: "Only poetry is clairvoyant" | Irony: Dream-seller never foresaw her own Havana wave',
        mcq: {
          question: 'Why did Pablo Neruda tell the narrator that he did not believe in prophetic divination of dreams?',
          options: [
            'He never slept during sea voyages',
            'He maintained that "only poetry is clairvoyant"',
            'He thought Frau Frieda was a Viennese spy',
            'He preferred astrological charts over dreams',
          ],
          correctIndex: 1,
          explanation: 'Neruda wittily remarked that "only poetry is clairvoyant", distancing himself from superstitious dream-selling.',
        },
        hinglish: {
          intro: 'Barcelona mein Pablo Neruda aur Frau Frieda ki meeting dikhati hai ki poetry aur superstition mein kya farq hai.',
          points: [
            'Frieda ne kaha ki usne Neruda ke baare mein sapna dekha—Neruda ne muskura kar kaha ki "sirf poetry bhavishya dekhti hai, sapne nahi".',
            'Márquez dikhate hain ki Europe ke log yudh aur dar ke daur mein kisi bhi "hope ya prophecy" ko kharidne ko taiyar the.',
            'Ending ironic hai: Jiske sapne sabko bachate the, woh khud Havana ki car mein doob gayi.',
          ],
          examTip: 'Quote "Only poetry is clairvoyant" 3-mark character question mein bahut high marks dilata hai.',
        },
      },
    ],
  }),

  buildSubjectChapter({
    id: 'eng-02-eveline',
    subject: 'english-elective',
    themeNumber: 2,
    part: 'stories',
    partLabel: 'Short Stories',
    eraLabel: 'Story 02 · Joyce',
    yearSortKey: 2,
    chapterCode: 'Eng Ch 02',
    title: 'Eveline — James Joyce',
    shortTitle: 'Eveline',
    overview: 'Dublin paralysis vs Buenos Aires escape: Eveline’s agonising choice at the North Wall quay between duty and Frank.',
    dioramaKind: 'dialogue-theatre',
    accentHex: '#a78bfa',
    timelineEvents: [
      { date: 'Dusk Window', title: 'Dusty Room & Childhood Memories', detail: 'Eveline sits by the window recalling her father, mother, and dead brother Ernest.' },
      { date: 'Two Letters', title: 'Duty to Father vs Escape with Frank', detail: 'Holds farewell letters for Harry and her abusive father while planning to elope.' },
      { date: 'Organ Grinder', title: 'Promise to Dying Mother', detail: 'Street organ reminds her of her vow "to keep the home together as long as she could".' },
      { date: 'North Wall Quay', title: 'Paralysis at the Iron Railing', detail: 'Frank calls "Come!" from the boat, but Eveline grips the railing like a helpless animal.' },
    ],
    hinglish: {
      tagline: 'Dublin Paralysis · Frank & Buenos Aires · Mother’s Vow · Helpless Animal at North Wall',
      storyExplainer:
        'James Joyce ke "Dubliners" ki sabse emotional kahani! 19 saal ki Eveline apne gusse wale pita aur thaka dene wale kaam se bach kar sailor Frank ke saath Buenos Aires bhagna chahti hai. Par dock par pahunchte hi uski maa ka waada aur anjaan duniya ka dar usse pathar bana deta hai—yehi Joyce ki "Paralysis" hai.',
      timelineNarration:
        'Khidki par baithkar bachpan yaad karne se lekar street organ par maa ki kasam aur aakhir mein North Wall quay par Frank ko chhodne tak ek sham ki kahani.',
    },
    topics: [
      {
        id: 'eveline-conflict-promise',
        title: 'Eveline’s Dilemma & The Promise to Her Mother',
        subtitle: 'Abusive Father · Store Drudgery · Dust Motif',
        marksTag: '5 Marks Favourite',
        intro: 'Joyce maps Eveline’s interior monologue as nostalgia, filial guilt, and fear battle her longing for respect.',
        threeMarkPoints: [
          [seg('The "Dust" Motif', true), seg(': Every room holds familiar yellow photographs and dust—symbolising stagnation in early 20th-century Dublin.')],
          [seg('Push Factors', true), seg(': Underpaid shop bullying by Miss Gavan, handing over wages to her '), seg('drunk, bullying father', true), seg(', and caring for two young children.')],
          [seg('Vow to Her Mother', true), seg(': Hearing a '), seg('street organ', true), seg(' triggers the memory of her mother’s pathetic madness and Eveline’s deathbed promise '), seg('"to keep the home together"', true), seg('.')],
        ],
        fiveMarkPoints: [
          [seg('Frank', true), seg(' represents warmth, music ('), seg('The Bohemian Girl', true), seg('), and dignity in distant '), seg('Buenos Aires', true), seg('—yet feels unreal against ingrained duty.')],
        ],
        mnemonicTitle: 'D-P-F',
        mnemonic: 'Dust (Stagnation) · Promise (Mother’s deathbed) · Frank (Buenos Aires escape)',
        mcq: {
          question: 'Which sound outside the window triggers Eveline’s painful memory of her dying mother’s last night?',
          options: ['Church bells chiming midnight', 'A street organ playing an Italian air', 'A steamboat whistle at the quay', 'Her father knocking on the door'],
          correctIndex: 1,
          explanation: 'A melancholy Italian street organ outside recalls the exact evening her mother died.',
        },
        hinglish: {
          intro: 'Eveline ghar chhodna toh chahti hai, par ghar ki "dhool" aur maa ke waade ne uske pair baandh rakhe hain.',
          points: [
            'Ghar mein uske father uski salary chheen lete hain aur store mein Miss Gavan usse daantti hain.',
            'Sailor Frank usse izzat aur pyaar ke saath Buenos Aires le jaane ka vaada karta hai.',
            'Par street organ ki aawaz sunte hi usse maa ka aakhiri din aur apni kasam ("keep the home together") yaad aa jaati hai.',
          ],
          examTip: 'Joyce’s "Dust" symbol aur "Stream of Consciousness" technique answer mein zaroor likhna.',
        },
      },
      {
        id: 'north-wall-paralysis',
        title: 'Climax at North Wall Quay: Moral & Emotional Paralysis',
        subtitle: 'Iron Railing · Helpless Animal · Stream of Consciousness',
        marksTag: '5 Marks',
        intro: 'At the moment of departure, fear of the unknown ocean overwhelms Eveline’s will, freezing her into total passivity.',
        threeMarkPoints: [
          [seg('At '), seg('North Wall Station', true), seg(', amid soldiers and luggage, the ship blows a '), seg('mournful whistle', true), seg(' into the mist.')],
          [seg('Panic transforms liberation into drowning: '), seg('"All the seas of the world tumbled about her heart"', true), seg('—she fears Frank will drown her.')],
          [seg('Final Image', true), seg(': Eveline grips the '), seg('iron railing', true), seg(' with both hands, giving Frank '), seg('"no sign of love or farewell or recognition"', true), seg('—like a '), seg('helpless animal', true), seg('.')],
        ],
        fiveMarkPoints: [
          [seg('Dubliners Theme', true), seg(': Physical escape fails because psychological '), seg('paralysis', true), seg(' keeps Irish youth trapped in oppressive tradition.')],
        ],
        mnemonicTitle: 'IRON-SEA',
        mnemonic: 'North Wall Quay -> All seas tumbled -> Iron railing -> "Helpless animal" (No sign of farewell)',
        mcq: {
          question: 'How does James Joyce describe Eveline’s face at the very end when Frank boards the boat alone?',
          options: [
            'Smiling hopefully at the dawn',
            'Passive, like a helpless animal with no sign of love or farewell',
            'Angry and shouting back at her father',
            'Calmly waving a white handkerchief',
          ],
          correctIndex: 1,
          explanation: 'Joyce’s haunting final simile compares her frozen expression to a passive, helpless animal.',
        },
        hinglish: {
          intro: 'Dock par pahunch kar bhi Eveline boat mein kadam nahi rakh paati—yehi Joyce ki "Moral Paralysis" hai.',
          points: [
            'Station ke shor aur boat ki whistle sunte hi usse lagta hai ki samudra ki lehrein usse duba dengi.',
            'Frank chilla kar bulata hai "Come! Eveline!", par woh thande iron railing ko dono haathon se jakad leti hai.',
            'Last line mein uske chehre par na pyaar tha, na alvida—bilkul ek "helpless animal" jaisi bebashi.',
          ],
          examTip: 'Final quote "like a helpless animal" aur "Paralysis" keyword character analysis mein 100% kaam aate hain.',
        },
      },
    ],
  }),

  buildSubjectChapter({
    id: 'eng-03-wedding-brownsville',
    subject: 'english-elective',
    themeNumber: 3,
    part: 'stories',
    partLabel: 'Short Stories',
    eraLabel: 'Story 03 · Singer',
    yearSortKey: 3,
    chapterCode: 'Eng Ch 03',
    title: 'A Wedding in Brownsville — Isaac Bashevis Singer',
    shortTitle: 'Wedding in Brownsville',
    overview: 'Holocaust trauma meets Brooklyn life: Dr. Solomon Margolin attends a wedding and confronts the ghost of his lost youth, Raizel.',
    dioramaKind: 'literary-prism',
    accentHex: '#a78bfa',
    timelineEvents: [
      { date: 'Brooklyn', title: 'Dr. Margolin Rides Through Snow', detail: 'Successful doctor heads reluctantly to a Senciminer townsfolk wedding.' },
      { date: 'Marriage', title: 'Cold Bond with Gretl', detail: 'Recalls his childless marriage to German-born Gretl and his lost hometown Sencimin.' },
      { date: 'Wedding Hall', title: 'Encounter with Sylvia / Raizel', detail: 'Past lovers and wartime massacres blur reality inside the noisy Brownsville hall.' },
      { date: 'Revelation', title: 'Alive Among the Dead?', detail: 'Margolin asks: "If we are dead, then I am dead too"—bridging two worlds.' },
    ],
    hinglish: {
      tagline: 'Dr Solomon Margolin · Sencimin Loss · Gretl vs Raizel · Holocaust Survivor Guilt',
      storyExplainer:
        'Isaac Bashevis Singer ki yeh kahani ek Holocaust survivor Dr. Solomon Margolin ke dil ke dard ko dikhati hai. New York mein successful doctor banne ke baad bhi woh apne purane Polish gaon Sencimin aur bachpan ki mohabbat Raizel ko nahi bhoola. Ek shaadi mein purane logon ko dekh kar past aur present aapass mein ghul jaate hain.',
      timelineNarration:
        'Cadillac mein shaadi ke liye nikalne se lekar apni patni Gretl ke saath rishte ki thandak aur Brownsville wedding hall mein Raizel/Sylvia ki miraculous vision tak.',
    },
    topics: [
      {
        id: 'margolin-memory-loss',
        title: 'Dr. Margolin’s Alienation & Lost Sencimin',
        subtitle: 'New York Success vs Survivor Guilt · Gretl',
        marksTag: '5 Marks',
        intro: 'Beneath his gleaming Cadillac and Brooklyn clinic, Margolin carries survivor guilt and spiritual numbness.',
        threeMarkPoints: [
          [seg('Dual Life', true), seg(': Margolin thrives as a wealthy Brownsville physician, yet despises Americanised ostentation and feels an outsider at '), seg('Senciminer society events', true), seg('.')],
          [seg('Marriage to Gretl', true), seg(': His second marriage to a Gentile German nurse feels polite yet sterile—especially after his sister and kin perished in '), seg('Nazi camps', true), seg('.')],
          [seg('Flashbacks of Sencimin', true), seg(' evoke Hasidic roots, Talmudic wonder, and '), seg('Raizel', true), seg('—the intellectual sweetheart murdered in the Holocaust.')],
        ],
        fiveMarkPoints: [
          [seg('Contrast', true), seg(': Warm Yiddish folklore and moral depth of Old Europe clash with shallow material assimilation in post-war New York.')],
        ],
        mnemonicTitle: 'SM-GR',
        mnemonic: 'Solomon Margolin -> Sencimin (Lost past) -> Gretl (Cold present) -> Raizel (True memory)',
        mcq: {
          question: 'Why did Dr. Solomon Margolin feel deeply alienated despite his financial success in New York?',
          options: [
            'He lost his medical licence',
            'He carried survivor guilt and grief over his slaughtered Sencimin family and lost love Raizel',
            'Gretl forced him to move back to Warsaw',
            'He disliked practicing medicine',
          ],
          correctIndex: 1,
          explanation: 'Holocaust grief, survivor guilt, and nostalgia for Sencimin alienated him from shallow suburban life.',
        },
        hinglish: {
          intro: 'Dr. Margolin bahar se ameer aur kamyab hain, par andar se woh aaj bhi apne tabah hue Polish gaon Sencimin mein atke hain.',
          points: [
            'Woh apni German patni Gretl ke saath rehte hain, par unki shaadi mein dil ka sukoon aur bachche nahi hain.',
            'Senciminer logon ki shaadi mein jaane ka unka bilkul mann nahi tha kyunki wahan ki dikhawa-bazi unhein chubhti thi.',
            'Unke mann mein sabse gehri yaad Raizel ki hai—jisse woh kabhi sacha pyaar karte the aur jise Nazis ne maar diya.',
          ],
          examTip: '"Holocaust trauma" aur "Old-world warmth vs New York materialism" contrast zaroor likhna.',
        },
      },
      {
        id: 'brownsville-wedding-vision',
        title: 'The Wedding Hall Vision: Past Meets Present',
        subtitle: 'Raizel/Sylvia · Spectral Ending · Grief',
        marksTag: '3 & 5 Marks',
        intro: 'Amid noisy wedding music, Margolin confronts his past through a surreal encounter that blurs life, memory, and death.',
        threeMarkPoints: [
          [seg('Inside the hall, Margolin feels trapped among '), seg('ageing, scarred survivors', true), seg(' pretending normalcy over unspoken trauma.')],
          [seg('Meeting '), seg('Raizel (or Sylvia)', true), seg(': When he recognises the woman from his youth, she reminds him '), seg('everyone in Sencimin was killed—and asks if he too crossed over', true), seg('.')],
          [seg('Ending ambiguity', true), seg(': Whether hallucination, dream, or miracle, the encounter heals his numbness by reconnecting him with '), seg('spiritual continuity beyond death', true), seg('.')],
        ],
        fiveMarkPoints: [
          [seg('Singer’s signature style', true), seg(': Blends gritty Brooklyn realism with mystical Yiddish folklore where memory refuses to stay buried.')],
        ],
        mnemonicTitle: 'BR-VISION',
        mnemonic: 'Brownsville Hall -> Scarred Survivors -> Raizel Vision -> Spiritual Continuity',
        mcq: {
          question: 'What is the central ambiguity at the climax of "A Wedding in Brownsville"?',
          options: [
            'Whether the bride will cancel the ceremony',
            'Whether Margolin’s conversation with Raizel is a real reunion, hallucination, or spectral encounter',
            'Whether Margolin wins the Brooklyn election',
            'Whether Gretl arrives from Berlin',
          ],
          correctIndex: 1,
          explanation: 'Singer leaves the surreal meeting with Raizel deliberately poised between psychological vision and mystical folklore.',
        },
        hinglish: {
          intro: 'Shaadi ke shor aur naach-gaane ke beech Margolin ki mulaqat ek aisi aurat se hoti hai jo unke mar chuke past ko zinda kar deti hai.',
          points: [
            'Hall mein har survivor bahar se has raha hai, par andar se sabke parivar ujad chuke hain.',
            'Margolin ko wahan apni purani mohabbat Raizel dikhti hai—jo batati hai ki sab toh mar chuke hain, phir kya woh bhi ek ghost hai?',
            'Singer story ko mysterious chhodte hain—ki pyaar aur yaadein maut se bhi badi hoti hain.',
          ],
          examTip: 'Story ke ambiguous ending ko "blending realism with mystical vision" kehkar explain karein.',
        },
      },
    ],
  }),

  buildSubjectChapter({
    id: 'eng-04-tomorrow',
    subject: 'english-elective',
    themeNumber: 4,
    part: 'stories',
    partLabel: 'Short Stories',
    eraLabel: 'Story 04 · Conrad',
    yearSortKey: 4,
    chapterCode: 'Eng Ch 04',
    title: 'Tomorrow — Joseph Conrad',
    shortTitle: 'Tomorrow',
    overview: 'Captain Hagberd’s delusional obsession with "Tomorrow" collides with Bessie Carvil’s quiet endurance when Harry actually returns.',
    dioramaKind: 'corridor-canal',
    accentHex: '#a78bfa',
    timelineEvents: [
      { date: 'Colebrook', title: 'Captain Hagberd Moves to Town', detail: 'Retired skipper settles near blind Carvil and his daughter Bessie to wait for his runaway son Harry.' },
      { date: 'Obsession', title: 'Every Day Is "Just Tomorrow"', detail: 'Hagberd hoards furniture, digs his yard, and promises Harry will return tomorrow and marry Bessie.' },
      { date: 'Return', title: 'Harry Hagberd Arrives for Real', detail: 'Drifter Harry visits seeking only five pounds, refusing to stay.' },
      { date: 'Collapse', title: 'Illusion Wins Over Reality', detail: 'Hagberd rejects his real son as an imposter; Bessie breaks down seeing every "tomorrow" gone.' },
    ],
    hinglish: {
      tagline: 'Captain Hagberd · "Every Day Is Tomorrow" · Bessie Carvil · Runaway Harry Returns',
      storyExplainer:
        'Joseph Conrad ki yeh kahani "jhooti umeed (illusion)" ke khatre ko dikhati hai! Retired Captain Hagberd ko lagta hai uska bhagoda beta Harry "kal (Tomorrow)" zaroor lautega aur Bessie se shaadi karega. Jab asli Harry sach mein aata hai, toh budha baap use pehchanne se hi inkaar kar deta hai—kyunki sach uske sapne se alag tha!',
      timelineNarration:
        'Colebrook mein Hagberd ke basne aur roz "Tomorrow" ki rat lagane se lekar blind Carvil aur Bessie ki seva, Harry ke lautne aur budhe baap ke inkaar tak tragic climax.',
    },
    topics: [
      {
        id: 'hagberd-illusion-bessie',
        title: 'Captain Hagberd’s "Tomorrow" & Bessie’s Endurance',
        subtitle: 'Colebrook · Blind Carvil · Hope vs Delusion',
        marksTag: '5 Marks Favourite',
        intro: 'For Bessie, trapped tending a tyrannical blind father, Hagberd’s comforting fantasy becomes an emotional lifeline.',
        threeMarkPoints: [
          [seg('Captain Hagberd', true), seg(' arrives in '), seg('Colebrook', true), seg(' convinced his runaway son '), seg('Harry', true), seg(' will return '), seg('"just tomorrow"', true), seg('—using that mantra to hold off madness.')],
          [seg('Bessie Carvil', true), seg(' patiently endures her '), seg('blind, ill-tempered father', true), seg(' and listens kindly to Hagberd’s monologue, sharing a fragile hope of rescue.')],
          [seg('Symbolism', true), seg(': Hagberd’s endless '), seg('spade-digging in the garden', true), seg(' mirrors futile waiting while real life slips away.')],
        ],
        fiveMarkPoints: [
          [seg('Theme', true), seg(': Conrad contrasts soothing '), seg('illusion', true), seg(' ("every tomorrow is safe") against harsh '), seg('reality', true), seg(' that shatters self-deception.')],
        ],
        mnemonicTitle: 'HCB-T',
        mnemonic: 'Hagberd (Tomorrow) · Carvil (Blind tyrant) · Bessie (Patient hope)',
        mcq: {
          question: 'Why did Captain Hagberd keep repeating the word "Tomorrow" to everyone in Colebrook?',
          options: [
            'He planned to sell his cottage next morning',
            'He lived in an obsessive delusion that his runaway son Harry would return the very next day',
            'He wanted Bessie to travel to London',
            'He had forgotten the days of the week',
          ],
          correctIndex: 1,
          explanation: 'Repeating "Tomorrow" preserved Hagberd’s comforting fantasy that Harry was always one day away from returning.',
        },
        hinglish: {
          intro: 'Colebrook town mein sab Captain Hagberd ko pagal samajhte hain, par sirf Bessie uski kahani pyaar se sunti hai.',
          points: [
            'Bessie apne andhe aur gusse wale baap Mr. Carvil ki seva karte-karte apni jawani kharch kar rahi hai.',
            'Hagberd kehta hai uska beta Harry "Tomorrow" aayega aur Bessie se shaadi karega—is baat se Bessie ko bhi thoda sahara milta hai.',
            'Hagberd ka garden khodna dikhata hai ki woh samay kaatne ke liye meaningless kaam mein uljha hai.',
          ],
          examTip: 'Bessie ka character sketch (sacrifice, patience, crushed hope) aur "Tomorrow" motif 5-mark ke liye ready rakho.',
        },
      },
      {
        id: 'harry-return-rejection',
        title: 'Harry’s Return & The Irony of Rejection',
        subtitle: 'Reality vs Fantasy · Imposter Cry · Shattered Hope',
        marksTag: '5 Marks',
        intro: 'When the flesh-and-blood Harry returns as a cynical wanderer, his father disowns him to protect the idealised son in his mind.',
        threeMarkPoints: [
          [seg('Harry Hagberd returns', true), seg(' not as a dutiful bridegroom, but as a restless '), seg('vagrant seeking a quick five-pound loan', true), seg('.')],
          [seg('Bessie begs Harry to stay or at least tell the truth gently, yet recognises he '), seg('cannot be caged by Colebrook or his father', true), seg('.')],
          [seg('Climax', true), seg(': Hagberd chases Harry away shouting '), seg('"You are not my son!"', true), seg('—preferring a phantom "tomorrow" over an imperfect real son.')],
        ],
        fiveMarkPoints: [
          [seg('Final agony', true), seg(': Left alone beside blind Carvil’s screaming voice, Bessie weeps because '), seg('"every day is tomorrow" has finally died', true), seg('.')],
        ],
        mnemonicTitle: 'HARRY-5',
        mnemonic: 'Harry seeks £5 -> Rejects stay -> Father yells "Not my son!" -> Illusion kills Bessie’s hope',
        mcq: {
          question: 'How does Captain Hagberd react when he actually sees his adult son Harry outside his cottage?',
          options: [
            'He warmly invites him inside to meet Bessie',
            'He refuses to recognise him and chases him away to preserve his "tomorrow" fantasy',
            'He immediately gives Harry all his savings',
            'He leaves Colebrook forever with Harry',
          ],
          correctIndex: 1,
          explanation: 'Because the real Harry refuses to fit his idealised dream, Hagberd denounces him as an imposter.',
        },
        hinglish: {
          intro: 'Story ka sabse bada jhatka tab lagta hai jab asli Harry laut kar aata hai, aur uska baap use ghar se bhaga deta hai!',
          points: [
            'Asli Harry ek azaad ghumakkad (drifter) hai jo bas £5 udhaar lene aaya tha—woh kisi gaon ya shaadi mein bandhna nahi chahta.',
            'Jab Hagberd ko lagta hai yeh Harry uske sapne jaisa nahi hai, toh woh chilla kar use jhoota keh deta hai.',
            'Bessie samajh jaati hai ki Harry toh gaya aur ab budhe ka "Tomorrow" bhi hamesha ke liye ek jhoot saabit ho gaya.',
          ],
          examTip: 'Yeh line zaroor quote karein: Hagberd chooses his "imagined tomorrow" over the "imperfect today".',
        },
      },
    ],
  }),

  buildSubjectChapter({
    id: 'eng-05-one-cm',
    subject: 'english-elective',
    themeNumber: 5,
    part: 'stories',
    partLabel: 'Short Stories',
    eraLabel: 'Story 05 · Bi Shu-min',
    yearSortKey: 5,
    chapterCode: 'Eng Ch 05',
    title: 'One Centimetre — Bi Shu-min',
    shortTitle: 'One Centimetre',
    overview: 'A mother’s integrity vs a single ticket rule: Tao Ying fights to defend dignity before her young son Xiao Ye.',
    dioramaKind: 'poetic-sundial',
    accentHex: '#a78bfa',
    timelineEvents: [
      { date: 'Bus & Gate', title: '110 cm Free-Entry Rule', detail: 'Tao Ying buys a temple-park ticket after her son Xiao Ye measures just above 110 cm.' },
      { date: 'Confrontation', title: '109 cm Guard Dispute', detail: 'A rude ticket-checker measures Xiao Ye at 112 cm with shoes/hair and brands Tao Ying a cheat.' },
      { date: 'Dignity', title: 'Seeking Official Verification', detail: 'Tao Ying visits the Bureau of Weights & Measures and obtains a precise certificate.' },
      { date: 'Grace', title: 'Returning to Buy a Ticket Anyway', detail: 'When Xiao Ye grows past 110 cm, Tao Ying buys his ticket proudly after winning an apology.' },
    ],
    hinglish: {
      tagline: 'Tao Ying & Xiao Ye · 110 cm Height Rule · Mother’s Self-Respect & Honesty',
      storyExplainer:
        'Chinese writer Bi Shu-min ki yeh dil chhoo lene wali kahani ek gareeb maa Tao Ying ki izzat (self-respect) par hai! Park ke guard ne uske bete Xiao Ye ki height 1 centimetre zyada naap kar maa ko jhoota kaha. Maa ne bete ki nazar mein apni imaandari bachane ke liye poori ladai ladi—sirf paise ke liye nahi, balki values ke liye!',
      timelineNarration:
        '110 cm free ticket rule se shuru hui behas, rude guard ke ilzaam, Weights & Measures office ki proof, aur aakhir mein Tao Ying ka sach aur garv ke saath khud ticket kharidna.',
    },
    topics: [
      {
        id: 'tao-ying-dignity',
        title: 'Tao Ying’s Struggle for Maternal Integrity',
        subtitle: '110 cm Threshold · Guard Confrontation · Xiao Ye',
        marksTag: '5 Marks Favourite',
        intro: 'Even though Tao Ying lives frugally, protecting her moral example in her son’s eyes matters far more than a coin.',
        threeMarkPoints: [
          [seg('Tao Ying', true), seg(' measures Xiao Ye carefully at home so he stays honest under the '), seg('110 cm free-child rule', true), seg('.')],
          [seg('At the temple-park gate, an arrogant guard measures Xiao Ye roughly (counting hair/cap) and humiliates Tao Ying as '), seg('dishonest before her child', true), seg('.')],
          [seg('Moral motivation', true), seg(': She refuses to let her son believe his mother is petty or deceitful just over '), seg('one centimetre', true), seg('.')],
        ],
        fiveMarkPoints: [
          [seg('Parenting theme', true), seg(': Children absorb honesty not from lectures, but by watching how parents uphold dignity under unfairness.')],
        ],
        mnemonicTitle: '110-CM',
        mnemonic: '110 cm Rule -> Guard Insult -> Child’s Eyes -> Mother Fights for Dignity',
        mcq: {
          question: 'Why did Tao Ying refuse to drop the dispute over a small park-ticket fee?',
          options: [
            'She wanted a lifetime VIP pass',
            'She wanted to clear her name of dishonesty in her young son Xiao Ye’s eyes',
            'She worked as an inspector at the park',
            'Xiao Ye refused to walk home',
          ],
          correctIndex: 1,
          explanation: 'Tao Ying fought to preserve her moral example and integrity before her son Xiao Ye.',
        },
        hinglish: {
          intro: 'Tao Ying ek hardworking maa hai jo bete ke saamne kabhi jhooti ya chor nahi banna chahti.',
          points: [
            'Ghar par Xiao Ye ki height 110 cm se kam thi, par park gate par guard ne jhoote tarike se naap kar maa ki beizzati ki.',
            'Tao Ying ko ticket ke paise ka dukh nahi tha—dukh is baat ka tha ki uska chhota beta usse jhoota na samajh le.',
            'Ek centimetre sirf height nahi, balki gareeb aur ameer ke beech izzat ki lakir ban gaya.',
          ],
          examTip: '"Integrity in a child’s eyes" phrase is chapter ke har long answer ka core hai.',
        },
      },
      {
        id: 'weights-office-apology',
        title: 'Official Proof & Graceful Resolution',
        subtitle: 'Bureau of Weights · Apology · Buying the Ticket',
        marksTag: '3 & 5 Marks',
        intro: 'By proving the truth scientifically and still paying when Xiao Ye grows, Tao Ying rises above pettiness.',
        threeMarkPoints: [
          [seg('Tao Ying approaches the '), seg('Bureau of Weights and Measures', true), seg(' and obtains an official certificate proving Xiao Ye is '), seg('under 110 cm', true), seg('.')],
          [seg('When park officials write an '), seg('apology and refund/invite', true), seg(', she feels vindicated without malice.')],
          [seg('Climax of Grace', true), seg(': By the next visit, Xiao Ye’s hair/growth puts him at '), seg('110+ cm', true), seg(', so Tao Ying happily '), seg('buys his ticket', true), seg(' and teaches him true fairness.')],
        ],
        fiveMarkPoints: [
          [seg('Character arc', true), seg(': Guard’s bureaucratic cynicism is defeated not by shouting, but by calm perseverance and grace.')],
        ],
        mnemonicTitle: 'WMA-GT',
        mnemonic: 'Weights Office -> Official Proof -> Guard Apology -> Buys Ticket Gracefully',
        mcq: {
          question: 'How did Tao Ying demonstrate her fairness at the end of "One Centimetre"?',
          options: [
            'She sued the park for a large sum',
            'Once Xiao Ye actually grew past 110 cm, she proudly bought a full ticket before entering',
            'She told Xiao Ye to duck under the gate bar',
            'She never visited parks again',
          ],
          correctIndex: 1,
          explanation: 'After receiving the apology, she proudly paid for Xiao Ye’s ticket as soon as he genuinely crossed 110 cm.',
        },
        hinglish: {
          intro: 'Tao Ying ne bina ladaai-jhagde kiye system ke rules se hi apni sachai saabit ki.',
          points: [
            'Woh sarkari Bureau of Weights & Measures gayi aur Xiao Ye ki sahi height ka official proof liya.',
            'Park manager ko aakhirkar maafi maangni padi—isse Xiao Ye ko proud feel hua ki uski maa sachi hai.',
            'Baad mein jab Xiao Ye sach mein bada ho gaya, toh Tao Ying ne khushi se poora ticket kharida!',
          ],
          examTip: 'Bureau of Weights & Measures aur ending mein khud ticket kharidne wala point zaroor mention karein.',
        },
      },
    ],
  }),

  // SECTION B: POETRY (Ch 6-10)
  buildSubjectChapter({
    id: 'eng-06-lecture-shadow',
    subject: 'english-elective',
    themeNumber: 6,
    part: 'poetry',
    partLabel: 'Poetry',
    eraLabel: 'Poem 01 · Donne',
    yearSortKey: 6,
    chapterCode: 'Eng Ch 06',
    title: 'A Lecture Upon the Shadow — John Donne',
    shortTitle: 'Lecture Upon the Shadow',
    overview: 'Metaphysical conceit equating growing love to the sun at noon: morning shadows shrink until noon, then afternoon shadows risk separation.',
    dioramaKind: 'poetic-sundial',
    accentHex: '#c084fc',
    timelineEvents: [
      { date: 'Morning Walk', title: 'Shadows Behind & Disguises', detail: 'As the sun rises, shadows grew—early love needed disguises from the world.' },
      { date: 'Noon Zenith', title: 'Zero Shadows = Brave Love', detail: 'At noon the sun stands overhead: shadows vanish, signifying transparent trust.' },
      { date: 'Warning', title: 'Afternoon Decline', detail: 'If love passes noon, shadows lengthen behind them—blinding both lovers.' },
      { date: 'Resolution', title: 'True Love Has No Afternoon', detail: 'Love must stay at constant noon, or else its "first minute after noon is night".' },
    ],
    hinglish: {
      tagline: 'Metaphysical Conceit · Morning Shadows -> Noon Clarity -> First Minute After Noon Is Night',
      storyExplainer:
        'John Donne ki yeh famous Metaphysical Poem pyaar ko Suraj (Sun) aur Shadows se compare karti hai! Subah jab pyaar naya hota hai, tab chhupana (shadows) padta hai; dopahar (Noon) par suraj sar ke upar hota hai toh koi shadow nahi bachti—matlab poori sachai. Par agar pyaar dopahar ke baad ghatne lage, toh shadow phir lambi hokar rishte ko khatam kar deti hai!',
      timelineNarration:
        '3-hour morning walk se lekar High Noon par shadowless trust aur afternoon decline ki warning tak sun-and-shadow conceit chalta hai.',
    },
    topics: [
      {
        id: 'donne-sun-shadow-conceit',
        title: 'Metaphysical Conceit: Sun, Shadows & High Noon',
        subtitle: 'Morning Disguise · Noon Transparency · Afternoon Night',
        marksTag: '5 Marks Favourite',
        intro: 'Donne delivers a "lecture" on love’s philosophy by mapping human trust onto solar shadow geometry.',
        threeMarkPoints: [
          [seg('Metaphysical Conceit', true), seg(': Compares love’s trajectory to a '), seg('sun dial / walk from morning to noon', true), seg('.')],
          [seg('Morning Shadows', true), seg(' represent early '), seg('cares, fears, and disguises', true), seg(' hiding love from society; at '), seg('Noon', true), seg(', love achieves '), seg('total clarity & zero shadows', true), seg('.')],
          [seg('Famous Paradox', true), seg(': '), seg('"Love is a growing, or full constant light; / And his first minute, after noon, is night."', true)],
        ],
        fiveMarkPoints: [
          [seg('Afternoon contrast', true), seg(': Morning shadows blinded others; afternoon shadows fall '), seg('ahead/behind us, blinding ourselves', true), seg(' into suspicion and decay.')],
        ],
        mnemonicTitle: 'M-N-A',
        mnemonic: 'Morning (Disguises) -> Noon (Pure Trust, 0 Shadow) -> Afternoon (Blinds Us -> Night)',
        mcq: {
          question: 'In Donne’s "A Lecture Upon the Shadow", what does the "noon" position of the sun symbolise?',
          options: [
            'Old age and fading passion',
            'Peak mutual transparency in love with zero shadows of doubt',
            'Public scandal in London',
            'Cold indifference between partners',
          ],
          correctIndex: 1,
          explanation: 'At noon, shadows disappear beneath the walkers, symbolising love at peak honesty and mutual clarity.',
        },
        hinglish: {
          intro: 'John Donne pyaar ko samjhane ke liye "Sun aur Shadow" ka scientific-philosophical comparison use karte hain.',
          points: [
            'Subah ke 3 ghante: Jab suraj neeche tha, hamari shadows lambi thi—yaani pyaar naya tha aur duniya se chhupana padta tha.',
            'High Noon (12 baje): Suraj bilkul upar hai, koi shadow nahi—yaani ab hum mein koi jhooth ya shaq nahi hai.',
            'Warning: Pyaar ko hamesha Noon par rukna chahiye, kyunki dopahar ke baad shadow phir lambi hoti hai aur "first minute after noon is night".',
          ],
          examTip: 'Metaphysical Conceit + exact quote "first minute, after noon, is night" exam mein topper distinction dilata hai.',
        },
      },
      {
        id: 'donne-philosophy-tone',
        title: 'Didactic Tone, Paradox & Poetic Structure',
        subtitle: 'Dramatic Monologue · 26 Lines · Constant Light',
        marksTag: '3 Marks',
        intro: 'Structured like a spoken classroom address ("Stand still, and I will read to thee"), the poem fuses intellect with emotion.',
        threeMarkPoints: [
          [seg('Immediate opening', true), seg(': '), seg('"Stand still, and I will read to thee / A lecture, Love, in love’s philosophy"', true), seg('—a hallmark Donne dramatic conversational opening.')],
          [seg('Two-part Shift', true), seg(': First two stanzas narrate past morning progress; the final stanza pivots to '), seg('future warning', true), seg(' against self-deception.')],
          [seg('Message', true), seg(': Mature love cannot remain static by accident—it demands '), seg('continuous active honesty', true), seg('.')],
        ],
        fiveMarkPoints: [
          [seg('Rhyme & Meter', true), seg(': Controlled irregular lines echoing spoken argument rather than passive lyricism.')],
        ],
        mnemonicTitle: 'STAND-2',
        mnemonic: '"Stand still" opening -> Past Morning vs Future Noon-Night warning',
        mcq: {
          question: 'Which line opens John Donne’s "A Lecture Upon the Shadow" with conversational urgency?',
          options: [
            'In Xanadu did Kubla Khan',
            'Stand still, and I will read to thee',
            'Fly envious Time, till thou run out thy race',
            'When I consider how my light is spent',
          ],
          correctIndex: 1,
          explanation: 'Donne commands his beloved: "Stand still, and I will read to thee / A lecture, Love, in love’s philosophy."',
        },
        hinglish: {
          intro: 'Poem ki shuruat kisi lecture ki tarah hoti hai—isiliye iska title "A Lecture Upon the Shadow" hai.',
          points: [
            '"Stand still" bolkar poet apni beloved ko rokta hai aur 3 ghante ki walk ka matlab samjhata hai.',
            'Morning mein shadows dusron ki aankhon se pyaar chhupati thi; afternoon mein woh khud lovers ki aankhein band kar dengi.',
            'Moral: Sachha pyaar ya toh badhta hai ya Constant Noon light par tika rehta hai.',
          ],
          examTip: 'Donne’s conversational opening ("Stand still...") + analytical tone highlight karein.',
        },
      },
    ],
  }),

  buildSubjectChapter({
    id: 'eng-07-milton-shakespeare',
    subject: 'english-elective',
    themeNumber: 7,
    part: 'poetry',
    partLabel: 'Poetry',
    eraLabel: 'Poem 02 · Milton',
    yearSortKey: 7,
    chapterCode: 'Eng Ch 07',
    title: 'Poems by Milton: On Time & On Shakespear',
    shortTitle: 'Poems by Milton',
    overview: 'John Milton’s twin reflections: eternity conquering greedy Time, and Shakespeare’s "live-long monument" outlasting stone.',
    dioramaKind: 'parliament-pillars',
    accentHex: '#c084fc',
    timelineEvents: [
      { date: '1630', title: 'On Shakespear. 1630', detail: 'Published in the Second Folio (1632): rejects stone tombs for reader’s wonder.' },
      { date: '1633', title: 'On Time', detail: 'Written for a clock-case; challenges "envious Time" to devour only vanity.' },
      { date: 'Contrast', title: 'Mortal vs Immortal', detail: 'Marble pyramids decay while poetic/spiritual truth achieves eternity.' },
      { date: 'Climax', title: 'Triumph Over Death & Chance', detail: '"Triumphing over Death, and Chance, and thee O Time."' },
    ],
    hinglish: {
      tagline: '"Fly Envious Time" (Clock Poem) · "Live-long Monument" (Shakespeare’s Readers = Tomb)',
      storyExplainer:
        'John Milton ki do famous poems ismein hain! Pehli "On Time" mein woh ghadi wale Time ko challenge karte hain ki jaldi bhaag aur duniya ki jhooti cheezein kha le—kyunki aakhir mein Eternity jeetegi. Doosri "On Shakespear" mein woh kehte hain Shakespeare ko kisi patthar ya pyramid ki zaroorat nahi—unka sachha monument unke readers ka hairaan dil hai!',
      timelineNarration:
        '1630 mein "On Shakespear" aur 1633 mein "On Time" likhkar Milton ne art aur soul ki amar shakti (immortality) dikhayi.',
    },
    topics: [
      {
        id: 'milton-on-time',
        title: 'On Time: Defeating Mortal Decay',
        subtitle: 'Clock-Case Ode · Envious Time · Eternity',
        marksTag: '5 Marks',
        intro: 'Addressing Time as a gluttonous old creature, Milton welcomes its speed because Eternity swallows Time itself.',
        threeMarkPoints: [
          [seg('"Fly envious Time, till thou run out thy race"'), seg(' mocks Time’s '), seg('lazy leaden-stepping hours', true), seg(' and calls on it to devour '), seg('merely mortal, false vanity', true), seg('.')],
          [seg('Clock-case imagery', true), seg(': Hours act like heavy plummet weights pulling Time along until its last hour strikes.')],
          [seg('Eternity greets the soul with '), seg('"an individual kiss"', true), seg(', attaining '), seg('"Truth, and Peace, and Love"', true), seg(' beyond '), seg('Death, Chance, and Time', true), seg('.')],
        ],
        fiveMarkPoints: [
          [seg('Paradox', true), seg(': Time destroys itself by consuming all temporary things—leaving timeless spiritual joy intact.')],
        ],
        mnemonicTitle: 'TIME-DCT',
        mnemonic: 'Envious Time -> Eats Vanity -> Eternity’s Kiss -> Triumphs over Death, Chance & Time',
        mcq: {
          question: 'In Milton’s "On Time", what will finally greet the redeemed soul once "envious Time" finishes its race?',
          options: ['Stone monuments', 'Eternity, with Truth, Peace, and Love', 'Shakespeare’s plays', 'Heavy leaden plummets'],
          correctIndex: 1,
          explanation: 'Milton envisions Eternity greeting the soul with Truth, Peace, and Love above Death, Chance, and Time.',
        },
        hinglish: {
          intro: 'Milton ghadi ke samne khade hokar Time se darte nahi, balki usse jaldi khatam hone ko kehte hain!',
          points: [
            'Milton Time ko "envious" aur bhookha kehte hain jo "lazy leaden-stepping hours" se chalta hai.',
            'Time sirf "mortal aur false" (bekar ki shaan-o-shaukat) cheezein kha sakta hai—sacchai ko nahi.',
            'Jab Time khatam hoga, tab Eternity "Truth, Peace aur Love" lekar aayegi aur Death, Chance & Time teeno haar jayenge.',
          ],
          examTip: '"Leaden-stepping hours" aur "Truth, Peace, and Love" quotes zaroor likhna.',
        },
      },
      {
        id: 'milton-on-shakespeare',
        title: 'On Shakespear: A Living Monument in Stone’s Stead',
        subtitle: 'Second Folio 1630 · Star-ypointing Pyramid · Readers',
        marksTag: '5 Marks Favourite',
        intro: 'Milton argues that towering pyramids cannot honour Shakespeare; his effortless genius builds a living tomb inside readers’ hearts.',
        threeMarkPoints: [
          [seg('Rejects physical tombs: Shakespeare needs neither '), seg('"labour of an age in piled stones"', true), seg(' nor a '), seg('"star-ypointing pyramid"', true), seg('.')],
          [seg('His '), seg('"Delphic lines"', true), seg(' flow effortlessly ('), seg('"easy numbers"', true), seg('), turning admiring readers into '), seg('marble statues of astonishment', true), seg('.')],
          [seg('Paradoxical closing', true), seg(': '), seg('"So sepulchered in such pomp dost lie, / That Kings for such a Tomb would wish to die."', true)],
        ],
        fiveMarkPoints: [
          [seg('Contrast with contemporary poets: While slow poets sweat over verses, Shakespeare’s natural flow outlasts stone.')],
        ],
        mnemonicTitle: 'SHAK-PYR',
        mnemonic: 'No Pyramid -> "Delphic lines" -> Readers become Living Marble -> Kings wish to die for this Tomb',
        mcq: {
          question: 'According to Milton’s "On Shakespear", where is William Shakespeare’s real "live-long monument" built?',
          options: [
            'Inside Westminster Abbey',
            'In the wonder and astonishment of his readers’ hearts',
            'Beneath a star-ypointing Egyptian pyramid',
            'At the Globe Theatre brick walls',
          ],
          correctIndex: 1,
          explanation: 'Milton says Shakespeare built himself a living monument in the "wonder and astonishment" of every reader.',
        },
        hinglish: {
          intro: 'Shakespeare ke liye patthar ka maqbara banana unki taarif nahi balki unka chhota-pan hoga!',
          points: [
            'Milton poochhte hain: "Dear son of memory, great heir of fame"—tujhe "star-ypointing pyramid" ki kya zaroorat hai?',
            'Unki "Delphic lines" itni aasani se nikalti hain ki padhne wala insaan hairat se khud ek living marble statue ban jaata hai!',
            'Aakhiri punchline: Aise dil ke maqbare mein dafan hone ke liye bade-bade Kings bhi marne ki khwahish rakhein!',
          ],
          examTip: '"Star-ypointing pyramid" aur "live-long monument" board examiners ke favourite keywords hain.',
        },
      },
    ],
  }),

  buildSubjectChapter({
    id: 'eng-08-blake',
    subject: 'english-elective',
    themeNumber: 8,
    part: 'poetry',
    partLabel: 'Poetry',
    eraLabel: 'Poem 03 · Blake',
    yearSortKey: 8,
    chapterCode: 'Eng Ch 08',
    title: 'Poems by Blake: The Divine Image & The Human Abstract',
    shortTitle: 'Poems by Blake',
    overview: 'William Blake’s Songs of Innocence vs Experience: Mercy, Pity, Peace & Love distorted by Cruelty, Selfishness & Mystery.',
    dioramaKind: 'literary-prism',
    accentHex: '#c084fc',
    timelineEvents: [
      { date: '1789', title: 'Songs of Innocence: The Divine Image', detail: 'Mercy, Pity, Peace, and Love embody both God and the universal human soul.' },
      { date: '1794', title: 'Songs of Experience: The Human Abstract', detail: 'Shows how Pity needs poverty and Peace thrives on mutual fear.' },
      { date: 'Tree Image', title: 'Tree of Mystery Grows in the Brain', detail: 'Humility, Mystery, Deceit, and Raven feed on human guilt—found nowhere in nature.' },
      { date: 'Synthesis', title: 'Two Contrary States of the Soul', detail: 'Pure empathy vs institutional hypocrisy inside human consciousness.' },
    ],
    hinglish: {
      tagline: 'Innocence (Mercy, Pity, Peace, Love) vs Experience (Tree of Mystery Inside Human Brain)',
      storyExplainer:
        'William Blake ki yeh do judwa poems ek hi sikke ke do pehlu hain! "The Divine Image" (1789) mein insaan aur Bhagwan dono Mercy, Pity, Peace aur Love se bane hain. Par "The Human Abstract" (1794) kadwi sachai dikhata hai: jab tak koi garib na ho, Pity nahi hoti; aur insaan ke dimag mein hi hypocrisy ka "Tree of Mystery" ugta hai!',
      timelineNarration:
        '1789 Songs of Innocence (MPPL virtues) aur 1794 Songs of Experience (selfish fear & Tree of Mystery in the human brain) milkar Blake ka vision complete karte hain.',
    },
    topics: [
      {
        id: 'blake-divine-image',
        title: 'The Divine Image (Songs of Innocence, 1789)',
        subtitle: 'Mercy · Pity · Peace · Love · Universal Brotherhood',
        marksTag: '5 Marks',
        intro: 'Blake locates divinity not in a distant sky, but in everyday human compassion across every religion and race.',
        threeMarkPoints: [
          [seg('Four Virtues of Divinity & Humanity', true), seg(': '), seg('Mercy, Pity, Peace, and Love', true), seg('—God is our Father, and Man is His child & care.')],
          [seg('Human Form Divine', true), seg(': '), seg('Mercy has a human heart, Pity a human face, Love the human form divine, and Peace the human dress', true), seg('.')],
          [seg('Religious Inclusivity', true), seg(': Every person—"Turk, Jew, or Heathen"—praying in distress prays to the same '), seg('human form divine', true), seg('.')],
        ],
        fiveMarkPoints: [
          [seg('Theme', true), seg(': Loving humanity across borders equals loving God directly.')],
        ],
        mnemonicTitle: 'MPPL-HFDF',
        mnemonic: 'Mercy (Heart) · Pity (Face) · Love (Form Divine) · Peace (Dress) | Turk, Jew, Heathen',
        mcq: {
          question: 'In Blake’s "The Divine Image", which four virtues unite God and humanity?',
          options: [
            'Cruelty, Fear, Deceit, and Mystery',
            'Mercy, Pity, Peace, and Love',
            'Pride, Power, Law, and Duty',
            'Reason, Science, Order, and Gold',
          ],
          correctIndex: 1,
          explanation: 'Mercy, Pity, Peace, and Love are named repeatedly as both God’s attributes and human virtues.',
        },
        hinglish: {
          intro: 'Blake kehte hain Bhagwan ko mandir ya aasman mein mat dhoondo—Mercy, Pity, Peace aur Love wale har insaan mein God rehta hai.',
          points: [
            'Mercy = Human Heart, Pity = Human Face, Love = Human Form Divine, Peace = Human Dress.',
            'Jab koi musibat mein pray karta hai, toh woh chahe "Turk, Jew ya Heathen" ho, woh usi insani roop wale God se maangta hai.',
            'Moral: Jo insaan se pyaar karta hai, wohi Bhagwan se pyaar karta hai.',
          ],
          examTip: '4 pairings (Mercy-Heart, Pity-Face, Love-Form, Peace-Dress) exact yaad rakhein.',
        },
      },
      {
        id: 'blake-human-abstract',
        title: 'The Human Abstract (Songs of Experience, 1794)',
        subtitle: 'Tree of Mystery · Selfish Peace · Human Brain',
        marksTag: '5 Marks Favourite',
        intro: 'Experience flips Innocence upside down, exposing how society creates poverty to practise pity and fear to maintain "peace".',
        threeMarkPoints: [
          [seg('Cynical Inversion', true), seg(': '), seg('"Pity would be no more / If we did not make somebody Poor"', true), seg(' and Mercy disappears if everyone is happy.')],
          [seg('Mutual Fear brings Peace', true), seg(' until '), seg('Selfish Loves', true), seg(' increase, and '), seg('Cruelty', true), seg(' knits a snare to trap humanity.')],
          [seg('Tree of Mystery', true), seg(': Watered by tears of fake Humility, shaded by '), seg('Deceit', true), seg(', visited by the '), seg('Raven (Death)', true), seg('—Gods seek this tree through Earth & Sea in vain because '), seg('"It grows in the Human Brain"', true), seg('.')],
        ],
        fiveMarkPoints: [
          [seg('Comparison', true), seg(': Innocence sees spontaneous love; Experience exposes institutional religion’s guilt-driven manipulation.')],
        ],
        mnemonicTitle: 'BRAIN-TREE',
        mnemonic: 'Pity needs Poor -> Mutual Fear -> Cruelty Snare -> Tree of Mystery -> "Grows in the Human Brain"',
        mcq: {
          question: 'Where, according to the closing line of "The Human Abstract", does the "Tree of Mystery" actually grow?',
          options: [
            'Deep under the Atlantic Sea',
            'In the Human Brain',
            'Beside the River Thames',
            'In the Garden of Eden',
          ],
          correctIndex: 1,
          explanation: 'Blake closes with the shocking revelation that the Tree of Mystery grows nowhere in nature—"It grows in the Human Brain."',
        },
        hinglish: {
          intro: '"The Human Abstract" dikhata hai ki duniya mein achhai bhi kabhi-kabhi selfish aur nakli hoti hai.',
          points: [
            'Agar hum kisi ko "Poor" na banayein toh "Pity" dikhane ki zaroorat hi na pade; aur agar sab khush hon toh "Mercy" ki zaroorat nahi!',
            'Duniya mein "Peace" bhi aapas ke "Fear" (dar) se aata hai, pyaar se nahi.',
            'Cruelty aur fake Humility milkar ek "Tree of Mystery" ugati hain—jise Bhagwan aur Nature poori duniya mein dhoondte reh jaate hain, kyunki woh "Human Brain" mein ugta hai!',
          ],
          examTip: 'Donon poems ka contrast ("Innocence vs Experience") + closing quote "It grows in the Human Brain" pakka likhein.',
        },
      },
    ],
  }),

  buildSubjectChapter({
    id: 'eng-09-kubla-khan',
    subject: 'english-elective',
    themeNumber: 9,
    part: 'poetry',
    partLabel: 'Poetry',
    eraLabel: 'Poem 04 · Coleridge',
    yearSortKey: 9,
    chapterCode: 'Eng Ch 09',
    title: 'Kubla Khan — S. T. Coleridge',
    shortTitle: 'Kubla Khan',
    overview: 'Romantic dream-vision of Xanadu’s Stately Pleasure-Dome, the sacred river Alph, the Abyssinian maid, and the inspired poet.',
    dioramaKind: 'xanadu-dome',
    accentHex: '#c084fc',
    timelineEvents: [
      { date: '1797 Dream', title: 'Reading Purchas & Opium Vision', detail: 'Coleridge falls asleep reading about Kubla Khan and composes lines in a dream.' },
      { date: '1816', title: 'Published as a Romantic Fragment', detail: 'Interrupted by "a person from Porlock", preserving 54 hypnotic lines.' },
      { date: 'Xanadu', title: 'Pleasure-Dome & Sunless Sea', detail: 'Alph river plunges through "caverns measureless to man" into a lifeless ocean.' },
      { date: 'Finale', title: 'Abyssinian Maid & Honey-Dew', detail: 'If the poet revives her dulcimer song, he can rebuild the dome in air.' },
    ],
    hinglish: {
      tagline: 'Xanadu Pleasure-Dome · Sacred River Alph · Caverns Measureless · Abyssinian Maid',
      storyExplainer:
        'Romanticism ki sabse jaadui poem! S. T. Coleridge ne 1797 mein ek sapne mein dekha ki Mongol emperor Kubla Khan ne Xanadu mein "Stately Pleasure-Dome" banaya, jahan pavitra nadi Alph "caverns measureless to man" se guzarti hai. Aakhir mein poet ek Abyssinian ladki ke dulcimer gaane ko yaad karke kehta hai—main hawa mein hi woh dome bana sakta hoon!',
      timelineNarration:
        '1797 ke dream vision aur Porlock visitor ki rukawat ke baad 1816 mein chhapi yeh 54 lines Romantic Imagination ka pinnacle hain.',
    },
    topics: [
      {
        id: 'xanadu-alph-contrast',
        title: 'Xanadu’s Pleasure-Dome & Sacred River Alph',
        subtitle: 'Sunny Dome · Caves of Ice · Romantic Contrast',
        marksTag: '5 Marks Favourite',
        intro: 'Coleridge fuses architectural order with untamable volcanic nature, pairing opposites like sunlight and ice.',
        threeMarkPoints: [
          [seg('Kubla Khan decrees a '), seg('"stately pleasure-dome" in Xanadu', true), seg(' enclosed by ten miles of fertile walls, gardens, and ancient forests.')],
          [seg('The '), seg('sacred river Alph', true), seg(' bursts violently from a '), seg('deep romantic chasm', true), seg(' like a mighty fountain before sinking into '), seg('caverns measureless to man', true), seg(' and a '), seg('sunless sea', true), seg('.')],
          [seg('Miracle of Opposites', true), seg(': '), seg('"A sunny pleasure-dome with caves of ice!"', true), seg('—uniting order with wild sublimity, while '), seg('"ancestral voices prophesying war"', true), seg(' echo beneath.')],
        ],
        fiveMarkPoints: [
          [seg('Sensory devices', true), seg(': Alliteration ('), seg('"five miles meandering with a mazy motion"', true), seg(') and onomatopoeia create musical hypnosis.')],
        ],
        mnemonicTitle: 'XAN-ALPH',
        mnemonic: 'Xanadu Dome + River Alph -> Romantic Chasm -> Caverns Measureless -> Caves of Ice',
        mcq: {
          question: 'Which poetic oxymoron captures the miraculous reconciliation of opposites in Coleridge’s "Kubla Khan"?',
          options: [
            'A star-ypointing pyramid',
            'A sunny pleasure-dome with caves of ice',
            'The first minute after noon',
            'Human form divine',
          ],
          correctIndex: 1,
          explanation: 'Coleridge highlights the reconciliation of artistic order and wild nature in "A sunny pleasure-dome with caves of ice!"',
        },
        hinglish: {
          intro: 'Xanadu ka mahal ek taraf shant aur sundar hai, toh doosri taraf uske neeche toofani nadi aur barf ki gufaein hain!',
          points: [
            '10 miles ki diwaar ke andar "Stately Pleasure-Dome" bana hai, jahan "Alph" nadi ghumavdaar ("mazy motion") behti hai.',
            'Ek gahri "romantic chasm" se fountain ki tarah paani phoot-ta hai aur "caverns measureless to man" se hota hua "sunless sea" mein girta hai.',
            'Sabse famous line: "A sunny pleasure-dome with caves of ice!"—Romanticism ki shakti jo dhoop aur barf dono ko ek saath dikha de.',
          ],
          examTip: 'Alliteration example ("five miles meandering with a mazy motion") aur "caverns measureless to man" zaroor quote karein.',
        },
      },
      {
        id: 'abyssinian-maid-poet',
        title: 'The Abyssinian Maid & The Inspired Poet',
        subtitle: 'Mount Abora · Flashing Eyes · Honey-Dew',
        marksTag: '5 Marks',
        intro: 'Shifting to first-person vision, Coleridge portrays the poet as a mystical creator touched by divine madness.',
        threeMarkPoints: [
          [seg('A '), seg('"damsel with a dulcimer"', true), seg('—an '), seg('Abyssinian maid', true), seg('—sang of '), seg('Mount Abora', true), seg(' in an earlier vision.')],
          [seg('If the poet can revive her symphony, he will rebuild the '), seg('sunny dome and caves of ice in air', true), seg(' through poetry alone.')],
          [seg('Listeners cry '), seg('"Beware! Beware! / His flashing eyes, his floating hair!"', true), seg('—weaving a sacred circle around the poet who fed on '), seg('honey-dew and the milk of Paradise', true), seg('.')],
        ],
        fiveMarkPoints: [
          [seg('Romantic Ideal', true), seg(': Imagination transcends earthly power—the poet’s song creates what even an emperor’s decree cannot sustain.')],
        ],
        mnemonicTitle: 'MAID-3X',
        mnemonic: 'Dulcimer -> Mount Abora -> Build Dome in Air -> Weave Circle Thrice -> Honey-Dew',
        mcq: {
          question: 'What musical instrument was the Abyssinian maid playing in Coleridge’s vision?',
          options: ['Lute', 'Dulcimer', 'Harp', 'Flute'],
          correctIndex: 1,
          explanation: 'Coleridge describes "A damsel with a dulcimer... singing of Mount Abora."',
        },
        hinglish: {
          intro: 'Poem ke aakhiri hisse mein Coleridge ek raja ki nahi, balki ek inspired "Poet" ki taqat dikhate hain!',
          points: [
            'Poet ko apni ek purani vision yaad aati hai: Ek "Abyssinian maid" dulcimer bajate hue "Mount Abora" ka geet ga rahi thi.',
            'Poet kehta hai: Agar mujhe woh sangeet phir yaad aa jaye, toh main apne shabdon se hi hawa mein woh Dome aur Caves of Ice bana dunga!',
            'Log darr aur izzat se kehte hain: "Beware! His flashing eyes, his floating hair!" kyunki is poet ne "honey-dew aur milk of Paradise" piya hai.',
          ],
          examTip: 'First stanza (Kubla’s earth-dome) vs Final stanza (Poet’s airy dome) comparison topper answer banata hai.',
        },
      },
    ],
  }),

  buildSubjectChapter({
    id: 'eng-10-time-blood',
    subject: 'english-elective',
    themeNumber: 10,
    part: 'poetry',
    partLabel: 'Poetry',
    eraLabel: 'Poem 05 · Modern Trio',
    yearSortKey: 10,
    chapterCode: 'Eng Ch 10',
    title: 'Trees, Wild Swans at Coole, Time & Time Again & Blood',
    shortTitle: 'Trees, Swans, Time & Blood',
    overview: 'Dickinson’s sunlight music, Yeats’ 59 immutable swans, Ramanujan’s jagged watchtowers, and Kamala Das’s decaying ancestral house.',
    dioramaKind: 'earth-canopy',
    accentHex: '#c084fc',
    timelineEvents: [
      { date: 'Dickinson', title: 'Trees: Tassels of the Sun', detail: 'Summer trees sway like orchestras while miniature creatures praise noon.' },
      { date: '1916 Yeats', title: 'The Wild Swans at Coole', detail: '59 swans still fly in pairs 19 years later while the poet’s heart has aged.' },
      { date: 'Ramanujan', title: 'Time and Time Again', detail: 'Clocktowers of memory quarrel out of sync across riots and change.' },
      { date: 'Kamala Das', title: 'Blood: Three Hundred Years Old', detail: 'Great-grandmother’s crumbling ancestral house becomes the poet’s "mother’s mother" duty.' },
    ],
    hinglish: {
      tagline: 'Dickinson (Nature Orchestra) · Yeats (59 Swans) · Ramanujan (Clocks) · Kamala Das (Blood)',
      storyExplainer:
        'Yeh chapter 4 iconic modern poems ka bouquet hai! Emily Dickinson ke "Trees" mein suraj aur hawa concert karte hain; W. B. Yeats ke "Wild Swans" 19 saal baad bhi jawan hain jabki poet boodha ho gaya; A. K. Ramanujan ke shehar ki ghadiyan riots aur waqt ki be-tartibi dikhati hain; aur Kamala Das ka "Blood" ek 300 saal purane ancestral ghar aur Dadi se kiye waade ki kahani hai.',
      timelineNarration:
        'Dickinson ki nature-symphony se Yeats ke 19-year Coole Park memory, Ramanujan ke unsynchronised clocktowers aur Kamala Das ke Malabar family house tak modern verse guzarta hai.',
    },
    topics: [
      {
        id: 'dickinson-yeats-nature',
        title: 'Trees (Dickinson) & The Wild Swans at Coole (Yeats)',
        subtitle: 'Tassels of Light · 59 Swans · Ageing vs Permanence',
        marksTag: '5 Marks',
        intro: 'Both poets celebrate nature’s musical vitality—Dickinson in joyous summer motion, Yeats in aching reflection on ageing.',
        threeMarkPoints: [
          [seg('Emily Dickinson ("Trees")', true), seg(': Trees sway like '), seg('tassels', true), seg(' and '), seg('minstrels', true), seg('; a '), seg('Gnat', true), seg(' conducts the breeze and the Sun wears '), seg('silver clouds', true), seg(' like haughty estate garments.')],
          [seg('W. B. Yeats ("The Wild Swans at Coole")', true), seg(': Returns after '), seg('nineteen autumns', true), seg(' to count '), seg('nine-and-fifty swans', true), seg(' gliding on still October water.')],
          [seg('Contrast', true), seg(': The swans’ hearts '), seg('"have not grown old"', true), seg('—passion and conquest still attend them—while Yeats feels '), seg('"All’s changed"', true), seg(' and wonders where they will fly next.')],
        ],
        fiveMarkPoints: [
          [seg('Clamorous Wings', true), seg(': Yeats watches the swans wheel upward in '), seg('"great broken rings"', true), seg('—symbolising eternal beauty outliving mortal youth.')],
        ],
        mnemonicTitle: '19-59-DY',
        mnemonic: 'Dickinson = Orchestra of Trees/Gnat | Yeats = 19 Autumns + 59 Swans ("Heart not grown old")',
        mcq: {
          question: 'How many autumns had passed since W. B. Yeats first counted the wild swans at Coole Park?',
          options: ['Ten autumns', 'Nineteen autumns', 'Fifty-nine autumns', 'Seven autumns'],
          correctIndex: 1,
          explanation: 'Yeats writes "The nineteenth autumn has come upon me / Since I first made my count" of the 59 swans.',
        },
        hinglish: {
          intro: 'Nature hamesha jawan rehti hai, par insaan waqt ke saath badalta aur thakta hai—yehi Yeats aur Dickinson dikhate hain.',
          points: [
            'Dickinson ke "Trees": Ped jhoomte hain, ek chhota Gnat (keeda) orchestra chalaata hai aur suraj chhup-chhup kar shine karta hai.',
            'Yeats ke "Wild Swans": 19 saal baad bhi Coole Park ki jheel par 59 swans jode mein tair rahe hain—unka dil budha nahi hua!',
            'Par Yeats ka dil ab "sore" (udaas) ho chuka hai—wahi dard unhein swans ki amar sundarta se aur tez mehsoos hota hai.',
          ],
          examTip: '"Nineteen autumns" aur "nine-and-fifty swans" exact numbers MCQ aur answers dono mein aate hain.',
        },
      },
      {
        id: 'ramanujan-das-memory',
        title: 'Time and Time Again & Kamala Das’s "Blood"',
        subtitle: 'Quarrelling Clocktowers · 300-Year House · Legacy',
        marksTag: '5 Marks Favourite',
        intro: 'Ramanujan meditates on fractured urban memory, while Kamala Das confesses guilt over abandoning her great-grandmother’s heritage.',
        threeMarkPoints: [
          [seg('A. K. Ramanujan ("Time and Time Again")', true), seg(': City clocktowers never strike together—some fast, some slow—reflecting '), seg('perennial religious/civic change, riots, and nature’s zig-zag march', true), seg('.')],
          [seg('Kamala Das ("Blood")', true), seg(': As a child, the narrator admired her '), seg('great-grandmother’s boast of "royal blood"', true), seg(' inside a '), seg('300-year-old Nalapat house', true), seg('.')],
          [seg('Guilt & Duty', true), seg(': She vowed to rebuild its crumbling walls when rich, yet grew busy in cities; after her '), seg('great-grandmother’s funeral pyre', true), seg(', she asks forgiveness for letting the '), seg('old house die like an animal', true), seg('.')],
        ],
        fiveMarkPoints: [
          [seg('Central imagery in "Blood"', true), seg(': Contrasts proud aristocratic ancestry against decaying wood, white ants, and modern urban neglect.')],
        ],
        mnemonicTitle: 'CT-300',
        mnemonic: 'Ramanujan = Unsynced Clocktowers + Zig-zag change | Das = 300-yr House + Proud Blood + Guilt',
        mcq: {
          question: 'In Kamala Das’s poem "Blood", how old is the ancestral Nalapat house that the great-grandmother loved?',
          options: ['Fifty years old', 'One hundred years old', 'Three hundred years old', 'One thousand years old'],
          correctIndex: 2,
          explanation: 'Kamala Das explicitly describes her great-grandmother’s crumbling ancestral house as three hundred years old.',
        },
        hinglish: {
          intro: 'Modern Indian poets Ramanujan aur Kamala Das badalte shahron, tut-ti paramparaon aur guilt ko dikhate hain.',
          points: [
            'Ramanujan ("Time & Time Again"): Shehar ke alag-alag clocktowers ek saath nahi bajte—jaise duniya ke dharam, riots aur memories kabhi sync mein nahi rehte.',
            'Kamala Das ("Blood"): Bachpan mein Dadi apne "oldest blood" aur 300 saal purane ghar par garv karti thi; bachi ne waada kiya tha main ameer hokar yeh ghar repair karungi.',
            'Par badi hokar shehar ki life mein woh bhool gayi, aur Dadi ke jalne ke baad usse apne toote hue waade par gehra guilt hota hai.',
          ],
          examTip: 'Kamala Das ka "three hundred years old house" aur "forgive me / That I have let you down" tone highlight karein.',
        },
      },
    ],
  }),

  // SECTION C: NON-FICTION (Ch 11-15)
  buildSubjectChapter({
    id: 'eng-11-freedom',
    subject: 'english-elective',
    themeNumber: 11,
    part: 'non-fiction',
    partLabel: 'Non-Fiction',
    eraLabel: 'Essay 01 · Shaw',
    yearSortKey: 11,
    chapterCode: 'Eng Ch 11',
    title: 'Freedom — George Bernard Shaw',
    shortTitle: 'Freedom (G.B. Shaw)',
    overview: 'Wit and paradox on liberty: nature’s slavery vs man-made slavery, voting illusions, and why absolute freedom is impossible.',
    dioramaKind: 'federal-mosaic',
    accentHex: '#e879f9',
    timelineEvents: [
      { date: 'Definition', title: 'What Is a Perfectly Free Person?', detail: 'No one has ever lived who could do exactly what they liked at all times.' },
      { date: 'Two Slaveries', title: 'Natural Slavery vs Man-Made Slavery', detail: 'We must eat/sleep (Nature), yet rulers also make us work for their idle luxury.' },
      { date: 'Illusion', title: 'Votes Without Real Choice', detail: 'Democracy often lets citizens pick between pre-selected rich party candidates.' },
      { date: 'Solution', title: 'Limit Laws & Equal Leisure', detail: 'True freedom requires fair laws, shared work, and shorter compulsory hours.' },
    ],
    hinglish: {
      tagline: 'Nature’s Slavery (Sleep/Food) vs Man-Made Slavery · Democracy Illusion · Shared Work',
      storyExplainer:
        'George Bernard Shaw bade mazedaar andaz mein poochhte hain: Kya koi insaan 100% free ho sakta hai? Nahi! Kyunki humein sone, khane aur saans lene ke liye Nature ka gulam rehna padta hai. Asli samasya "Man-Made Slavery" hai jahan ameer log gareebon ko apna kaam karne par majboor karte hain—aur vote dene se bhi yeh sach nahi chhupta!',
      timelineNarration:
        'Total freedom ke myth ko tod kar Shaw Nature ki slavery, Man-made class slavery, voting illusion aur 4-hour balanced workday ke ideas rakhte hain.',
    },
    topics: [
      {
        id: 'shaw-natural-manmade-slavery',
        title: 'Natural Slavery vs Man-Made Slavery',
        subtitle: 'Biological Needs · Master-Servant Illusion · Laws',
        marksTag: '5 Marks Favourite',
        intro: 'Shaw exposes how privileged classes disguise economic exploitation using laws, tradition, and patriotic slogans.',
        threeMarkPoints: [
          [seg('Slavery to Nature', true), seg(': Every human must spend a third of life sleeping, eating, and breathing—'), seg('natural slavery cannot be abolished', true), seg(', only eased.')],
          [seg('Man-made Slavery', true), seg(': Clever rulers shift their share of natural labour onto working classes, forcing workers to build '), seg('masters’ leisure', true), seg('.')],
          [seg('Law’s Paradox', true), seg(': Sensible rules (like keeping left in traffic) actually '), seg('create freedom', true), seg(' by preventing chaos, whereas oppressive class laws steal it.')],
        ],
        fiveMarkPoints: [
          [seg('Shaw’s Witty Conclusion', true), seg(': Do not abolish necessary work; '), seg('share work fairly', true), seg(' so everyone gains genuine leisure hours after working.')],
        ],
        mnemonicTitle: 'NM-SLAVE',
        mnemonic: 'Natural Slavery (Eat/Sleep) = Unavoidable | Man-made Slavery (Work for Masters) = Unjust',
        mcq: {
          question: 'Which distinction forms the backbone of George Bernard Shaw’s essay "Freedom"?',
          options: [
            'Freedom of speech vs freedom of silence',
            'Natural slavery to bodily needs vs man-made slavery of working for idle masters',
            'Rural farming vs space exploration',
            'Ancient empires vs digital technology',
          ],
          correctIndex: 1,
          explanation: 'Shaw argues that bodily slavery to Nature is unavoidable, whereas working to feed idle masters is man-made slavery.',
        },
        hinglish: {
          intro: 'Shaw kehte hain koi bhi 100% azaad nahi hai—par hamari ladaai Nature se nahi, doosre insaano ke banaye system se hai.',
          points: [
            'Natural Slavery: Khaana, peena, sona aur saans lena—yeh toh har ameer aur gareeb ko karna hi padega.',
            'Man-made Slavery: Ameer aur ruling class apna mehnat ka hissa bhi gareeb workers par daal deti hai aur khud aish karti hai.',
            'Traffic rules jaise laws azaadi chheente nahi, balki collision rok kar sabko free move karne dete hain!',
          ],
          examTip: 'Natural vs Man-made slavery distinction aur traffic-rule analogy 5-mark answer mein zaroor likhna.',
        },
      },
      {
        id: 'shaw-democracy-satire',
        title: 'Satire on Voting, Press & Educational Propaganda',
        subtitle: 'Illusion of Choice · Free Leisure · Satirical Tone',
        marksTag: '3 & 5 Marks',
        intro: 'With biting Fabian wit, Shaw warns that ballots alone cannot ensure liberty if wealth controls education and media.',
        threeMarkPoints: [
          [seg('Illusion of the Ballot', true), seg(': Ordinary voters are congratulated for being "free", yet may only choose between '), seg('two candidates picked by wealthy party caucuses', true), seg('.')],
          [seg('Press & Schools', true), seg(' often teach citizens to admire their own servitude instead of demanding fair wages and leisure.')],
          [seg('True Measure of Freedom', true), seg(': Having '), seg('secure food, shelter, and abundant leisure hours', true), seg(' where nobody can starve you into submission.')],
        ],
        fiveMarkPoints: [
          [seg('Style', true), seg(': Paradoxical, conversational, sarcastic—forcing readers to laugh before questioning accepted myths.')],
        ],
        mnemonicTitle: 'VOTE-L',
        mnemonic: 'Rich Caucuses -> Illusion of Ballot -> Press Conditioning -> Real Freedom = Shared Leisure',
        mcq: {
          question: 'Why does Shaw compare the ordinary voter’s freedom to choosing a spouse from a locked catalogue?',
          options: [
            'Voting is strictly banned for married citizens',
            'Voters only pick between options pre-selected by wealthy political machines',
            'Elections are held once every century',
            'Only kings hold passports in Europe',
          ],
          correctIndex: 1,
          explanation: 'Shaw satirises elections where citizens feel free while choosing only among candidates backed by elite wealth.',
        },
        hinglish: {
          intro: 'Shaw batate hain ki sirf "Vote daalne ka haq" mil jaane se har aadmi free nahi ban jaata.',
          points: [
            'Elections mein aam aadmi ko lagta hai woh raja chun raha hai, par candidates pehle se hi ameer parties select karti hain.',
            'Media aur schools bhi aksar logon ko yahi sikhate hain ki garib rehna aur ghulami karna normal hai.',
            'Asli azaadi tab aati hai jab har insaan ke paas roti, izzat aur kaam ke baad "free leisure hours" hon.',
          ],
          examTip: 'Shaw’s "Fabian wit & satirical paradox" literary style zaroor mention karein.',
        },
      },
    ],
  }),

  buildSubjectChapter({
    id: 'eng-12-mark-wall',
    subject: 'english-elective',
    themeNumber: 12,
    part: 'non-fiction',
    partLabel: 'Non-Fiction',
    eraLabel: 'Essay 02 · Woolf',
    yearSortKey: 12,
    chapterCode: 'Eng Ch 12',
    title: 'The Mark on the Wall — Virginia Woolf',
    shortTitle: 'Mark on the Wall',
    overview: 'Stream-of-consciousness masterpiece: a tiny dark speck on a white wall launches a meditation on war, history, art, and a snail.',
    dioramaKind: 'literary-prism',
    accentHex: '#e879f9',
    timelineEvents: [
      { date: 'Mid-January', title: 'Spotting the Mark Above Fire', detail: 'Sitting by the winter fire, the narrator notices a round mark six inches above the mantelpiece.' },
      { date: 'Reverie', title: 'Nail, Rose Leaf, or Antiquity?', detail: 'Rather than get up to look, she lets memory roam to lost brooches, dust, and Whitaker’s Table.' },
      { date: 'Satire', title: 'Masculine Order vs Nature', detail: 'Critiques rigid "Whitaker’s Table of Precedency" and patriotic WWI conventions.' },
      { date: 'Punchline', title: 'A Snail on the Wall!', detail: 'Someone complains about buying a newspaper during the war and exclaims: "Ah, the mark on the wall! It was a snail."' },
    ],
    hinglish: {
      tagline: 'Stream of Consciousness · Nail vs Antiquarian vs Wood-Nature · Ending Twist: It Was a Snail!',
      storyExplainer:
        'Virginia Woolf ki yeh modern essay-story bina kisi bade plot ke sirf ek "Mark on the Wall" se poori duniya ghoom leti hai! Narrator aag ke paas baith kar sochti hai woh nishaan keel ka hai ya purane nail ka—aur sochte-sochte duniya ke itihas, war aur society ke rules par sawal uthati hai. Aakhir mein pata chalta hai woh toh ek "Snail" tha!',
      timelineNarration:
        'Winter fire ke saamne mark dekhne se shuru hui Free Association—nail, archaeologist, Whitaker’s Table aur pedon ki zindagi se guzar kar "It was a snail" par khatam hoti hai.',
    },
    topics: [
      {
        id: 'woolf-stream-consciousness',
        title: 'Stream of Consciousness & Shifting Guesses',
        subtitle: 'Nail · Lost Things · Unknowable Reality',
        marksTag: '5 Marks Favourite',
        intro: 'Woolf elevates random inward thought over external action, showing how human minds leap freely across memory and philosophy.',
        threeMarkPoints: [
          [seg('Stream of Consciousness', true), seg(': Observing a tiny '), seg('mark six inches above the mantelpiece', true), seg(', the narrator refuses to rise, preferring mental reverie over dry facts.')],
          [seg('Guesses evolve: First a '), seg('nail', true), seg(' for a miniature portrait, then a '), seg('rose leaf / crack in wood', true), seg(', leading to reflections on '), seg('dust, lost belongings, and rapid modern life', true), seg(' ("swept away like Tube passengers").')],
          [seg('Philosophical insight', true), seg(': Nothing can ever be truly known with certainty—truth is fluid like '), seg('shadows on water', true), seg('.')],
        ],
        fiveMarkPoints: [
          [seg('Feminist & Modernist shift', true), seg(': Challenges Victorian realism’s obsession with "solid facts" and external plot.')],
        ],
        mnemonicTitle: 'N-R-T-S',
        mnemonic: 'Nail -> Rose Leaf -> Tube Metaphor -> Uncertainty -> Snail Twist',
        mcq: {
          question: 'Why does the narrator deliberately avoid standing up immediately to inspect the mark on the wall?',
          options: [
            'She is physically locked in her room',
            'She prefers letting her imagination wander freely rather than killing curiosity with one dull fact',
            'She fears the house will collapse',
            'She has already lost her spectacles',
          ],
          correctIndex: 1,
          explanation: 'Woolf shows how resisting immediate factual verification keeps imaginative meditation alive.',
        },
        hinglish: {
          intro: 'Woolf dikhati hain ki insaan ka dimag ek second mein ek chhote nishaan se poori zindagi ki philosophy par kaise pahunch jaata hai.',
          points: [
            'Stream of Consciousness: Narrator uth kar check karne ke bajaye baithi rehti hai aur ideas ko behne deti hai.',
            'Guesses: Pehle laga keel (nail) hai, phir rose leaf, phir wood mein koi chhed—is beech use London Tube mein chut-ti cheezein yaad aati hain.',
            'Moral: Kisi bhi sach ko 100% pakadna mushkil hai—yahi Modernist writing ki beauty hai.',
          ],
          examTip: '"Stream of Consciousness" aur Tube-passenger metaphor ko answer mein zaroor explain karein.',
        },
      },
      {
        id: 'whitaker-war-snail',
        title: 'Critique of Whitaker’s Precedency, War & The Snail',
        subtitle: 'Masculine Hierarchy · Nature’s Quiet · Twist Ending',
        marksTag: '5 Marks',
        intro: 'Beneath dreamy contemplation lies sharp anti-war satire against rigid hierarchy, ending when a mundane voice breaks the spell.',
        threeMarkPoints: [
          [seg('Satire on '), seg('Whitaker’s Table of Precedency', true), seg(' (Archbishops, Lord Chancellors, Peers): mocks society’s obsession with '), seg('ranking men like rules of a game', true), seg('.')],
          [seg('Contrast with a '), seg('Tree’s Quiet Life', true), seg(': Wood endures rain, owls, and centuries silently—far wiser than '), seg('"the masculine point of view"', true), seg(' driving World War I.')],
          [seg('Anti-climactic Ending', true), seg(': A companion interrupts to curse '), seg('the war and newspapers', true), seg(', casually revealing: '), seg('"Ah, the mark on the wall! It was a snail."', true)],
        ],
        fiveMarkPoints: [
          [seg('Effect of the Snail', true), seg(': Real-world interruption feels jarring yet funny—nature quietly outlasts both war headlines and rigid hierarchies.')],
        ],
        mnemonicTitle: 'WHIT-SNAIL',
        mnemonic: 'Whitaker’s Table (Fake Order) -> Quiet Tree -> War Newspaper -> "It was a snail"',
        mcq: {
          question: 'What does the mysterious "mark on the wall" turn out to be in the final line of Virginia Woolf’s essay?',
          options: ['A rusty picture nail', 'A charcoal smudge', 'A snail', 'A crushed rose petal'],
          correctIndex: 2,
          explanation: 'The essay ends unexpectedly when a companion remarks: "It was a snail."',
        },
        hinglish: {
          intro: 'Woolf ki daydream mein bhi World War I ka dard aur male-dominated society par gehra vyang (satire) chhupa hai.',
          points: [
            'Whitaker’s Table of Precedency par hasi: Society mein Archbishop, Lord Chancellor sabki fake rank bani hai—yeh sab "masculine point of view" ka khel hai.',
            'Is shor aur war ke badle ek Tree ki shant life aur nature zyada meaningful hai.',
            'Shocking Funny Ending: Sabhi gehri soch tab toot-ti hai jab koi aakar kehta hai—"Everything’s moving... Ah, the mark on the wall! It was a snail."',
          ],
          examTip: 'Anti-war undertone + Whitaker’s Table satire + "It was a snail" twist zaroor likhein.',
        },
      },
    ],
  }),

  buildSubjectChapter({
    id: 'eng-13-film-making',
    subject: 'english-elective',
    themeNumber: 13,
    part: 'non-fiction',
    partLabel: 'Non-Fiction',
    eraLabel: 'Essay 03 · Bergman',
    yearSortKey: 13,
    chapterCode: 'Eng Ch 13',
    title: 'Film-making — Ingmar Bergman',
    shortTitle: 'Film-making (Bergman)',
    overview: 'Swedish maestro Ingmar Bergman on cinema as a "dream, music, and magic lantern", film vs literature, and the Cathedral analogy.',
    dioramaKind: 'cinema-stage',
    accentHex: '#e879f9',
    timelineEvents: [
      { date: 'Childhood', title: 'The Magic Lantern at 9 Years Old', detail: 'A tin cinematograph projecting moving light sparks Bergman’s lifelong obsession.' },
      { date: 'Craft', title: 'Cinema as Music & Rhythm', detail: 'Like Bach’s music, film moves directly to emotions bypassing intellect.' },
      { date: 'Contrast', title: 'Film Is Not Literature', detail: 'Script is only a musical score; writing vs filming are completely different.' },
      { date: 'Analogy', title: 'The Chartres Cathedral Artisan', detail: 'Like anonymous medieval stone-carvers, a filmmaker works inside a giant team.' },
    ],
    hinglish: {
      tagline: 'Magic Lantern (9 yrs) · Cinema = Music/Dream · Film vs Literature · Chartres Cathedral',
      storyExplainer:
        'Legendary filmmaker Ingmar Bergman is essay mein batate hain ki cinema unke liye kya hai! 9 saal ki umar mein ek saste "Magic Lantern" se shuru hui unki journey—kaise Film ek Novel se bilkul alag hai (Cinema Music aur Dream ke kareeb hai), aur kaise ek director kisi medieval Chartres Cathedral ke mazdoor ki tarah apna naam bhool kar art banata hai.',
      timelineNarration:
        '9 saal ki umar ke Magic Lantern se shuru hokar 14-hour filming days, Film-vs-Literature debate aur Chartres Cathedral ki anonymised craftsmanship par essay khatam hota hai.',
    },
    topics: [
      {
        id: 'bergman-cinema-music',
        title: 'Cinema as Dream, Music & Film vs Literature',
        subtitle: 'Magic Lantern · Direct Emotion · Script = Skeleton',
        marksTag: '5 Marks Favourite',
        intro: 'Bergman distinguishes film from written novels by comparing cinema’s rhythmic flow of images to music and dreaming.',
        threeMarkPoints: [
          [seg('At age nine, a '), seg('tin "cinematograph / magic lantern"', true), seg(' taught Bergman the thrill of controlling light, shadow, and motion.')],
          [seg('Film has '), seg('nothing to do with literature', true), seg(': the written word passes through the intellect, whereas '), seg('film strikes emotions directly like music', true), seg('—creating "music for the eyes".')],
          [seg('Cinema resembles a '), seg('Dream', true), seg(': skips logical bridges in time/space while compressing intense feeling into seconds.')],
        ],
        fiveMarkPoints: [
          [seg('Screenplay limit', true), seg(': A script is only an '), seg('incomplete technical blueprint', true), seg('; rhythm, lighting, and human faces complete the film.')],
        ],
        mnemonicTitle: 'ML-DM',
        mnemonic: 'Magic Lantern -> Not Literature -> Dream + Music ("strikes emotion directly")',
        mcq: {
          question: 'Why does Ingmar Bergman insist that "film has nothing to do with literature"?',
          options: [
            'Films never employ professional writers',
            'Unlike words read by the intellect, film bypasses reason to strike emotions directly like music',
            'Literature cannot express human tragedy',
            'Cinema uses only silent black-and-white cards',
          ],
          correctIndex: 1,
          explanation: 'Bergman compares cinema to music and dreams because both move emotions directly without passing solely through intellectual prose.',
        },
        hinglish: {
          intro: 'Bergman maante hain ki achhe novel ko seedhe film banana galti hai—dono bilkul alag bhashayein hain!',
          points: [
            '9 saal ki umar mein unke bhai ke "Magic Lantern" projector ne unhein moving shadows ka jaadu sikhaya.',
            'Novel pehle dimag (intellect) se hokar dil tak jaata hai; par Cinema (Music ki tarah) seedhe emotion aur dil par chot karta hai!',
            'Cinema ek "Dream" hai—isliye script sirf ek kankal (skeleton) hai; asli jaan actors ke chehre, light aur editing ki rhythm mein hoti hai.',
          ],
          examTip: '"Film has nothing to do with literature" + "Dream and Music" comparison 5-marker ka core hai.',
        },
      },
      {
        id: 'bergman-cathedral-craft',
        title: 'Collaboration & The Chartres Cathedral Analogy',
        subtitle: 'Team Craft · Anonymity · Artistic Integrity',
        marksTag: '5 Marks',
        intro: 'Rejecting solo romantic genius, Bergman likens modern film crews to anonymous medieval craftsmen building a cathedral.',
        threeMarkPoints: [
          [seg('Filmmaking is exhausting, collaborative work involving '), seg('cameramen, sound engineers, editors, and actors', true), seg(' under intense pressure.')],
          [seg('Chartres Cathedral Legend', true), seg(': When the cathedral burned, artists worked anonymously—leaving no names on stone carvings—because the '), seg('work itself was an act of devotion', true), seg('.')],
          [seg('Bergman’s Creed', true), seg(': Whether a filmmaker feels religious or not, they must create like a '), seg('medieval artisan', true), seg('—humble before their craft.')],
        ],
        fiveMarkPoints: [
          [seg('Three Laws of Filmmaking', true), seg(': Always '), seg('entertain', true), seg(' (never bore), follow '), seg('artistic conscience', true), seg(' over blind profit, and treat each film as your '), seg('last', true), seg('.')],
        ],
        mnemonicTitle: 'CHARTRES-3',
        mnemonic: 'Chartres Cathedral (Anonymous Artisans) | 3 Rules: Entertain · Conscience · Treat as Last',
        mcq: {
          question: 'Why does Ingmar Bergman narrate the story of building Chartres Cathedral at the end of his essay?',
          options: [
            'He wanted to build sets exclusively in Paris',
            'To show that great art comes from selfless, anonymous teamwork rather than individual ego',
            'To argue against modern camera lenses',
            'To promote church architecture over cinema',
          ],
          correctIndex: 1,
          explanation: 'Bergman admires the anonymous medieval artisans of Chartres who cared for the cathedral’s beauty rather than personal fame.',
        },
        hinglish: {
          intro: 'Film kisi ek akele insan ki nahi, balki 50 logon ki team ki mehnat aur dedication se banti hai.',
          points: [
            'Bergman apni team (cameraman, actors, lighting) ki badi izzat karte hain aur subah se raat tak saath kaam karne ki stress batate hain.',
            'Chartres Cathedral ki kahani: Jab church jala, toh hazaron artists ne bina apna naam likhe patthar tarashe—unke liye kaam hi sab kuch tha.',
            'Aaj ke filmmaker ko bhi bina ego ke us medieval artisan ki tarah devotion aur imandari se art banana chahiye.',
          ],
          examTip: 'Chartres Cathedral analogy board exam ka sabse favourite long question hai!',
        },
      },
    ],
  }),

  buildSubjectChapter({
    id: 'eng-14-why-novel',
    subject: 'english-elective',
    themeNumber: 14,
    part: 'non-fiction',
    partLabel: 'Non-Fiction',
    eraLabel: 'Essay 04 · Lawrence',
    yearSortKey: 14,
    chapterCode: 'Eng Ch 14',
    title: 'Why the Novel Matters — D. H. Lawrence',
    shortTitle: 'Why the Novel Matters',
    overview: 'Lawrence’s passionate manifesto: "Man alive" beats abstract saints, scientists, and philosophers—making the novel "the one bright book of life".',
    dioramaKind: 'bipolar-spheres',
    accentHex: '#e879f9',
    timelineEvents: [
      { date: 'Thesis', title: 'The Whole Man Alive', detail: 'Every part of the body—hand, eyes, spirit—is equally alive, not just the brain.' },
      { date: 'Critique', title: 'Parson, Philosopher & Scientist', detail: 'Specialists slice humans into spirit, dry mind, or dead matter.' },
      { date: 'Key Metaphor', title: 'One Bright Book of Life', detail: 'Only the novel captures "man alive" trembling in lived reality.' },
      { date: 'Test', title: 'Right vs Wrong Is Fluid', detail: 'Teaches "subtle interrelatedness" rather than rigid moral formulas.' },
    ],
    hinglish: {
      tagline: '"Man Alive" · Hand While Writing · Parson/Scientist vs Novelist · "One Bright Book of Life"',
      storyExplainer:
        'D. H. Lawrence poore josh se kehte hain ki Duniya ki sabse badi kitaab koi Science book ya Philosophy book nahi, balki ek Novel hai—kyunki sirf Novel hi poore jeete-jaagte insaan ("Man Alive") ko dikhata hai! Priest sirf aatma par atka hai, Scientist sirf dead chemicals par, par Novelist poore zinda insaan ko samajhta hai.',
      timelineNarration:
        '"Why I am a novelist" declaration se lekar priest-scientist-philosopher ki aalochana aur "one bright book of life" celebration tak Lawrence ka manifesto chalta hai.',
    },
    topics: [
      {
        id: 'lawrence-man-alive',
        title: '"Man Alive" vs Parson, Scientist & Philosopher',
        subtitle: 'Living Hand · Whole Being · Anti-Abstraction',
        marksTag: '5 Marks Favourite',
        intro: 'Lawrence argues that specialists dissect humans into lifeless fragments, while the novelist cherishes the integrated living being.',
        threeMarkPoints: [
          [seg('Famous Opening', true), seg(': '), seg('"Nothing is important but life"', true), seg('—even his '), seg('fingertips writing on paper are "me alive"', true), seg(', not dead fuel.')],
          [seg('Specialists fail wholeness: the '), seg('Parson', true), seg(' cares only for an ethereal soul; the '), seg('Philosopher', true), seg(' only for cold intellect; the '), seg('Scientist', true), seg(' reduces people to dead chemicals.')],
          [seg('The Novelist is superior', true), seg(' because the novel embraces '), seg('"the whole man alive"', true), seg('—body, impulse, sorrow, and spirit together.')],
        ],
        fiveMarkPoints: [
          [seg('Rhetorical vigour', true), seg(': Colloquial repetition ("man alive!") makes the essay feel alive rather than academic.')],
        ],
        mnemonicTitle: 'PPS-N',
        mnemonic: 'Parson (Soul) · Philosopher (Mind) · Scientist (Matter) < Novelist ("Man Alive")',
        mcq: {
          question: 'Why does D. H. Lawrence claim the novelist is superior to the saint, scientist, and philosopher?',
          options: [
            'Novelists earn higher royalties in Europe',
            'Only the novelist captures the "whole man alive" rather than dissecting life into abstractions',
            'Scientists refuse to read fiction',
            'Novels never discuss human mortality',
          ],
          correctIndex: 1,
          explanation: 'Lawrence holds that saints, scientists, and philosophers deal with fragments, whereas the novel encompasses "the whole man alive".',
        },
        hinglish: {
          intro: 'Lawrence kehte hain jab main likhta hoon, toh sirf mera dimag nahi balki mere ungliyon ke tips bhi utne hi "zinda" hain!',
          points: [
            'Parson (Padri) sirf marne ke baad wali "spirit" ki baat karta hai; Philosopher sirf dry "ideas" ki; Scientist humein "dead matter/atoms" mein tod deta hai.',
            'Sirf Novelist poore "Man Alive" (sharir, dil, galti, hasi, dukh sab) ko ek saath dikhata hai.',
            'Isliye Novel zindagi se kat-ta nahi, balki zindagi ko poori tarah jeena sikhata hai.',
          ],
          examTip: 'Parson–Philosopher–Scientist vs Novelist comparison aur "whole man alive" phrase pakka likhna.',
        },
      },
      {
        id: 'lawrence-bright-book',
        title: '"One Bright Book of Life" & Fluid Morality',
        subtitle: 'Radio Tremor · Right/Wrong Balance · Empathy',
        marksTag: '5 Marks',
        intro: 'Instead of preaching fixed rules, great novels train human sensitivity to feel when life shifts from true harmony to mechanical rigidity.',
        threeMarkPoints: [
          [seg('The novel is '), seg('"the one bright book of life"', true), seg('—a trembling '), seg('instinctive barometer', true), seg(' revealing where life flows or turns rotten.')],
          [seg('No fixed commandments: '), seg('"Right and wrong is an instinct"', true), seg('—nothing is absolutely right for all people at all times; like '), seg('cabbage-leaves or beefsteak', true), seg(', context matters.')],
          [seg('Develops '), seg('"an instinct for life"', true), seg('—showing how '), seg('subtle interrelatedness', true), seg(' with others keeps the human heart vibrant.')],
        ],
        fiveMarkPoints: [
          [seg('Contrast with "dead books"', true), seg(': Even the Bible, Homer, or Shakespeare live precisely because their finest moments pulse like novels.')],
        ],
        mnemonicTitle: 'BRIGHT-1',
        mnemonic: '"One bright book of life" -> Trembles at change -> Fluid Right/Wrong -> Subtle Interrelatedness',
        mcq: {
          question: 'Which celebrated phrase does D. H. Lawrence use to describe the novel?',
          options: [
            'A lecture in love’s philosophy',
            'The one bright book of life',
            'A live-long marble monument',
            'The mirror of Whitaker’s table',
          ],
          correctIndex: 1,
          explanation: 'Lawrence repeatedly hails the novel as "the one bright book of life."',
        },
        hinglish: {
          intro: 'Lawrence maante hain ki achha novel aapko koi strict rulebook nahi deta, balki zindagi mehsoos karne ki sensitive "nazar" deta hai.',
          points: [
            'Famous quote: "The novel is the one bright book of life"—jaise ek sensitive radio jo zindagi ke har badlav par kaanp jaata hai.',
            'Hamesha ke liye koi ek cheez "Right" ya "Wrong" nahi hoti—kabhi ek cheese achhi lagti hai, kabhi wahi poison ban jaati hai.',
            'Novel humein doosron se judav ("subtle interrelatedness") sikhata hai.',
          ],
          examTip: '"The one bright book of life" aur "subtle interrelatedness" keywords exam answer mein zaroor use karein.',
        },
      },
    ],
  }),

  buildSubjectChapter({
    id: 'eng-15-argumentative',
    subject: 'english-elective',
    themeNumber: 15,
    part: 'non-fiction',
    partLabel: 'Non-Fiction',
    eraLabel: 'Essay 05 · Amartya Sen',
    yearSortKey: 15,
    chapterCode: 'Eng Ch 15',
    title: 'The Argumentative Indian — Amartya Sen',
    shortTitle: 'Argumentative Indian',
    overview: 'India’s deep dialogic & heterodox tradition from Gargi-Yajnavalkya, Ashoka & Akbar to Rabindranath Tagore and democratic debate.',
    dioramaKind: 'globe-council',
    accentHex: '#e879f9',
    timelineEvents: [
      { date: 'Upanishads', title: 'Gargi Challenges Yajnavalkya', detail: 'Brihadaranyaka Upanishad showcases fearless philosophical debate led by women.' },
      { date: '3rd C BCE', title: 'Ashoka’s Buddhist Councils', detail: 'Codifies rules for respectful public dialogue and heterodox tolerance.' },
      { date: '1580s', title: 'Akbar’s Ibadat Khana & Sulh-i-kul', detail: 'Hosts inter-faith assemblies celebrating reason ("rahi aql") over blind dogma.' },
      { date: 'Modern', title: 'Democracy via Public Reasoning', detail: 'Links India’s ancient argumentative habit directly to modern parliamentary democracy.' },
    ],
    hinglish: {
      tagline: 'Public Reasoning · Gargi & Maitreyi · Ashoka Councils · Akbar’s Ibadat Khana · Heterodoxy',
      storyExplainer:
        'Nobel laureate Amartya Sen sabko yaad dilate hain ki India mein debate, questioning aur democracy koi British gift nahi, balki hazaron saal purani parampara hai! Upanishadon ki Gargi se lekar Ashoka ki Buddhist Councils, Akbar ka Ibadat Khana, aur Charvaka-Buddha ke heterodox debates tak—India hamesha se "Argumentative" aur inclusive raha hai.',
      timelineNarration:
        'Brihadaranyaka Upanishad ki Gargi, Emperor Ashoka ke public dialogue rules, 16th century Akbar ka Ibadat Khana, aur modern Indian democracy ek hi chain mein jude hain.',
    },
    topics: [
      {
        id: 'sen-gargi-ashoka-akbar',
        title: 'Dialogic Heritage: Gargi, Ashoka & Akbar',
        subtitle: 'Upanishads · Buddhist Councils · Ibadat Khana',
        marksTag: '5 Marks Favourite',
        intro: 'Sen traces India’s tradition of dissent, women’s intellectual participation, and state-sponsored public debate across millennia.',
        threeMarkPoints: [
          [seg('Brihadaranyaka Upanishad', true), seg(': '), seg('Gargi Vachaknavi', true), seg(' fiercely cross-examines sage '), seg('Yajnavalkya', true), seg(', and '), seg('Maitreyi', true), seg(' asks whether wealth brings immortality—proving women’s voices led early Indian debate.')],
          [seg('Ashoka’s Buddhist Councils', true), seg(' (especially Rajagriha, Vaishali, Pataliputra) framed early rules for '), seg('reasoned public debate & toleration of dissent', true), seg('.')],
          [seg('Akbar (1580s)', true), seg(' built the '), seg('Ibadat Khana', true), seg(' (House of Worship) inviting Hindus, Muslims, Jains, Christians, and atheists ('), seg('Charvaka', true), seg(') under '), seg('rahi aql (path of reason)', true), seg('.')],
        ],
        fiveMarkPoints: [
          [seg('Heterodoxy', true), seg(': Skeptical materialists ('), seg('Lokayata/Charvaka', true), seg('), Jain '), seg('Syadvada', true), seg(', and Bhakti-Sufi poets (Kabir, Dadu) kept questioning orthodoxy alive.')],
        ],
        mnemonicTitle: 'GAA-R',
        mnemonic: 'Gargi (Upanishad) -> Ashoka (Councils) -> Akbar (Ibadat Khana, Rahi Aql) -> Reason',
        mcq: {
          question: 'Which Mughal emperor is highlighted by Amartya Sen for hosting multi-faith philosophical debates at Fatehpur Sikri and advocating "rahi aql" (the path of reason)?',
          options: ['Babur', 'Akbar', 'Aurangzeb', 'Shah Jahan'],
          correctIndex: 1,
          explanation: 'Sen celebrates Akbar’s Ibadat Khana dialogues and commitment to reason ("rahi aql") and Sulh-i-kul.',
        },
        hinglish: {
          intro: 'India mein sawal poochhna aur alag vicharon ko sunna koi nayi baat nahi—hamare purane granthon aur rajyon mein iske saboot hain!',
          points: [
            'Gargi & Maitreyi: Brihadaranyaka Upanishad mein mahila vidushi Gargi ne rishi Yajnavalkya se seedhe philosophical sawal kiye.',
            'Ashoka ke Edicts & Buddhist Councils: Ashoka ne kaha apne dharam ki badhai karke doosron ko neecha mat dikhao—respectful debate zaroori hai.',
            'Akbar ka Ibadat Khana: 1570s-80s mein Akbar ne sab dharmon aur atheists tak ko Fatehpur Sikri bula kar "Rahi Aql" (reason) par behas karwayi!',
          ],
          examTip: 'Gargi, Ashoka’s Councils aur Akbar’s Ibadat Khana/Rahi Aql teeno examples zaroor likhna.',
        },
      },
      {
        id: 'sen-democracy-inclusion',
        title: 'Heterodoxy, Gender & Democracy as Public Reasoning',
        subtitle: 'Non-Western Democracy · Skepticism · Subaltern Voices',
        marksTag: '5 Marks',
        intro: 'Challenging the myth that democracy is purely European, Sen links Indian democracy to indigenous pluralism and dissent.',
        threeMarkPoints: [
          [seg('Democracy is not merely'), seg(' ballot-box voting, but '), seg('"government by discussion"', true), seg('—nourished in India by centuries of argumentative pluralism.')],
          [seg('Class & Caste Dissent', true), seg(': '), seg('Bhakti/Sufi poets', true), seg(' (Kabir, Nanak, Tukaram, Mirabai) attacked caste pride and religious ritualism in everyday vernacular speech.')],
          [seg('Caveat', true), seg(': While defending this rich tradition, Sen acknowledges '), seg('class, caste, and gender asymmetries', true), seg(' still require vocal democratic challenge today.')],
        ],
        fiveMarkPoints: [
          [seg('Tagore vs Gandhi debates', true), seg(' illustrate modern Indian public reasoning—deep affection paired with fearless intellectual disagreement.')],
        ],
        mnemonicTitle: 'DEM-PUB',
        mnemonic: 'Democracy = Public Reasoning + Vernacular Bhakti Dissent + Pluralism (Not solely Western)',
        mcq: {
          question: 'How does Amartya Sen refute the claim that democracy is exclusively a "Western" gift to India?',
          options: [
            'By pointing to British colonial municipal councils',
            'By tracing India’s indigenous heritage of public reasoning, heterodoxy, and councils from Upanishads to Akbar',
            'By claiming elections existed under the Guptas globally',
            'By arguing technology alone builds democracy',
          ],
          correctIndex: 1,
          explanation: 'Sen defines democracy broadly as "government by discussion", deeply rooted in India’s argumentative and pluralist past.',
        },
        hinglish: {
          intro: 'Sen samjhate hain ki Democracy ka matlab sirf EVM button dabana nahi, balki khulkar debate ("Government by Discussion") karna hai.',
          points: [
            'Western writers kehte hain democracy sirf Europe se aayi—par Sen kehte hain India ke councils, debates aur Bhakti poets pehle se hi yeh kaam kar rahe the.',
            'Kabir, Nanak aur Mira jaise saints ne aam logon ki bhasha mein caste aur blind rituals par khule sawal uthaye.',
            'Saath hi woh maante hain ki garibon aur mahilaon ki aawaz aur mazboot karne ke liye yeh argumentative habit aaj bhi zaroori hai.',
          ],
          examTip: '"Government by discussion" (Public Reasoning) phrase ko answer mein underline karein.',
        },
      },
    ],
  }),

  // SECTION D: DRAMA (Ch 16-17)
  buildSubjectChapter({
    id: 'eng-16-chandalika',
    subject: 'english-elective',
    themeNumber: 16,
    part: 'drama',
    partLabel: 'Drama',
    eraLabel: 'Play 01 · Tagore',
    yearSortKey: 16,
    chapterCode: 'Eng Ch 16',
    title: 'Chandalika — Rabindranath Tagore',
    shortTitle: 'Chandalika',
    overview: 'Buddha’s disciple Ananda asks untouchable Prakriti for water, awakening her dignity—before blind obsession drives her to black magic.',
    dioramaKind: 'dialogue-theatre',
    accentHex: '#f472b6',
    timelineEvents: [
      { date: 'Act I', title: '"Give Me Water" at the Well', detail: 'Monk Ananda asks Prakriti for water, shattering her shame as a Chandal girl.' },
      { date: 'Rebirth', title: 'Prakriti Claims Equal Humanity', detail: 'Refuses society’s stigma: "I am the water that refreshes his thirst!"' },
      { date: 'Act II', title: 'Maya’s Spell Drags Ananda Back', detail: 'Hurt that Ananda walks away unaware, Prakriti forces her mother Maya to cast a dark spell.' },
      { date: 'Climax', title: 'Shattered Mirror & Liberation', detail: 'Seeing Ananda’s tortured face in the magic mirror, Prakriti stops the spell and seeks forgiveness.' },
    ],
    hinglish: {
      tagline: 'Ananda’s "Give Me Water" · Prakriti’s Rebirth · Maya’s Black Magic · Redemption',
      storyExplainer:
        'Rabindranath Tagore ka yeh psychological drama ek "Chandal" ladki Prakriti ke self-respect ke jagne ki kahani hai! Jab Buddha ke shishya Ananda ne usse "Give me water" kehkar paani maanga, toh use pehli baar laga woh bhi insaan hai! Par yahi izzat badal gayi ek zidd mein—usne apni maa Maya se kala jaadu karwa kar Ananda ko kheench bulaya, aur phir apni galti samajh kar maafi maangi.',
      timelineNarration:
        'Act I mein Ananda ke paani maangne se Prakriti ka "Second Birth", Act II mein Maya ke Earth-Spell se Ananda ko bulana, aur climax mein Magic Mirror dekh kar spell todne tak.',
    },
    topics: [
      {
        id: 'prakriti-awakening-ananda',
        title: 'Ananda’s Gift of Water & Prakriti’s "New Birth"',
        subtitle: 'Act I · Dignity Over Caste · Self-Assertion',
        marksTag: '5 Marks Favourite',
        intro: 'By accepting water from an outcaste girl, Ananda heals Prakriti’s internalised humiliation and ignites fierce self-worth.',
        threeMarkPoints: [
          [seg('Before Ananda, '), seg('Prakriti', true), seg(' lived in bitter self-hatred—cursing God and calling herself "filth" born in an '), seg('untouchable Chandal caste', true), seg('.')],
          [seg('Buddhist monk '), seg('Ananda', true), seg(' says gently: '), seg('"Give me water... The same God made me and thee."', true), seg('—awakening her '), seg('"second birth"', true), seg('.')],
          [seg('Act I Transformation', true), seg(': Prakriti refuses curd-seller’s charity and embraces pride in her service: '), seg('"My caste is the earth-mother’s."', true)],
        ],
        fiveMarkPoints: [
          [seg('Social theme', true), seg(': Tagore exposes how caste oppression works not only externally, but by poisoning the victim’s self-image.')],
        ],
        mnemonicTitle: 'WATER-2B',
        mnemonic: 'Ananda: "Give me water" -> Prakriti’s Second Birth -> Pride over Caste Stigma',
        mcq: {
          question: 'Which simple request by Buddhist monk Ananda transforms Prakriti’s life in Act I of Tagore’s "Chandalika"?',
          options: [
            '"Sing a hymn for the king"',
            '"Give me water"',
            '"Leave this village forever"',
            '"Bring flowers to the monastery"',
          ],
          correctIndex: 1,
          explanation: 'Ananda’s simple request "Give me water" affirms Prakriti’s equal humanity, sparking her spiritual awakening.',
        },
        hinglish: {
          intro: 'Act I mein caste discrimination ka dard aur equality ki pehli kiran dono ek saath dikhti hain.',
          points: [
            'Prakriti apni birth ko kosti thi kyunki society usse Chandal maan kar door bhaagti thi.',
            'Buddhist monk Ananda ne bina bhedbhav uske haath se paani maanga ("Give me water")—yeh uska "Naya Janam" (New Birth) ban gaya.',
            'Ab woh sharmati nahi, balki garv se kehti hai ki mere haathon ka paani bhi pavitra hai.',
          ],
          examTip: '"Give me water" aur Prakriti’s "New Birth" / awakening of self-respect 5-mark ke liye mandatory keywords hain.',
        },
      },
      {
        id: 'maya-spell-tragic-climax',
        title: 'Desire vs Renunciation: Maya’s Spell & Redemption',
        subtitle: 'Magic Mirror · Earth-Spell · Forgiveness',
        marksTag: '5 Marks',
        intro: 'Possessive desire corrupts Prakriti’s newfound dignity when she coerces her mother into binding Ananda’s soul with black magic.',
        threeMarkPoints: [
          [seg('When Ananda passes by without recognising her again, gratitude turns into '), seg('obsessive possessiveness', true), seg('.')],
          [seg('Prakriti forces her reluctant mother '), seg('Maya', true), seg('—a practitioner of '), seg('primeval Earth-Spell witchcraft', true), seg('—to drag Ananda back spiritually, even as Maya warns it costs her life.')],
          [seg('Tragic Climax', true), seg(': Looking into Maya’s '), seg('magic mirror', true), seg(', Prakriti sees Ananda’s serene face twisted in '), seg('agony and humiliation', true), seg('; horrified, she kicks away the altar, breaks the spell, and begs '), seg('"Victory to thee, O pure one!"', true)],
        ],
        fiveMarkPoints: [
          [seg('Moral Evolution', true), seg(': True dignity honours the other person’s freedom—false pride seeks to possess and enslave.')],
        ],
        mnemonicTitle: 'MAYA-MIRROR',
        mnemonic: 'Ananda walks on -> Maya casts Earth-Spell -> Mirror shows Agony -> Breaks Spell & Seeks Pardon',
        mcq: {
          question: 'What compels Prakriti to finally break Maya’s Earth-Spell in the climax of "Chandalika"?',
          options: [
            'The village elders arrest her mother',
            'She sees Ananda’s noble face contorted in pain and humiliation in the magic mirror',
            'Ananda promises to marry her outside the monastery',
            'Monsoon rain washes away the altar',
          ],
          correctIndex: 1,
          explanation: 'Witnessing Ananda’s spiritual suffering in the mirror horrifies Prakriti into shattering the spell.',
        },
        hinglish: {
          intro: 'Act II mein Prakriti ka self-respect ek andhi zidd aur possessive love mein badal jaata hai.',
          points: [
            'Jab Ananda dobara aakar bhi usse pehchane bina aage badh jaata hai, toh Prakriti tadap uthti hai.',
            'Woh apni maa Maya se jabardasti Earth-Spell (kala jaadu) karwati hai Ananda ko kheench laane ke liye—jismein Maya ki jaan chali jaati hai.',
            'Magic Mirror mein Ananda ka dard aur apmaan dekh kar Prakriti ko hosh aata hai—woh spell tod deti hai aur uske pairon mein gir kar maafi maangti hai.',
          ],
          examTip: 'Tagore’s core contrast: "Selfless Gift (Ananda)" vs "Selfish Desire (Prakriti’s spell)" zaroor explain karein.',
        },
      },
    ],
  }),

  buildSubjectChapter({
    id: 'eng-17-broken-images',
    subject: 'english-elective',
    themeNumber: 17,
    part: 'drama',
    partLabel: 'Drama',
    eraLabel: 'Play 02 · Karnad',
    yearSortKey: 17,
    chapterCode: 'Eng Ch 17',
    title: 'Broken Images — Girish Karnad',
    shortTitle: 'Broken Images',
    overview: 'One-woman psychological thriller: Kannada writer Manjula Nayak’s TV monologue turns against her when her own digital Image interrogates her.',
    dioramaKind: 'cinema-stage',
    accentHex: '#f472b6',
    timelineEvents: [
      { date: 'TV Studio', title: 'Manjula Begins Her Monologue', detail: 'Celebrated Kannada professor introduces her bestselling English novel "The River Has No Memories".' },
      { date: 'Interrogation', title: 'The Screen Image Speaks Back!', detail: 'After the studio lights go off, her recorded Image stays on the plasma screen and cross-examines her.' },
      { date: 'Dark Truth', title: 'Sister Malini’s Ghost & Theft', detail: 'The Image exposes how disabled sister Malini actually wrote the English novel.' },
      { date: 'Climax', title: 'Manjula Dissolves Into Her Image', detail: 'Terrified Manjula merges with the screen persona, trapped inside her stolen fame.' },
    ],
    hinglish: {
      tagline: 'Manjula Nayak · TV Screen Image Speaks Back · Malini’s Stolen Novel · Language & Guilt',
      storyExplainer:
        'Girish Karnad ka yeh modern one-woman play kisi thriller movie jaisa hai! Kannada writer Manjula Nayak ek English novel likh kar raaton-raat star ban jaati hai aur TV studio mein apna interview deti hai. Show khatam hote hi uski apni Digital Image TV screen se bolne lagti hai—aur saabit karti hai ki yeh novel uski bimar behen Malini ne likha tha, Manjula ne sirf chori ki!',
      timelineNarration:
        'Studio mein English-vs-Kannada speech se lekar lights off hone ke baad TV Image ke zinda hone, Malini aur Pramod ki sachai khulne, aur Manjula ke screen mein samane tak.',
    },
    topics: [
      {
        id: 'manjula-language-image',
        title: 'The TV Studio & The Speaking Digital Image',
        subtitle: 'Kannada vs English · Literary Fame · Alter Ego',
        marksTag: '5 Marks Favourite',
        intro: 'Karnad turns television and the computer screen into an eerie mirror of Manjula’s divided conscience.',
        threeMarkPoints: [
          [seg('Manjula Nayak', true), seg(', a modest Kannada short-story writer, publishes '), seg('"The River Has No Memories"', true), seg(' in '), seg('English', true), seg('—winning global money and resentment from regional critics.')],
          [seg('Technological Uncanny', true), seg(': When studio technicians depart, her own '), seg('Image remains lit on the plasma monitor', true), seg(', refusing to turn off and addressing Manjula as '), seg('"You fraud"', true), seg('.')],
          [seg('Language Politics', true), seg(': Manjula claims English flowed naturally like '), seg('a secret lover', true), seg('—before the Image mocks her hypocrisy.')],
        ],
        fiveMarkPoints: [
          [seg('Stagecraft', true), seg(': Single live actress sparring with her pre-recorded video double dramatises '), seg('divided consciousness (ego vs guilt)', true), seg('.')],
        ],
        mnemonicTitle: 'MN-RIVER',
        mnemonic: 'Manjula Nayak -> "The River Has No Memories" (English) -> TV Screen Image Confronts Her',
        mcq: {
          question: 'What is the title of the bestselling English novel at the heart of Girish Karnad’s play "Broken Images"?',
          options: [
            'Broken Mirrors of Bengaluru',
            'The River Has No Memories',
            'Shadows on the Wall',
            'Chandalika’s Song',
          ],
          correctIndex: 1,
          explanation: 'Manjula’s sudden global fame rests on the English bestseller "The River Has No Memories."',
        },
        hinglish: {
          intro: 'TV studio ke chamak-damak ke peeche ek writer ka ganda raaz aur uski apni Image ka aaina khada hai.',
          points: [
            'Manjula Nayak ek Kannada writer thi, par achanak uski English novel "The River Has No Memories" ne croreon rupaye aur fame de diya.',
            'Jab TV speech khatam hoti hai, toh studio ki batti bujhne par bhi screen par uski apni Image zinda rehti hai aur usse sawal poochhne lagti hai!',
            'Regional language (Kannada) vs Global English fame ka tension play ke har dialogue mein dikhta hai.',
          ],
          examTip: 'Karnad’s "TV screen as psychological alter-ego" dramatic technique answer mein zaroor likhna.',
        },
      },
      {
        id: 'malini-plagiarism-merge',
        title: 'Malini’s Betrayal, Plagiarism & Final Merger',
        subtitle: 'Disabled Sister · Pramod · Broken Identity',
        marksTag: '5 Marks',
        intro: 'Step by step, the relentless screen Image strips away Manjula’s lies until she exposes her betrayal of her disabled sister Malini.',
        threeMarkPoints: [
          [seg('Sibling Rivalry & Betrayal', true), seg(': Manjula’s younger sister '), seg('Malini', true), seg(' (confined to a wheelchair with meningomyelocele) was the '), seg('real author', true), seg(' of the novel.')],
          [seg('After Manjula’s husband '), seg('Pramod', true), seg(' fell in love with Malini’s quiet brilliance—and after Malini died—Manjula '), seg('published Malini’s manuscript under her own name', true), seg('.')],
          [seg('Chilling Climax', true), seg(': The Image proclaims '), seg('it has taken over Manjula’s identity', true), seg('; crushed by guilt, Manjula freezes as the '), seg('mask swallows the real person', true), seg('.')],
        ],
        fiveMarkPoints: [
          [seg('Title "Broken Images"', true), seg(' (from T. S. Eliot’s *The Waste Land*): Reflects fractured modern identity shattered by greed, jealousy, and media spectacle.')],
        ],
        mnemonicTitle: 'MAL-MP',
        mnemonic: 'Malini (Real Author) + Pramod (Husband) -> Stolen Manuscript -> Image Takes Over Manjula',
        mcq: {
          question: 'Who actually wrote the acclaimed English novel "The River Has No Memories" in "Broken Images"?',
          options: [
            'Manjula Nayak during her college days',
            'Manjula’s disabled younger sister, Malini',
            'Her husband Pramod’s university friend',
            'A famous Kannada critic in Mysuru',
          ],
          correctIndex: 1,
          explanation: 'The Image forces Manjula to confess that her disabled sister Malini wrote the manuscript.',
        },
        hinglish: {
          intro: 'Play ke climax mein screen Image Manjula ke har jhooth ko nanga kar deti hai.',
          points: [
            'Asli writer Manjula nahi, balki uski wheelchair-bound chhoti behen "Malini" thi—jisse Manjula hamesha jealousy rakhti thi.',
            'Manjula ke husband Pramod ko bhi Malini ki genius aur warmth pasand thi—Malini ki death ke baad Manjula ne uski manuscript chura kar apne naam se chhaap di!',
            'Aakhir mein screen par baithi Image asli Manjula ko nigal leti hai—yaani jhoothi celebrity image asli insaan ko maar deti hai.',
          ],
          examTip: 'T. S. Eliot "heap of broken images" reference + Malini’s theft confession 5-mark ke liye key points hain.',
        },
      },
    ],
  }),
];
