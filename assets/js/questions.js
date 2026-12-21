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
  updated: "2026-12-22",
  items: {
    "kivu-humanitarian-pause": {
      dept: "gov", focus: "peace", contested: true,
      questions: [
        "A one-month humanitarian pause in eastern DR Congo is meant to let aid reach about 500,000 people. What have the Congolese government, the FRN, Rwanda and the International Contact Group each said about it in their own published statements, and where do they differ?",
        "The FRN accuses the government of blocking aid to Minembwe, in the South Kivu highlands. What do OCHA, the ICRC and other humanitarian organisations report about who and what has kept aid from reaching the area?",
        "What has made a short humanitarian pause hold, and allowed it to be renewed, in Southeast Asia or the Nile Basin, and could it work in eastern DR Congo?"
      ]
    },
    "monusco-renewal": {
      dept: "gov", focus: "peace", contested: true,
      questions: [
        "The Security Council extended MONUSCO's mandate to 20 December 2027, with ceasefire monitoring and verification among its priorities. What does the adopted text ask the mission to do, and how does it differ from resolution 2808 of December 2025?",
        "MONUSCO left South Kivu in June 2024 and now works in North Kivu and Ituri. What do UN reports say about how civilians have been protected in South Kivu since then?",
        "What has worked to monitor a ceasefire in one region, in Southeast Asia through ASEAN or in the Great Lakes through the ICGLR, and could it work in the other?"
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
    "mara-sio-basins": {
      dept: "gov", focus: "rivers", contested: false,
      questions: [
        "CREATES covers the Mara and Sio-Malaba-Malakisi basins from 2026 to 2030. What agreements and joint bodies already govern these two basins, and what do their published documents say has been done so far?",
        "The Lake Victoria Basin Commission coordinates the programme, with support from the Nile Basin Initiative. How do the two bodies share the work, and how do communities along the rivers take part in decisions?",
        "What has worked in the Mekong countries, for example through the Mekong River Commission, to share flood and drought information across borders, and could it work in the Mara or Sio-Malaba-Malakisi basins?"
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
        "Sudan says RSF fighters are gathering in Ethiopia's Amhara and Benishangul-Gumuz regions, next to Gedaref and Blue Nile states; Ethiopia denies supporting the RSF. What do UN and humanitarian reports say about civilians and displacement on both sides of this border?",
        "What has worked to monitor arms embargoes or to ease tensions between neighbouring governments in the Great Lakes, for example through the ICGLR, or in Southeast Asia through ASEAN, and could it work between Sudan and Ethiopia?"
      ]
    },
    "kordofan-displacement": {
      dept: "gov", focus: "peace", contested: true,
      questions: [
        "UNHCR's latest weekly report counts 11.4 million people displaced by Sudan's war, with 1.5 million new arrivals in Egypt, 94,309 in Uganda and 77,219 in Ethiopia, and is reported to be lower than earlier estimates. How is this figure built, and what explains the difference from earlier ones?",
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
        "WHO counted 138 attacks on health care from 15 May to 16 December, and says transmission continues in the four provinces where violence continues. What protects health workers, supply convoys and treatment centres in areas of fighting?",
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
        "Thai police found more than 120 migrants from Myanmar and Bangladesh on Koh Kam and an abandoned camp on Koh Tao Than where people were allegedly held for ransom. What have Thai authorities, IOM and UNHCR said about how the people found will be screened, and who may be treated as victims of trafficking?",
        "Two Bangladeshi men said they were lured by promises of jobs in Malaysia. What do IOM and UNODC reports say about the routes and brokers used by Rohingya refugees and Bangladeshi migrants to reach Malaysia, and how Thailand and Malaysia work together against smuggling?",
        "What has worked in one region, in Southeast Asia or in East Africa, to identify and protect victims of trafficking found at sea or at borders, and could it work in the other?"
      ]
    }
  }
};
