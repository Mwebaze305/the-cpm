/* Research questions for the team pages (/researchers and /experts).
   Each dispatch in dispatches.js gets an entry here, under its id:
   - dept: "health" (Public health) or "gov" (Governance and development)
   - focus: health | peace | rivers | trade (the focus area a piece on it belongs to)
   - contested: true when it touches a contested political dispute. Pieces on
     it are then reviewed by the editor, never by an expert, because our experts
     include government employees, who are not tied to contested disputes.
   - questions: two or three questions a researcher can work on. Each should be
     answerable from sources, and at least one should look for what has worked
     in one region and could work in another, since every piece ends with
     "What should be done".
   A dispatch without an entry still shows on the team pages, with its
   department taken from its topic and a note that questions are on the way.
   English only: the team pages are in English. */
window.CPM_DESK_QUESTIONS = {
  updated: "2027-01-02",
  items: {
    "burundi-banyamulenge-arrests": {
      dept: "gov", focus: "health", contested: true,
      questions: [
        "UN human rights experts say about 40 Banyamulenge refugees, including 10 religious leaders, have been arrested in Burundi since September 2026 and none has been brought before a judge. What do UNHCR's and OHCHR's published reports say about the legal protection of refugees in Burundi and about access to detained refugees?",
        "The experts asked Burundi to respect the principle of non-refoulement and to give detainees access to UNHCR. What does the 1951 Refugee Convention, and the OAU's 1969 Refugee Convention, require of a host state when it suspects refugees of security links, and how have courts or regional bodies applied these rules?",
        "What has worked in Uganda's settlements or on the Thai–Myanmar border to protect refugees from arbitrary arrest while host governments address security concerns, and could it work in Burundi?"
      ]
    },
    "gallabat-displacement": {
      dept: "gov", focus: "health", contested: true,
      questions: [
        "The UN human rights office says more than 7,000 people have fled border villages in Sudan and at least 50,000 more risk displacement, and OCHA says about 9,500 people had been displaced from the locality since the recent escalation. What do IOM's displacement tracking reports say about where they went, and what aid has reached them?",
        "The UN warns that the fighting threatens more than 55,000 refugees and 150,000 displaced people already in Gedaref, and more than 8,000 displaced people are reportedly sheltering in warehouses in Gendawuha, in Ethiopia. How are refugees protected when fighting reaches the area that hosts them, and what do UNHCR's reports say about relocating them?",
        "What has worked on the Thai–Myanmar border to shelter people who flee fighting across a border and help them return safely, and could it help on the Sudan–Ethiopia border?"
      ]
    },
    "lmc-leaders-guilin": {
      dept: "gov", focus: "rivers",
      questions: [
        "The six Lancang–Mekong leaders adopted nine documents in Guilin on 28 December, including the Guilin Declaration and a leaders' statement on managing Mekong water resources. What do these documents say about the Mekong's water, data sharing and pollution, and how will they be followed up?",
        "How do the Lancang–Mekong Cooperation and the Mekong River Commission divide their work on the river, and which of them do member governments use when a pollution problem crosses a border?",
        "What has worked in the Nile Basin Initiative or the Lake Victoria Basin Commission to bring upstream and downstream countries to the same table, and could it work under the Lancang–Mekong framework?"
      ]
    },
    "nile-compensation-claim": {
      dept: "gov", focus: "rivers", contested: true,
      questions: [
        "Ethiopia says Egypt blocked foreign funding for more than 20 water projects and claims more than $22.5 billion, on the basis of a draft study not yet published. What does the public record, such as lenders' published project decisions and the Nile Basin Initiative's reports, show about how Nile projects have been financed and on what conditions?",
        "Egypt and Sudan agreed on 2 November to set up a joint committee to assess the GERD's effects and seek compensation, and Ethiopia has now made its own claim. What mechanisms do Nile Basin agreements and international water law offer for assessing harm and settling claims between states that share a river?",
        "What has worked on the Mekong, for example the Mekong River Commission's procedure for notifying and consulting on new mainstream dams, that could help Nile Basin states handle disputes over new dams and their financing, and what are its limits?"
      ]
    },
    "jonglei-cattle-raid": {
      dept: "gov", focus: "peace", contested: false,
      questions: [
        "Local officials say 115 people were killed after raiders stole about 175 cattle in Bor County and ambushed those who pursued them. What do UNMISS, OCHA and South Sudan's authorities report about cattle raids in Jonglei this year, and what has been done to stop them?",
        "How do cattle raids affect displacement, livelihoods and access to food in Jonglei, where famine is projected in three counties until March 2027?",
        "What has worked in one region, in the Great Lakes, the Nile Basin or Southeast Asia, to reduce deadly violence between communities over livestock or land, and could it work in Jonglei?"
      ]
    },
    "abyei-vote": {
      dept: "gov", focus: "peace", contested: true,
      questions: [
        "What do the 2005 peace agreement and later agreements between Sudan and South Sudan say about Abyei's final status and who may take part in a vote there?",
        "South Sudan says its electoral arrangements do not determine Abyei's final status, and Sudan says unilateral measures could complicate the dispute. What have the AU, the UN and IGAD said about voting in Abyei?",
        "What has worked to run public services or local administration in a disputed border area while its status is open, in Southeast Asia or elsewhere in our regions, and could it work in Abyei?"
      ]
    },
    "malaria-report-2026": {
      dept: "health", focus: "health", contested: false,
      questions: [
        "WHO says partial resistance to artemisinin is confirmed or suspected in 10 African countries, up from eight. Which countries are they, and how do Rwanda, Uganda and their neighbours test for resistance and share results across borders?",
        "WHO says malaria funding reached $3.55 billion in 2025, 38 per cent of what is needed. How has funding changed in the countries of the Great Lakes and the Nile Basin, and which services have been affected?",
        "What has worked in the Greater Mekong to contain artemisinin-resistant malaria among mobile and border populations, and could it work in the Great Lakes?"
      ]
    },
    "sudan-sanctions-ethiopia-border": {
      dept: "gov", focus: "peace", contested: true,
      questions: [
        "The Security Council extended the Sudan sanctions regime for two months on 11 December, without the proposed limits on drone supplies. What does the regime cover, how has it been renewed since 2005, and what have the Panel of Experts' published reports said about enforcement?",
        "Sudan's army says drones from Ethiopia hit Gedaref on 22 and 23 December and that the RSF attacked from Ethiopia on 25 December, when the Gallabat crossing was closed; Ethiopia's prime minister had pledged on 24 December that no attack would come from Ethiopian territory, and Ethiopia denies supporting the RSF. What do UN and humanitarian reports say about civilians, displacement and cross-border movement at Gallabat and elsewhere on this border?",
        "What has worked to monitor arms embargoes or to ease tensions between neighbouring governments in the Great Lakes, for example through the ICGLR, or in Southeast Asia through ASEAN, and could it work between Sudan and Ethiopia?"
      ]
    },
    "ebola": {
      dept: "health", focus: "health",
      questions: [
        "WHO's Director-General asked the Security Council for truces of at least six months so that health and humanitarian workers can reach every affected area. How have health or humanitarian truces been agreed and kept in past outbreaks or conflicts, and who monitored them?",
        "WHO counted 138 attacks on health care from 15 May to 16 December, and says transmission continues in the four provinces where violence continues. What protects health workers, supply convoys and treatment centres in areas of fighting?",
        "Nigeria declared its outbreak over and Kenya discharged its last patient after imported cases. Which parts of their response, from screening at points of entry to following contacts, could other Great Lakes countries copy, and what has worked at Thailand's border posts?"
      ]
    },
    "drc-south-kivu": {
      dept: "gov", focus: "peace", contested: true,
      questions: [
        "The government and the FRN alliance agreed in Doha on 31 December to a month-long humanitarian pause on all active fronts in eastern DR Congo, except Ituri, to facilitate humanitarian access and the free movement of people and goods. How is a pause of this kind monitored, who verifies violations, and what do OCHA's and the ICRC's reports say about aid reaching North and South Kivu while it lasts?",
        "At least 6,000 Congolese refugees had crossed into Burundi through the Gatumba border post by 2 December, local officials told AP, and refugees said they had not yet received assistance. How are people crossing there received, and what screening and assistance do they find on each side of the border?",
        "What can the AU, the EAC and other mediators do when fighting resumes after a peace deal has been signed, and what has helped ceasefires hold elsewhere, in the Great Lakes or Southeast Asia?"
      ]
    },
    "thai-cambodia-mines": {
      dept: "gov", focus: "peace", contested: true,
      questions: [
        "The Thailand Mine Action Centre says it recovered 3,162 explosive items along the Thai–Cambodian border in 2026, most of them anti-personnel landmines. What do TMAC's reports and the Landmine Monitor say about where the mines are, how much land remains to be cleared, and how residents of the six border provinces are affected?",
        "The Nation says both sides agreed to a joint task force to speed up mine clearance after the ceasefire of 27 December 2025. What have the two governments published about this task force, and how does it fit with the mine-ban treaty's obligations on both countries?",
        "What has worked in one region, in Southeast Asia or in the Great Lakes and the Nile Basin, to clear mines along a border after fighting and help displaced people return safely, and could it work in the other?"
      ]
    },
    "border-rivers": {
      dept: "gov", focus: "rivers",
      questions: [
        "Thailand ordered checks on all agricultural imports, with particular attention to goods from Myanmar, and is testing 350 samples of soil, water and produce from 65 subdistricts in Chiang Rai. How do food-safety checks at the border work, and how will results reach farmers and consumers?",
        "China agreed to follow up on three Thai proposals about 50 mines in Myanmar: checking investors, owners and buyers, applying Chinese regulations, and tracing minerals. What do existing Chinese, Thai and Myanmar rules say about tracing minerals across these borders, and who would check the results?",
        "What has worked elsewhere when pollution from mining crosses a border into a shared river, for example on the Mekong or on rivers shared in the Great Lakes, and could it work here?"
      ]
    },
    "south-sudan-hunger": {
      dept: "gov", focus: "health", contested: false,
      questions: [
        "FAO, UNICEF and WFP say famine is projected in Nyirol, Uror and Akobo West until the end of March 2027, and Akobo East is at risk of famine. What does the IPC analysis say drives hunger in these counties, and what has kept aid from reaching them?",
        "This year's UN appeal for South Sudan was 41 per cent funded, and UNICEF says funding shortfalls have forced some nutrition sites to close or merge. How is treatment for severe acute malnutrition funded and delivered in South Sudan, and what happens to children when sites close?",
        "What has worked in one region, in the Great Lakes, the Nile Basin or Southeast Asia, to act on early warnings of hunger before a lean season, and could it work in South Sudan?"
      ]
    },
    "kakuma-aid-cuts": {
      dept: "health", focus: "health", contested: false,
      questions: [
        "AFP reports that five doctors at Ammusait Hospital in Kakuma handle up to 800 consultations a day after staff cuts. What do UNHCR, the IRC and Kenya's health authorities report about health staffing and services in Kakuma since aid was cut?",
        "Admissions to the hospital's stabilisation ward reached 146 in November, a record since January 2025. What do nutrition surveys and UN reports say about malnutrition among children in Kakuma, and how is treatment organised?",
        "What has worked in one region, in Thailand's border camps or in Uganda's settlements, to keep health care running in a long-term refugee camp as aid falls, and could it work in Kakuma?"
      ]
    },
    "thai-island-migrants": {
      dept: "gov", focus: "peace", contested: false,
      questions: [
        "Thai authorities say they rescued 240 migrants from Bangladesh and Myanmar from islands off Krabi, where people were allegedly held for ransom, and are processing them at a police NRM centre. What have Thai authorities, IOM and UNHCR said about how the people found will be screened, and who may be treated as victims of trafficking?",
        "Two Bangladeshi men said they were lured by promises of jobs in Malaysia. What do IOM and UNODC reports say about the routes and brokers used by Rohingya refugees and Bangladeshi migrants to reach Malaysia, and how Thailand and Malaysia work together against smuggling?",
        "What has worked in one region, in Southeast Asia or in East Africa, to identify and protect victims of trafficking found at sea or at borders, and could it work in the other?"
      ]
    }
  }
};
