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
  updated: "2026-12-03",
  items: {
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
    "hunger-hotspots": {
      dept: "gov", focus: "health",
      questions: [
        "The Hunger Hotspots report warns that drier and hotter conditions threaten crops in north-eastern Uganda as El Niño builds. What early warning and anticipatory action systems does Uganda have for the region, and how did they work in past El Niño years?",
        "Which households in South Sudan does the report say face the greatest risk, and what assistance reaches them now?",
        "What anticipatory action against drought has worked in Southeast Asia or elsewhere in Africa, and could it work in north-eastern Uganda or South Sudan?"
      ]
    },
    "sudan-ethiopia-talks": {
      dept: "gov", focus: "peace", contested: true,
      questions: [
        "Sudan's government set conditions for any host of talks: neutrality, respect for Sudan's sovereignty, and a venue, agenda and facilitator agreed by Sudanese. Which platforms for talks on Sudan's war exist, and who has taken part in each?",
        "Khartoum urged the African Union to exclude Ethiopia from any arrangements to host or facilitate talks. What role does the AU have in choosing hosts and facilitators for such talks, and how has it made those choices before?",
        "What has helped mediation go forward when a neighbouring government was accused of backing one side, in the Great Lakes or in ASEAN's approach to Myanmar, and could any of it apply to Sudan?"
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
    "thai-cambodia-talks": {
      dept: "gov", focus: "peace", contested: true,
      questions: [
        "The two countries agreed to island visits by the conciliation commission and set up a joint technical working group. What can the commission do under the UN Convention on the Law of the Sea, and what happens to its non-binding recommendations?",
        "How has the long closure of Thai–Cambodian land crossings affected cross-border trade and people living near the border?",
        "How have other neighbours settled land or sea boundaries, through direct talks or third parties, in Africa or Southeast Asia, and what made those settlements hold?"
      ]
    },
    "myawaddy-raids": {
      dept: "gov", focus: "peace", contested: true,
      questions: [
        "Thailand detained 41 Thais who crossed the Moei outside official checkpoints after raids in Myawaddy. What procedures do Thailand and Myanmar use to screen people leaving scam sites, and how do they tell victims of trafficking from suspects?",
        "Thailand says it has assisted and repatriated more than 10,000 people of nearly 50 nationalities after scam-centre operations. How are repatriations arranged with the countries of origin, including those in Africa, and who pays for them?",
        "What has worked in one region to stop recruitment into scam compounds, for example in East Africa or the Mekong, and could it work in the other?"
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
    "thai-border-trade": {
      dept: "gov", focus: "trade",
      questions: [
        "Thailand's direct border trade with its four land neighbours fell 0.8 per cent in January to October 2026 while transit trade with third countries reached 1.239 trillion baht. Which goods and crossings account for the growth in transit trade, and what does it mean for border towns?",
        "The Department of Foreign Trade credits digitised export documents, streamlined customs procedures and upgraded road and rail links to Laos and China. Which of these measures have been put in place at which crossings, and how have they been measured?",
        "What has worked to speed up trade at Thailand's land borders that could work at East African border posts such as Busia and Malaba, and what has worked there that Thailand could use?"
      ]
    },
    "sudan-drones": {
      dept: "gov", focus: "peace", contested: true,
      questions: [
        "The UN Human Rights Office verified at least 2,230 civilian deaths in Sudan from January to October, more than 1,630 of them in drone strikes, and says the real toll is likely higher. How does it verify deaths, and what does it say limits its counts?",
        "Drones damaged a UN building in Khartoum on 22 November while UN staff were inside, and OCHA says Sudan's humanitarian appeal is only 51 per cent funded. What protection do humanitarian staff and premises have under international humanitarian law, and what has the UN asked of the parties?",
        "What has helped protect markets, clinics and other civilian sites during conflicts elsewhere, for example in eastern DR Congo or along the Thai–Myanmar border, and could any of it apply in Sudan?"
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
        "Some families fleeing fighting in the Ruzizi plain tried to reach Burundi through the Kavinvira border post. How are people crossing there received, and what screening and assistance do they find on each side of the border?",
        "What can the AU, the EAC and other mediators do when fighting resumes after a peace deal has been signed, and what has helped ceasefires hold elsewhere, in the Great Lakes or Southeast Asia?"
      ]
    },
    "mekong-cyanide": {
      dept: "gov", focus: "rivers",
      questions: [
        "Lao authorities linked cyanide in the Huai Hin Lai stream to illegal gold ore processing, and Thailand is sampling the Mekong downstream. How do Laos and Thailand test and share water-quality data on tributaries that flow into the Mekong, and what role does the Mekong River Commission play?",
        "Thailand says it will make the issue a main agenda item at the Mekong–Lancang Cooperation leaders' meeting next month. What could governments agree there on mining chemicals and pollution in shared rivers?",
        "What has worked to keep chemicals from small-scale gold mining out of shared rivers, in the Great Lakes or in Southeast Asia, and could it work on the Mekong?"
      ]
    },
    "border-rivers": {
      dept: "gov", focus: "rivers",
      questions: [
        "Thailand and Myanmar agreed in principle on joint sampling at four points on the Kok and two on the Sai in each country, with data exchanged at least twice a year. What would make that plan work, and who would see the results?",
        "Myanmar declined Thailand's request to suspend the mines for six months, but agreed to seek approval for six joint monitoring stations upstream of the border. How would those stations be run, who would see their results, and what would each government need to act on them?",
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
