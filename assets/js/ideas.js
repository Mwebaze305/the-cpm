/* Ideas for some dispatches, used on the team pages (researchers.html and
   experts.html): when someone takes up a dispatch, its idea's outline goes
   into the new draft and its titles are offered as suggestions. ("for" names
   the team members whose field matches; it is no longer used on the pages.)
   Refreshed with the daily dispatches draft and published with it once approved.

   updated: the day the list was last reviewed (YYYY-MM-DD)
   Each idea:
   - id: short unique slug; date: date of the newest source (YYYY-MM-DD)
   - for: team ids whose field matches (never tie a member who works for a
     government to a contested political dispute)
   - focus: health | peace | rivers | trade (optional)
   - photo: a key from photos.js showing the place; dispatch: related dispatch id (optional)
   - title, story (what is happening), why (why it matters)
   - angles: ways in; titles: suggested titles; outline: a possible structure
   - sources: [{ name, date, url }], at least one, checked on the source page
   Facts in story and why come from the sources; angles, titles and outline are
   suggestions only. Everything is copied into the expert's draft as editable
   text when they start writing. English only: the desk is in English. */
window.CPM_IDEAS = {
  updated: "2026-12-14",
  items: [
    {
      id: "claims-across-the-border",
      date: "2026-12-13",
      for: ["aaron", "ohn"],
      focus: "peace",
      photo: "khartoum-confluence",
      dispatch: "sudan-sanctions-ethiopia-border",
      title: "Two more months: Sudan's sanctions, and the claims about camps across the Ethiopian border",
      story: "The UN Security Council unanimously extended the Sudan sanctions regime on 11 December until 12 February 2027, and its Panel of Experts until 12 March 2027; proposals to extend the arms embargo beyond Darfur and to restrict drone supplies were not adopted, Radio Tamazuj and Sudan Tribune reported. Latvia told the Council that drone strikes killed more than 1,630 civilians between January and October, citing the UN human rights office. Sudan's representative accused the UAE of financing RSF training camps in Ethiopia near the Sudanese border; Radio Tamazuj noted the allegations were not independently verified at the meeting. Sudan's army reports RSF concentrations in Ethiopia's Amhara region and reinforcements in Benishangul-Gumuz, Sudan Tribune reported. On 10 December Egypt's foreign minister discussed the situation with Sudan's foreign minister and a US adviser, and also spoke with the UAE's foreign minister about containing the tensions. No response from Ethiopia or the UAE to the latest claims was reported; Ethiopia rejected earlier Sudanese accusations as baseless in May, The Defense Post noted.",
      why: "A war that crosses borders is managed between governments: through the Security Council, neighbours' diplomacy and border arrangements. How those tools work, and where they fall short, is the core of intergovernmental relations in the Nile Basin.",
      angles: [
        "Set out what the sanctions regime covers and what was proposed but not adopted, using the Council's own records.",
        "Map who has spoken to whom since the claims were made, and which regional bodies (the AU, IGAD) could take the matter up.",
        "What has worked to ease tensions between neighbouring governments in the Great Lakes, for example through the ICGLR's joint mechanisms, or between ASEAN members, and could it work on the Sudan–Ethiopia border?"
      ],
      titles: [
        "Two More Months for Sudan's Sanctions",
        "Claims Across the Gedaref Border",
        "What a Rollover Leaves Undone"
      ],
      outline: [
        "What the Council decided on 11 December",
        "The claims about the Sudan–Ethiopia border",
        "Who has responded, and how",
        "What should be done"
      ],
      sources: [
        { name: "The Defense Post", date: "2026-12-13", url: "https://thedefensepost.com/2026/12/13/sudan-accuses-ethiopia-uae-at-un-of-backing-rsf-border-buildup/" },
        { name: "Radio Tamazuj", date: "2026-12-11", url: "https://www.radiotamazuj.org/en/news/article/un-security-council-extends-sudan-sanctions-for-two-months" },
        { name: "Sudan Tribune", date: "2026-12-11", url: "https://sudantribune.com/article/322261" },
        { name: "Sudan Tribune", date: "2026-12-10", url: "https://sudantribune.com/article/322222" }
      ]
    },
    {
      id: "id-card-at-the-door",
      date: "2026-12-10",
      for: ["albert"],
      focus: "health",
      photo: "bidibidi",
      dispatch: "nakivale-aid-cuts",
      title: "The card at the door: refugees, identity documents and Uganda's empowerment funds",
      story: "In a commentary published by the Uganda Broadcasting Corporation on 10 December, the executive director of the Association of Refugees with Disability asked the government to accept refugee identity cards issued by the Office of the Prime Minister for its economic empowerment programmes, noting that the Parish Revolving Fund requires a national identity number, which refugees cannot obtain. Refugees with disabilities in Nakivale say aid cuts have reduced support to \"almost negligible levels\", Nile Post reported on 6 December. On 10 December Uganda handed over its role as a co-convenor of the Global Refugee Forum; its representative said the next forum, in 2027, \"must be about concrete delivery, not just pledges\", UBC reported.",
      why: "As humanitarian aid shrinks, refugees' access to national programmes decides whether they can support themselves; which documents count is a practical question for migration and development.",
      angles: [
        "Follow one refugee with a disability through the steps of applying to a government programme, and note where the identity requirement stops them.",
        "What concrete pledge could Uganda bring to the 2027 Global Refugee Forum on access to its own programmes?",
        "What has worked in Thailand or elsewhere in Southeast Asia to give refugees or migrant workers documents that open access to services, and could it work in Uganda?"
      ],
      titles: [
        "The Card at the Door",
        "Right to Work, No Number to Apply",
        "From Pledges to Delivery in Nakivale"
      ],
      outline: [
        "What refugees with disabilities are asking for",
        "Which documents Uganda's programmes accept",
        "What the next Global Refugee Forum could deliver",
        "What should be done"
      ],
      sources: [
        { name: "UBC (commentary)", date: "2026-12-10", url: "https://ubc.go.ug/2026/12/10/uganda-must-open-economic-empowerment-programmes-to-refugees-with-disabilities/" },
        { name: "UBC", date: "2026-12-10", url: "https://ubc.go.ug/2026/12/10/uganda-hands-over-role-as-co-convenor-of-the-global-refugee-forum-in-geneva" },
        { name: "Nile Post (via allAfrica)", date: "2026-12-06", url: "https://allafrica.com/stories/202612070056.html" }
      ]
    },
    {
      id: "twelve-per-cent",
      date: "2026-12-11",
      for: ["yidnekachew", "badri"],
      focus: "trade",
      photo: "dar-harbour",
      dispatch: "eac-trade",
      title: "Twelve per cent: why East Africans still trade so little with each other",
      story: "Trade within the EAC stood at about 12 per cent, compared with about 70 per cent in Europe and more than 55 per cent in Asia, the outgoing vice-chair of the East African Business Council, Jas Bedi, said at its annual general meeting in Nairobi on 8 December, The Standard reported. The council's executive director, Ahmed Farah, cited a directive by EAC heads of state to eliminate 27 reported non-tariff barriers by 30 June 2026, and the listing of products eligible for the Simplified Trade Regime after talks at the Kobero–Kabanga border. Kenya's Cabinet Secretary for the EAC, Beatrice Askul Moe, said doubling trade within the EAC requires deliberate action by governments and the private sector. On 7 December the EAC launched regional digital transformation and AI strategies, which officials said aim to harmonise rules and make digital systems work across borders.",
      why: "How much neighbours trade, and what stops them, is a question of development economics and of public administration: customs rules, simplified regimes for small traders and shared digital systems are policies that governments design and run.",
      angles: [
        "What the 12 per cent figure measures, and what the sources say keeps trade within the EAC low.",
        "How the Simplified Trade Regime and the 27 reported non-tariff barriers affect small traders at posts such as Kobero–Kabanga.",
        "What has worked in ASEAN to help small traders and digital trade cross borders, and could it work in the EAC?"
      ],
      titles: [
        "Twelve Per Cent: East Africa's Unfinished Common Market",
        "Twenty-Seven Barriers and a Border Post: Small Traders at Kobero–Kabanga",
        "From Paper Forms to Shared Systems: Can Digital Rules Lift East African Trade?"
      ],
      outline: [
        "Where trade within the EAC stands",
        "The barriers small traders face",
        "What the new digital strategies promise",
        "What should be done"
      ],
      sources: [
        { name: "The Standard (EABC)", date: "2026-12-11", url: "https://www.standardmedia.co.ke/business/article/2001564063/karera-takes-eabc-helm-pledges-action-on-barriers-to-regional-trade" },
        { name: "The Standard (EAC)", date: "2026-12-09", url: "https://www.standardmedia.co.ke/business/article/2001563974/eac-rolls-out-digital-and-ai-strategies-to-boost-cross-border-trade" }
      ]
    },
    {
      id: "record-lean-season",
      date: "2026-12-10",
      for: ["yidnekachew", "badri"],
      focus: "health",
      photo: "juba",
      dispatch: "south-sudan-hunger",
      title: "A record lean season: 8.7 million facing severe hunger in South Sudan",
      story: "A record 8.7 million people in South Sudan, 58 per cent of the population analysed, are projected to face crisis-level hunger or worse in the April–July 2027 lean season, about 900,000 more than a year earlier, WFP, FAO and UNICEF said on 10 December; 111,000 would be in Catastrophe (IPC Phase 5), up from 73,000. Eight areas in five counties, Akobo, Uror, Nyirol, Luakpiny/Nasir and Ulang, are at risk of famine under a reasonable worst-case scenario. About 2.2 million young children are suffering or expected to suffer acute malnutrition between July 2026 and June 2027, including 681,000 with severe acute malnutrition. UNICEF said funding shortfalls have forced some nutrition sites to close or merge, and that inflation, a weak currency and trade disrupted by the war in Sudan have pushed food prices up.",
      why: "Food security and welfare are questions of development economics and public administration: how hunger is measured, how aid is funded and how nutrition services are run decide who is reached before the 2027 lean season.",
      angles: [
        "What the IPC figures say about where hunger is worst, and why the numbers have risen since 2026.",
        "How funding shortfalls that closed or merged nutrition sites change who can get treatment, and how services are organised.",
        "What early action before a lean season has worked in Southeast Asia or elsewhere in our regions, and could it work in South Sudan?"
      ],
      titles: [
        "Eight Point Seven Million: South Sudan's Hungriest Season Yet",
        "Before the Lean Season: Five Counties on the Edge of Famine",
        "When Nutrition Sites Close: Children and Hunger in South Sudan"
      ],
      outline: [
        "What the IPC found",
        "Where hunger is worst, and why",
        "Nutrition services and funding",
        "What should be done"
      ],
      sources: [
        { name: "UNICEF (WFP, FAO, UNICEF joint release)", date: "2026-12-10", url: "https://www.unicef.org/press-releases/record-87-million-people-south-sudan-face-severe-food-insecurity-hunger-and-child" },
        { name: "UN News (WFP, FAO, UNICEF)", date: "2026-12-10", url: "https://news.un.org/en/story/2026/12/1168980" }
      ]
    },
    {
      id: "myawaddy-trucks",
      date: "2026-12-11",
      for: ["aaron"],
      focus: "trade",
      photo: "moei-bridge",
      dispatch: "myanmar-thai-imports",
      title: "Fewer trucks at the Friendship Bridge: Myanmar's crackdown on Thai goods",
      story: "From 8 December, inspection teams from Myanmar's Commerce Ministry, Customs Department and police began a crackdown on Thai goods coming through border gates, targeting warehouses, cargo trucks and distribution networks, until 20 December, The Irrawaddy reported on 11 December. At Myawaddy, opposite Mae Sot, about 20 to 30 trucks normally cross each day; traffic has reportedly fallen to about 10 going out and five coming in. Min Aung Hlaing wants all trade to go through the two Myawaddy Friendship Bridges and the Tachileik crossing. Thai government data put border trade at 141.31 billion baht in the first nine months of the year.",
      why: "Rules set by governments decide what crosses a border: the crackdown is a question of relations between Thailand and Myanmar and of how trade policy is carried out at Mae Sot, one of the border posts in our trade focus area.",
      angles: [
        "What the crackdown covers, who carries it out and how long it lasts, as reported.",
        "How channelling all trade through the Myawaddy bridges and Tachileik would affect traders and relations between the two governments.",
        "What has worked to keep border trade predictable for small traders, in the EAC at Busia and Malaba or elsewhere in Southeast Asia, and could it work at Mae Sot?"
      ],
      titles: [
        "Ten Trucks a Day: Inside Myanmar's Crackdown on Thai Goods",
        "Fewer Trucks at the Friendship Bridge: Trade Between Mae Sot and Myawaddy",
        "One Route for All Trade? Myanmar's New Push at the Thai Border"
      ],
      outline: [
        "What Myanmar's authorities are doing",
        "What traders at Myawaddy report",
        "Border trade in figures",
        "What should be done"
      ],
      sources: [
        { name: "The Irrawaddy (Thai government data)", date: "2026-12-11", url: "https://www.irrawaddy.com/news/burma/myanmar-regime-intensifies-crackdown-on-illegal-imports-from-thailand.html" }
      ]
    },
    {
      id: "truce-for-ebola",
      date: "2026-12-09",
      for: ["ohn"],
      focus: "peace",
      photo: "goma-kivu",
      dispatch: "ebola",
      title: "Six months of quiet: WHO's call for truces to stop Ebola",
      story: "On 9 December WHO's Director-General, Tedros Adhanom Ghebreyesus, asked the UN Security Council to call for, and work for, truces of at least six months between all parties in all provinces of DR Congo affected by Ebola, so that health and humanitarian workers have safe and sustained access; he said 90 days was \"nowhere near enough\". He said more than 12,700 cases have been confirmed, with more than 6,300 deaths, that WHO has verified 119 attacks on health care since May, and that transmission has stopped in the four affected provinces without violence but continues in the four where violence continues. Two men carrying supplies to an Ebola treatment centre in Biakato were killed in an armed attack at the weekend before.",
      why: "A truce to fight a disease is a question of conflict resolution and of how the UN, governments and armed groups deal with one another, with health workers' safety at stake.",
      angles: [
        "Set out what the Director-General asked of the Security Council, and what a truce between all parties in all provinces would need in practice.",
        "Compare the four provinces where transmission has stopped with the four where it continues, using only WHO's figures.",
        "What has worked to secure health or humanitarian truces in conflicts in Southeast Asia or the Nile Basin, and could it work in eastern DR Congo?"
      ],
      titles: [
        "Six Months of Quiet",
        "The Best Medicine Is Peace: Ebola and the Case for a Truce",
        "Four Provinces Without Fighting, Four Without an End"
      ],
      outline: [
        "What WHO asked the Security Council",
        "Where the outbreak has stopped, and where it has not",
        "How health truces have worked before",
        "What should be done"
      ],
      sources: [
        { name: "WHO Director-General (UN Security Council briefing)", date: "2026-12-09", url: "https://www.who.int/news-room/speeches/item/who-director-general-s-remarks-at-united-nations-security-council-briefing-on-ebola-in-the-democratic-republic-of-the-congo---9-december-2026" },
        { name: "Al Jazeera (AP, WHO)", date: "2026-12-10", url: "https://www.aljazeera.com/news/2026/12/10/who-calls-for-six-month-truce-to-contain-dr-congo-ebola-outbreak" }
      ]
    },
    {
      id: "half-funded-myanmar",
      date: "2026-12-09",
      for: ["aaron"],
      focus: "health",
      photo: "mae-la",
      dispatch: "myanmar-appeal-2027",
      title: "Half-funded and growing: Myanmar's 2027 humanitarian appeal",
      story: "The UN and partners launched a $2 billion appeal on 9 December to provide life-saving assistance and protection to 11.1 million people in Myanmar in 2027, UN News reported. The plan gives priority to food, health, nutrition, shelter, safe water and education. The UN Humanitarian Coordinator for Myanmar, Gwyn Lewis, said an estimated 14.8 million people will need assistance and protection next year, including 7.5 million facing \"extreme or catastrophic levels of need\", and that this year's response was \"only 52 per cent funded as of 30 November\". More than 4 million people are internally displaced in Myanmar.",
      why: "How donors, the UN and neighbouring governments share the cost of a long crisis is a question of partnership and policy implementation, and it bears on hosting along Thailand's border.",
      angles: [
        "Read the appeal as a set of choices: what it puts first, and what a 52 per cent funded year meant for people in need.",
        "Who pays for humanitarian plans in Southeast Asia, and how has that changed as aid budgets shrink?",
        "What has worked to keep underfunded appeals going in the Great Lakes or the Nile Basin, such as pooled funds or regional partners, and could it work for Myanmar?"
      ],
      titles: [
        "Fifty-Two Per Cent: Myanmar's Aid Gap",
        "Two Billion Dollars for 11 Million People",
        "When Half an Appeal Is Paid"
      ],
      outline: [
        "What the 2027 appeal asks for",
        "What a half-funded year meant",
        "Who pays, and who could",
        "What should be done"
      ],
      sources: [
        { name: "UN News (UN Humanitarian Coordinator for Myanmar)", date: "2026-12-09", url: "https://news.un.org/en/story/2026/12/1168971" }
      ]
    },
    {
      id: "nakivale-disability",
      date: "2026-12-06",
      for: ["albert", "yidnekachew"],
      focus: "health",
      photo: "bidibidi",
      dispatch: "nakivale-aid-cuts",
      title: "Last in line: refugees with disabilities in Nakivale after the aid cuts",
      story: "Refugees with disabilities in Nakivale refugee settlement, Isingiro District, Uganda, say aid cuts have left them struggling: agencies first replaced food distribution with cash, then reduced support to \"almost negligible levels\", Nile Post reported on 6 December. Nakivale hosts more than 260,000 refugees, of whom about 13,600 are reported to live with disabilities. James Muomamungu, executive director of the Association of Refugees Living with Disabilities, asked aid agencies and the government to enrol refugees with disabilities in resilience programmes. Mayleen Kyomuhendo of the Tunaweza Foundation said some go days without food; the report says many public facilities lack ramps and many cannot afford mobility aids.",
      why: "When aid falls, community support and welfare policy decide who still gets help; refugees with disabilities show where the gaps are first.",
      angles: [
        "Follow the change from food rations to cash to almost nothing, and ask what each step meant for people who cannot work or move easily.",
        "What would it take to include refugees with disabilities in resilience and livelihood programmes, as their association asks?",
        "What has worked to support refugees with disabilities in the camps on the Thai–Myanmar border or elsewhere in Southeast Asia, and could it work in Nakivale?"
      ],
      titles: [
        "Last in Line at Nakivale",
        "No Ramps, No Rations",
        "From Cash to Almost Nothing"
      ],
      outline: [
        "What refugees with disabilities in Nakivale report",
        "How support changed as funding fell",
        "Who could include them, and how",
        "What should be done"
      ],
      sources: [
        { name: "Nile Post (via allAfrica)", date: "2026-12-06", url: "https://allafrica.com/stories/202612070056.html" }
      ]
    },
    {
      id: "ten-countries",
      date: "2026-12-09",
      for: ["dominick", "pavious"],
      focus: "health",
      photo: "anopheles",
      dispatch: "malaria-report-2026",
      title: "From eight countries to ten: malaria drug resistance spreads in Africa",
      story: "WHO's World malaria report 2026, published on 9 December, says partial resistance to artemisinin, the main malaria medicine, is confirmed or suspected in 10 African countries, up from eight, UN News reported. There were 287 million malaria cases and 634,000 deaths in 2025; 464,000 of those who died were children under five. Funding reached $3.55 billion, 38 per cent of what is needed. Resistance to insecticides is confirmed at one site or more in 49 countries, and vaccines are being rolled out in 25.",
      why: "Detecting resistance depends on laboratories and surveillance, and stopping its spread depends on reaching people who cross borders, which joins biomedical science to border health.",
      angles: [
        "How drug resistance is found: what a country needs in its clinics and laboratories to see it early.",
        "Follow a mobile patient across one border in the Great Lakes, and ask where testing, treatment and follow-up could be lost.",
        "What has worked to contain resistant malaria among mobile populations in the Greater Mekong, and could it work at the borders of Rwanda, Uganda and Tanzania?"
      ],
      titles: [
        "Eight Countries, Then Ten",
        "The Mekong Saw This First",
        "When the Best Malaria Medicine Begins to Fail"
      ],
      outline: [
        "What the new report says",
        "How resistance is found and tracked",
        "What the Mekong learned",
        "What should be done"
      ],
      sources: [
        { name: "UN News (WHO)", date: "2026-12-09", url: "https://news.un.org/en/story/2026/12/1168965" },
        { name: "Xinhua (WHO)", date: "2026-12-09", url: "https://english.news.cn/20261209/93fa72cc573940d6989e0ffc36c5bacb/c.html" }
      ]
    },
    {
      id: "held-across-the-moei",
      date: "2026-12-10",
      for: ["ohn"],
      focus: "peace",
      photo: "moei-bridge",
      dispatch: "mae-sot-detained-thais",
      title: "Held across the Moei: 827 Thais, two governments and the way home",
      story: "Tak's governor opened a help centre in Mae Sot on 8 December for relatives of 827 Thais held in Myanmar after raids on casinos and scam compounds in late November, Thaiger reported. Thailand's foreign minister, Sihasak Phuangketkeow, said the ambassador had gone to Naypyidaw to press for faster help, and called for Thais not involved in scams to be sent home without delay. On 10 December Sihasak said Thailand had secured permission to visit the 827, held in four prisons across Myanmar, and urged Myanmar to speed up proceedings and consider lighter penalties for those held for illegal entry; none had returned home by then, Khaosod English reported. Also on 8 December, Myanmar began sending home 478 Chinese nationals arrested in Myawaddy, through Mae Sot, Pattaya Mail reported.",
      why: "Getting citizens home from a conflict zone depends on dealings between governments, and on how security operations treat people who may be suspects or victims.",
      angles: [
        "Compare how the returns of Chinese and Thai nationals are being arranged, using only what each government has said.",
        "Who decides whether a person found in a compound is a suspect or a victim, and by what standard?",
        "What has worked to bring home people held or trafficked abroad, in East Africa or Southeast Asia, and could it work in the other region?"
      ],
      titles: [
        "Waiting at the Mae Sot District Office",
        "Two Flights Home, One Long Wait",
        "Suspect or Victim: The Question at the Moei"
      ],
      outline: [
        "What happened, and who is held",
        "What the governments have said",
        "Suspects and victims",
        "What should be done"
      ],
      sources: [
        { name: "Khaosod English (Thai Foreign Minister)", date: "2026-12-10", url: "https://www.khaosodenglish.com/politics/2026/12/10/thailand-seeks-leniency-for-827-thai-nationals-detained-in-myanmar/" },
        { name: "Thaiger (Tak governor, Thai Foreign Minister)", date: "2026-12-09", url: "https://thethaiger.com/hot-news/crime/mae-sot-help-centre-827-thais-held-in-myanmar" },
        { name: "Pattaya Mail (TNA)", date: "2026-12-09", url: "https://www.pattayamail.com/news/myanmar-repatriates-478-chinese-cyber-scam-suspects-through-thailand-574381" }
      ]
    },
    {
      id: "forty-two-days",
      date: "2026-12-07",
      for: ["dominick"],
      focus: "health",
      photo: "mombasa-port",
      dispatch: "ebola",
      title: "Counting to forty-two: how Kenya and Nigeria closed their imported Ebola cases",
      story: "On 7 December Nigeria declared its Ebola outbreak over, 42 days after its only confirmed patient, a woman who had travelled from Uganda via Addis Ababa, was evacuated to Switzerland on 26 October; she developed symptoms on 7 October, NCDC was notified of the suspected case on 19 October, and all 62 contacts completed monitoring without testing positive, Premium Times reported. Kenya recorded nine cases linked to an imported case, including two deaths; on 11 November WHO said it had discharged its last patient and begun a 42-day countdown to being declared Ebola-free. ECDC said that the outbreak in Uganda has ended, and that as of 2 December DR Congo had reported 12,484 confirmed cases, including 6,162 deaths, in eight provinces.",
      why: "Imported cases test the surveillance and contact tracing behind a country's points of entry: WHO says recent imported cases in Kenya and Nigeria show the continuing risk of spread beyond national borders, which is border health in practice.",
      angles: [
        "What tracing 62 contacts involved in Nigeria, and what the gap between the patient's first symptoms on 7 October and NCDC being notified on 19 October says about early detection.",
        "How Kenya and Nigeria each ran their 42-day countdowns, and what a country must show before it declares an outbreak over.",
        "What has worked to catch imported cases early at border crossings in the Greater Mekong, for example at Thai crossings such as Mae Sai or Mae Sot, that could help countries receiving travellers from the Great Lakes?"
      ],
      titles: [
        "Forty-Two Days in Abuja: Ending an Imported Ebola Outbreak",
        "Twelve Days Before the Call: What Nigeria's Ebola Case Teaches About Early Warning",
        "One Traveller, Sixty-Two Contacts"
      ],
      outline: [
        "What happened in Nigeria and Kenya",
        "How contacts were traced and the countdown ran",
        "Where detection was slow",
        "What has worked elsewhere",
        "What should be done"
      ],
      sources: [
        { name: "Premium Times (Nigeria's health minister, NCDC)", date: "2026-12-07", url: "https://www.premiumtimesng.com/health/health-news/930674-nigeria-declares-end-of-ebola-outbreak.html" },
        { name: "ECDC", date: "2026-12-04", url: "https://www.ecdc.europa.eu/en/ebola-disease-multi-country-outbreak-2026" },
        { name: "WHO Director-General", date: "2026-11-11", url: "https://www.who.int/news-room/speeches/item/who-director-general-s-opening-remarks-at-the-member-state-briefing-on-ebola-outbreak-in-the-democratic-republic-of-the-congo---11-november-2026" }
      ]
    },
    {
      id: "supply-line-under-fire",
      date: "2026-12-06",
      for: ["dominick"],
      focus: "health",
      photo: "goma-kivu",
      dispatch: "ebola",
      title: "When the supply line is attacked: keeping an Ebola response moving through a war",
      story: "WHO's Ebola incident manager, Catherine Smallwood, said on 8 December that fighting along National Road 27 has almost completely cut off seven health zones in Ituri, that only two of 20 health facilities still work in Nizi, and that more than 1,000 contacts have been lost to follow-up, UN News reported. On 6 December WHO's Director-General, Tedros Adhanom Ghebreyesus, said two men transporting Ebola response supplies for a company WHO uses were killed in an armed attack in DR Congo, AP reported. He said fighting is \"actively derailing\" the response in Ituri, Haut-Uélé and North Kivu. WHO said fresh clashes have uprooted another 74,000 people in North Kivu and 40,000 in Ituri, and that last week it evacuated or repositioned 31 staff cut off from seven health zones in Ituri. Tedros said attacks in Cantine three weeks ago killed 94 people and forced 34,000 to flee, including five confirmed Ebola patients and more than 1,000 high-risk contacts, UN News reported. ECDC said that as of 2 December DR Congo had reported 12,484 confirmed cases, including 6,162 deaths, in eight provinces.",
      why: "Outbreak preparedness depends on supplies, staff and contact tracing reaching people; when fighting displaces patients and contacts, the risk of spread to new areas and across borders grows, which is what border health teams watch for.",
      angles: [
        "How an outbreak response keeps supplies and staff moving when roads and health zones are cut off by fighting.",
        "What happens to contact tracing when confirmed patients and high-risk contacts are among people fleeing an attack.",
        "What has kept outbreak responses going during conflict in one of our regions, for example in Southeast Asia's border areas or earlier in the Great Lakes, and could it work in eastern DR Congo?"
      ],
      titles: [
        "Two Drivers, One Supply Line: Ebola Response in a War Zone",
        "Patients on the Run: Ebola Contacts Among the Displaced",
        "Seven Health Zones Cut Off: What Fighting Does to an Outbreak"
      ],
      outline: [
        "What happened to the supply drivers and the response teams",
        "Displacement, contacts and the risk of spread",
        "How responses have kept going through insecurity",
        "What should be done"
      ],
      sources: [
        { name: "UN News (WHO)", date: "2026-12-08", url: "https://news.un.org/en/story/2026/12/1168959" },
        { name: "UN News (WHO)", date: "2026-12-06", url: "https://news.un.org/en/story/2026/12/1168941" },
        { name: "AP (via STAT), WHO Director-General", date: "2026-12-06", url: "https://www.statnews.com/2026/12/06/ebola-congo-relief-supply-workers-killed-armed-attack/" },
        { name: "ECDC", date: "2026-12-04", url: "https://www.ecdc.europa.eu/en/ebola-disease-multi-country-outbreak-2026" }
      ]
    },
    {
      id: "returns-by-sea",
      date: "2026-12-07",
      for: ["aaron"],
      focus: "health",
      photo: "mae-la",
      dispatch: "malaysia-myanmar-returns",
      title: "Ships home: Malaysia's returns to Myanmar after the genocide ruling",
      story: "On 7 December Malaysia began returning more than 1,400 Myanmar nationals in a second round, from the Lumut naval base; the Home Ministry said only people who had completed sentences for immigration offences and chose to return were included, and Human Rights Watch said some of those returned in September had not been given an option to decline, Al Jazeera and Reuters reported. Earlier, malaysia's prime minister, Anwar Ibrahim, told parliament on 24 November that Malaysia would return 6,803 Myanmar nationals in December, 1,500 of them on three Myanmar navy vessels on 6 and 7 December, Human Rights Watch reported. Malaysia says it has already returned 10,476 Myanmar nationals in 2026 and that all returns were voluntary; Human Rights Watch calls that misleading and asks for forced returns to be suspended and for UNHCR, which has had no access to immigration detention centres since 2019, to screen everyone first. Anwar said Malaysia would respect the International Court of Justice's 19 November ruling that Myanmar committed genocide against the Rohingya, but must negotiate with Myanmar's leadership on repatriation.",
      why: "How ASEAN governments handle returns to Myanmar is a question of intergovernmental relations and policy implementation; more than 225,000 refugees and asylum seekers are registered with UNHCR in Malaysia, about 90 per cent of them from Myanmar, Human Rights Watch said.",
      angles: [
        "What Malaysia has said about screening people before return, and what Human Rights Watch and UNHCR ask for.",
        "How the ICJ's 19 November ruling and ASEAN's approach to Myanmar bear on returns from member states.",
        "What has worked in the Great Lakes, where Uganda and Tanzania have hosted refugees for years, to make sure returns are voluntary, and could it work in Southeast Asia?"
      ],
      titles: [
        "Six Thousand Eight Hundred Places on the Boats: Malaysia's December Returns",
        "Who Decides to Go Home? Returns from Malaysia to Myanmar",
        "After the Ruling: Refugee Returns and ASEAN's Neighbours"
      ],
      outline: [
        "What Malaysia announced",
        "What Human Rights Watch reports",
        "Refugees from Myanmar in Malaysia",
        "What should be done"
      ],
      sources: [
        { name: "Al Jazeera (Reuters, Malaysian Home Ministry)", date: "2026-12-07", url: "https://www.aljazeera.com/news/2026/12/7/malaysia-sends-more-myanmar-nationals-home-in-second-repatriation-round" },
        { name: "Human Rights Watch (Malaysian government statements)", date: "2026-12-02", url: "https://www.hrw.org/news/2026/12/03/malaysia-thousands-face-deportation-to-myanmar" }
      ]
    },
    {
      id: "checking-every-crate",
      date: "2026-12-04",
      for: ["yidnekachew"],
      focus: "trade",
      photo: "mae-sai-towns",
      dispatch: "border-rivers",
      title: "Checking every crate: food safety, farmers and trade at the Thai–Myanmar border",
      story: "On 3 December Thailand's agriculture ministry ordered its plant, animal and fisheries checkpoints to inspect all agricultural imports, with particular attention to goods from Myanmar and other countries where heavy-metal contamination is a concern, and to refuse consignments that fail food-safety standards, The Nation reported. The order aims to protect consumers' health, protect Thai farmers from unfair competition and press exporters to deal with cross-border pollution, the report said. In Chiang Rai, officials have collected 350 samples of soil, water and farm produce from 65 subdistricts along more than 150 km of the Kok, Sai and Ruak river basins, with results expected in mid-December; a separate study by Rajamangala University of Technology Lanna found that all 10 rice samples from Mae Sai met international limits for inorganic arsenic. Under a three-zone plan, crops above the limits in red zones would be bought and destroyed, The Nation said.",
      why: "Food-safety checks at a border bear on farm incomes, prices and trade on both sides, and buying and destroying contaminated crops is a welfare question for farming households.",
      angles: [
        "What 100 per cent inspection means in practice at a busy land border, and what it could cost traders and farmers.",
        "How the red, yellow and green zones would work for farming households, and who pays when crops are destroyed.",
        "What has worked elsewhere to keep cross-border food trade safe without shutting it down, in the EAC or ASEAN, and could it work at the Thai–Myanmar border?"
      ],
      titles: [
        "Every Crate Checked: Thailand's New Rule at the Myanmar Border",
        "Red, Yellow, Green: Mapping Farms Along a Polluted River",
        "Safe Food, Open Border: Can Thailand Have Both?"
      ],
      outline: [
        "What the order requires",
        "Who it affects on each side of the border",
        "The zones and what they mean for farmers",
        "Lessons from other borders",
        "What should be done"
      ],
      sources: [
        { name: "The Nation Thailand", date: "2026-12-04", url: "https://www.nationthailand.com/news/general/40074246" }
      ]
    },
    {
      id: "arsenic-in-vientiane",
      date: "2026-12-03",
      for: ["badri"],
      focus: "rivers",
      photo: "mekong-laos",
      dispatch: "mekong-arsenic",
      title: "Arsenic in the Mekong: who tests a shared river, and who is told",
      story: "Laos's Ministry of Agriculture and Environment said on 1 December that preliminary tests found arsenic slightly above the applicable standard in Mekong water samples from all four sites tested in Vientiane Capital, in Sikhottabong and Hadxayfong districts, the Laotian Times reported on 3 December; officials did not disclose the exact measurements, and other indicators were within standard limits. Officials advised people not to collect Mekong water for drinking or cooking, warned that arsenic in irrigation water can build up in rice and vegetables, and planned another round of sampling on 4 December; a joint assessment with Thailand and the Mekong River Commission is expected in early December. In Thailand, the government is tightening checks on imports of minerals and toxic waste over pollution in northern rivers and plans to publish crop test results on 15 December, The Nation reported on 1 December. Last month Lao authorities linked cyanide found in the Huai Hin Lai stream in Xieng Khouang province to illegal gold ore processing, the Laotian Times reported.",
      why: "How governments test a shared river, publish the results and act together on mining upstream is a question of public policy and governance; Thailand and Myanmar are to hold talks on river pollution this month.",
      angles: [
        "What the public was told in Vientiane, and what was not published, and how that compares with Thailand's plans to publish crop test results.",
        "What a joint assessment with the Mekong River Commission can and cannot do, and who acts on its findings.",
        "What has worked to control pollution from mining upstream on a shared river, in the Nile Basin or the Great Lakes, and could Mekong governments use it?"
      ],
      titles: [
        "Slightly Above the Standard: Arsenic and the Right to Know",
        "Four Samples in Vientiane, One River for Four Countries",
        "Before It Reaches the Rice: Arsenic and the Mekong"
      ],
      outline: [
        "What Laos found in Vientiane",
        "What Thailand and Laos are doing",
        "Who governs pollution on a shared river",
        "What should be done"
      ],
      sources: [
        { name: "Laotian Times (Lao Ministry of Agriculture and Environment)", date: "2026-12-03", url: "https://laotiantimes.com/2026/12/03/laos-finds-arsenic-above-safety-threshold-in-mekong-river-samples-in-vientiane" },
        { name: "The Nation Thailand", date: "2026-12-01", url: "https://www.nationthailand.com/news/general/40074146" },
        { name: "Khaosod English", date: "2026-12-01", url: "https://www.khaosodenglish.com/politics/2026/12/01/thailand-to-hold-river-pollution-talks-with-myanmar-in-december/" },
        { name: "Laotian Times", date: "2026-11-23", url: "https://laotiantimes.com/2026/11/23/xieng-khouang-fish-deaths-linked-to-illegal-gold-processing-authorities-say" }
      ]
    },
    {
      id: "arsenic-rice-health",
      date: "2026-12-03",
      for: ["pavious"],
      focus: "rivers",
      photo: "mekong-laos",
      dispatch: "mekong-arsenic",
      title: "From river to rice: arsenic in the Mekong and the health of people who farm it",
      story: "Laos's Ministry of Agriculture and Environment said on 1 December that preliminary tests found arsenic slightly above the applicable standard in Mekong water samples from all four sites tested in Vientiane Capital, in Sikhottabong and Hadxayfong districts, the Laotian Times reported on 3 December; officials did not disclose the exact measurements, and other indicators were within standard limits. Officials advised people not to collect Mekong water for drinking or cooking, warned that arsenic in irrigation water can build up in rice and vegetables, and planned another round of sampling on 4 December; a joint assessment with Thailand and the Mekong River Commission is expected in early December. In Thailand, the government is tightening checks on imports of minerals and toxic waste over pollution in northern rivers and plans to publish crop test results on 15 December, The Nation reported on 1 December. Last month Lao authorities linked cyanide found in the Huai Hin Lai stream in Xieng Khouang province to illegal gold ore processing, the Laotian Times reported.",
      why: "Lao officials warned that arsenic in irrigation water can build up in rice and vegetables; how exposure is measured and prevented is a question for biomedical science and public health.",
      angles: [
        "What testing of water, crops and people would show who is exposed, and which laboratories along the Mekong can do it.",
        "What advice to stop collecting river water for drinking and cooking asks of households without other supplies.",
        "What has worked to monitor heavy metals in water and food near mining areas, in the Great Lakes or in Southeast Asia, and could it work along the Mekong?"
      ],
      titles: [
        "Arsenic in the Paddy: Testing the Mekong's Food",
        "Don't Drink the River: What Vientiane's Warning Means",
        "Measuring Exposure Before It Becomes Illness"
      ],
      outline: [
        "What was found and what was advised",
        "How arsenic reaches people",
        "Testing water, crops and people",
        "What should be done"
      ],
      sources: [
        { name: "Laotian Times (Lao Ministry of Agriculture and Environment)", date: "2026-12-03", url: "https://laotiantimes.com/2026/12/03/laos-finds-arsenic-above-safety-threshold-in-mekong-river-samples-in-vientiane" },
        { name: "The Nation Thailand", date: "2026-12-01", url: "https://www.nationthailand.com/news/general/40074146" },
        { name: "Khaosod English", date: "2026-12-01", url: "https://www.khaosodenglish.com/politics/2026/12/01/thailand-to-hold-river-pollution-talks-with-myanmar-in-december/" },
        { name: "Laotian Times", date: "2026-11-23", url: "https://laotiantimes.com/2026/11/23/xieng-khouang-fish-deaths-linked-to-illegal-gold-processing-authorities-say" }
      ]
    },
    {
      id: "ruzizi-flight",
      date: "2026-12-04",
      for: ["albert", "ohn"],
      focus: "peace",
      photo: "bukavu",
      dispatch: "drc-south-kivu",
      title: "Towards Uvira and the border: families fleeing the Ruzizi plain",
      story: "Thousands of families fled fighting on 30 November between the Congolese army (FARDC) and the FRN, the former AFC/M23, in the Ruzizi plain in South Kivu, Radio Okapi reported on 1 December. It said the FRN had taken several localities in two days, including Luvungi, Bwegera, Luberizi, Mutarule and Nyakabere, and local sources said a line of resistance had been set up at Sange, about 38 km from Uvira. Some of the displaced gathered at Kala village, about 10 km from central Uvira, while others tried to reach Burundi through the Kavinvira border post. At least 6,000 Congolese refugees had crossed into Burundi through the Gatumba border post as of 2 December, local officials told AP, after the FRN took Luvungi while advancing towards Uvira. Prices of maize, cassava, bananas and several spices in Uvira rose by 10,000 to 15,000 Congolese francs in recent days, Radio Okapi reported on 3 December. Earlier in November, OCHA said more than 323,000 people had fled their homes in Kalehe and Kabare territories after clashes between the FRN and the army, Actualité.cd reported.",
      why: "People fleeing towards a border need shelter, screening and support on both sides of it, which bears on humanitarian and community support for people on the move and on how neighbouring governments in the Great Lakes deal with conflict that crosses borders.",
      angles: [
        "Follow the routes people are taking from the Ruzizi plain, to Kala near Uvira or across the Kavinvira border post, and ask who receives them at each stop.",
        "Set out which regional bodies, such as the AU, the EAC and the ICGLR, have a role when fighting pushes people across the DR Congo–Burundi border, and what each has said or done.",
        "What has worked on the Thai–Myanmar border to receive people fleeing fighting quickly and safely, and could any of it work at the DR Congo–Burundi border?"
      ],
      titles: [
        "Six Thousand Through Gatumba",
        "From Luvungi to Kavinvira: A Plain on the Move",
        "When the Front Line Reaches the Border Post"
      ],
      outline: [
        "What happened in the Ruzizi plain",
        "Where people went",
        "Who is helping, and what is missing",
        "What should be done"
      ],
      sources: [
        { name: "AP (via myMotherLode.com)", date: "2026-12-04", url: "https://mymotherlode.com/news/world/11363960/congos-rebel-violence-rages-on-a-year-after-trump-said-he-ended-it.html" },
        { name: "Radio Okapi", date: "2026-12-03", url: "https://www.radiookapi.net/2026/12/03/actualite/securite/combats-fardc-frn-les-prix-galopent-sur-le-marche-duvira" },
        { name: "Radio Okapi", date: "2026-12-01", url: "https://www.radiookapi.net/2026/12/01/actualite/securite/combats-frn-fardc-dans-la-ruzizi-des-milliers-de-deplaces-se" },
        { name: "Actualité.cd (OCHA)", date: "2026-11-12", url: "https://actualite.cd/2026/11/12/rdc-la-suite-dintenses-combats-au-sud-kivu-plus-de-323-000-deplaces-enregistres-en" }
      ]
    },
    {
      id: "kordofan-again",
      date: "2026-12-09",
      for: ["albert", "ohn"],
      focus: "peace",
      photo: "khartoum-confluence",
      dispatch: "kordofan-displacement",
      title: "Fleeing time and again: Kordofan's displaced families",
      story: "RSF raids on villages in the Al-Mureib area of South Kordofan killed at least 14 civilians and drove thousands of villagers westwards towards Al-Abbasiya Tagali, military and government sources told Al Jazeera on 8 December. More than 383,000 people have fled Sudan's Kordofan region in the past year, and renewed insecurity forced a further 15,000 to flee in November alone, IOM said on 26 November, UN News reported. Nearly nine in ten of those uprooted came from West Kordofan, including more than 12,700 people from Abu Zabad locality. IOM's chief of mission in Sudan, Mohamed Refaat, said families across Kordofan \"are being forced to flee time and again\", and called for greater protection of civilians and more humanitarian access. FAO and WFP said on 27 November that up to 13 areas in North Darfur and South Kordofan could face famine conditions by January 2027. In Blue Nile state, IOM said on 8 December, more than 257,000 people have been forced from their homes since the start of the year, more than double the nearly 120,000 recorded in mid-October, and thousands of families have sought safety in 16 localities in four other states, UN News reported.",
      why: "Repeated displacement tests how humanitarian and community support reaches people who keep moving, and how security and conflict shape where they can go, in a war whose effects cross Sudan's borders.",
      angles: [
        "Follow what repeated displacement means for a family's shelter, food and services, using IOM's figures for Kordofan.",
        "Set out what IOM and the UN agencies say is needed, protection, access and funding, and what stands in the way of each.",
        "What has helped families displaced again and again keep access to support, in the Great Lakes or on the Thai–Myanmar border, and could it work in Kordofan?"
      ],
      titles: [
        "Fleeing Time and Again: Kordofan's Year on the Move",
        "383,000 Departures: What Kordofan's Displaced Need",
        "No Second Shelter: Repeated Displacement in West Kordofan"
      ],
      outline: [
        "Who has fled, and from where",
        "What repeated displacement costs a family",
        "Famine warnings for Kordofan and Darfur",
        "What should be done"
      ],
      sources: [
        { name: "UN News (IOM)", date: "2026-12-09", url: "https://news.un.org/en/story/2026/12/1168971" },
        { name: "Al Jazeera (OCHA, military and government sources)", date: "2026-12-08", url: "https://www.aljazeera.com/news/2026/12/8/rsf-raids-in-south-kordofan-kill-14-civilians-force-thousands-to-flee" },
        { name: "UN News (IOM, FAO, WFP)", date: "2026-11-27", url: "https://news.un.org/en/story/2026/11/1168893" }
      ]
    },
    {
      id: "tigray-border-front",
      date: "2026-12-11",
      for: ["aaron", "ohn"],
      focus: "peace",
      photo: "au-addis",
      dispatch: "ethiopia-tigray-border",
      title: "Near Badme again: fighting on Ethiopia's border with Eritrea",
      story: "Ethiopian military and allied forces unlawfully shelled the towns of Alamata and Maichew, in Southern Tigray, during fighting with TPLF forces in late September, killing and wounding at least 62 civilians, Human Rights Watch said on 11 December, calling on Ethiopian authorities to investigate. Clashes between Ethiopian federal forces and Tigrayan troops have been reported near the Eritrean border, in Gual Gemhalo and Nafra, Ethiopia Observer reported on 28 November. Citing ACLED, it said federal forces took control of Gual Gemhalo, between Shiraro and Badme, on 26 November, and that Ethiopian drones struck suspected Eritrean positions near Badme on 12 November, prompting Eritrean artillery fire. Fighting in Tigray resumed in September, undermining the November 2022 Pretoria agreement, Anadolu Agency reported; Ethiopia and Eritrea have reinforced their forces along their shared border, and Prime Minister Abiy Ahmed accused Eritrea of arming groups hostile to his government while dismissing claims that Ethiopia intended to invade.",
      why: "Fighting near a border that two governments once went to war over is a question of intergovernmental relations, peace agreements and conflict resolution in the Nile Basin.",
      angles: [
        "Set out what the Pretoria agreement provided for, and which parts the sources say the renewed fighting has undermined.",
        "Map the reported clashes, the shelling of Alamata and Maichew that Human Rights Watch documented, and what each side has said, without taking a side.",
        "What has helped keep tensions between neighbouring governments from becoming open war, in the Great Lakes or in Southeast Asia, and could it apply here?"
      ],
      titles: [
        "Near Badme Again: Ethiopia, Eritrea and a Fragile Border",
        "After Pretoria: Fighting Returns to Tigray's Northern Edge",
        "One Border, Two Armies, a Peace Deal Under Strain"
      ],
      outline: [
        "What has been reported along the border",
        "What the Pretoria agreement set out",
        "What neighbours and mediators can do",
        "What should be done"
      ],
      sources: [
        { name: "Human Rights Watch", date: "2026-12-11", url: "https://www.hrw.org/news/2026/12/11/ethiopia-unlawful-shelling-kills-civilians-in-southern-tigray" },
        { name: "Ethiopia Observer (ACLED, BBC Amharic)", date: "2026-11-28", url: "https://www.ethiopiaobserver.com/2026/11/28/fighting-intensifies-near-eritrean-border-between-federal-forces-tigrayan-troops/" },
        { name: "Anadolu Agency", date: "2026-11-28", url: "https://www.aa.com.tr/en/africa/fighting-intensifies-between-ethiopian-federal-forces-tigrayan-troops-near-eritrean-border/4141394" }
      ]
    },
    {
      id: "nile-two-texts",
      date: "2026-11-24",
      for: ["aaron"],
      focus: "rivers",
      photo: "gerd-space",
      dispatch: "nile-water-use",
      title: "Two texts, one river: what Ethiopia, Egypt and Sudan each say about the Nile",
      story: "In an interview with the Ethiopian News Agency published on 24 November, Ethiopia's Minister of Water and Energy, Habtamu Itefa, said Egypt should use Nile water more efficiently rather than blame upstream countries, should seek Ethiopia's consent for its own development projects because Ethiopia also has plans, and should stop unilateral actions; he proposed joint investments in Blue Nile infrastructure, including dams. He said the Blue Nile contributes more than 86 per cent of the Nile's annual flow. On 2 November, after a meeting of their foreign and irrigation ministers in Cairo, Egypt and Sudan said in a joint statement that their water security is indivisible and called on Ethiopia to abandon unilateral policies, Addis Standard reported, citing Egyptian media. Ethiopia inaugurated the Grand Ethiopian Renaissance Dam in September 2025; Addis Standard puts its installed capacity at about 5,150 megawatts.",
      why: "How governments that share a river talk to one another, and which agreements each side relies on, is a question of intergovernmental relations and policy at the heart of the shared rivers focus area.",
      angles: [
        "Set the minister's points beside Egypt and Sudan's joint statement: where do they differ, and where do they meet?",
        "What the 1959 agreement and the 2015 Declaration of Principles each cover, and what neither covers.",
        "What has worked on the Mekong, through the Mekong River Commission's data sharing and prior consultation on new dams, that could help Nile Basin governments, and what has not?"
      ],
      titles: [
        "Eighty-Six Per Cent: Ethiopia's Case on the Blue Nile",
        "1959 or 2015? The Texts Behind the Nile Dispute",
        "Consent Upstream, Consent Downstream"
      ],
      outline: [
        "What each government said in November",
        "The agreements each side cites",
        "What the Mekong's experience shows",
        "What should be done"
      ],
      sources: [
        { name: "Ethiopian News Agency (via AllAfrica)", date: "2026-11-24", url: "https://allafrica.com/stories/202611250085.html" },
        { name: "Addis Standard (via AllAfrica)", date: "2026-11-03", url: "https://allafrica.com/stories/202611030630.html" }
      ]
    },
    {
      id: "ebola-vaccine-trials",
      date: "2026-11-30",
      for: ["pavious", "dominick"],
      focus: "health",
      photo: "goma-kivu",
      dispatch: "ebola",
      title: "A vaccine for the right strain: Bundibugyo trials in Bunia",
      story: "Two candidate vaccines made for the Bundibugyo virus, Oxford's ChAdOx1 and Moderna's mRNA-1469, are to start phase 2 trials in Bunia, Ituri, AFP reported on 18 November, citing WHO. Both completed earlier, smaller phase 1 trials. They join the Tumaini trial, which began on 23 October with Ervebo, a vaccine approved for a different Ebola strain; Tumaini uses ring vaccination of high-risk contacts, has enrolled more than 140 people so far at one site in Bunia and is expected to expand. On 30 November volunteers in Ituri received the first doses of the Oxford candidate, ChAdOx1 BDBV, co-developed with the Serum Institute of India, as its efficacy trial began in Bunia, AFP and Reuters reported; WHO said results of the vaccine trials are likely next year. The same day, the Uganda Virus Research Institute and Moderna launched Africa's first phase 1 trial of an mRNA vaccine against the Bundibugyo virus, mRNA-1469-P102, with about 224 healthy volunteers aged 1 to 65, who will be followed for about a year, Xinhua reported. On 18 November WHO's Director-General said the outbreak remains a public health emergency of international concern, with more than 11,300 cases and 5,500 deaths.",
      why: "Testing vaccines in the middle of an outbreak depends on laboratory work, cold chains and finding contacts quickly, which joins biomedical science to border health and outbreak preparedness.",
      angles: [
        "How ring vaccination works, and what it needs on the ground: contact lists, consent, cold storage and follow-up.",
        "What phase 2 trials measure, and what has to be shown before a vaccine can move to a larger phase 3 trial.",
        "What have earlier Ebola vaccine trials in Africa learned about running trials in insecure areas, and what could the teams in Ituri use now?"
      ],
      titles: [
        "Two Vaccines, One Strain, One Town: The Bunia Trials",
        "Ring by Ring: Testing Bundibugyo Vaccines in Ituri",
        "The Right Vaccine for the Right Virus"
      ],
      outline: [
        "What is being tested, and where",
        "How a ring vaccination trial works",
        "What could slow it down",
        "What should be done"
      ],
      sources: [
        { name: "RTÉ (AFP, Reuters, Africa CDC)", date: "2026-11-30", url: "https://www.rte.ie/news/world/2026/1130/1601223-ebola-vaccine-trial/" },
        { name: "Xinhua (UVRI, Moderna)", date: "2026-11-27", url: "https://english.news.cn/20261128/9b0526a0ec404d65acd5a03275f2edc8/c.html" },
        { name: "Euronews (AFP)", date: "2026-11-27", url: "https://www.euronews.com/2026/11/27/uganda-begins-africas-first-mrna-ebola-vaccine-trial" },
        { name: "AFP (via Arab News)", date: "2026-11-18", url: "https://www.arabnews.com/world/strain-specific-ebola-jab-trials-to-start-in-dr-congo-next-week-who-3012781" },
        { name: "Anadolu Agency (via A News)", date: "2026-11-18", url: "https://www.anews.com.tr/africa/2026/11/18/who-says-ebola-outbreak-in-dr-congo-remains-public-health-emergency-of-international-concern" }
      ]
    },
    {
      id: "ebola-labs",
      date: "2026-11-17",
      for: ["pavious"],
      focus: "health",
      photo: "goma-kivu",
      dispatch: "ebola",
      title: "From two laboratories to more than two dozen: testing in DR Congo's Ebola response",
      story: "On 17 November WHO's Director-General said DR Congo's Ebola outbreak had more than doubled in three months, to over 11,000 cases and 5,400 deaths in 67 health zones in eight provinces, with 400 to 500 new cases still reported each week and most deaths occurring outside treatment centres, UN News reported. The number of laboratories able to test for the virus has risen from two to more than two dozen, and two candidate vaccines for the Bundibugyo virus are to join an ongoing trial in the coming weeks. Africa CDC's director-general told Reuters on 15 November that more than 80 per cent of new cases arise outside known contact lists, Al Jazeera reported.",
      why: "Laboratory capacity decides how fast suspected cases are confirmed and contacts are followed, which links biomedical science to outbreak control and to border health at points of entry.",
      angles: [
        "What it takes to move from two testing laboratories to more than two dozen: staff, supplies, sample transport.",
        "How faster testing could help find cases that now arise outside known contact lists.",
        "What has worked to bring testing closer to patients in remote or insecure areas, for example in the Greater Mekong or elsewhere in Africa, that could help DR Congo?"
      ],
      titles: [
        "Two Labs to Two Dozen",
        "The Sample Has to Travel: Testing for Ebola in Eastern DR Congo",
        "Before the Vaccine, the Test"
      ],
      outline: [
        "What WHO and Africa CDC report",
        "How testing works in the response",
        "Where testing still falls short",
        "What has worked elsewhere",
        "What should be done"
      ],
      sources: [
        { name: "UN News (WHO)", date: "2026-11-17", url: "https://news.un.org/en/story/2026/11/1168827" },
        { name: "Al Jazeera (Reuters, Africa CDC)", date: "2026-11-15", url: "https://www.aljazeera.com/news/2026/11/15/africa-cdc-says-ebola-outbreak-in-dr-congo-still-not-under-control" }
      ]
    },
    {
      id: "ebola-money",
      date: "2026-11-15",
      for: ["yidnekachew", "badri", "dominick"],
      focus: "health",
      photo: "goma-kivu",
      dispatch: "ebola",
      title: "Pledged but not paid: money, payroll and the Ebola response",
      story: "Africa CDC's director-general, Jean Kaseya, told Reuters on 15 November that only $1.3 billion of the $2.9 billion pledged by donors for the Ebola response has been released, and that DR Congo is digitising the payroll of health workers who have gone months without pay, Al Jazeera reported. He called coordination between donors and DR Congo “a collective failure”. WHO said on 15 November that delays in paying frontline health workers and responders create tension and slow the response, and that fast, flexible funding must be sustained through 2027. Government data show more than 11,200 cases and 5,500 deaths in eight of DR Congo's 26 provinces.",
      why: "How money reaches the front line, and how health workers are paid, decides whether an outbreak response can keep going. It is a question of public finance and administration as much as of public health.",
      angles: [
        "Where pledged money goes before it reaches a health worker, and why releases lag behind pledges.",
        "What digitising a payroll can and cannot fix when health workers have gone unpaid for months.",
        "What has worked to pay health workers on time in past outbreaks, in Africa or in Southeast Asia, that could help now?"
      ],
      titles: [
        "$1.3 Billion of $2.9 Billion: The Gap Between Pledges and the Front Line",
        "Unpaid in an Outbreak: Why Payroll Matters for Ebola",
        "Paying the People Who Stop Ebola"
      ],
      outline: [
        "What has been pledged and what has been released",
        "Why late pay slows a response",
        "What has worked elsewhere to pay health workers on time",
        "What should be done"
      ],
      sources: [
        { name: "Al Jazeera (Reuters, Africa CDC)", date: "2026-11-15", url: "https://www.aljazeera.com/news/2026/11/15/africa-cdc-says-ebola-outbreak-in-dr-congo-still-not-under-control" },
        { name: "WHO Regional Office for Africa", date: "2026-11-15", url: "https://www.afro.who.int/countries/democratic-republic-of-congo/news/six-months-accessing-hard-reach-communities-key-halting-ebola-outbreak" }
      ]
    },
    {
      id: "arsenic-in-the-body",
      date: "2026-11-23",
      for: ["pavious"],
      focus: "rivers",
      photo: "mae-sai-towns",
      dispatch: "border-rivers",
      title: "Arsenic in the body: testing people along Thailand's polluted rivers",
      story: "Arsenic in the Kok and Sai rivers, which Thailand shares with Myanmar, has reached as much as 30 times the Thai standard, Bloomberg reported on 22 November. In Mae Sai district, tap supplies to 14 villages were suspended this month, and in Nong Khai province, on the Laos border, arsenic was found in the urine of 17 of 177 people tested in October, AFP reported on 18 November. Naresuan University researchers traced much of the arsenic-laden sediment in the Sai River to gold mining across the border in Myanmar. Thailand plans to ban exports and transit shipments of chemicals used in rare-earth mining, will make more than 150 km of the Kok River a pollution control zone from 2 December, and will install four monitoring stations on its side.",
      why: "Exposure to a toxic metal in water is a biomedical and occupational health question as well as a shared-river one: how people are tested, what the results mean, and how farmers and fishers who work with the water are protected.",
      angles: [
        "What a urine test for arsenic shows, and what follow-up people with positive results need.",
        "Who is most exposed along a polluted river, for example farmers, fishers and households on village water systems, and how they can be protected.",
        "What has worked to monitor and reduce arsenic exposure in communities elsewhere, in Africa or Southeast Asia, and could it work along the Kok and Sai?"
      ],
      titles: [
        "Seventeen of 177: What Arsenic Tests Tell Us",
        "From the River to the Body",
        "Testing the Water, Testing the People"
      ],
      outline: [
        "What has been found in the rivers and in people",
        "What arsenic tests can and cannot tell us",
        "Who is most exposed",
        "What has worked elsewhere",
        "What should be done"
      ],
      sources: [
        { name: "Bloomberg (via Free Malaysia Today)", date: "2026-11-22", url: "https://www.freemalaysiatoday.com/category/business/2026/11/22/thailand-plans-to-ban-exports-of-chemicals-as-it-tackles-pollution" },
        { name: "Al Jazeera (AFP)", date: "2026-11-18", url: "https://www.aljazeera.com/news/2026/11/18/arsenic-pollution-linked-to-myanmar-mining-prompts-water-alert-in-thailand" }
      ]
    },
    {
      id: "rivers-across-the-line",
      date: "2026-12-01",
      for: ["badri"],
      focus: "rivers",
      photo: "mae-sai-towns",
      dispatch: "border-rivers",
      title: "Arsenic across the line: governing pollution in the Kok and Sai rivers",
      story: "At talks in Tachileik on 30 November, Myanmar's delegation declined Thailand's request to suspend mining for at least six months, but agreed to seek its government's approval for six joint water-quality monitoring stations upstream of the Thai border, The Nation reported; Thailand hopes they will be working by the end of December, and the two countries' joint working group meets next in Nay Pyi Taw in December. Thailand's National Nanotechnology Center measured arsenic in the Sai River at 0.30 milligrams per litre on 5–6 November, against a Thai limit of 0.01, The Nation said; U Sai Wan Hlaing Tip, Shan State's minister for natural resources and environmental conservation, said one November sample, at Bridge 2 in Tachileik, exceeded a WHO drinking-water guideline and that samples from the other sites met Myanmar's national standards. Earlier, on 25 November, Thailand and Myanmar held the first meeting of their joint working group on water quality in border rivers, in Bangkok, and agreed in principle on a one-year plan: four sampling points on the Kok River and two on the Sai in each country, the first joint sampling between December 2026 and January 2027, and data exchanged at least twice a year, Xinhua reported. At talks with China and Myanmar on 24 November, Thailand asked China to help shut mines in north-eastern Myanmar for at least six months, Bloomberg reported; Thai officials said the three sides agreed that mining in Shan State was the source of the arsenic in the Kok and Sai, which has reached as much as 30 times the Thai standard. Thai officials said China had offered technical support, including joint surveys and a joint laboratory, Reuters reported; The Nation said Thailand and China plan the laboratory at Mae Fah Luang University in Chiang Rai. Thailand plans to ban exports and transit shipments of mining chemicals to Myanmar, and more than 150 km of the Kok River is to become a pollution control zone from 2 December. In the latest monthly tests, from 26 to 30 October, arsenic was above the standard at one of ten points on the Kok, near the border, and slightly above it at all three points on the Sai, Xinhua reported.",
      why: "Pollution in a shared river is a public administration problem on both sides of a border: a working group, a monitoring plan, a pollution control zone, a planned export ban and a request to a third country each need an agency to carry them out and a way to check results.",
      angles: [
        "What the one-year work plan covers and leaves out: who takes the samples, who publishes the results, and what happens if a reading is high.",
        "How a pollution control zone on the Kok and a ban on mining chemicals would be run by Thai agencies, and where the gaps could be.",
        "What has worked elsewhere when mining pollution crosses a border into a shared river, in the Mekong or the Great Lakes, and could it work on the Kok and Sai?"
      ],
      titles: [
        "Arsenic Across the Line",
        "Six Sampling Points and a Year: Can Thailand and Myanmar Clean the Kok?",
        "Who Answers for a River Polluted Upstream?"
      ],
      outline: [
        "What has been found in the Kok and Sai",
        "What Thailand and Myanmar agreed",
        "Who does what on the Thai side",
        "Lessons from other shared rivers",
        "What should be done"
      ],
      sources: [
        { name: "The Nation Thailand", date: "2026-12-01", url: "https://www.nationthailand.com/news/asean/40074130" },
        { name: "The Nation Thailand", date: "2026-11-30", url: "https://www.nationthailand.com/news/asean/40074099" },
        { name: "Xinhua", date: "2026-11-25", url: "https://english.news.cn/asiapacific/20261125/1377013fdfc2436a8956b8dc898be116/c.html" },
        { name: "Bloomberg (via The Star)", date: "2026-11-25", url: "https://www.thestar.com.my/aseanplus/aseanplus-news/2026/11/25/thailand-asks-china-to-help-halt-myanmar-mines-over-toxic-rivers" },
        { name: "Bloomberg (via Free Malaysia Today)", date: "2026-11-22", url: "https://www.freemalaysiatoday.com/category/business/2026/11/22/thailand-plans-to-ban-exports-of-chemicals-as-it-tackles-pollution" }
      ]
    }
  ]
};
