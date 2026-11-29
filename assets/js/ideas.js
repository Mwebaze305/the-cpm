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
  updated: "2026-11-30",
  items: [
    {
      id: "kordofan-again",
      date: "2026-11-27",
      for: ["albert", "ohn"],
      focus: "peace",
      photo: "khartoum-confluence",
      dispatch: "kordofan-displacement",
      title: "Fleeing time and again: Kordofan's displaced families",
      story: "More than 383,000 people have fled Sudan's Kordofan region in the past year, and renewed insecurity forced a further 15,000 to flee in November alone, IOM said on 26 November, UN News reported. Nearly nine in ten of those uprooted came from West Kordofan, including more than 12,700 people from Abu Zabad locality. IOM's chief of mission in Sudan, Mohamed Refaat, said families across Kordofan \"are being forced to flee time and again\", and called for greater protection of civilians and more humanitarian access. FAO and WFP said on 27 November that up to 13 areas in North Darfur and South Kordofan could face famine conditions by January 2027.",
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
        { name: "UN News (IOM, FAO, WFP)", date: "2026-11-27", url: "https://news.un.org/en/story/2026/11/1168893" }
      ]
    },
    {
      id: "tigray-border-front",
      date: "2026-11-28",
      for: ["aaron", "ohn"],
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
      id: "el-nino-uganda-harvest",
      date: "2026-11-27",
      for: ["yidnekachew"],
      focus: "health",
      photo: "juba",
      dispatch: "hunger-hotspots",
      title: "Before the dry season bites: El Niño, hunger and household welfare",
      story: "Acute food insecurity is expected to worsen over the next six months in 16 hunger hotspots, FAO and WFP warned on 27 November, UN News reported. Sudan, South Sudan, Somalia, northern Nigeria and Yemen face the most severe food crises, and the gravest situations are in Sudan and South Sudan, where famine risks have been identified. Conflict and violence are the main drivers in 12 of the 16 hotspots. UN News reported that El Niño is intensifying and could become one of the strongest on record, and that drier and hotter conditions threaten crops in north-eastern Uganda, among other places.",
      why: "Early warnings of hunger are a question of poverty and welfare: what households lose before help arrives, and what anticipatory action costs compared with a late response.",
      angles: [
        "Explain what a hunger hotspot warning is, and what it asks governments and donors to do before conditions worsen.",
        "Look at what drier, hotter conditions could mean for household food and income in north-eastern Uganda, using the report and official data.",
        "What anticipatory action against drought has worked in Southeast Asia or elsewhere in Africa, and could it work in north-eastern Uganda or South Sudan?"
      ],
      titles: [
        "Before the Dry Season Bites: Acting Early in North-Eastern Uganda",
        "Sixteen Warnings: What the Hunger Hotspots Report Asks of Us",
        "Hunger Foretold: El Niño and the Cost of Waiting"
      ],
      outline: [
        "What the report warns",
        "Where the Great Lakes and the Nile Basin stand",
        "What acting early would cost, and save",
        "What should be done"
      ],
      sources: [
        { name: "UN News (FAO, WFP)", date: "2026-11-27", url: "https://news.un.org/en/story/2026/11/1168893" }
      ]
    },
    {
      id: "sudan-talks-host",
      date: "2026-11-27",
      for: ["aaron", "ohn"],
      focus: "peace",
      photo: "au-addis",
      dispatch: "sudan-ethiopia-talks",
      title: "Who hosts the talks? Sudan's conditions for a mediator",
      story: "Sudan's government has rejected an offer by Ethiopia's prime minister, Abiy Ahmed, to host and facilitate an inclusive dialogue among Sudan's military, political and civilian parties, Radio Dabanga reported on 25 November. In a statement carried by the Sudan News Agency, it said Ethiopia lacked the neutrality needed to host talks, citing allegations that Ethiopia supported the RSF and that drones had been launched from its territory, and urged the African Union to exclude Ethiopia from any arrangements to host or facilitate them, Asharq Al-Awsat and The New Arab reported. It called for an independent investigation and said Sudanese must agree on the venue, agenda and facilitator themselves. Ethiopia denies the allegations, Radio Dabanga reported. Abiy said the dialogue would aim to end the war, launch a political process and agree on a broadly accepted national unity government, and recalled Ethiopia's role in bringing Sudan's military and civilian leaders together in 2019; his statement gave no start date or ceasefire mechanism, Asharq Al-Awsat reported. The RSF-aligned Tasis alliance and the civilian coalition Sumoud welcomed the offer.",
      why: "Who may host and facilitate talks, and who decides, is a question of intergovernmental relations and mediation through the African Union, in a war whose fighting has reached Sudan's border with Ethiopia.",
      angles: [
        "Set out the conditions Sudan's government named for a host, and what each would mean in practice for any mediator.",
        "Map the platforms for talks on Sudan's war and who has taken part in each, without judging which is right.",
        "What has helped mediation go forward when a neighbouring government was accused of backing one side, in the Great Lakes or in ASEAN's approach to Myanmar, and could it help in Sudan?"
      ],
      titles: [
        "A Table Without a Host: Sudan's Conditions for Talks",
        "Neutral Ground: Who Can Mediate Sudan's War?",
        "Venue, Agenda, Facilitator: The Three Questions Before Any Sudan Talks"
      ],
      outline: [
        "What Ethiopia offered and what Sudan replied",
        "The conditions for a host",
        "The platforms for talks so far",
        "What mediation elsewhere shows",
        "What should be done"
      ],
      sources: [
        { name: "The New Arab (SUNA)", date: "2026-11-27", url: "https://www.newarab.com/news/sudan-rules-out-ethiopia-host-national-dialogue" },
        { name: "Asharq Al-Awsat (SUNA)", date: "2026-11-26", url: "https://english.aawsat.com/arab-world/5345876-khartoum-rejects-addis-ababa%E2%80%99s-initiative-end-sudan%E2%80%99s-war" },
        { name: "Radio Dabanga", date: "2026-11-25", url: "https://www.dabangasudan.org/en/all-news/article/sudan-rejects-ethiopias-initiative-to-host-peace-talks" }
      ]
    },
    {
      id: "uganda-self-reliance",
      date: "2026-11-18",
      for: ["albert", "yidnekachew"],
      focus: "health",
      photo: "bidibidi",
      dispatch: "uganda-refugee-funding",
      title: "From food rations to a living: Uganda's refugees as aid falls",
      story: "Uganda's Minister for Relief, Disaster Preparedness and Refugees, Sam Engola, urged humanitarian agencies on 18 November to move from mainly emergency food aid towards helping refugees earn a living, through commercial farming, formal jobs and vocational training, Nile Post reported. He said emergency aid is still needed for the most vulnerable, and that refugees who earn an income could also support host communities. He spoke at a Finn Church Aid relief distribution in Nakivale settlement in Isingiro district, which hosts more than 288,000 people. At the launch of the UK–Uganda RESET programme, reported by Nile Post on 17 November, Engola said the withdrawal of US aid had already affected refugee support and that rising fuel prices and a stronger US dollar were raising costs. Phil Elks of the British High Commission said global humanitarian funding had fallen by about 30 per cent from a peak of about $45 billion in 2022. Uganda hosts about 2.035 million refugees, Nile Post reported.",
      why: "How refugees move from rations to income, and what that means for household welfare and for host communities, is a question for migration and development economics in a country hosting refugees for years as aid shrinks.",
      angles: [
        "What self-reliance looks like for a household in Nakivale: farming, jobs, training, and what still stands in the way.",
        "Who gains when refugees earn: what the minister said about host communities and local taxes, and what evidence exists.",
        "What has helped refugees and migrant workers earn a living alongside host communities in Thailand, and could it work in Uganda's settlements?"
      ],
      titles: [
        "After the Ration Card: Earning a Living in Nakivale",
        "Thirty Per Cent Less: Uganda's Refugee Response Looks for New Money",
        "A Plot, a Job, a Trade: What Self-Reliance Asks of Uganda's Partners"
      ],
      outline: [
        "What the minister asked for",
        "Life in Nakivale as aid falls",
        "What self-reliance needs",
        "Lessons from Southeast Asia",
        "What should be done"
      ],
      sources: [
        { name: "Nile Post", date: "2026-11-18", url: "https://nilepost.co.ug/news/388648/engola-urges-shift-from-refugee-relief-aid-to-economic-self-reliance" },
        { name: "Nile Post", date: "2026-11-17", url: "https://nilepost.co.ug/news/388289/ugandas-refugee-response-faces-funding-crisis-as-global-aid-declines" }
      ]
    },
    {
      id: "uganda-reset-structures",
      date: "2026-11-17",
      for: ["badri", "albert"],
      focus: "health",
      photo: "bidibidi",
      dispatch: "uganda-refugee-funding",
      title: "National, not parallel: running Uganda's refugee response with less money",
      story: "At the launch of the five-year UK–Uganda Refugee Support, Empowerment and Transformation (RESET) programme, reported by Nile Post on 17 November, Uganda's refugee minister, Sam Engola, said the government wants the programme to strengthen existing national structures rather than create parallel ones. He said the withdrawal of US aid had already affected refugee support, cited a £24 million commitment from the British government and $1 million from China, and said Uganda is preparing to open its 14th settlement, with new arrivals from Sudan, DR Congo, Ethiopia and Burundi. Phil Elks of the British High Commission said aid may not return to earlier levels, urged Uganda to diversify funding through development finance, private investment and philanthropy, and pointed to the World Bank's Window for Host Communities and Refugees, a $2.4 billion global envelope. He also called for better evidence of which programmes work, better data and cash transfers.",
      why: "Who runs a refugee response, and through which public institutions, is a question of public administration and governance, and it matters more as outside funding falls.",
      angles: [
        "What 'national structures rather than parallel ones' means for how refugee services are planned, staffed and paid for.",
        "The funding options named at the launch, from development finance to the World Bank window, and what each asks of government.",
        "What has worked to bring refugee services into national systems in Thailand or elsewhere in Southeast Asia, and could Uganda adopt it?"
      ],
      titles: [
        "One System, Not Two: Uganda's Refugee Response After US Aid",
        "The Fourteenth Settlement: Planning for New Arrivals With Less Money",
        "Data, Cash and Evidence: What RESET Asks of Uganda's Institutions"
      ],
      outline: [
        "What RESET is",
        "National and parallel structures",
        "Paying for hosting",
        "Lessons from Southeast Asia",
        "What should be done"
      ],
      sources: [
        { name: "Nile Post", date: "2026-11-17", url: "https://nilepost.co.ug/news/388289/ugandas-refugee-response-faces-funding-crisis-as-global-aid-declines" }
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
      date: "2026-11-25",
      for: ["albert"],
      focus: "health",
      photo: "khartoum-confluence",
      dispatch: "sudan-blue-nile",
      title: "A town filling with neighbours: displaced families in Al-Damazin",
      story: "According to the UN, more than 100,000 people from surrounding villages have fled into Al-Damazin, the capital of Sudan's Blue Nile state, over the past few months, AFP reported on 25 November. Bau's commissioner said more than 6,000 families had fled Bau and nearby areas, Asharq Al-Awsat reported on 21 November. IOM estimated that 99,277 people were displaced in Blue Nile between 11 January and 23 August 2026, 47 per cent of them children, Radio Dabanga reported. On the evening of 24 November drones struck three adjacent houses in Al-Damazin, killing at least 14 people, including children, a medical source told AFP; the rights group Emergency Lawyers put the toll at 19.",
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
        { name: "Radio Dabanga (IOM)", date: "2026-10-28", url: "https://www.dabangasudan.org/en/all-news/article/sudan-war-intense-fighting-in-blue-nile-drives-fresh-displacement" }
      ]
    },
    {
      id: "mekong-cyanide-governance",
      date: "2026-11-24",
      for: ["badri"],
      focus: "rivers",
      photo: "mekong-laos",
      dispatch: "mekong-cyanide",
      title: "Cyanide upstream: how Thailand and Laos watch a river they share",
      story: "Villagers in Paek district, Xieng Khouang province, Laos, found dead fish in the Huai Hin Lai stream on 8 November. Lao authorities found cyanide above national safety limits, collected 47 kilograms of dead fish on 12 November and found levels within national standards in a second round of tests that day, but still warned residents not to eat fish or plants from the area, the Laotian Times reported. A district task force said on 19 November that the contamination was linked to illegal gold ore processing, and the removal of ore tailings from the site was completed on 17 November. On 24 November Thailand's deputy government spokesperson said the Pollution Control Department sampled the Mekong in Nong Khai province on 9 and 10 November and is sampling in Nong Khai, Bueng Kan and Nakhon Phanom from 23 to 27 November; the site is about 285 km from where the Nam Ngum joins the Mekong, and the Mekong at Phon Phisai is unlikely to be affected, though the assessment is not final, The Nation reported. Deputy Prime Minister Songsak Thongsri said Thailand is ready for talks with Laos and will make the issue a main agenda item at the Mekong–Lancang Cooperation leaders' meeting in China next month, Thai PBS World reported.",
      why: "Pollution from mining on a tributary in one country can reach a river several countries share; how governments test the water, share results and act together is a question of public policy and governance on shared rivers.",
      angles: [
        "Who tests the water, and who is told: how results from Lao and Thai sampling are shared, with each other and with the people who live along the river.",
        "Thailand plans to raise the issue at the Mekong–Lancang leaders' meeting: what a regional agreement on mining chemicals could include, and who would enforce it.",
        "What has worked elsewhere, in the Great Lakes or in Southeast Asia, to control the chemicals used in small-scale gold mining near shared rivers, and could it work on the Mekong?"
      ],
      titles: [
        "285 Kilometres Upstream: Cyanide, Gold and the Mekong",
        "Dead Fish in Xieng Khouang, Water Tests in Nong Khai",
        "Gold Ore, Cyanide and a River Two Countries Share"
      ],
      outline: [
        "What was found in the Huai Hin Lai stream",
        "How Laos and Thailand responded",
        "Who governs pollution on the Mekong's tributaries",
        "What should be done"
      ],
      sources: [
        { name: "The Nation Thailand", date: "2026-11-24", url: "https://www.nationthailand.com/news/general/40073866" },
        { name: "Thai PBS World", date: "2026-11-24", url: "https://www.thaipbsworld.com/around-thailand/573212" },
        { name: "Laotian Times", date: "2026-11-23", url: "https://laotiantimes.com/2026/11/23/xieng-khouang-fish-deaths-linked-to-illegal-gold-processing-authorities-say" }
      ]
    },
    {
      id: "cyanide-fish-health",
      date: "2026-11-24",
      for: ["pavious"],
      focus: "rivers",
      photo: "mekong-laos",
      dispatch: "mekong-cyanide",
      title: "Do not eat the fish: health advice after cyanide in a Lao stream",
      story: "Villagers in Paek district, Xieng Khouang province, Laos, found dead fish in the Huai Hin Lai stream on 8 November. Lao authorities found cyanide above national safety limits, collected 47 kilograms of dead fish on 12 November and found levels within national standards in a second round of tests that day, but still warned residents not to eat fish or plants from the area, the Laotian Times reported. A district task force said on 19 November that the contamination was linked to illegal gold ore processing, and the removal of ore tailings from the site was completed on 17 November. On 24 November Thailand's deputy government spokesperson said the Pollution Control Department sampled the Mekong in Nong Khai province on 9 and 10 November and is sampling in Nong Khai, Bueng Kan and Nakhon Phanom from 23 to 27 November; the site is about 285 km from where the Nam Ngum joins the Mekong, and the Mekong at Phon Phisai is unlikely to be affected, though the assessment is not final, The Nation reported. Deputy Prime Minister Songsak Thongsri said Thailand is ready for talks with Laos and will make the issue a main agenda item at the Mekong–Lancang Cooperation leaders' meeting in China next month, Thai PBS World reported.",
      why: "When a stream is contaminated, the people who fish and farm along it are the first exposed; how officials test water and food and advise residents is a question of environmental and occupational health on shared rivers.",
      angles: [
        "What the advice not to eat fish or plants from the area means for villagers who depend on the stream, and how officials decide when it can be lifted.",
        "How exposure to chemicals used in gold ore processing is tested in water, fish and people, and who does the testing on each side of the Mekong.",
        "What has protected people living near small-scale gold mining in one region, in Africa or Southeast Asia, that could protect people along the Mekong?"
      ],
      titles: [
        "Forty-Seven Kilograms of Dead Fish: Cyanide in Xieng Khouang",
        "Within Limits, Still Off the Menu: Fish After Cyanide in the Huai Hin Lai",
        "Gold Ore and Dinner Plates: Health on a Contaminated Stream"
      ],
      outline: [
        "What happened on the Huai Hin Lai",
        "Who is exposed, and how",
        "Testing water, fish and people",
        "What should be done"
      ],
      sources: [
        { name: "The Nation Thailand", date: "2026-11-24", url: "https://www.nationthailand.com/news/general/40073866" },
        { name: "Thai PBS World", date: "2026-11-24", url: "https://www.thaipbsworld.com/around-thailand/573212" },
        { name: "Laotian Times", date: "2026-11-23", url: "https://laotiantimes.com/2026/11/23/xieng-khouang-fish-deaths-linked-to-illegal-gold-processing-authorities-say" }
      ]
    },
    {
      id: "icj-rohingya-return",
      date: "2026-11-19",
      for: ["ohn"],
      focus: "peace",
      photo: "mae-la",
      dispatch: "icj-rohingya",
      title: "After the verdict: what the World Court's genocide ruling asks of Myanmar",
      story: "On 19 November the International Court of Justice ruled, by nine votes to six, that Myanmar committed genocide against the Rohingya in its 2017 military crackdown, NPR reported; it is the first time the court has held a state responsible for genocide. The court ordered Myanmar to pay restitution and compensation, with the amount to be set in future proceedings, to investigate and, if warranted, prosecute those suspected of involvement, and to enable displaced Rohingya to return; NPR notes that the Arakan Army controls most of Rakhine and that the judgment does not order Myanmar to grant citizenship. The crackdown drove about 700,000 people to flee to Bangladesh, NPR reported. The Gambia, which brought the case in 2019 with the support of the Organisation of Islamic Cooperation, called on Myanmar to comply fully and without delay; UN Secretary-General António Guterres called the ruling a powerful recognition of the victims; Myanmar's National Unity Government said it would consider the findings and orders, Al Jazeera and Reuters reported. Myanmar's military-backed government had not responded when NPR published.",
      why: "A court ruling between states meets a displacement that has lasted for years: how governments, ASEAN and the UN respond to the orders on compensation, accountability and return is a question of intergovernmental relations, peace and conflict.",
      angles: [
        "What the orders mean in practice: compensation, investigations and return, and what the next stage of the case will decide.",
        "Return to where? What the court's order to enable return means when, as NPR reports, the Arakan Army controls most of Rakhine.",
        "What has helped people displaced for years go home safely after a conflict, in the Great Lakes or Southeast Asia, and could it guide plans for the Rohingya?"
      ],
      titles: [
        "Nine Votes to Six: The Rohingya Verdict and What Comes Next",
        "A Ruling in The Hague, a Camp in Cox's Bazar",
        "Compensation, Courts and the Long Road Back to Rakhine"
      ],
      outline: [
        "What the court decided",
        "What it ordered Myanmar to do",
        "The obstacles to return",
        "What has worked elsewhere",
        "What should be done"
      ],
      sources: [
        { name: "NPR (via OPB)", date: "2026-11-19", url: "https://www.opb.org/article/2026/11/19/top-u-n-court-rules-myanmar-committed-genocide-against-rohingya/" },
        { name: "Al Jazeera (Reuters)", date: "2026-11-19", url: "https://www.aljazeera.com/news/2026/11/19/world-reacts-to-icj-finding-myanmar-guilty-of-genocide-against-rohingya" }
      ]
    },
    {
      id: "transit-over-border",
      date: "2026-11-27",
      for: ["yidnekachew"],
      focus: "trade",
      photo: "moei-bridge",
      dispatch: "thai-border-trade",
      title: "Passing through: Thailand's transit trade and the border towns it crosses",
      story: "Thailand's border and transit trade rose 22.6 per cent year on year to just over 2 trillion baht in January to October 2026, passing a target originally set for 2027, according to figures released on 27 November by Arada Fuangtong, director-general of the Department of Foreign Trade, The Nation reported. Direct border trade with the four land neighbours fell 0.8 per cent to 761.14 billion baht over the ten months, while transit trade with third countries, led by China, Singapore and Vietnam, reached 1.239 trillion baht. In October, border trade rose 36.2 per cent to 89.02 billion baht, including 17.80 billion baht with Myanmar, up 27.5 per cent. On 14 November The Nation reported that the department credited digitised export documents, streamlined customs procedures and upgraded road and rail links to Laos and China, and that trade with Myanmar began recovering in August after 12 months of contraction.",
      why: "Who gains when trade grows mostly in transit rather than at the border is a question for development economics: it bears on jobs and incomes in border districts and on how regional integration reaches households.",
      angles: [
        "Transit and border trade side by side: what the two figures measure, and why one grew while the other fell.",
        "What border towns such as Mae Sot gain or miss when more goods pass through rather than trade locally.",
        "What has worked at Thailand's land borders, such as digitised export papers, that could work at East African posts such as Busia and Malaba, and what would it take?"
      ],
      titles: [
        "Two Trillion Baht, Mostly Passing Through",
        "Faster Papers at the Border: What Thailand Credits for Its Trade Record",
        "From Mae Sot to Busia: Lessons From Thailand's Land Borders"
      ],
      outline: [
        "What the ten-month figures show",
        "Border trade and transit trade",
        "What changed at the crossings",
        "Lessons for East African border posts",
        "What should be done"
      ],
      sources: [
        { name: "The Nation Thailand (Department of Foreign Trade)", date: "2026-11-27", url: "https://www.nationthailand.com/business/trade/40073994" },
        { name: "The Nation Thailand (Thansettakij, Department of Foreign Trade)", date: "2026-11-14", url: "https://www.nationthailand.com/business/trade/40073502" }
      ]
    },
    {
      id: "ebola-vaccine-trials",
      date: "2026-11-27",
      for: ["pavious", "dominick"],
      focus: "health",
      photo: "goma-kivu",
      dispatch: "ebola",
      title: "A vaccine for the right strain: Bundibugyo trials in Bunia",
      story: "Two candidate vaccines made for the Bundibugyo virus, Oxford's ChAdOx1 and Moderna's mRNA-1469, are to start phase 2 trials in Bunia, Ituri, AFP reported on 18 November, citing WHO. Both completed earlier, smaller phase 1 trials. They join the Tumaini trial, which began on 23 October with Ervebo, a vaccine approved for a different Ebola strain; Tumaini uses ring vaccination of high-risk contacts, has enrolled more than 140 people so far at one site in Bunia and is expected to expand. On 27 November Euronews, citing AFP, said their trials were scheduled to begin on Monday 30 November in eastern DR Congo. The same day, the Uganda Virus Research Institute and Moderna launched Africa's first phase 1 trial of an mRNA vaccine against the Bundibugyo virus, mRNA-1469-P102, with about 224 healthy volunteers aged 1 to 65, who will be followed for about a year, Xinhua reported. On 18 November WHO's Director-General said the outbreak remains a public health emergency of international concern, with more than 11,300 cases and 5,500 deaths.",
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
        { name: "Xinhua (UVRI, Moderna)", date: "2026-11-27", url: "https://english.news.cn/20261128/9b0526a0ec404d65acd5a03275f2edc8/c.html" },
        { name: "Euronews (AFP)", date: "2026-11-27", url: "https://www.euronews.com/2026/11/27/uganda-begins-africas-first-mrna-ebola-vaccine-trial" },
        { name: "AFP (via Arab News)", date: "2026-11-18", url: "https://www.arabnews.com/world/strain-specific-ebola-jab-trials-to-start-in-dr-congo-next-week-who-3012781" },
        { name: "Anadolu Agency (via A News)", date: "2026-11-18", url: "https://www.anews.com.tr/africa/2026/11/18/who-says-ebola-outbreak-in-dr-congo-remains-public-health-emergency-of-international-concern" }
      ]
    },
    {
      id: "blue-nile-front",
      date: "2026-11-21",
      for: ["ohn", "aaron"],
      focus: "peace",
      photo: "khartoum-confluence",
      dispatch: "sudan-blue-nile",
      title: "A new front on two borders: displacement in Sudan's Blue Nile",
      story: "On 21 November the Tasis alliance of the RSF and the SPLM-N said it had captured Bau locality in southeastern Blue Nile state, about 70 km southwest of Ed Damazin, Asharq Al-Awsat reported; the army had not commented, and Bau's commissioner said the RSF had entered the locality but not taken all of it. He said more than 6,000 families had fled Bau and nearby areas towards the south of Damazin, according to preliminary figures. On 12 November a Sudanese rights group said more than 3,000 families had fled Damazin and surrounding areas after drone attacks and clashes, most of them to Sennar state, Darfur24 reported. IOM estimated that 99,277 people were displaced in Blue Nile between 11 January and 23 August 2026, 47 per cent of them children, Radio Dabanga reported.",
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
        { name: "Radio Dabanga (IOM)", date: "2026-10-28", url: "https://www.dabangasudan.org/en/all-news/article/sudan-war-intense-fighting-in-blue-nile-drives-fresh-displacement" }
      ]
    },
    {
      id: "ebola-labs",
      date: "2026-11-17",
      for: ["pavious", "dominick"],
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
      id: "points-of-entry",
      date: "2026-11-15",
      for: ["dominick"],
      focus: "health",
      photo: "goma-kivu",
      dispatch: "ebola",
      title: "Screening at the border, not closing it",
      story: "More than 11,200 Ebola cases and 5,500 deaths had been reported in DR Congo by 15 November, according to government data reported by Al Jazeera and Reuters; eight of the country's 26 provinces are affected. Kenya recorded nine cases linked to an imported case, including two deaths; WHO said on 11 November that Kenya has discharged its last patient and begun a 42-day countdown to being declared Ebola-free. Nigeria has one imported case, and Uganda's outbreak has been controlled since August. There is no approved vaccine or treatment for the Bundibugyo virus; the Tumaini ring-vaccination trial began in Bunia on 23 October.",
      why: "WHO advises against restricting travel to or trade with affected countries and recommends cross-border surveillance and monitoring at points of entry; Kenya had screened 760,415 travellers at points of entry by 5 November. On 3 November Africa CDC asked Saudi Arabia to lift broad travel restrictions on Kenya, saying an imported case does not by itself show a failure of national health security and that such restrictions can undermine outbreak reporting. This is border health in practice, at scale.",
      angles: [
        "What a point of entry needs to work during an outbreak: trained staff, shared data with the neighbouring country, and a clear referral path for a sick traveller.",
        "Who screening misses: people who cross away from official posts, and what community surveillance can add.",
        "Compare a Great Lakes crossing with a Thai–Myanmar crossing such as Mae Sai or Mae Sot: what could each region's teams learn from the other?",
        "Screening or shutting out: what happens to a country's willingness to report a case when others answer with travel bans?"
      ],
      titles: [
        "Screening Without Shutting the Gate",
        "760,000 Travellers and One Question: Who Was Missed?",
        "What a Border Post Learns in an Outbreak"
      ],
      outline: [
        "What is happening: the outbreak and the response at the borders",
        "What screening at points of entry can and cannot catch",
        "A comparison with a crossing on the Thai–Myanmar border",
        "What should be done"
      ],
      sources: [
        { name: "WHO Director-General", date: "2026-11-11", url: "https://www.who.int/news-room/speeches/item/who-director-general-s-opening-remarks-at-the-member-state-briefing-on-ebola-outbreak-in-the-democratic-republic-of-the-congo---11-november-2026" },
        { name: "Al Jazeera (Reuters, Africa CDC)", date: "2026-11-15", url: "https://www.aljazeera.com/news/2026/11/15/africa-cdc-says-ebola-outbreak-in-dr-congo-still-not-under-control" },
        { name: "ECDC", date: "2026-11-06", url: "https://www.ecdc.europa.eu/en/epipulse_event/2121" },
        { name: "Africa CDC", date: "2026-11-03", url: "https://africacdc.org/news-item/africa-cdc-stands-with-kenya-calls-for-lifting-of-unjustified-ebola-travel-restrictions/" },
        { name: "WHO Disease Outbreak News", date: "2026-11-06", url: "https://www.who.int/emergencies/disease-outbreak-news/item/2026-DON625" }
      ]
    },
    {
      id: "outbreak-under-fire",
      date: "2026-11-11",
      for: ["dominick"],
      focus: "health",
      photo: "goma-kivu",
      dispatch: "ebola",
      title: "An outbreak response under fire in Beni",
      story: "An overnight attack in Beni territory, North Kivu, killed at least 30 civilians, burned homes and destroyed a health centre, where several patients were killed, OCHA said on 6 November. People who had been in contact with Ebola patients reportedly fled an observation centre, and response teams suspended operations. WHO reports that daily follow-up of contacts averaged 86 per cent over 14 days, below the 95 per cent target, and North Kivu has 2,593 confirmed cases and 1,422 deaths. On 11 November WHO's Director-General said more than 1,000 contacts had been lost to follow-up and three confirmed cases were unaccounted for, and that an attack on Cantine-Aloya had killed 66 civilians, including three health workers, and that three health facilities were looted and burned.",
      why: "Contact tracing and observation are the core of containing Ebola, and insecurity interrupts both. The UN praised frontline health workers, most of them Congolese, who continue to work amid the fighting.",
      angles: [
        "What happens to contact follow-up when contacts flee an observation centre, and how teams can find them again.",
        "How outbreak teams in conflict zones keep working: community health workers, local leaders and safe access.",
        "What border health teams in neighbouring countries should watch for when a response is interrupted near the border."
      ],
      titles: [
        "When the Contacts Run: Ebola Tracing in a War Zone",
        "86 Per Cent Is Not Enough: Following Ebola Contacts in North Kivu",
        "A Health Centre Burned in Beni, and What It Costs the Response"
      ],
      outline: [
        "What happened in Beni and what it interrupted",
        "Why contact follow-up matters, in numbers",
        "Working through insecurity: what has helped elsewhere",
        "What should be done"
      ],
      sources: [
        { name: "WHO Director-General", date: "2026-11-11", url: "https://www.who.int/news-room/speeches/item/who-director-general-s-opening-remarks-at-the-member-state-briefing-on-ebola-outbreak-in-the-democratic-republic-of-the-congo---11-november-2026" },
        { name: "UN News (OCHA)", date: "2026-11-06", url: "https://news.un.org/en/story/2026/11/1168757" },
        { name: "WHO Disease Outbreak News", date: "2026-11-06", url: "https://www.who.int/emergencies/disease-outbreak-news/item/2026-DON625" }
      ]
    },
    {
      id: "sea-boundary-talks",
      date: "2026-11-21",
      for: ["aaron"],
      focus: "peace",
      photo: "bangkok-river",
      dispatch: "thai-cambodia-talks",
      title: "Talk directly or go to conciliation: Thailand, Cambodia and their sea boundary",
      story: "Thai Prime Minister Anutin Charnvirakul said on 21 November that he had told Cambodian Prime Minister Hun Manet that Thailand would stop all other bilateral negotiations if Cambodia continued compulsory conciliation over their maritime boundary, The Nation reported. Cambodia began the proceedings under the UN Convention on the Law of the Sea on 2 June; the commission's recommendations are not binding, and it is due to meet both delegations in Kuala Lumpur from 24 to 27 November. In September Cambodia's foreign minister, Prak Sokhonn, told the commission Cambodia wanted a treaty on a single maritime boundary and was also willing to reach an interim agreement to develop and share resources jointly. Anutin said the two countries should negotiate directly, that reopening border checkpoints had not yet been discussed, and that joint mine clearance should continue. On 31 October he said the land crossings would stay closed until Thailand's concerns, including online scam operations, are addressed, Thaiger reported.",
      why: "It shows the choice governments face between direct negotiation and procedures under international conventions, a core question of intergovernmental relations and policy, between two ASEAN members.",
      angles: [
        "What compulsory conciliation under the Law of the Sea is, and what it can and cannot decide.",
        "How a long land-border closure affects trade and people living near the border.",
        "How neighbours in Africa or Southeast Asia have settled boundary disputes, directly or with third parties, and what made those settlements last."
      ],
      titles: [
        "Four Days in Kuala Lumpur: A Sea Boundary and a Closed Border",
        "Direct Talks or Conciliation? Thailand and Cambodia Choose Their Path",
        "When the Word Is 'Compulsory'"
      ],
      outline: [
        "What the two governments said",
        "How conciliation under the Law of the Sea works",
        "The closed land border and those who live along it",
        "How other neighbours settled their boundaries",
        "What should be done"
      ],
      sources: [
        { name: "The Nation Thailand", date: "2026-11-21", url: "https://www.nationthailand.com/news/general/40073765" },
        { name: "Thaiger", date: "2026-11-01", url: "https://thethaiger.com/news/national/thailand-cambodia-border-stay-shut-demands-met" }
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
      date: "2026-11-25",
      for: ["badri"],
      focus: "rivers",
      photo: "mae-sai-towns",
      dispatch: "border-rivers",
      title: "Arsenic across the line: governing pollution in the Kok and Sai rivers",
      story: "On 25 November Thailand and Myanmar held the first meeting of their joint working group on water quality in border rivers, in Bangkok, and agreed in principle on a one-year plan: four sampling points on the Kok River and two on the Sai in each country, the first joint sampling between December 2026 and January 2027, and data exchanged at least twice a year, Xinhua reported. At talks with China and Myanmar on 24 November, Thailand asked China to help shut mines in north-eastern Myanmar for at least six months, Bloomberg reported; Thai officials said the three sides agreed that mining in Shan State was the source of the arsenic in the Kok and Sai, which has reached as much as 30 times the Thai standard. On 26 November The Nation reported that Thailand had formally asked Myanmar to suspend the mines for six months, a request still under consideration. Thai officials said China had offered technical support, including joint surveys and a joint laboratory, Reuters reported; The Nation said Thailand and China plan the laboratory at Mae Fah Luang University in Chiang Rai. Thailand plans to ban exports and transit shipments of mining chemicals to Myanmar, and more than 150 km of the Kok River is to become a pollution control zone from 2 December. In the latest monthly tests, from 26 to 30 October, arsenic was above the standard at one of ten points on the Kok, near the border, and slightly above it at all three points on the Sai, Xinhua reported.",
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
        { name: "Xinhua", date: "2026-11-25", url: "https://english.news.cn/asiapacific/20261125/1377013fdfc2436a8956b8dc898be116/c.html" },
        { name: "Bloomberg (via The Star)", date: "2026-11-25", url: "https://www.thestar.com.my/aseanplus/aseanplus-news/2026/11/25/thailand-asks-china-to-help-halt-myanmar-mines-over-toxic-rivers" },
        { name: "Bloomberg (via Free Malaysia Today)", date: "2026-11-22", url: "https://www.freemalaysiatoday.com/category/business/2026/11/22/thailand-plans-to-ban-exports-of-chemicals-as-it-tackles-pollution" }
      ]
    }
  ]
};
