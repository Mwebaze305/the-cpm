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
  updated: "2026-12-22",
  items: [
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
      date: "2026-12-20",
      for: ["aaron", "ohn"],
      focus: "peace",
      photo: "bangkok-river",
      dispatch: "thai-island-migrants",
      title: "Islands of ransom: migrants found off Thailand's Andaman coast",
      story: "Thai border police found 42 migrants, 18 Rohingya and 24 Bangladeshis, on Koh Kam, an uninhabited island off Krabi, on 19 December, and 80 more, 57 from Bangladesh and 23 from Myanmar, on the same island on 20 December, AFP reported. On 18 December police found an abandoned makeshift camp with a barbed-wire perimeter on another island, Koh Tao Than, where scores of people were allegedly held for ransom; no suspected traffickers or captives were found there, and no charges have been filed. Two Bangladeshi men who escaped told officials they had been lured by promises of jobs in Malaysia and held with more than 170 people, including women and children. Police have opened a human trafficking investigation. An IOM survey found that 44 per cent of Rohingya refugees and a third of Bangladeshi migrants in Malaysia had relied on smugglers or informal brokers.",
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
      id: "thirty-days-of-quiet",
      date: "2026-12-18",
      for: ["aaron"],
      focus: "peace",
      photo: "bukavu",
      dispatch: "kivu-humanitarian-pause",
      title: "Thirty days for aid: the humanitarian pause proposed for eastern DR Congo",
      story: "A renewable one-month humanitarian pause has been proposed for eastern DR Congo, to let aid reach about 500,000 people, Critical Threats reported on 18 December, citing a source close to the Doha talks who spoke to RFI. The International Contact Group for the Great Lakes, chaired by France, called on 5 December on the government and the rebel coalition FRN, which includes the M23, to accept a pause. Government spokesperson Patrick Muyaya said on 12 December that Kinshasa agreed to the idea but needed a public commitment from Rwanda. Rwanda's foreign minister, Olivier Nduhungirehe, rejected that condition on 14 December and said on 17 December that the proposal concerned only the government and the FRN. The FRN accused the government on 13 December of blocking aid to Minembwe, in the South Kivu highlands, and called for humanitarian corridors to be opened immediately.",
      why: "How governments, an armed coalition and mediators deal with one another over a short pause is a question of intergovernmental relations and policy implementation: who must agree, who must commit, and who checks.",
      angles: [
        "Set out what each party has said, in its own words, about the pause, and where the positions differ.",
        "What would a one-month pause need to work in practice: who opens the roads, who monitors, and what happens on day thirty-one?",
        "What has worked to open humanitarian corridors in Southeast Asia or the Nile Basin, and could it work in the South Kivu highlands?"
      ],
      titles: [
        "Thirty Days for Aid",
        "A Pause Waiting for a Yes",
        "The Road to Minembwe"
      ],
      outline: [
        "What has been proposed, and by whom",
        "What each party says",
        "What a pause needs to hold",
        "Pauses that worked elsewhere",
        "What should be done"
      ],
      sources: [
        { name: "Critical Threats (citing RFI)", date: "2026-12-18", url: "https://www.criticalthreats.org/briefs/congo-war-security-review/december-18-2026" },
        { name: "Democrata", date: "2026-12-14", url: "https://www.democrata.es/en/international/rdc-accepts-a-one-month-humanitarian-pause-in-the-east-if-rwanda-commits-to-respecting-it/" }
      ]
    },
    {
      id: "one-more-year-monusco",
      date: "2026-12-18",
      for: ["ohn"],
      focus: "peace",
      photo: "goma-kivu",
      dispatch: "monusco-renewal",
      title: "One more year for MONUSCO, and a ceasefire to watch",
      story: "The UN Security Council voted unanimously on 18 December to extend MONUSCO, the UN peacekeeping mission in DR Congo, until 20 December 2027, Actualité.cd reported, with protecting civilians and strengthening the monitoring and verification of the ceasefire among the priorities. The final draft allowed the mission to monitor the ceasefire in South Kivu, which it left in June 2024, only once conditions are met and the Council has been notified in writing, Security Council Report said before the vote. The mission now works in North Kivu and Ituri. The rebel coalition FRN, which includes the M23, opposed the renewal, Actualité.cd said.",
      why: "How a ceasefire is watched, and by whom, is a central question of conflict resolution and of security arrangements between neighbouring states.",
      angles: [
        "Set out what ceasefire monitoring and verification involve: who reports, to whom, and what happens after a violation.",
        "Compare what the mission was asked to do in December 2025 with what it is asked to do now, using the published texts.",
        "What has worked to monitor a ceasefire in Southeast Asia, for example through ASEAN, and could it work in eastern DR Congo?"
      ],
      titles: [
        "Who Watches the Ceasefire in Eastern Congo?",
        "One More Year: MONUSCO and the Question of South Kivu",
        "Another Year, With Conditions"
      ],
      outline: [
        "What the Council decided",
        "What monitoring a ceasefire takes",
        "South Kivu: the conditions for a return",
        "What should be done"
      ],
      sources: [
        { name: "Actualité.cd", date: "2026-12-18", url: "https://actualite.cd/2026/12/18/rdc-le-conseil-de-securite-de-lonu-renouvelle-dune-annee-le-mandat-de-la-monusco" },
        { name: "Security Council Report", date: "2026-12-17", url: "https://www.securitycouncilreport.org/whatsinblue/2026/12/democratic-republic-of-the-congo-vote-on-monusco-mandate-renewal-4.php" }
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
      id: "eighty-signatures-one-river",
      date: "2026-12-11",
      for: ["aaron"],
      focus: "rivers",
      photo: "gerd-space",
      dispatch: "un-water-conference",
      title: "Eighty signatures, two rivers: shared water at the Abu Dhabi conference",
      story: "Eighty heads of state and government had endorsed the Abu Dhabi Declaration on Water for Shared Prosperity by 11 December, after the 2026 UN Water Conference in Abu Dhabi on 8–10 December, the UAE's foreign ministry said. The declaration is voluntary and non-binding, and one of its four objectives is international water cooperation. The Earth Negotiations Bulletin reported that several leaders stressed greater cooperation across borders, and that Cambodia spoke of the role of the Mekong and the Tonle Sap. Egypt's water minister, Hani Sewilam, told the conference that Ethiopia's unilateral operation of its Nile dam exposes Egypt and Sudan to drought and flood risks, and renewed Egypt's call for a legally binding agreement, Ahram Online reported; Ahram Online reported no Ethiopian response.",
      why: "Global water meetings set the language that governments then use with their neighbours; how that language applies to the Nile and the Mekong is a question of intergovernmental relations and policy implementation in two of our regions.",
      angles: [
        "Read the declaration's text on international water cooperation against what the Nile and Mekong states actually do: where does a voluntary text help, and where does it stop?",
        "Lay out, from official statements only, what Egypt, Ethiopia and Sudan each ask of the others on the dam, and where their asks overlap.",
        "What has worked on the Mekong, such as the Mekong River Commission's notification and data-sharing procedures, that could help Nile Basin states, and what could the Mekong learn from the Nile Basin?"
      ],
      titles: [
        "Eighty Signatures, Two Rivers",
        "A Voluntary Text for a Binding Problem",
        "From Abu Dhabi to the Blue Nile: What a Water Declaration Can and Cannot Do"
      ],
      outline: [
        "What was agreed in Abu Dhabi",
        "What Egypt said, and what is on record from Ethiopia and Sudan",
        "What the Mekong's experience shows",
        "What should be done"
      ],
      sources: [
        { name: "UAE Ministry of Foreign Affairs", date: "2026-12-11", url: "https://www.mofa.gov.ae/en/MediaHub/News/2026/12/11/uae-water-declaration" },
        { name: "Ahram Online (Egypt's water minister)", date: "2026-12-09", url: "https://english.ahram.org.eg/News/585465.aspx" },
        { name: "Earth Negotiations Bulletin (IISD)", date: "2026-12-08", url: "https://enb.iisd.org/2026-un-water-conference-daily-report-8dec2026" }
      ]
    },
    {
      id: "closed-gates-open-talks",
      date: "2026-12-14",
      for: ["aaron"],
      focus: "peace",
      photo: "bangkok-river",
      dispatch: "thai-cambodia-checkpoints",
      title: "Closed gates, open talks: Thailand and Cambodia's land border",
      story: "Thailand's prime minister, Anutin Charnvirakul, said on 12 December that border checkpoints with Cambodia \"will not reopen, not yet\", and that reopening must wait for progress on boundary demarcation and maritime benefit-sharing, Khaosod English reported. He cited progress after meeting Cambodia's prime minister, Hun Manet, in Hanoi; land demarcation under a 2000 memorandum of understanding is about 60 to 70 per cent complete, and neither country has an ambassador in the other's capital. On 14 December a Thai military adviser said 822 PMN-2 anti-personnel mines had been found along the border in 2025 and 2026 and urged Cambodia to resume mine clearance; Cambodia's Senior Minister Ly Thuch said demining must respect sovereignty, and Cambodia has called for joint investigations, The Nation reported.",
      why: "How two ASEAN members settle a boundary dispute between themselves, and what that means for people who live and trade along the border, is intergovernmental relations in practice.",
      angles: [
        "Set out what each government has said about the talks and the conditions for reopening, using official statements on both sides.",
        "Who loses most while the land border is closed: small traders, workers who cross daily, or border towns? Look for figures from official or established sources.",
        "What has worked in the EAC or along Nile Basin borders to keep trade and movement going for border communities while governments settle a dispute, and could it work here?"
      ],
      titles: [
        "Closed Gates, Open Talks",
        "Sixty Per Cent of a Border",
        "Waiting at a Shut Checkpoint"
      ],
      outline: [
        "What the two governments have said",
        "The talks and what they cover",
        "Life on a closed border",
        "What should be done"
      ],
      sources: [
        { name: "Khaosod English", date: "2026-12-12", url: "https://www.khaosodenglish.com/politics/2026/12/12/anutin-rules-out-border-reopening-as-thailand-and-cambodia-pursue-bilateral-talks/" },
        { name: "The Nation (Thai military, Cambodian officials)", date: "2026-12-14", url: "https://www.nationthailand.com/news/general/40074605" }
      ]
    },
    {
      id: "claims-across-the-border",
      date: "2026-12-17",
      for: ["ohn"],
      focus: "peace",
      photo: "khartoum-confluence",
      dispatch: "sudan-sanctions-ethiopia-border",
      title: "Two more months: Sudan's sanctions, and the claims about camps across the Ethiopian border",
      story: "On 16 December the G7 countries, the EU and Sweden urged all parties to show restraint over the military build-up on the border between Ethiopia and Sudan, without saying which groups were responsible, and UN Secretary-General António Guterres warned of serious consequences for the region if the conflict widens, Sudan Tribune reported. The UN Security Council unanimously extended the Sudan sanctions regime on 11 December until 12 February 2027, and its Panel of Experts until 12 March 2027; proposals to extend the arms embargo beyond Darfur and to restrict drone supplies were not adopted, Radio Tamazuj and Sudan Tribune reported. Latvia told the Council that drone strikes killed more than 1,630 civilians between January and October, citing the UN human rights office. Sudan's representative accused the UAE of financing RSF training camps in Ethiopia near the Sudanese border; Radio Tamazuj noted the allegations were not independently verified at the meeting. Sudan's army reports RSF concentrations in Ethiopia's Amhara region and reinforcements in Benishangul-Gumuz, Sudan Tribune reported. On 10 December Egypt's foreign minister discussed the situation with Sudan's foreign minister and a US adviser, and also spoke with the UAE's foreign minister about containing the tensions. Ethiopia denies supporting the RSF and accuses Khartoum of supporting Ethiopian rebel groups, Sudan Tribune reported.",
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
        { name: "Sudan Tribune (UN Secretary-General)", date: "2026-12-17", url: "https://sudantribune.com/article/322474" },
        { name: "Sudan Tribune (G7, EU and Sweden)", date: "2026-12-16", url: "https://sudantribune.com/article/322441" },
        { name: "The Defense Post", date: "2026-12-13", url: "https://thedefensepost.com/2026/12/13/sudan-accuses-ethiopia-uae-at-un-of-backing-rsf-border-buildup/" },
        { name: "Radio Tamazuj", date: "2026-12-11", url: "https://www.radiotamazuj.org/en/news/article/un-security-council-extends-sudan-sanctions-for-two-months" },
        { name: "Sudan Tribune", date: "2026-12-11", url: "https://sudantribune.com/article/322261" },
        { name: "Sudan Tribune", date: "2026-12-10", url: "https://sudantribune.com/article/322222" }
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
      id: "two-basins-three-countries",
      date: "2026-12-16",
      for: ["badri"],
      focus: "rivers",
      photo: "lake-victoria",
      dispatch: "mara-sio-basins",
      title: "Two basins, three countries: a new programme for the Mara and Sio-Malaba-Malakisi rivers",
      story: "Kenya, Tanzania and Uganda launched CREATES, a five-year programme on climate and water security, IUCN said in Kisumu on 16 December. It covers the Mara basin, shared by Kenya and Tanzania, and the Sio-Malaba-Malakisi basin, shared by Kenya and Uganda, from 2026 to 2030. Denmark is funding it with 300 million Danish kroner, about $43 million. IUCN and the UNEP-DHI Centre carry it out with the three countries, the Lake Victoria Basin Commission coordinates, and the Nile Basin Initiative supports.",
      why: "Managing a river that crosses a border depends on public administration: who decides, who pays and who answers for results when several governments and regional bodies share the work.",
      angles: [
        "Map who does what: the three governments, the Lake Victoria Basin Commission, the Nile Basin Initiative, IUCN and the UNEP-DHI Centre.",
        "Ask how a programme funded from outside for five years can leave behind institutions that the countries keep running.",
        "What has worked in the Mekong countries to manage shared water through a regional commission, and could it work around Lake Victoria?"
      ],
      titles: [
        "Two Rivers, Three Governments, Five Years",
        "Who Answers for the Mara?",
        "After 2030: Keeping a Shared River Programme Alive"
      ],
      outline: [
        "Two basins and who shares them",
        "Who decides, who pays, who carries it out",
        "What the Mekong's experience offers",
        "What should be done"
      ],
      sources: [
        { name: "IUCN", date: "2026-12-16", url: "https://iucn.org/news/202612/kenya-tanzania-and-uganda-launch-usd-43-million-climate-and-water-security-programme" }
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
