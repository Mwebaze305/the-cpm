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
  updated: "2026-12-09",
  items: {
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
    "mae-sot-fire": {
      dept: "gov", focus: "peace", contested: true,
      questions: [
        "A 14-year-old Thai boy was wounded at a school in Mae Sot during fighting on the Myanmar side of the border, and the Thai army sent a written protest through the local border committee. How do Thailand and Myanmar's local border committees work, and what can they do when fighting reaches the Thai side?",
        "Ban Mae Kon Ken School cancelled classes after the incident and had suspended classes in June for the same reason. What do Thai authorities do to protect schools and residents along the Mae Sot border during fighting across it?",
        "What has worked to protect border communities when fighting in a neighbouring country spills over, in the Great Lakes or the Nile Basin, and could it work on the Thai–Myanmar border?"
      ]
    },
    "sudan-nyala-aid": {
      dept: "gov", focus: "peace", contested: true,
      questions: [
        "A drone hit a humanitarian guesthouse in Nyala with UN and NGO staff inside. Which rules of international humanitarian law protect aid workers and their premises, and how are attacks on them recorded and reported?",
        "WHO has verified 33 attacks on health care in Sudan this year and says drone-caused power cuts and fuel shortages affect surgery, dialysis and intensive care. Which services for displaced people are most affected, and how do hospitals keep running?",
        "What has helped keep aid and health services reaching displaced people during conflicts in the Great Lakes or Southeast Asia, and could it work in Sudan?"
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
    "sudan-blue-nile": {
      dept: "gov", focus: "peace", contested: true,
      questions: [
        "IOM says more than 250,000 people have been displaced from seven localities in Blue Nile since January, and the UN says more than 100,000 have fled into Al-Damazin in recent months. Where are they now staying, and who is assisting them?",
        "Strikes on 24 November also hit power facilities and a dam in Roseires, according to Emergency Lawyers. What do UN agencies report about the effect of attacks on electricity, water and health services in Blue Nile?",
        "What has helped keep humanitarian corridors open and civilians protected in border regions at war, in the Great Lakes or on the Thai–Myanmar border, and could any of it apply in Blue Nile?"
      ]
    },
    "scam-disruption-week": {
      dept: "gov", focus: "peace", contested: true,
      questions: [
        "Thai police and the FBI say they cut internet and phone links to 40 scam centres in Myanmar, with more than 30 organisations from 12 countries and several companies taking part. How is such a joint operation organised, and which laws let each partner act across a border?",
        "The operation froze about 231 million baht in digital currency and identified 422 digital wallets. What happens to frozen funds, and can any of it reach victims, including people trafficked into the compounds?",
        "What has worked in one region to cut the money and communications that scam networks rely on, in Southeast Asia or East Africa, and could it work in the other?"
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
        "Africa CDC says more than 80 per cent of new cases arise outside known contact lists. What stops response teams from finding contacts in conflict-hit areas, and what has kept contact tracing going elsewhere under insecurity?",
        "WHO says seven in 10 confirmed children under five have died and two-thirds of confirmed deaths happen in the community. What would help families bring sick children to care sooner?",
        "Kenya has begun a 42-day countdown after nine cases. Which parts of its response, from screening at points of entry to following contacts, could other Great Lakes countries copy, and what has worked at Thailand's border posts?"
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
