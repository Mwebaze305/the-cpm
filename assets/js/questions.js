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
  updated: "2026-12-17",
  items: {
    "east-africa-rains": {
      dept: "gov", focus: "health", contested: false,
      questions: [
        "FEWS NET says October–December rains were below average in Kenya, Uganda, Rwanda, Burundi and South Sudan, with Rwanda and Burundi 10 to 25 per cent below average in most areas. Which districts are worst affected, and what do national and FEWS NET reports say about harvests and food prices there?",
        "How do Uganda's refugee settlements and their host communities depend on the short rains for food, and how have WFP and the government responded to poor seasons in the past?",
        "What has worked in Southeast Asia, for example in the Mekong countries, to protect smallholder farmers' food and income when a rainy season fails, and could it work in the Great Lakes?"
      ]
    },
    "thai-cambodia-checkpoints": {
      dept: "gov", focus: "trade", contested: true,
      questions: [
        "Thailand's prime minister says border checkpoints with Cambodia will stay closed until boundary demarcation and maritime talks progress. Which checkpoints are closed, since when, and what do Thai and Cambodian official sources say about the effect on cross-border trade?",
        "What do the 2000 memorandum of understanding on land boundary demarcation and the joint bodies set up under it provide for, and how far has demarcation gone, according to both governments?",
        "What has worked to keep trade and movement going for border communities while two neighbouring governments settle a boundary dispute, in the EAC or along Nile Basin borders, and could it work on the Thai–Cambodian border?"
      ]
    },
    "myanmar-appeal-2027": {
      dept: "gov", focus: "health", contested: true,
      questions: [
        "The UN and partners appealed for $2 billion to help 11.1 million people in Myanmar in 2027, and say the 2026 response was 52 per cent funded by 30 November. Which services in the plan have been cut or delayed when funding fell short, according to UN reports?",
        "More than 4 million people are internally displaced in Myanmar. How do UN agencies and local organisations reach displaced people near the Thai border, and what role does Thailand play in that?",
        "What has worked to keep basic services going for displaced people when appeals are badly underfunded, in the Great Lakes or the Nile Basin, and could it work for Myanmar?"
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
    "eac-trade": {
      dept: "gov", focus: "trade", contested: false,
      questions: [
        "EAC heads of state directed that 27 reported non-tariff barriers be eliminated by 30 June 2026. Which barriers were on the list, and which have been removed, according to EAC and EABC reports?",
        "How does the EAC's Simplified Trade Regime work for small traders at border posts such as Kobero–Kabanga, which goods does it cover, and what has changed since the list of eligible products was published?",
        "What has worked in ASEAN to help small traders move goods across borders, for example simplified clearance or digital trade systems, and could it raise trade within the EAC, now about 12 per cent of the total?"
      ]
    },
    "un-water-conference": {
      dept: "gov", focus: "rivers", contested: true,
      questions: [
        "Eighty heads of state and government endorsed the voluntary Abu Dhabi Declaration on Water for Shared Prosperity, one of whose four objectives is international water cooperation. What does the text say about rivers shared between countries, and which Nile Basin and Mekong states are on the published list of endorsements?",
        "Egypt told the conference that Ethiopia's unilateral operation of its Nile dam exposes Egypt and Sudan to drought and flood risks, and called for a legally binding agreement. What have Egypt, Ethiopia and Sudan each said in official statements about sharing data on the dam's operation, and what has the Nile Basin Initiative done on it?",
        "What has worked on the Mekong, for example the Mekong River Commission's procedures for notifying and sharing data on projects, that could help Nile Basin states manage a shared river, and what could the Mekong learn from the Nile Basin?"
      ]
    },
    "sudan-sanctions-ethiopia-border": {
      dept: "gov", focus: "peace", contested: true,
      questions: [
        "The Security Council extended the Sudan sanctions regime for two months on 11 December, without the proposed limits on drone supplies. What does the regime cover, how has it been renewed since 2005, and what have the Panel of Experts' published reports said about enforcement?",
        "Sudan says RSF fighters are gathering in Ethiopia's Amhara and Benishangul-Gumuz regions, next to Gedaref and Blue Nile states. What do UN and humanitarian reports say about civilians and displacement on both sides of this border?",
        "What has worked to monitor arms embargoes or to ease tensions between neighbouring governments in the Great Lakes, for example through the ICGLR, or in Southeast Asia through ASEAN, and could it work between Sudan and Ethiopia?"
      ]
    },
    "irc-watchlist-2027": {
      dept: "gov", focus: "health", contested: false,
      questions: [
        "The IRC says its 20 watchlist countries hold 189 million people in humanitarian need and that government aid fell 23 per cent in 2025. How has humanitarian funding changed for Sudan, South Sudan, Ethiopia, DR Congo and Myanmar, according to OCHA's financial tracking?",
        "The IRC says aid cuts have reduced response capacity in DR Congo by over 30 per cent during its largest Ebola outbreak. Which services have been cut or merged, and how do health agencies report the effect on the response?",
        "What has worked to keep services running for refugees and displaced people when aid falls, in Southeast Asia or in the Great Lakes, and could it work in the other region?"
      ]
    },
    "south-sudan-uk-sanctions": {
      dept: "gov", focus: "peace", contested: true,
      questions: [
        "The UK sanctioned four people in South Sudan under its South Sudan sanctions regulations. How do UK, UN and other sanctions regimes on South Sudan work, who designates people, and how are they reviewed?",
        "The UK says its support to South Sudan is over £78 million this financial year. Where does humanitarian funding for South Sudan come from, and how has it changed in recent years, according to OCHA?",
        "What has worked to support peace agreements in one region, in the Great Lakes, the Nile Basin or Southeast Asia, through regional bodies such as IGAD or ASEAN, and could it work in another?"
      ]
    },
    "kordofan-displacement": {
      dept: "gov", focus: "peace", contested: true,
      questions: [
        "IOM says more than 383,000 people have fled Kordofan in a year, nearly nine in ten of them from West Kordofan. Where have they gone, and what shelter and services do the places receiving them report?",
        "FAO and WFP say up to 13 areas in North Darfur and South Kordofan could face famine conditions by January 2027. What early warning and anticipatory action is planned for those areas, and how is it funded?",
        "What has helped families displaced again and again keep access to food and services, in the Great Lakes or on the Thai–Myanmar border, and could any of it work in Kordofan?"
      ]
    },
    "ethiopia-tigray-border": {
      dept: "gov", focus: "peace", contested: true,
      questions: [
        "What did the November 2022 Pretoria agreement provide for, and which of its mechanisms for monitoring and dialogue are still in place?",
        "Which regional and international bodies have spoken on the renewed fighting in northern Ethiopia and along the Ethiopia–Eritrea border, and what have they proposed?",
        "What has helped keep tensions between neighbouring governments from turning into open war, in the Great Lakes or in Southeast Asia, and could any of it apply to Ethiopia and Eritrea?"
      ]
    },
    "ebola": {
      dept: "health", focus: "health",
      questions: [
        "WHO's Director-General asked the Security Council for truces of at least six months so that health and humanitarian workers can reach every affected area. How have health or humanitarian truces been agreed and kept in past outbreaks or conflicts, and who monitored them?",
        "WHO has verified 119 attacks on health care since May, and says transmission continues in the four provinces where violence continues. What protects health workers, supply convoys and treatment centres in areas of fighting?",
        "Nigeria declared its outbreak over and Kenya discharged its last patient after imported cases. Which parts of their response, from screening at points of entry to following contacts, could other Great Lakes countries copy, and what has worked at Thailand's border posts?"
      ]
    },
    "drc-south-kivu": {
      dept: "gov", focus: "peace", contested: true,
      questions: [
        "OCHA says more than 323,000 people fled in Kalehe and Kabare territories and no aid had reached them by 11 November. What blocks humanitarian access on the roads around Bunyakiri and Hombo, and who negotiates it?",
        "At least 6,000 Congolese refugees had crossed into Burundi through the Gatumba border post by 2 December, local officials told AP, and refugees said they had not yet received assistance. How are people crossing there received, and what screening and assistance do they find on each side of the border?",
        "What can the AU, the EAC and other mediators do when fighting resumes after a peace deal has been signed, and what has helped ceasefires hold elsewhere, in the Great Lakes or Southeast Asia?"
      ]
    },
    "border-rivers": {
      dept: "gov", focus: "rivers",
      questions: [
        "Thailand ordered checks on all agricultural imports, with particular attention to goods from Myanmar, and is testing 350 samples of soil, water and produce from 65 subdistricts in Chiang Rai. How do food-safety checks at the border work, and how will results reach farmers and consumers?",
        "Thailand plans to use military channels, including the Third Army Region and the two countries' border committees, to reach authorities and armed groups in Myanmar about mines that a working group links to turbid water in the rivers. How do the Regional Border Committee and the Mae Sai–Tachileik Township Border Committee work, and what have they agreed on river pollution before?",
        "What has worked elsewhere when pollution from mining crosses a border into a shared river, for example on the Mekong or on rivers shared in the Great Lakes, and could it work here?"
      ]
    },
    "south-sudan-hunger": {
      dept: "gov", focus: "health", contested: false,
      questions: [
        "IPC projections say 8.7 million people in South Sudan will face crisis-level hunger or worse in the April–July 2027 lean season. Which counties are classified in Emergency or at risk of famine, and what drives hunger in each, according to the IPC and the agencies?",
        "UNICEF says funding shortfalls have forced some nutrition sites to close or merge. How is treatment for severe acute malnutrition funded and delivered in South Sudan, and what happens to children when sites close?",
        "What has worked in one region, in the Great Lakes, the Nile Basin or Southeast Asia, to act on early warnings of hunger before a lean season, and could it work in South Sudan?"
      ]
    },
    "myanmar-thai-imports": {
      dept: "gov", focus: "trade", contested: true,
      questions: [
        "Myanmar's authorities are inspecting warehouses, trucks and markets for Thai goods until 20 December. What rules govern imports from Thailand through the Myawaddy and Tachileik crossings, and what licences do traders need?",
        "Thai government data put border trade with Myanmar at 141.31 billion baht in the first nine months of the year. How is that trade divided between crossings and goods, and who along the Mae Sot–Myawaddy route depends on it?",
        "What has worked to keep small cross-border traders in business when border rules tighten, at East African posts such as Busia and Malaba or in Southeast Asia, and could it work in the other region?"
      ]
    }
  }
};
