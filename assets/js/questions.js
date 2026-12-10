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
  updated: "2026-12-11",
  items: {
    "myanmar-appeal-2027": {
      dept: "gov", focus: "health", contested: true,
      questions: [
        "The UN and partners appealed for $2 billion to help 11.1 million people in Myanmar in 2027, and say the 2026 response was 52 per cent funded by 30 November. Which services in the plan have been cut or delayed when funding fell short, according to UN reports?",
        "More than 4 million people are internally displaced in Myanmar. How do UN agencies and local organisations reach displaced people near the Thai border, and what role does Thailand play in that?",
        "What has worked to keep basic services going for displaced people when appeals are badly underfunded, in the Great Lakes or the Nile Basin, and could it work for Myanmar?"
      ]
    },
    "nakivale-aid-cuts": {
      dept: "gov", focus: "health", contested: false,
      questions: [
        "Refugees with disabilities in Nakivale say support fell from food rations to cash and then to \"almost negligible levels\". How has assistance in Uganda's refugee settlements changed as funding fell, according to UNHCR and WFP reports?",
        "Nakivale hosts more than 260,000 refugees, about 13,600 of them reported to live with disabilities. How do Uganda's refugee response plans provide for refugees with disabilities, and who pays for it?",
        "What has worked to protect the most vulnerable refugees when aid is cut, in the camps on the Thai–Myanmar border or elsewhere in Southeast Asia, and could it work in Uganda?"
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
    "mae-sot-detained-thais": {
      dept: "gov", focus: "peace", contested: true,
      questions: [
        "Mae Sot opened a help centre for relatives of 827 Thais held in Myanmar. What consular help can a government give citizens detained abroad, and how do the agreements between Thailand and Myanmar provide for their return?",
        "Thai leaders distinguish people involved in scams from those who were not. What standards exist for telling suspects from trafficking victims after raids on scam compounds, and who applies them?",
        "What has worked to bring home citizens detained or trafficked abroad, in Southeast Asia or in East African countries such as Uganda, and could it work in the other region?"
      ]
    },
    "nansen-awards": {
      dept: "health", focus: "health", contested: false,
      questions: [
        "UNHCR says Paulinho Muzaliwa's organisation, UNIDOS, helps refugees and host communities in Nakivale become more self-reliant through regenerative agriculture and livelihood projects as humanitarian assistance declines. How do Uganda's settlements give refugees land and the right to work, and what support do such refugee-led projects receive?",
        "UNHCR says the Mae Tao Clinic on the Thailand–Myanmar border has 134 beds and trains health workers who reach displaced communities on both sides of the border. How are health services for displaced people and migrants at this border organised and paid for?",
        "What has worked in refugee-led self-reliance in Uganda, or in cross-border health care on the Thailand–Myanmar border, that could work in the other region?"
      ]
    },
    "scam-nationalities": {
      dept: "gov", focus: "peace", contested: false,
      questions: [
        "Interpol has identified scam-centre workers from 90 countries, five times as many nationalities as in 2023. How do countries of origin and Southeast Asian governments share information on trafficking victims, and what role do Interpol, UNODC and IOM play?",
        "Interpol says AI helps traffickers write convincing job adverts offering about $1,000 to $1,500 a month. What warnings and checks on overseas job offers do East African governments and recruitment regulators provide?",
        "What has worked to warn jobseekers and stop recruitment into scam centres, in Southeast Asia or in East Africa, and could it work in the other region?"
      ]
    },
    "malaysia-myanmar-returns": {
      dept: "gov", focus: "health", contested: true,
      questions: [
        "Malaysia says its second round of returns, begun on 7 December, includes only people who completed sentences for immigration offences and chose to return; Human Rights Watch says some people returned in September were not given an option to decline. What screening does Malaysia carry out before a return, and what can UNHCR do without access to immigration detention centres?",
        "How do ASEAN's commitments and the International Court of Justice's 19 November ruling bear on returns of Myanmar nationals from ASEAN member states?",
        "What has worked in the Great Lakes, where Uganda and Tanzania have hosted refugees for years, to check that returns are voluntary, and could it work for Myanmar nationals in Southeast Asia?"
      ]
    },
    "sudan-quad": {
      dept: "gov", focus: "peace", contested: true,
      questions: [
        "The UAE left the Quad, saying its call for an immediate ceasefire and a civilian-led transition did not win full consensus. Which groups and forums now work on ending Sudan's war, who takes part in each, and how do they coordinate?",
        "The UAE says its engagement in Sudan will now be solely humanitarian. How is humanitarian aid to Sudan coordinated, and how do mediation efforts and aid access relate to each other?",
        "What has helped mediation go forward when several outside groups were working on the same conflict, in the Great Lakes or in ASEAN's approach to Myanmar, and could any of it apply to Sudan?"
      ]
    },
    "mekong-arsenic": {
      dept: "gov", focus: "rivers", contested: false,
      questions: [
        "Laos found arsenic slightly above the applicable standard at four sites in Vientiane but did not publish the measurements. How do Laos, Thailand and the Mekong River Commission share water-quality data, and what do they publish for the public?",
        "Officials warned that arsenic in irrigation water can build up in rice and vegetables, and Thailand plans to publish crop test results on 15 December. What testing of crops and drinking water do authorities on each side of the Mekong carry out?",
        "What has worked to control pollution from mining upstream on a shared river, in the Nile Basin, the Great Lakes or Southeast Asia, and could it work on the Mekong?"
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
    "south-sudan-aid-access": {
      dept: "gov", focus: "peace", contested: false,
      questions: [
        "The presidential order tells authorities at all levels to remove arbitrary checkpoints and stop charging fees that obstruct aid. Who is responsible for carrying it out, and how will compliance be monitored and reported?",
        "The UN says 42 humanitarian workers and contractors have been killed and 42 abducted in South Sudan so far this year. What measures to protect aid workers have the UN and the government set out?",
        "What has worked elsewhere, in the Great Lakes or in Southeast Asia, to keep aid routes open and free of informal fees, and could any of it work in South Sudan?"
      ]
    },
    "eac-council": {
      dept: "gov", focus: "trade",
      questions: [
        "The EAC Council adopted an amendment bill on eliminating non-tariff barriers. What does the current law provide, and which barriers do traders at border posts such as Busia and Malaba report most often?",
        "What do the new EAC regulations on portable social security benefits mean for a worker who moves from one member state to another, and how will member states apply them?",
        "What has worked in ASEAN to cut non-tariff barriers or to let workers carry social security across borders, and could it work in the EAC?"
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
        "Thailand wants its officials to join water tests at six agreed sites inside Myanmar before the end of December, after Myanmar declined to suspend the mines for six months. How would joint testing be run, who would see the results, and what would each government need to act on them?",
        "What has worked elsewhere when pollution from mining crosses a border into a shared river, for example on the Mekong or on rivers shared in the Great Lakes, and could it work here?"
      ]
    },
    "nile-water-use": {
      dept: "gov", focus: "rivers", contested: true,
      questions: [
        "Ethiopia's water minister cites the 2015 Declaration of Principles, and Egypt and Sudan's joint statement speaks of their indivisible water security. What does each text say, and where do the three governments' positions overlap?",
        "The minister proposed joint investments in Blue Nile infrastructure. What joint projects already exist among Nile Basin countries, and how are they run?",
        "What has helped countries sharing a river, for example the members of the Mekong River Commission, share data and consult on new dams, and could any of it work on the Nile?"
      ]
    }
  }
};
