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
  updated: "2026-12-30",
  items: [
    {
      id: "fleeing-gallabat",
      date: "2026-12-27",
      for: ["albert", "ohn"],
      focus: "health",
      photo: "khartoum-confluence",
      dispatch: "gallabat-displacement",
      title: "Fleeing Gallabat: when a border war reaches a region that already hosts refugees",
      story: "IOM said at least 3,550 more people were displaced over two days from towns and villages in Gedaref state, mostly Basunda and eight neighbouring villages, Al Jazeera reported on 29 December; about 8,300 people have been displaced from Basunda since 5 December. Earlier, an estimated 4,975 people left the border town of Gallabat, in Gedaref state's Basunda locality, on 25 December, IOM said, Al Jazeera reported; 5,750 people have been displaced in Basunda since 5 December, and about 500 more fled Douka, in East Gallabat locality, according to Radio Dabanga. On 27 December the UN's humanitarian coordinator for Sudan, Denise Brown, said thousands of civilians had fled the violence over the past few days and warned that the fighting threatened more than 55,000 refugees and 150,000 displaced people already in Gedaref, The New Arab reported. A resident of Aftit refugee camp in Ethiopia, about 30 km inland from Metema, told Al Jazeera that hundreds had fled further into Ethiopia, some wounded, and Sudanese authorities closed the Gallabat crossing, a major trade route, indefinitely.",
      why: "Gedaref already hosts refugees and displaced people, so new fighting at the border tests how hosting areas protect people on the move, which bears on migration, humanitarian support and displacement in Sudan.",
      angles: [
        "Where the people who left Gallabat and Douka have gone, and what IOM's and UNHCR's reports say about the aid reaching them.",
        "What happens to refugees and displaced people already living in Gedaref when fighting comes close, and how relocation is decided.",
        "What has worked on the Thai–Myanmar border, or in Uganda's settlements, to shelter people who flee fighting across a border and help them return safely, and could it work on the Sudan–Ethiopia border?"
      ],
      titles: [
        "Five Thousand in a Day: The Flight from Gallabat",
        "Refuge Under Fire: Gedaref's Refugees When the War Reaches the Border",
        "A Closed Crossing at Gallabat: Families Caught Between Sudan and Ethiopia"
      ],
      outline: [
        "Who fled Gallabat, and where they went",
        "The refugees and displaced people already in Gedaref",
        "What the closed crossing means for families",
        "What has worked elsewhere",
        "What should be done"
      ],
      sources: [
        { name: "Al Jazeera (IOM)", date: "2026-12-29", url: "https://www.aljazeera.com/news/2026/12/29/why-has-sudans-army-accused-ethiopia-of-supporting-rebel-rsf" },
        { name: "Al Jazeera (IOM, Anadolu)", date: "2026-12-27", url: "https://www.aljazeera.com/news/2026/12/27/thousands-flee-sudans-gallabat-as-army-rsf-battle-near-ethiopia-border" },
        { name: "The New Arab (UN humanitarian coordinator, IOM)", date: "2026-12-27", url: "https://www.newarab.com/news/sudan-declares-ethiopia-aggressor-thousands-flee-fighting" },
        { name: "Al Jazeera", date: "2026-12-26", url: "https://www.aljazeera.com/news/2026/12/26/sudan-says-ethiopian-aggression-through-rsf-is-a-declaration-of" }
      ]
    },
    {
      id: "six-leaders-one-river",
      date: "2026-12-28",
      for: ["aaron"],
      focus: "rivers",
      photo: "golden-triangle",
      dispatch: "lmc-leaders-guilin",
      title: "Six leaders, one river: the Lancang–Mekong summit in Guilin",
      story: "The leaders of Cambodia, China, Laos, Myanmar, Thailand and Viet Nam met in Guilin on 28 December for the fifth Lancang–Mekong Cooperation Leaders' Meeting, the group's tenth anniversary, and adopted nine documents, including the Guilin Declaration, a concept paper on \"LMC 2.0\" and leaders' statements on managing Mekong water resources, clean air and cross-border crime, The Nation Thailand reported. China's Premier, Li Qiang, co-chair with Thailand's prime minister, Anutin Charnvirakul, said China would strengthen comprehensive governance of river basin water resources, according to China's account of the meeting. Thailand handed its co-chairmanship to Viet Nam.",
      why: "The LMC is one of the forums through which the governments that share the Mekong deal with one another, which bears on intergovernmental relations, partnerships and shared rivers.",
      angles: [
        "What the leaders' statement on Mekong water resources and the Guilin Declaration commit the six governments to, and how those commitments will be followed up.",
        "How the LMC's work on the river sits beside that of the Mekong River Commission, and whether pollution that crosses borders, such as in the Kok and Sai rivers covered in another dispatch, comes up.",
        "What has worked in the Nile Basin, for example through the Nile Basin Initiative, to keep upstream and downstream governments talking, and could it work on the Mekong?"
      ],
      titles: [
        "Six Leaders, One River: What Guilin Means for the Mekong",
        "A Golden Decade for Whom? Reading the Lancang–Mekong Summit from Downstream",
        "From Guilin to the Golden Triangle: Following a Summit Down the Mekong"
      ],
      outline: [
        "What the summit is and who attended",
        "What the governments agreed",
        "How it fits with the Mekong River Commission",
        "What should be done"
      ],
      sources: [
        { name: "The Nation Thailand", date: "2026-12-28", url: "https://www.nationthailand.com/news/asean/40075154" },
        { name: "Chinese Embassy in Sierra Leone (China's account of the meeting)", date: "2026-12-28", url: "https://sl.china-embassy.gov.cn/eng/zgyw/202612/t20261228_12087557.htm" }
      ]
    },
    {
      id: "raid-in-bor",
      date: "2026-12-23",
      for: ["ohn"],
      focus: "peace",
      photo: "juba",
      dispatch: "jonglei-cattle-raid",
      title: "175 cattle, 115 lives: a raid in Bor County",
      story: "Raiders stole about 175 cattle in Bor County, Jonglei state, and local people who pursued them were ambushed; 115 people were killed in all, the county's caretaker commissioner, Daniel Deng, told AFP on 22 December, and Jonglei's caretaker information minister, Rejoice John, confirmed his account. Earlier in December, raiders killed 16 people in another part of Jonglei, the minister said. In the same state, famine is projected in three counties until the end of March 2027, FAO, UNICEF and WFP said on 21 December. South Sudan is due to hold its first elections on 11 February 2027.",
      why: "Violence between communities over cattle is a question of security, local governance and conflict resolution: how it is prevented, mediated and policed bears on displacement and hunger in Jonglei and on stability in the Great Lakes and the Nile Basin.",
      angles: [
        "Trace what is reported about how the raid and the ambush happened, and what local and state authorities have said they will do.",
        "Which local, state and national bodies, and which UN missions, are responsible for preventing and mediating cattle raids in Jonglei, and how do they work together?",
        "What has worked in one region, in the Great Lakes, the Nile Basin or Southeast Asia, to reduce deadly violence between communities over livestock or land, and could it work in Jonglei?"
      ],
      titles: [
        "175 Cattle, 115 Lives",
        "After the Ambush in Bor County",
        "Cattle, Hunger and Guns in Jonglei"
      ],
      outline: [
        "What happened in Bor County",
        "Cattle, livelihoods and violence in Jonglei",
        "Who is meant to prevent it",
        "What has worked elsewhere",
        "What should be done"
      ],
      sources: [
        { name: "Ahram Online (AFP, Bor County commissioner)", date: "2026-12-23", url: "https://english.ahram.org.eg/News/586599.aspx" },
        { name: "UN News (FAO, UNICEF, WFP), via APO Group", date: "2026-12-21", url: "https://africa-newsroom.com/press/famine-projected-in-three-areas-of-south-sudan-by-march?lang=en" }
      ]
    },
    {
      id: "famine-in-jonglei",
      date: "2026-12-21",
      for: ["yidnekachew", "badri"],
      focus: "health",
      photo: "juba",
      dispatch: "south-sudan-hunger",
      title: "Famine before the lean season: three counties of Jonglei",
      story: "FAO, UNICEF and WFP warned on 21 December, on the basis of the IPC analysis, that famine is projected, with reasonable evidence, in Nyirol, Uror and Akobo West, three of Jonglei state's nine counties, until the end of March 2027, and that Akobo East is at risk of famine; conditions are unlikely to improve from April to July, UN News reported. Rainfall was up to 60 per cent below average in eastern and southeastern South Sudan. Reuters reported on 20 December, citing four sources, that South Sudan's government had endorsed the findings. A record 8.7 million people are projected to face crisis-level hunger or worse in the April–July 2027 lean season, and the UN's 2026 appeal for South Sudan was 41 per cent funded.",
      why: "Famine projected before the lean season even begins tests how early warning, public budgets and aid are planned together: it bears on poverty and welfare, on how governments and agencies act on an IPC finding, and on displacement across the Great Lakes and the Nile Basin.",
      angles: [
        "Read the IPC finding for the three counties: what the evidence shows, and what it says would change the outlook.",
        "What can a government and its partners do in the months between a famine projection and the lean season, and who pays for it?",
        "What has worked in one region, in the Nile Basin, the Great Lakes or Southeast Asia, to act on an early warning of hunger before it turned into famine, and could it work in Jonglei?"
      ],
      titles: [
        "Famine Before the Lean Season",
        "Three Counties, Three Months",
        "The Warning Came in December"
      ],
      outline: [
        "What the IPC found in Jonglei",
        "Why the warning came early",
        "What a famine finding asks of governments and donors",
        "What has worked elsewhere",
        "What should be done"
      ],
      sources: [
        { name: "UN News (FAO, UNICEF, WFP), via APO Group", date: "2026-12-21", url: "https://africa-newsroom.com/press/famine-projected-in-three-areas-of-south-sudan-by-march?lang=en" },
        { name: "Reuters (via The Spokesman-Review)", date: "2026-12-20", url: "https://www.spokesman.com/stories/2026/dec/20/exclusive-parts-of-south-sudan-could-face-famine-a/" },
        { name: "UN News (via The European Sting)", date: "2026-12-18", url: "https://europeansting.com/2026/12/18/south-sudan-un-peacekeeping-chief-presses-for-aid-access-as-1-9-billion-appeal-launches/" },
        { name: "UNICEF (WFP, FAO, UNICEF joint release)", date: "2026-12-10", url: "https://www.unicef.org/press-releases/record-87-million-people-south-sudan-face-severe-food-insecurity-hunger-and-child" }
      ]
    },
    {
      id: "islands-of-ransom",
      date: "2026-12-21",
      for: ["aaron"],
      focus: "peace",
      photo: "bangkok-river",
      dispatch: "thai-island-migrants",
      title: "Islands of ransom: 240 migrants rescued off Thailand's Andaman coast",
      story: "Thai authorities said on 21 December that they had rescued 240 people from islands off Krabi after two Bangladeshi men swam ashore and said they had been held for some 75 days on Koh Tao Than, Reuters reported; warrants were issued for three Thai nationals, and a police document says those who could not pay faced a ransom of 300,000 Bangladesh taka (about $2,400) each. Earlier, Thai border police found 42 migrants, 18 Rohingya and 24 Bangladeshis, on Koh Kam, an uninhabited island off Krabi, on 19 December, and 80 more, 57 from Bangladesh and 23 from Myanmar, on the same island on 20 December, AFP reported. On 18 December police found an abandoned makeshift camp with a barbed-wire perimeter on another island, Koh Tao Than, where scores of people were allegedly held for ransom; no suspected traffickers or captives were found there. Two Bangladeshi men who escaped told officials they had been lured by promises of jobs in Malaysia and held with more than 170 people, including women and children. Police have opened a human trafficking investigation. An IOM survey found that 44 per cent of Rohingya refugees and a third of Bangladeshi migrants in Malaysia had relied on smugglers or informal brokers.",
      why: "Smuggling routes that turn into ransom camps cross the borders and seas of several countries, so stopping them depends on how governments share information and protect the people found; this bears on trafficking, displacement and cooperation through ASEAN.",
      angles: [
        "Trace the route the two Bangladeshi men described, from a job offer to an island camp, using only what AFP and IOM report.",
        "Who is responsible for the people found on Koh Kam: screening, shelter and return, and how countries along the route cooperate.",
        "What has worked in one region, in Southeast Asia or in East Africa, to identify and protect victims of trafficking found at sea or at borders, and could it work in the other?"
      ],
      titles: [
        "Islands of Ransom",
        "A Job in Malaysia, a Camp on Koh Tao Than",
        "The Route Ends on Koh Kam"
      ],
      outline: [
        "What police found on two islands",
        "How the route works",
        "Who protects the people found",
        "What has worked elsewhere",
        "What should be done"
      ],
      sources: [
        { name: "DVB (Reuters), Krabi police", date: "2026-12-21", url: "https://english.dvb.no/thailand-rescues-240-migrants-from-island-camps-probes-human-trafficking-ring/" },
        { name: "Arab News (AFP), Thai border police", date: "2026-12-20", url: "https://www.arabnews.com/world/over-120-migrants-from-myanmar-bangladesh-found-on-thai-island-3017156" }
      ]
    },
    {
      id: "five-doctors-kakuma",
      date: "2026-12-18",
      for: ["albert", "dominick"],
      focus: "health",
      photo: "bidibidi",
      dispatch: "kakuma-aid-cuts",
      title: "Five doctors, 800 patients: health care in Kakuma as aid shrinks",
      story: "At Ammusait Hospital in Kakuma, run by the International Rescue Committee (IRC), staff have been cut and five doctors handle up to 800 consultations a day, AFP reported on 18 December. The IRC told AFP that frontline community health workers number about a quarter of what is needed. The hospital's stabilisation ward had 146 new admissions in November, a record since January 2025, and 11 children died there in November, 7.5 per cent of patients. The UN and many health workers in the camp attribute the rise in malnutrition to aid cuts, and food rations have also been cut. Malaria has surged after recent rains, and new arrivals continue from neighbouring countries including South Sudan. Kakuma, set up in 1992, hosts more than 300,000 refugees, mainly from Burundi, Somalia, South Sudan and Uganda.",
      why: "A long-term camp is where border health and displacement meet: staffing, nutrition and malaria control for refugees from across the Great Lakes depend on aid that is falling, which bears on migration and humanitarian support and on disease control among mobile populations.",
      angles: [
        "Follow one day at Ammusait Hospital through the figures AFP reports: who is seen, who is admitted, and what is left undone.",
        "What happens to community health work, the first line against malaria and malnutrition, when only a quarter of the workers needed are in place?",
        "What has worked in Thailand's border camps or Uganda's settlements to keep health care running as aid falls, and could it work in Kakuma?"
      ],
      titles: [
        "Five Doctors, Eight Hundred Patients",
        "The Stabilisation Ward Is Full Again",
        "Kakuma After the Cuts"
      ],
      outline: [
        "What AFP found at Ammusait Hospital",
        "Malnutrition and malaria in the camp",
        "Who carries the work when staff are cut",
        "What other camps have tried",
        "What should be done"
      ],
      sources: [
        { name: "Arab News (AFP)", date: "2026-12-18", url: "https://www.arabnews.com/world/returning-refugee-doctor-shocked-by-aid-cuts-impact-on-kenyan-camp-3016996" }
      ]
    },
    {
      id: "a-vote-in-abyei",
      date: "2026-12-18",
      for: ["aaron"],
      focus: "peace",
      photo: "juba",
      dispatch: "abyei-vote",
      title: "A vote in Abyei: two governments, one unsettled border area",
      story: "Sudan renewed its rejection of South Sudan's inclusion of Abyei in its constituencies for the 2027 elections, and said it was ready for talks without preconditions, Radio Tamazuj reported on 18 December. South Sudan's government said of the residents that \"no legal instrument prevents them from exercising their democratic right\", and that electoral arrangements do not determine the area's final status, Eye Radio reported on 16 December. In Abyei, 77,589 people have registered to vote, and the elections are set for 11 February 2027. A referendum provided for in the 2005 peace agreement was never held.",
      why: "The question joins intergovernmental relations and the carrying out of a peace agreement: what two governments signed, what was left undone, and how they talk about it now.",
      angles: [
        "Trace what the 2005 agreement promised for Abyei and what has been carried out, using the agreement and UN documents only.",
        "Set out each government's stated position side by side, in its own words.",
        "What has worked elsewhere in our regions to let people in a disputed border area take part in public life while its status is settled, and could it work in Abyei?"
      ],
      titles: [
        "77,589 Voters and an Unanswered Question",
        "The Referendum That Never Came to Abyei",
        "February's Ballot in a Disputed Place"
      ],
      outline: [
        "What each government says",
        "What the 2005 agreement promised",
        "Who can help: the AU, IGAD and the UN",
        "What should be done"
      ],
      sources: [
        { name: "Radio Tamazuj", date: "2026-12-18", url: "https://www.radiotamazuj.org/en/news/article/sudan-renews-rejection-of-abyeis-inclusion-in-south-sudan-polls" },
        { name: "Eye Radio", date: "2026-12-16", url: "https://eyeradio.org/government-insists-abyei-residents-have-right-to-vote-in-2027-elections/" }
      ]
    },
    {
      id: "forty-one-per-cent",
      date: "2026-12-18",
      for: ["albert", "yidnekachew"],
      focus: "health",
      photo: "juba",
      dispatch: "south-sudan-hunger",
      title: "Forty-one per cent: planning aid for South Sudan on a shrinking budget",
      story: "The UN and its partners launched a $1.9 billion appeal for South Sudan for 2027, UN News reported. An estimated 11.7 million people will need humanitarian assistance and protection; the plan aims to reach 7.6 million of them, with $1.4 billion given priority for the 6.3 million facing the most severe needs. This year's appeal was 41 per cent funded, forcing aid partners to cut food rations and scale back services.",
      why: "When an appeal is less than half funded, someone has to decide who is reached first, a question of humanitarian support, welfare and planning.",
      angles: [
        "Follow the numbers from 11.7 million in need to 6.3 million given priority, and explain how the plan draws each line.",
        "Ask which services were scaled back in 2026, using the agencies' own reports.",
        "What has worked in Southeast Asia, for example among community groups supporting people on the Thai–Myanmar border, to keep help going when funding falls, and could it work in South Sudan?"
      ],
      titles: [
        "From 11.7 Million to 6.3 Million: Who Is Reached First?",
        "Forty-One Per Cent of What Was Needed",
        "When Rations Are Cut: Aid Choices in South Sudan"
      ],
      outline: [
        "What the appeal asks for",
        "How priorities are set",
        "What was cut in 2026",
        "What should be done"
      ],
      sources: [
        { name: "UN News (via The European Sting)", date: "2026-12-18", url: "https://europeansting.com/2026/12/18/south-sudan-un-peacekeeping-chief-presses-for-aid-access-as-1-9-billion-appeal-launches/" }
      ]
    },
    {
      id: "a-bill-for-the-nile",
      date: "2026-12-24",
      for: ["aaron"],
      focus: "rivers",
      photo: "gerd-space",
      dispatch: "nile-compensation-claim",
      title: "A bill for the Nile: Ethiopia's $22.5 billion claim against Egypt",
      story: "Ethiopia has demanded more than $22.5 billion in compensation from Egypt, which it accuses of blocking foreign funding for more than 20 water projects, Al Jazeera reported on 24 December. The claim rests on a draft study, not yet published, presented on 22 December at a forum organised by Ethiopia's water and energy ministry; Ethiopia also asks Egypt to stop obstructing its hydropower projects and to guarantee that it will not block future financing. Al Jazeera said there had been no official response from Cairo; Egypt's irrigation minister had called Ethiopia's claims \"false allegations\" at the UN Water Conference in early December. Ethiopia plans three more dams on the Blue Nile, and talks with Egypt and Sudan on the GERD have stalled since 2024. Ahram Online reported that Egypt and Sudan agreed on 2 November to set up a joint committee to assess the dam's effects and seek compensation.",
      why: "Claims for compensation, and the financing of dams, are part of how governments that share a river deal with one another; they bear on whether the Nile Basin states return to talks and on how shared rivers are governed in both of our river basins.",
      angles: [
        "Set out what Ethiopia claims, what Egypt and Sudan claim, and what each asks the other to do.",
        "Which bodies could assess claims of harm or obstruction on the Nile: the Nile Basin Initiative, the AU, lenders, or a joint technical committee?",
        "What has worked on the Mekong, for example the Mekong River Commission's consultation on new mainstream dams, that could help Nile Basin states settle disputes over dams and their financing?"
      ],
      titles: [
        "Who Pays for a Dam That Was Never Funded? Ethiopia's Claim on the Nile",
        "Claims Across the Nile: Ethiopia's Bill and Egypt's Committee",
        "From Stalled Talks to a Compensation Claim: The Nile at the End of 2026"
      ],
      outline: [
        "What Ethiopia claims and on what basis",
        "What Egypt and Sudan have said and agreed",
        "How claims between states that share a river can be assessed",
        "What should be done"
      ],
      sources: [
        { name: "Al Jazeera (Ethiopia's water and energy ministry)", date: "2026-12-24", url: "https://www.aljazeera.com/news/2026/12/24/why-is-ethiopia-demanding-egypt-pay-22-5bn-for-nile-water-projects" },
        { name: "Ahram Online", date: "2026-12-24", url: "https://english.ahram.org.eg/News/586318.aspx" }
      ]
    },
    {
      id: "assurances-at-the-border",
      date: "2026-12-25",
      for: ["ohn", "aaron"],
      focus: "peace",
      photo: "khartoum-confluence",
      dispatch: "sudan-sanctions-ethiopia-border",
      title: "A pledge, then an attack: the Sudan–Ethiopia border on 24 and 25 December",
      story: "Sudan's army said RSF fighters crossed from Ethiopia at dawn on 25 December and attacked its positions in Gedaref state, and that it repelled them, AFP and Anadolu Agency reported. Three bodies reached the hospital morgue after a drone struck a house in Gedaref city, a medical source told AFP, and Sudanese military sources told Anadolu that the Gallabat border crossing with Ethiopia had been completely closed; neither Ethiopia nor the RSF commented immediately. Sudan's army had said on 24 December that drones launched from inside Ethiopia hit border areas of Gedaref state: four missiles at military and civilian sites in Basinda on 22 December, and three at civilian sites near Doka on 23 December; it said this gave it the right to take \"all necessary measures\", Sudan Tribune reported. The same day Ethiopia's prime minister, Abiy Ahmed, said Ethiopia would not allow attacks on Sudan from its territory; his office told RSF elements along the border to move away from it, said Ethiopia remains neutral and renewed its offer to host talks, Radio Tamazuj and Al Jazeera reported. Sudan's foreign ministry welcomed the pledge but urged Ethiopia to expel RSF fighters it says are on its soil, Al Jazeera said. Ethiopia calls such accusations baseless, and the UAE denies supporting the RSF, Radio Tamazuj noted. On 21 December a UN Assistant Secretary-General told the Security Council there was \"a significant risk of the regionalization of the conflict\".",
      why: "Public assurances, claims and offers to host talks are the everyday tools of relations between neighbouring governments; how they are made, answered and checked shapes whether a war crosses a border in the Nile Basin.",
      angles: [
        "Set the two governments' statements of 24 and 25 December side by side, and note what each asks of the other.",
        "Which bodies could verify claims about cross-border attacks: the AU, IGAD, the UN Panel of Experts, or a joint border mechanism?",
        "What has worked elsewhere to verify claims and lower tension along a contested border, for example joint border committees between ASEAN members or the ICGLR's verification mechanism in the Great Lakes, and could it work between Sudan and Ethiopia?"
      ],
      titles: [
        "A Pledge on Thursday, an Attack on Friday: The Gedaref Border",
        "A Pledge at the Border: Testing Ethiopia's Assurance to Sudan",
        "Who Checks the Claims on the Sudan–Ethiopia Border?"
      ],
      outline: [
        "What each side said and reported on 24 and 25 December",
        "What the UN has warned",
        "How claims at a border can be verified",
        "What should be done"
      ],
      sources: [
        { name: "AFP (via Free Malaysia Today)", date: "2026-12-25", url: "https://www.freemalaysiatoday.com/category/world/2026/12/25/sudan-s-army-says-rsf-attacked-from-ethiopia-as-drones-strike-eastern-city" },
        { name: "Anadolu Agency (Sudanese army, Gedaref governor)", date: "2026-12-25", url: "https://www.aa.com.tr/en/africa/sudanese-army-says-it-repelled-rsf-attack-in-eastern-sudan-forced-fighters-to-flee-into-ethiopia-/4170545" },
        { name: "Sudan Tribune (Sudanese army)", date: "2026-12-24", url: "https://sudantribune.com/article/322695" },
        { name: "Radio Tamazuj (Ethiopian Prime Minister's office)", date: "2026-12-24", url: "https://www.radiotamazuj.org/en/news/article/ethiopia-tells-sudans-rsf-to-leave-border-area" },
        { name: "Al Jazeera (via Yahoo News)", date: "2026-12-24", url: "https://www.yahoo.com/news/world/articles/ethiopia-abiy-warns-sudan-paramilitary-180152043.html" },
        { name: "The National (UN Security Council briefing)", date: "2026-12-21", url: "https://www.thenationalnews.com/news/2026/12/21/un-warns-of-sudan-war-drawing-in-neighbouring-countries-as-fighting-intensifies/" }
      ]
    },
    {
      id: "twelve-per-cent",
      date: "2026-12-11",
      for: ["yidnekachew", "badri"],
      focus: "trade",
      photo: "mombasa-port",
      dispatch: "eac-trade-barriers",
      title: "Twelve per cent: why EAC countries trade so little with each other",
      story: "At the East African Business Council's annual general meeting in Nairobi on 8 December, its outgoing vice-chair, Jas Bedi, said trade among EAC countries is about 12 per cent of their trade, against about 70 per cent in Europe and more than 55 per cent in Asia, The Standard reported. EABC's executive director, Ahmed Farah, cited a directive to eliminate 27 non-tariff barriers by 30 June 2026, and the gazetting of goods eligible for clearance under the Simplified Trade Regime at the Kobero–Kabanga border post between Burundi and Tanzania. Kenya's cabinet secretary Beatrice Askul Moe said doubling trade within the EAC needs action from governments and the private sector. On 7 and 8 December the EAC launched regional digital transformation and artificial intelligence strategies in Dar es Salaam; its Deputy Secretary General, Andrea Malueth, said \"the full potential of the EAC Common Market cannot be realised without digital integration\".",
      why: "Trade within a region affects prices, jobs and incomes for traders and households near borders, and removing non-tariff barriers is a question of public policy and administration at each border post.",
      angles: [
        "Which non-tariff barriers matter most to small traders at EAC border posts, and which of the 27 have been removed?",
        "How the Simplified Trade Regime works at a post such as Kobero–Kabanga, and who administers it on each side.",
        "What has worked in ASEAN to raise trade among its members or ease clearance at land borders such as Mae Sot, and could it work in the EAC?"
      ],
      titles: [
        "Twelve Per Cent: The Trade East Africa Leaves on the Table",
        "Twenty-Seven Barriers and a Border Post at Kobero–Kabanga",
        "What ASEAN's Border Posts Could Teach the EAC"
      ],
      outline: [
        "How much EAC countries trade with each other",
        "The barriers traders name",
        "What has been promised, and by when",
        "Lessons from ASEAN",
        "What should be done"
      ],
      sources: [
        { name: "The Standard (East African Business Council)", date: "2026-12-11", url: "https://www.standardmedia.co.ke/business/article/2001564063/karera-takes-eabc-helm-pledges-action-on-barriers-to-regional-trade" },
        { name: "The Standard (EAC Secretariat)", date: "2026-12-09", url: "https://www.standardmedia.co.ke/business/article/2001563974/eac-rolls-out-digital-and-ai-strategies-to-boost-cross-border-trade" }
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
      id: "forty-two-days",
      date: "2026-12-23",
      for: ["dominick"],
      focus: "health",
      photo: "mombasa-port",
      dispatch: "ebola",
      title: "Counting to forty-two: how Kenya and Nigeria ended their imported Ebola outbreaks",
      story: "Kenya's Ministry of Health declared the country's Ebola outbreak over on 23 December, after 42 consecutive days without a new confirmed case. Kenya recorded nine confirmed cases, two deaths and seven recoveries, all linked to one chain of transmission, and traced all 135 identified contacts, with no evidence of community transmission; its first case, confirmed on 6 October, was a Kenyan who had returned from DR Congo via Uganda, Al Jazeera reported. Kenya will keep enhanced surveillance for 90 more days at points of entry, health facilities and communities. On 7 December Nigeria declared its outbreak over, 42 days after its only confirmed patient, a woman who had travelled from Uganda via Addis Ababa, was evacuated to Switzerland on 26 October; she developed symptoms on 7 October, NCDC was notified of the suspected case on 19 October, and all 62 contacts completed monitoring without testing positive, Premium Times reported. ECDC said that the outbreak in Uganda has ended.",
      why: "Imported cases test the surveillance and contact tracing behind a country's points of entry: both of these outbreaks began with one traveller, and Kenya's 90 days of extra checks at its points of entry are border health in practice.",
      angles: [
        "How Kenya traced all 135 contacts and Nigeria all 62, and what each country had to show before it declared its outbreak over.",
        "What the gap between the Nigerian patient's first symptoms on 7 October and NCDC being notified on 19 October says about early detection, and what Kenya's 90 days of extra surveillance at points of entry involve.",
        "What has worked to catch imported cases early at border crossings in the Greater Mekong, for example at Thai crossings such as Mae Sai or Mae Sot, that could help countries receiving travellers from the Great Lakes?"
      ],
      titles: [
        "Forty-Two Days and 135 Contacts: How Kenya Closed Its Ebola Outbreak",
        "Twelve Days Before the Call: What Nigeria's Ebola Case Teaches About Early Warning",
        "One Traveller, One Chain: Ebola at East Africa's Points of Entry"
      ],
      outline: [
        "What happened in Kenya and Nigeria",
        "How contacts were traced and the countdown ran",
        "Where detection was slow",
        "What has worked elsewhere",
        "What should be done"
      ],
      sources: [
        { name: "Kenya Ministry of Health", date: "2026-12-23", url: "https://health.go.ke/kenya-officially-declares-end-ebola-bundibugyo-outbreak" },
        { name: "Al Jazeera (Kenya Ministry of Health, WHO)", date: "2026-12-23", url: "https://www.aljazeera.com/news/2026/12/23/kenya-officially-ebola-free-after-42-days-with-no-new-case-health-ministry" },
        { name: "Premium Times (Nigeria's health minister, NCDC)", date: "2026-12-07", url: "https://www.premiumtimesng.com/health/health-news/930674-nigeria-declares-end-of-ebola-outbreak.html" },
        { name: "ECDC", date: "2026-12-04", url: "https://www.ecdc.europa.eu/en/ebola-disease-multi-country-outbreak-2026" }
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
      id: "ruzizi-flight",
      date: "2026-12-04",
      for: ["albert"],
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
      date: "2026-12-18",
      for: ["albert", "ohn"],
      focus: "peace",
      photo: "khartoum-confluence",
      dispatch: "kordofan-displacement",
      title: "Fleeing time and again: Kordofan's displaced families",
      story: "The war in Sudan has forcibly displaced 11.4 million people since 15 April 2023, according to UNHCR's latest weekly report, Sudan Tribune reported on 18 December. RSF raids on villages in the Al-Mureib area of South Kordofan killed at least 14 civilians and drove thousands of villagers westwards towards Al-Abbasiya Tagali, military and government sources told Al Jazeera on 8 December. More than 383,000 people have fled Sudan's Kordofan region in the past year, and renewed insecurity forced a further 15,000 to flee in November alone, IOM said on 26 November, UN News reported. Nearly nine in ten of those uprooted came from West Kordofan, including more than 12,700 people from Abu Zabad locality. IOM's chief of mission in Sudan, Mohamed Refaat, said families across Kordofan \"are being forced to flee time and again\", and called for greater protection of civilians and more humanitarian access. FAO and WFP said on 27 November that up to 13 areas in North Darfur and South Kordofan could face famine conditions by January 2027. In Blue Nile state, IOM said on 8 December, more than 257,000 people have been forced from their homes since the start of the year, more than double the nearly 120,000 recorded in mid-October, and thousands of families have sought safety in 16 localities in four other states, UN News reported.",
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
        { name: "Sudan Tribune (UNHCR)", date: "2026-12-18", url: "https://sudantribune.com/article/322491" },
        { name: "UN News (IOM)", date: "2026-12-09", url: "https://news.un.org/en/story/2026/12/1168971" },
        { name: "Al Jazeera (OCHA, military and government sources)", date: "2026-12-08", url: "https://www.aljazeera.com/news/2026/12/8/rsf-raids-in-south-kordofan-kill-14-civilians-force-thousands-to-flee" },
        { name: "UN News (IOM, FAO, WFP)", date: "2026-11-27", url: "https://news.un.org/en/story/2026/11/1168893" }
      ]
    },
    {
      id: "tigray-border-front",
      date: "2026-12-11",
      for: ["ohn"],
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
      date: "2026-12-18",
      for: ["badri"],
      focus: "rivers",
      photo: "mae-sai-towns",
      dispatch: "border-rivers",
      title: "Arsenic across the line: governing pollution in the Kok and Sai rivers",
      story: "At talks in Tachileik on 30 November, Myanmar's delegation declined Thailand's request to suspend mining for at least six months, but agreed to seek its government's approval for six joint water-quality monitoring stations upstream of the Thai border, The Nation reported. Thailand's National Nanotechnology Center measured arsenic in the Sai River at 0.30 milligrams per litre on 5–6 November, against a Thai limit of 0.01, The Nation said; U Sai Wan Hlaing Tip, Shan State's minister for natural resources and environmental conservation, said one November sample, at Bridge 2 in Tachileik, exceeded a WHO drinking-water guideline and that samples from the other sites met Myanmar's national standards. Earlier, on 25 November, Thailand and Myanmar held the first meeting of their joint working group on water quality in border rivers, in Bangkok, and agreed in principle on a one-year plan: four sampling points on the Kok River and two on the Sai in each country, the first joint sampling between December 2026 and January 2027, and data exchanged at least twice a year, Xinhua reported. At talks with China and Myanmar on 24 November, Thailand asked China to help shut mines in north-eastern Myanmar for at least six months, Bloomberg reported; Thai officials said the three sides agreed that mining in Shan State was the source of the arsenic in the Kok and Sai, which has reached as much as 30 times the Thai standard. Thai officials said China had offered technical support, including joint surveys and a joint laboratory, Reuters reported; The Nation said Thailand and China plan the laboratory at Mae Fah Luang University in Chiang Rai. Thailand plans to ban exports and transit shipments of mining chemicals to Myanmar, and more than 150 km of the Kok River is to become a pollution control zone from 2 December. On 17 and 18 December, The Nation reported, Thailand proposed suspending suspected mining operations for at least six months if joint tests confirm arsenic above the standard, which Myanmar has not yet approved, and formally asked China to investigate 50 mines in Myanmar. In tests from 16 to 20 November, arsenic was above the Thai limit at six of 19 sites in Chiang Rai and Chiang Mai, including all three on the Sai. China agreed on 18 December to follow up on three Thai proposals: checking investors, owners and mineral buyers, applying Chinese regulations where links to China are established, and tracing minerals, The Nation reported.",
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
        { name: "The Nation Thailand (Thai Deputy Prime Minister)", date: "2026-12-18", url: "https://www.nationthailand.com/news/general/40074789" },
        { name: "The Nation Thailand (Thai Foreign Minister)", date: "2026-12-18", url: "https://www.nationthailand.com/news/general/40074799" },
        { name: "The Nation Thailand", date: "2026-12-18", url: "https://www.nationthailand.com/news/general/40074781" },
        { name: "The Nation Thailand", date: "2026-12-01", url: "https://www.nationthailand.com/news/asean/40074130" },
        { name: "The Nation Thailand", date: "2026-11-30", url: "https://www.nationthailand.com/news/asean/40074099" },
        { name: "Xinhua", date: "2026-11-25", url: "https://english.news.cn/asiapacific/20261125/1377013fdfc2436a8956b8dc898be116/c.html" },
        { name: "Bloomberg (via The Star)", date: "2026-11-25", url: "https://www.thestar.com.my/aseanplus/aseanplus-news/2026/11/25/thailand-asks-china-to-help-halt-myanmar-mines-over-toxic-rivers" },
        { name: "Bloomberg (via Free Malaysia Today)", date: "2026-11-22", url: "https://www.freemalaysiatoday.com/category/business/2026/11/22/thailand-plans-to-ban-exports-of-chemicals-as-it-tackles-pollution" }
      ]
    }
  ]
};
