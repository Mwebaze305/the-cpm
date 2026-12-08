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
  updated: "2026-12-09",
  items: [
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
      id: "school-on-the-border",
      date: "2026-12-07",
      for: ["aaron"],
      focus: "peace",
      photo: "mae-sot-gate",
      dispatch: "mae-sot-fire",
      title: "A school pitch on the front line: protecting Mae Sot from fighting across the border",
      story: "A 14-year-old Thai boy was hit in the neck while playing football at Ban Mae Kon Ken School in Mae Sot district, Tak province, on 6 December, during fighting on the Myanmar side of the border, The Nation reported. Prime Minister Anutin Charnvirakul said doctors removed a bullet and the boy was out of danger. The Thai army's Ratchamanu Task Force phoned the Myanmar side of the local border committee and sent a written protest to Myanmar's border officials, and Foreign Minister Sihasak Phuangketkeow called for a formal protest. The school, which cancelled classes on 7 December, had also suspended classes in June after rounds from fighting in Myanmar landed on the Thai side.",
      why: "How governments respond when a neighbour's conflict reaches their territory, through local border committees, protests and regional bodies, is central to intergovernmental relations and to the safety of border communities.",
      angles: [
        "Explain how Thailand and Myanmar's local border committees work, and what a written protest through them can and cannot do.",
        "Follow what happens to a border school and its pupils when classes stop because of fighting across the border.",
        "What has worked to protect border communities from a neighbour's conflict, in the Great Lakes or the Nile Basin, and could it work on the Thai–Myanmar border?"
      ],
      titles: [
        "A Bullet on the School Pitch: Mae Sot and the War Next Door",
        "Classes Cancelled Again: Living Beside Myanmar's Fighting",
        "From Protest Letter to Protection: What Mae Sot Needs from Two Governments"
      ],
      outline: [
        "What happened at Ban Mae Kon Ken School",
        "How the border committees and the two governments responded",
        "What fighting across the border means for schools and families",
        "What should be done"
      ],
      sources: [
        { name: "The Nation Thailand (Thai Foreign Minister, Prime Minister)", date: "2026-12-07", url: "https://www.nationthailand.com/news/general/40074352" }
      ]
    },
    {
      id: "hosting-and-helping",
      date: "2026-12-04",
      for: ["albert"],
      focus: "health",
      photo: "mae-la",
      dispatch: "nansen-awards",
      title: "Refugees who help: self-reliance in Nakivale and a clinic on the Thailand–Myanmar border",
      story: "UNHCR's 2026 Nansen Refugee Award ceremony was set for 8 December at Victoria Hall in Geneva, according to its programme; UNHCR was missing roughly two-thirds of its $8.5 billion requirement for this year, The National reported on 7 December. The regional winner for Africa is Paulinho Muzaliwa, a Congolese refugee in Uganda's Nakivale Refugee Settlement, who founded UNIDOS, which helps refugees and host communities become more self-reliant through regenerative agriculture, environmental restoration and livelihood projects; UNHCR says he is helping thousands of people grow their own food, earn an income and build resilience amid declining humanitarian assistance. The regional winner for Asia and the Pacific is Dr Cynthia Maung, who fled Myanmar in 1988 and founded the Mae Tao Clinic on the Thailand–Myanmar border; UNHCR says it has grown into a 134-bed facility caring for hundreds of patients a day, and trains health workers who reach displaced and conflict-affected communities on both sides of the border.",
      why: "Humanitarian and community support for refugees and migrants is shifting as aid declines; both winners show support led from within displaced communities, in Uganda and on the Thailand–Myanmar border where many Myanmar migrant workers and refugees live.",
      angles: [
        "How refugee-led organisations fill gaps when humanitarian assistance declines, using what UNHCR says about UNIDOS.",
        "How a border clinic and the health workers it trains serve displaced people and migrants on both sides of a border.",
        "What could the refugee-led self-reliance work in Nakivale teach community support for Myanmar migrants and refugees in Thailand, and what could the Thailand–Myanmar border's community health model teach Uganda?"
      ],
      titles: [
        "Farms in Nakivale, Beds in a Border Clinic: Refugees Who Help",
        "When Aid Shrinks, Refugees Step In",
        "Two Nansen Winners, Two Borders, One Lesson"
      ],
      outline: [
        "Who the two regional winners are and what they built",
        "Hosting and help as aid declines",
        "What each model could offer the other region",
        "What should be done"
      ],
      sources: [
        { name: "The National (UNHCR)", date: "2026-12-07", url: "https://www.thenationalnews.com/news/2026/12/07/un-sounds-alarm-on-funding-crisis-as-it-marks-anniversary-of-refugee-convention" },
        { name: "UNHCR (Nansen Refugee Award ceremony programme)", date: "2026-12-08", url: "https://www.unhcr.org/sites/default/files/docs/default/2026-12/2026-nansen-refugee-award-ceremony-programme.pdf" },
        { name: "UNHCR", date: "2026-12-04", url: "https://www.unhcr.org/news/press-releases/libyan-rights-defender-among-extraordinary-humanitarians-honoured-unhcr-nansen" }
      ]
    },
    {
      id: "ninety-nationalities",
      date: "2026-12-04",
      for: ["aaron"],
      focus: "peace",
      photo: "shwe-kokko",
      dispatch: "scam-nationalities",
      title: "Ninety nationalities: why scam centres now recruit from Africa, and what governments can do together",
      story: "Citizens of 90 countries have been identified by Interpol as working as scammers, a five-fold increase in the number of nationalities since 2023, with 26 countries added since March, according to figures obtained by The National and reported on 4 December. An Interpol analyst, Stephanie Baroud, said the countries targeted for trafficking had grown to include Latin America, Africa, Europe and the Arab world, as operations traffic more victims to target their own nationals, and that AI helps traffickers write convincing job adverts. The National said scam centres are concentrated in Myanmar, Cambodia, Laos and Thailand, and that adverts offer around $1,000 to $1,500 a month. More than 2,030 Ugandans trafficked or stranded in Southeast Asia have returned home, and at least 1,500 are estimated to remain, The Independent (Kampala) reported.",
      why: "Trafficking into scam centres links the Great Lakes and Southeast Asia through governments, police cooperation and consular help; it tests how countries of origin and transit work together through bodies such as Interpol, ASEAN and the AU.",
      angles: [
        "How countries of origin and Southeast Asian governments share information and coordinate rescues and returns.",
        "What job-advert warnings and recruitment checks East African governments use, and whether they reach jobseekers.",
        "What has worked to stop recruitment into scam centres in one region, in Southeast Asia or East Africa, that could work in the other?"
      ],
      titles: [
        "Ninety Passports in the Compounds",
        "The Job Advert That Leads to a Scam Centre",
        "From Kampala to the Compounds: Who Is Responsible for Bringing People Home?"
      ],
      outline: [
        "What Interpol's figures show",
        "How recruitment reaches East Africa",
        "Cooperation between governments of origin and of Southeast Asia",
        "What should be done"
      ],
      sources: [
        { name: "The National (Interpol)", date: "2026-12-04", url: "https://www.thenationalnews.com/news/2026/12/04/how-scam-centres-snare-workers-from-around-world-to-target-victims-with-familiar-accent/" },
        { name: "The Independent, Kampala (via allAfrica), Uganda Ministry of Foreign Affairs", date: "2026-11-27", url: "https://allafrica.com/stories/202611270061.html" }
      ]
    },
    {
      id: "aid-under-the-drones",
      date: "2026-12-03",
      for: ["albert"],
      focus: "peace",
      photo: "khartoum-confluence",
      dispatch: "sudan-nyala-aid",
      title: "When the aid house is hit: protecting the people who reach Sudan's displaced",
      story: "A drone hit a humanitarian guesthouse in Nyala on the night of 2 December while UN and NGO staff, including Sudan's Deputy Humanitarian Coordinator, were inside, UN News reported. Denise Brown, the UN's Resident and Humanitarian Coordinator in Sudan, said: \"We are not a legitimate target.\" UN Secretary-General António Guterres called for accountability for attacks on aid workers and facilities. WHO has verified 33 attacks on health care in Sudan this year, including by drones, with 198 deaths and 330 injuries; its representative in Sudan said drone-caused power cuts and fuel shortages are affecting surgery, dialysis and intensive care.",
      why: "Humanitarian and community support depends on aid workers being able to reach people: the UN says 9 million people are internally displaced in Sudan and nearly 5 million are refugees, mainly in Chad, South Sudan and Egypt.",
      angles: [
        "How aid agencies decide whether staff can stay and work after an attack, and what that means for the displaced families they serve.",
        "What drone strikes on power and fuel mean for hospitals that serve displaced people, using WHO's figures.",
        "What has helped protect aid workers and keep help reaching displaced people during a conflict in Southeast Asia or the Great Lakes, and could it work in Sudan?"
      ],
      titles: [
        "Not a Target: Aid Workers in Sudan's Drone War",
        "Lights Out in the Wards: Drones, Fuel and Sudan's Hospitals",
        "The Guesthouse in Nyala: Who Protects the Helpers?"
      ],
      outline: [
        "What happened in Nyala",
        "Attacks on health care and aid in Sudan this year",
        "What it means for displaced people",
        "What should be done"
      ],
      sources: [
        { name: "UN News (UN in Sudan, WHO)", date: "2026-12-03", url: "https://news.un.org/en/story/2026/12/1168923" }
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
      id: "famine-before-it-begins",
      date: "2026-12-04",
      for: ["yidnekachew"],
      focus: "health",
      photo: "juba",
      dispatch: "south-sudan-aid-access",
      title: "Before famine begins: money, roads and hunger in South Sudan",
      story: "On 2 December UN Secretary-General António Guterres said more than half of South Sudan's population faces crisis-level hunger or worse, with a credible risk of famine in hard-to-reach parts of Jonglei and Upper Nile, and that humanitarian plans for South Sudan, Sudan and Somalia are not even half funded, leaving a $2.8 billion gap, UN News reported. On 4 December the European Commission said it had allocated €94 million in humanitarian aid to South Sudan in 2026, after €106 million in 2025. On 1 December the UN welcomed a presidential order telling authorities to remove arbitrary checkpoints and stop fees that obstruct aid or raise its costs, Xinhua reported.",
      why: "Food security and welfare are development economics questions: how much aid arrives, and what it costs to move it by road and river, shapes hunger in one of the gravest hunger hotspots named by FAO and WFP.",
      angles: [
        "What the funding gap and the EU's 2026 allocation mean for food aid in hard-to-reach areas of Jonglei and Upper Nile.",
        "How checkpoints and fees on roads and rivers raise the cost of moving food, and what the presidential order could change.",
        "Guterres said famine prevention works if action comes in time; what anticipatory action against hunger has worked in Southeast Asia, and could it work in South Sudan?"
      ],
      titles: [
        "Flashing Red: South Sudan's Hunger and the $2.8 Billion Gap",
        "Fewer Checkpoints, More Food? South Sudan's Aid Roads",
        "Acting Before Famine: What Early Aid Can Do in South Sudan"
      ],
      outline: [
        "What the UN and the EU said",
        "Hunger in South Sudan, in figures",
        "The cost of moving aid",
        "What should be done"
      ],
      sources: [
        { name: "European Commission (DG ECHO)", date: "2026-12-04", url: "https://civil-protection-humanitarian-aid.ec.europa.eu/news-stories/news/eu-provides-eur94-million-humanitarian-aid-south-sudan-2026-2026-12-04_en" },
        { name: "UN News (UN Secretary-General)", date: "2026-12-02", url: "https://news.un.org/en/story/2026/12/1168919" },
        { name: "Xinhua (UN in South Sudan)", date: "2026-12-01", url: "https://english.news.cn/20261201/d91fb9641d6344cfab266853be64bbce/c.html" }
      ]
    },
    {
      id: "cutting-the-line",
      date: "2026-12-04",
      for: ["ohn"],
      focus: "peace",
      photo: "shwe-kokko",
      dispatch: "scam-disruption-week",
      title: "Cutting the line: a joint operation against Myanmar's scam centres",
      story: "Thailand's Anti Cyber Scam Centre, part of the Royal Thai Police, and the FBI cut illegal internet and phone connections to 40 scam centres in Myanmar during an operation called Disruption Week Bangkok, held from 2 to 4 December, Thaiger reported. Results announced on 3 December included 50 arrests in connection with 36 online fraud cases, 422 digital wallets linked to scam networks identified, about 231 million baht (US$6.8 million) in digital currency frozen, and at least 1,210 IP addresses linked to scam compounds identified. More than 30 organisations took part, including law enforcement agencies from 12 countries and companies including Meta, SpaceX, TRM Labs, Silent Push and Chainalysis.",
      why: "Scam compounds sit in conflict zones across a border, so acting against them depends on security cooperation between states and with private companies, which is a question of international relations, security and conflict resolution.",
      angles: [
        "Who did what in the operation: which agencies and companies took part, and what each can do from outside Myanmar.",
        "What cutting connections and freezing wallets can and cannot change for the people held inside the compounds.",
        "What has worked in one region to cut the money and communications of cross-border criminal networks, in Southeast Asia or East Africa, and could it work in the other?"
      ],
      titles: [
        "Forty Centres Gone Dark",
        "Pulling the Plug: Police, Platforms and the Scam Compounds",
        "Frozen Wallets, Cut Cables: What a Week of Disruption Can Do"
      ],
      outline: [
        "What the operation did",
        "Who took part, and under which powers",
        "What it means for people inside the compounds",
        "What should be done"
      ],
      sources: [
        { name: "Thaiger (Royal Thai Police)", date: "2026-12-04", url: "https://thethaiger.com/news/national/thai-police-fbi-meta-myanmar-scam-centres" }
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
      id: "quad-without-uae",
      date: "2026-12-03",
      for: ["ohn"],
      focus: "peace",
      photo: "khartoum-confluence",
      dispatch: "sudan-quad",
      title: "One fewer mediator: Sudan's peace efforts after the UAE leaves the Quad",
      story: "The United Arab Emirates withdrew with immediate effect on 2 December from the Quad, whose other members are the United States, Saudi Arabia and Egypt, a group set up to try to end the war in Sudan, The National reported. A foreign ministry representative, Afra Al Hameli, said the UAE's call for an immediate and unconditional ceasefire and a transition to an independent, civilian-led government had not won full consensus within the group, and called it \"a difference in the approach, not in the objective itself\"; the ministry said the UAE's engagement in Sudan would now be solely humanitarian. Anwar Gargash, diplomatic adviser to the UAE's president, said the decision reflected a difference of opinion on the priorities of a solution and its path. On 3 December Sudan's foreign ministry welcomed the UAE's withdrawal, saying it would let Khartoum engage more positively with the remaining members, and said it hoped the move would be followed by \"practical steps demonstrating an end to interference in Sudan's internal affairs\", Al Jazeera reported, citing AFP and Reuters; the UAE has been accused of backing the RSF, which it denies. A separate group, the Quintet, brings together the UN, the EU, the African Union, the Arab League and IGAD. A week earlier, Sudan's government rejected an offer by Ethiopia's prime minister, Abiy Ahmed, to host talks among Sudan's parties, saying Ethiopia lacked the neutrality needed; it cited allegations that Ethiopia supported the RSF, which Ethiopia denies, Radio Dabanga and The New Arab reported.",
      why: "Who mediates a war, and through which forum, is a question of international relations, security and conflict resolution; the war has displaced more than 14 million people, the World Food Programme says.",
      angles: [
        "Map the forums that work on Sudan's war, the Quad and the Quintet among them, and what each has asked the parties to do.",
        "How the UAE's move to a solely humanitarian role could affect aid to the displaced, and who coordinates that aid.",
        "What has helped peace efforts when several groups of mediators worked on the same war, in the Great Lakes or in ASEAN's approach to Myanmar, and what could Sudan's mediators borrow from it?"
      ],
      titles: [
        "Four Became Three: The Quad After the UAE",
        "Too Many Tables, No Ceasefire: Who Mediates Sudan's War",
        "From Mediator to Donor: The UAE's New Role in Sudan"
      ],
      outline: [
        "What happened on 2 December",
        "The forums working on Sudan's war",
        "What mediation means for the displaced",
        "What should be done"
      ],
      sources: [
        { name: "Al Jazeera (AFP, Reuters)", date: "2026-12-03", url: "https://www.aljazeera.com/news/2026/12/3/sudan-welcomes-uaes-quad-exit-calls-for-end-to-interference-in-affairs" },
        { name: "The National", date: "2026-12-02", url: "https://www.thenationalnews.com/news/2026/12/02/uae-withdraws-from-sudan-negotiating-quad/" },
        { name: "The New Arab (SUNA)", date: "2026-11-27", url: "https://www.newarab.com/news/sudan-rules-out-ethiopia-host-national-dialogue" },
        { name: "Radio Dabanga", date: "2026-11-25", url: "https://www.dabangasudan.org/en/all-news/article/sudan-rejects-ethiopias-initiative-to-host-peace-talks" }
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
      id: "checkpoints-and-convoys",
      date: "2026-12-01",
      for: ["badri"],
      focus: "peace",
      photo: "juba",
      dispatch: "south-sudan-aid-access",
      title: "Clearing the road: South Sudan's order to keep aid moving",
      story: "The UN on 1 December welcomed an order by South Sudan's President Salva Kiir guaranteeing the unhindered movement of humanitarian convoys, relief flights, and road and river transport across the country, Xinhua reported. The order instructs authorities at all levels to dismantle arbitrary and unauthorised checkpoints and to stop imposing fees or charges that obstruct aid delivery or raise its costs. The UN said insecurity, movement restrictions, administrative obstacles and weather-damaged infrastructure have significantly hampered aid operations this year, and that 42 humanitarian workers and contractors have been killed and another 42 abducted so far this year. FAO and WFP name South Sudan, with Sudan, as the gravest of 16 hunger hotspots, UN News reported on 27 November.",
      why: "Whether an order made at the centre changes what happens at a roadside checkpoint is a question of public administration, and it decides how quickly humanitarian and community support reaches displaced people and host communities.",
      angles: [
        "Follow one aid route, by road or by river, and set out who stops convoys along it and on what authority, as far as sources allow.",
        "Ask how the order will be carried out and checked at county and local level, and who aid agencies can report a breach to.",
        "What has worked in Southeast Asia or elsewhere in East Africa to remove informal fees on aid and trade routes, and could it work in South Sudan?"
      ],
      titles: [
        "Forty-Two Killed: The Cost of Delivering Aid in South Sudan",
        "Lifting the Checkpoints: Can an Order Clear South Sudan's Aid Routes?",
        "Convoys, Flights and Riverboats: Keeping South Sudan's Aid Moving"
      ],
      outline: [
        "What the order says",
        "What has slowed aid this year",
        "Turning an order into practice",
        "What should be done"
      ],
      sources: [
        { name: "Xinhua (UN in South Sudan)", date: "2026-12-01", url: "https://english.news.cn/20261201/d91fb9641d6344cfab266853be64bbce/c.html" },
        { name: "UN News (FAO, WFP)", date: "2026-11-27", url: "https://news.un.org/en/story/2026/11/1168893" }
      ]
    },
    {
      id: "eac-barriers-bill",
      date: "2026-11-30",
      for: ["yidnekachew", "badri"],
      focus: "trade",
      photo: "kampala-lake",
      dispatch: "eac-council",
      title: "From a bill to the border post: the EAC's new push on non-tariff barriers",
      story: "The 48th Ordinary Meeting of the EAC Council of Ministers, held in Kampala, adopted the EAC Elimination of Non-Tariff Barriers (Amendment) Bill, 2026, for submission to the East African Legislative Assembly, the EAC said on 30 November. The EAC said intra-EAC trade rose from 13.8 billion US dollars in 2023 to 19.52 billion in 2025, and total EAC trade from about 95 billion in 2020 to about 156.6 billion in 2025. The Council's chair, Uganda's First Deputy Prime Minister Rebecca Kadaga, said: \"We must accelerate the implementation of Council decisions and directives.\"",
      why: "Non-tariff barriers raise the cost of moving goods between neighbours, which bears on household welfare, prices and how regional rules are carried out by national administrations.",
      angles: [
        "Set out what the amendment bill changes, and what it still needs from the East African Legislative Assembly and from each member state.",
        "Follow one trade route through a border post such as Busia or Malaba and ask which barriers traders face and who is responsible for removing each one.",
        "What has worked in ASEAN to report and remove non-tariff barriers, and could it work in the EAC?"
      ],
      titles: [
        "From Arusha to Busia: Will a New Law Clear the Road?",
        "19.52 Billion Dollars of Trade, and the Barriers Still in the Way",
        "Passing the Bill Is the Easy Part"
      ],
      outline: [
        "What the Council adopted",
        "How trade within the EAC has grown",
        "Where barriers still bite",
        "What should be done"
      ],
      sources: [
        { name: "East African Community", date: "2026-11-30", url: "https://www.eac.int/press-releases/3639-eac-council-of-ministers-gives-policy-direction-to-expand-opportunities-across-east-africa" }
      ]
    },
    {
      id: "eac-portable-benefits",
      date: "2026-11-30",
      for: ["albert"],
      focus: "trade",
      photo: "kampala-lake",
      dispatch: "eac-council",
      title: "Taking your pension with you: portable social security in the EAC",
      story: "The EAC Council of Ministers adopted the EAC Common Market (Portability of Social Security Benefits) Regulations, 2026, at its 48th Ordinary Meeting, held in Kampala, the EAC said on 30 November. The Council also reaffirmed that students from EAC partner states should pay the same tuition fees as national students, at public and private universities. The Council's chair, Rebecca Kadaga, said regional integration must continue to open opportunities, especially for young people.",
      why: "Whether workers keep their social security when they move between countries shapes migration for work and how migrant workers and their families are protected.",
      angles: [
        "Explain what portability means for a worker who moves from one member state to another, using the regulations' name and purpose as the starting point.",
        "Ask what national social security funds must do to apply the regulations, and what a worker would need to show.",
        "What has worked in Southeast Asia to protect migrant workers' social security across borders, for example between Thailand and its neighbours, and could it work in the EAC?"
      ],
      titles: [
        "Your Contributions Should Cross the Border Too",
        "Working in Kampala, Retiring in Kigali: The EAC's Portability Rules",
        "A Common Market for Workers, Not Only for Goods"
      ],
      outline: [
        "What the Council adopted",
        "Who moves for work in the EAC",
        "What portability needs to work",
        "What should be done"
      ],
      sources: [
        { name: "East African Community", date: "2026-11-30", url: "https://www.eac.int/press-releases/3639-eac-council-of-ministers-gives-policy-direction-to-expand-opportunities-across-east-africa" }
      ]
    },
    {
      id: "kordofan-again",
      date: "2026-12-08",
      for: ["albert", "ohn"],
      focus: "peace",
      photo: "khartoum-confluence",
      dispatch: "kordofan-displacement",
      title: "Fleeing time and again: Kordofan's displaced families",
      story: "RSF raids on villages in the Al-Mureib area of South Kordofan killed at least 14 civilians and drove thousands of villagers westwards towards Al-Abbasiya Tagali, military and government sources told Al Jazeera on 8 December. More than 383,000 people have fled Sudan's Kordofan region in the past year, and renewed insecurity forced a further 15,000 to flee in November alone, IOM said on 26 November, UN News reported. Nearly nine in ten of those uprooted came from West Kordofan, including more than 12,700 people from Abu Zabad locality. IOM's chief of mission in Sudan, Mohamed Refaat, said families across Kordofan \"are being forced to flee time and again\", and called for greater protection of civilians and more humanitarian access. FAO and WFP said on 27 November that up to 13 areas in North Darfur and South Kordofan could face famine conditions by January 2027.",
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
        { name: "Al Jazeera (OCHA, military and government sources)", date: "2026-12-08", url: "https://www.aljazeera.com/news/2026/12/8/rsf-raids-in-south-kordofan-kill-14-civilians-force-thousands-to-flee" },
        { name: "UN News (IOM, FAO, WFP)", date: "2026-11-27", url: "https://news.un.org/en/story/2026/11/1168893" }
      ]
    },
    {
      id: "tigray-border-front",
      date: "2026-11-28",
      for: ["aaron"],
      focus: "peace",
      photo: "au-addis",
      dispatch: "ethiopia-tigray-border",
      title: "Near Badme again: fighting on Ethiopia's border with Eritrea",
      story: "Clashes between Ethiopian federal forces and Tigrayan troops have been reported near the Eritrean border, in Gual Gemhalo and Nafra, Ethiopia Observer reported on 28 November. Citing ACLED, it said federal forces took control of Gual Gemhalo, between Shiraro and Badme, on 26 November, and that Ethiopian drones struck suspected Eritrean positions near Badme on 12 November, prompting Eritrean artillery fire. Fighting in Tigray resumed in September, undermining the November 2022 Pretoria agreement, Anadolu Agency reported; Ethiopia and Eritrea have reinforced their forces along their shared border, and Prime Minister Abiy Ahmed accused Eritrea of arming groups hostile to his government while dismissing claims that Ethiopia intended to invade.",
      why: "Fighting near a border that two governments once went to war over is a question of intergovernmental relations, peace agreements and conflict resolution in the Nile Basin.",
      angles: [
        "Set out what the Pretoria agreement provided for, and which parts the sources say the renewed fighting has undermined.",
        "Map the reported clashes and what each side has said, without taking a side.",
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
      id: "damazin-arrivals",
      date: "2026-11-30",
      for: ["albert"],
      focus: "health",
      photo: "khartoum-confluence",
      dispatch: "sudan-blue-nile",
      title: "A town filling with neighbours: displaced families in Al-Damazin",
      story: "According to the UN, more than 100,000 people from surrounding villages have fled into Al-Damazin, the capital of Sudan's Blue Nile state, over the past few months, AFP reported on 25 November. Bau's commissioner said more than 6,000 families had fled Bau and nearby areas, Asharq Al-Awsat reported on 21 November. IOM says more than 250,000 people have been displaced from seven localities across Blue Nile State since January, Radio Dabanga reported on 30 November. On the evening of 24 November drones struck three adjacent houses in Al-Damazin, killing at least 14 people, including children, a medical source told AFP; the rights group Emergency Lawyers put the toll at 19.",
      why: "When displaced families arrive in a town that is itself under attack, host communities, local volunteers and aid agencies carry the load; how they are supported is a question of migration, humanitarian and community support.",
      angles: [
        "Who receives displaced families in Al-Damazin: host households, local volunteers, aid agencies, and what each provides.",
        "How families who have fled once plan for the next move when the town they reached is also struck.",
        "What has helped host communities and displaced people support each other elsewhere, in the Great Lakes or in Southeast Asia, and could it work in Blue Nile?"
      ],
      titles: [
        "One Hundred Thousand Neighbours: Al-Damazin's Arrivals",
        "Fleeing Into the Line of Fire",
        "Who Hosts the Displaced When the Host Town Is Hit?"
      ],
      outline: [
        "Who has arrived in Al-Damazin, and from where",
        "Who is helping them",
        "Lessons from host communities elsewhere",
        "What should be done"
      ],
      sources: [
        { name: "AFP (via Arab News)", date: "2026-11-25", url: "https://www.arabnews.pk/middle-east/drone-attack-in-southeast-sudan-kills-14-medical-source-3008046" },
        { name: "Asharq Al-Awsat", date: "2026-11-21", url: "https://english.aawsat.com/arab-world/5343858-sudans-tasis-alliance-seizes-blue-nile%E2%80%99s-strategic-bau-district" },
        { name: "Radio Dabanga (IOM)", date: "2026-11-30", url: "https://www.dabangasudan.org/en/all-news/article/fighting-intensifies-as-sudans-warring-parties-both-claim-control-of-blue-nile-territories" }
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
      id: "blue-nile-front",
      date: "2026-11-30",
      for: ["ohn"],
      focus: "peace",
      photo: "khartoum-confluence",
      dispatch: "sudan-blue-nile",
      title: "A new front on two borders: displacement in Sudan's Blue Nile",
      story: "On 21 November the Tasis alliance of the RSF and the SPLM-N said it had captured Bau locality in southeastern Blue Nile state, about 70 km southwest of Ed Damazin, Asharq Al-Awsat reported; the army had not commented, and Bau's commissioner said the RSF had entered the locality but not taken all of it. He said more than 6,000 families had fled Bau and nearby areas towards the south of Damazin, according to preliminary figures. On 12 November a Sudanese rights group said more than 3,000 families had fled Damazin and surrounding areas after drone attacks and clashes, most of them to Sennar state, Darfur24 reported. IOM says more than 250,000 people have been displaced from seven localities across Blue Nile State since January, Radio Dabanga reported on 30 November.",
      why: "Blue Nile state borders Ethiopia and South Sudan, so the fighting bears on cross-border displacement and on relations between neighbouring governments in the Nile Basin, which sit at the centre of international relations, security and conflict resolution.",
      angles: [
        "Where people displaced from Blue Nile go, inside Sudan and across its borders, and who assists them.",
        "What local groups' calls for safe corridors would require of the warring parties and of neighbouring states.",
        "What has kept humanitarian corridors open in border regions at war elsewhere, in the Great Lakes or on the Thai–Myanmar border, and what could apply in Blue Nile."
      ],
      titles: [
        "Seventy Kilometres from Damazin",
        "Blue Nile: The War Reaches Sudan's Southeastern Edge",
        "Six Thousand Families on the Road South"
      ],
      outline: [
        "What happened in Bau and Damazin",
        "Who has fled, and where to",
        "Why a border state matters for the region",
        "Lessons from other border regions at war",
        "What should be done"
      ],
      sources: [
        { name: "Asharq Al-Awsat", date: "2026-11-21", url: "https://english.aawsat.com/arab-world/5343858-sudans-tasis-alliance-seizes-blue-nile%E2%80%99s-strategic-bau-district" },
        { name: "Darfur24", date: "2026-11-12", url: "https://darfur24.com/en/2026/11/12/3000-families-displaced-by-fighting-in-blue-nile/" },
        { name: "Radio Dabanga (IOM)", date: "2026-11-30", url: "https://www.dabangasudan.org/en/all-news/article/fighting-intensifies-as-sudans-warring-parties-both-claim-control-of-blue-nile-territories" }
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
