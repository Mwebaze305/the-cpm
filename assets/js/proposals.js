/* Proposals for the team pages (/researchers and /experts): calls from
   opportunities.js that the team could answer, worked out as proposal ideas,
   with two suggested team members for each, and briefing ideas the team can
   write whether or not we apply. The editor confirms (or changes) the two
   people on the team pages; only then can those two open the proposal's shared
   draft, which is private to them and the editor (supabase/schema.sql,
   section 12). Refreshed with the daily update.

   updated: the day the list was last reviewed (YYYY-MM-DD)
   Each proposal:
   - id: the opportunity's id in opportunities.js (one proposal per call)
   - apply: "organisation" (The Credence Letters applies, often with partners),
     "paper" (team members write under The Credence Letters' name) or
     "personal" (one member applies for themselves; a second reads the drafts)
   - dept: "health" or "gov" (the department whose tab shows it)
   - focus: health | peace | rivers | trade (optional)
   - contested: true when it touches a contested political dispute (pieces
     written from it are reviewed by the editor)
   - deadline: the organiser's deadline (YYYY-MM-DD), from opportunities.js
   - due: our own date for a finished draft, about a week earlier
   - title: what we would propose, in a line
   - ask: what the call asks for; fit: who may apply and what it would take
   - ideas: [{ title, problem, solution }], two or three ways to answer the call
   - pair: [{ id, role }], two team ids from team.js, matched by field and
     department. Never a member who works for a government (currently
     Dominick, Yidnekachew and Badri) on a contested political dispute.
   - why: why these two
   - outline: headings for the shared draft (it starts with them)
   - briefs: [{ title, angle, contested }], briefing ideas anyone can take up;
     each opens a normal draft ending in "What should be done"
   - link: the organiser's page; checked: the day the details were checked
   Rules: facts only from the organiser's page; never guess a deadline. Ideas,
   outlines and briefs are suggestions the team edits. Proposals whose
   deadline has passed hide themselves. English only. */
window.CPM_DESK_PROPOSALS = {
  updated: "2026-12-26",
  items: [
    {
      id: "aseas-2027",
      apply: "paper",
      dept: "gov",
      focus: "health",
      contested: false,
      deadline: "2027-01-27",
      due: "2027-01-20",
      title: "An online paper on hosting refugees for years as aid shrinks: Thailand's border camps and Uganda's settlements",
      ask: "A proposal for an individual paper presented online, through the organisers' form, by 27 January 2027. The conference runs from 23 to 25 June 2027 with the University of Warwick's Department of Politics and International Studies; online presentations are on 16 June 2027.",
      fit: "The page sets no eligibility rule for online individual papers; the calls for in-person papers and panels have closed. Submitting is free. Presenters pay registration: £65 for online only (£50 for ASEAS members), and the non-member fee includes a year's membership.",
      ideas: [
        {
          title: "Long stays, short budgets",
          problem: "Camps on the Thai–Myanmar border and settlements in Uganda have hosted refugees for years while aid has fallen.",
          solution: "Compare how each has kept basic services going and propose one practice each could borrow."
        },
        {
          title: "Papers that open doors",
          problem: "Refugees often cannot use national programmes because the documents they hold are not accepted.",
          solution: "Compare which documents give refugees and migrant workers access to services in Thailand and in Uganda, and suggest a simple rule for accepting them."
        }
      ],
      pair: [
        { id: "ohn", role: "Writes the paper" },
        { id: "yidnekachew", role: "Reads the drafts and checks the welfare and aid figures" }
      ],
      why: "Ohn works on international relations, security and conflict resolution, including displacement; Yidnekachew works on development economics, poverty and welfare.",
      outline: [
        "Title and the question",
        "Why it matters for Southeast Asia",
        "The two cases: Thailand's border camps and Uganda's settlements",
        "Sources and data to use",
        "What should be done: the step the paper proposes"
      ],
      briefs: [
        { title: "Who pays when hosting lasts for years?", angle: "What has worked in Uganda's settlements to keep refugees fed and in school as aid falls, and could it work in the camps on the Thai–Myanmar border?", contested: false }
      ],
      link: "https://aseasuk.org/aseas-2027-cfp/",
      checked: "2026-12-14"
    },
    {
      id: "seaga-2027",
      apply: "paper",
      dept: "gov",
      focus: "rivers",
      contested: false,
      deadline: "2027-03-15",
      due: "2027-03-08",
      title: "A paper on how neighbours govern a polluted border river",
      ask: "An abstract under one of the numbered conference themes, through the organisers' online form, by 15 March 2027. Acceptance is announced on 15 April; the conference is in Ho Chi Minh City from 29 June to 2 July 2027.",
      fit: "The page sets no limit on nationality, degree or residence. Registration fees apply: the rates listed include US$250 (global), US$150 (ASEAN) and US$50 (international students), and travel is extra. Five travel awards of US$400 need a full paper and attendance in person.",
      ideas: [
        {
          title: "One river, two sets of tests",
          problem: "Thailand and Myanmar each test the Kok and Sai rivers, and their results and methods differ.",
          solution: "Propose a simple shared testing and publication rule, drawing on what river commissions already do."
        },
        {
          title: "What a river commission can do about mines",
          problem: "Pollution from mining upstream reaches people in another country.",
          solution: "Compare the tools of the Mekong River Commission and the Nile Basin Initiative for monitoring and early warning, and suggest one step each could borrow."
        }
      ],
      pair: [
        { id: "badri", role: "Writes the paper" },
        { id: "aaron", role: "Co-writes the paper" }
      ],
      why: "Badri works on public policy and governance and studies in Chiang Rai, beside these rivers; Aaron researches international relations and policy.",
      outline: [
        "Title and conference theme",
        "The question, and why it matters",
        "Documents and data to use",
        "What we expect to find",
        "What should be done: the rule or step the paper proposes"
      ],
      briefs: [
        { title: "Who tests a shared river?", angle: "What has worked in the Nile Basin or the Great Lakes to share water data between neighbours, and could it work on the Kok and Sai?" }
      ],
      link: "https://www.seaga.org/news/international-conference-2027/",
      checked: "2026-12-14"
    },
    {
      id: "nus-stanford-sea-2027",
      apply: "personal",
      dept: "gov",
      focus: "peace",
      contested: false,
      deadline: "2027-01-25",
      due: "2027-01-18",
      title: "An application for the Lee Kong Chian NUS–Stanford Fellowship on Contemporary Southeast Asia",
      ask: "An online application by Monday 25 January 2027 (Pacific Time), with a CV, a project statement of up to three pages, a proposed schedule, a sample of published work in English and three academic referees, for two to three quarters at Stanford between 1 September 2027 and 30 June 2028 (US$8,000 a month and one round-trip economy airfare).",
      fit: "The page says candidates of all nationalities and career stages are encouraged to apply, and welcomes professional backgrounds and positions in the social sciences or humanities; the research must be on contemporary Southeast Asia. It is no longer a joint-residency programme, and NUS-track applicants use a separate NUS portal. The applicant needs a published English-language writing sample and three academic referees; check the page for the full requirements before applying.",
      ideas: [
        {
          title: "Southeast Asia's ties with Africa, seen from Bangkok",
          problem: "Research on Southeast Asia rarely looks at its growing links with Africa: diplomacy, trade, universities and the movement of people.",
          solution: "A project on how Thailand and ASEAN engage African governments and institutions, built on published sources and interviews, with a paper to finish at Stanford."
        },
        {
          title: "When jobseekers cross two regions",
          problem: "East Africans have been trafficked into scam compounds in Southeast Asia, and returning them depends on governments in both regions.",
          solution: "A project on how Southeast Asian governments, embassies and IOM handle the release and return of foreign victims, and what cooperation between the two regions could do."
        }
      ],
      pair: [
        { id: "aaron", role: "Applies" },
        { id: "ohn", role: "Reads the drafts" }
      ],
      why: "Aaron's field is international relations and policy research; Ohn's is international relations, security and conflict resolution.",
      outline: [
        "Project statement: the question and why it matters for Southeast Asia",
        "Sources and method",
        "Schedule for two or three quarters at Stanford",
        "Writing sample and referees",
        "Documents to gather (check the page)"
      ],
      briefs: [
        { title: "What Africa and Southeast Asia can learn from each other's regional bodies", angle: "What has worked in ASEAN or in the African Union and the EAC to settle disputes between member governments, and what could the other region copy?", contested: false }
      ],
      link: "https://aparc.fsi.stanford.edu/education/fellowship-and-training-opportunities/nus-stanford-fellowship-southeast-asia",
      checked: "2026-12-04"
    },
    {
      id: "cega-2027",
      apply: "personal",
      dept: "gov",
      deadline: "2027-01-17",
      due: "2027-01-10",
      title: "An application for the CEGA Visiting Fellowship 2027–28 (practitioner track)",
      ask: "An online application through CEGA's Submittable form by Friday 17 January 2027, 5 p.m. GMT, for a 16-week fellowship starting in autumn 2027 or spring 2028, in person at UC Berkeley or online. CEGA holds an information webinar on 2 December 2026.",
      fit: "Applicants must be from an East or West African country, have studied at least to secondary level at an African institution, hold at least a master's degree (or a PhD under way or completed within 8 years) in economics, political science, statistics, epidemiology or public health, or another social science, be fluent in English, and plan to return to an institution in East or West Africa. The practitioner track is for people working for an NGO, think tank or government ministry in East or West Africa; the in-person option is open to nationals of listed countries, including Ethiopia. The practitioner track selects seven fellows. Check the full call (linked from the page) before applying.",
      ideas: [
        {
          title: "Measuring what a development plan delivers",
          problem: "Development plans set targets, but planners need rigorous evidence on which programmes reach poor households.",
          solution: "Build the statement around monitoring and evaluation of a national development plan, and the evaluation skills the fellowship would bring back to that work."
        },
        {
          title: "Welfare evidence for planning",
          problem: "Poverty and welfare assessments are only useful if they shape where public money goes.",
          solution: "Propose a small evaluation question from poverty and welfare work that a CEGA mentor could help design, to be carried out after the fellowship."
        }
      ],
      pair: [
        { id: "yidnekachew", role: "Applies" },
        { id: "badri", role: "Reads the drafts" }
      ],
      why: "Yidnekachew works on development economics, poverty and welfare, and monitoring and evaluation. Badri's field is public policy, governance and public administration, with a background in economics.",
      outline: [
        "Statement of purpose: the evaluation question you want to answer",
        "Your work so far: planning, poverty and welfare, monitoring and evaluation",
        "What you will learn at CEGA, and take back home",
        "Track and format: practitioner, in person or online",
        "Documents to gather (check the full call)"
      ],
      briefs: [
        { title: "Which programmes reach the poorest?", angle: "What has helped governments in East Africa or Southeast Asia test which anti-poverty programmes work before scaling them up, and what could the other region copy?" }
      ],
      link: "https://cega.berkeley.edu/article/cega-fellowship-program-2027-2028-request-for-applications/",
      checked: "2026-12-06"
    },
    {
      id: "gms-forum-2027",
      apply: "paper",
      dept: "gov",
      focus: "trade",
      deadline: "2027-01-15",
      due: "2027-01-08",
      title: "A paper on what migrant workers need from the Mekong's economic corridors",
      ask: "An abstract on one of the conference's nine subthemes, through the organisers' online form, by 15 January 2027. Acceptance is announced on 20 January, full papers are due on 30 April, and the conference is at Paragon International University in Phnom Penh on 12 and 13 May 2027.",
      fit: "The call sets no conditions on who may submit. There is no registration fee; authors pay their own travel and accommodation (meals are provided). Palgrave Macmillan may publish an edited book from the papers, subject to its review. The call sets no abstract length: about 300 words is usual.",
      ideas: [
        {
          title: "Corridors that carry workers too",
          problem: "Economic corridors are planned for goods and investment; the workers who cross them are an afterthought (subtheme 3: connectivity and economic corridors).",
          solution: "Ask what migrant workers along one corridor need (documents, health care, support when things go wrong) and propose who should provide it."
        },
        {
          title: "Paperwork that crosses borders",
          problem: "Migrant workers face slow, paper-based procedures on both sides of a border (subtheme 9: digital economy and inclusive development).",
          solution: "Look at which public services for cross-border workers could move online, and what it would take to make them work for people with little access to the internet."
        },
        {
          title: "Lessons from East Africa's border posts",
          problem: "Mekong crossings and East African crossings face similar delays, but their experiences are rarely compared (subtheme 3).",
          solution: "Compare one Mekong crossing with a one-stop border post in East Africa, such as Busia or Malaba, and propose one practical step for the Mekong."
        }
      ],
      pair: [
        { id: "albert", role: "Writes the paper" },
        { id: "badri", role: "Co-writes the paper" }
      ],
      why: "Both are completing the MA in International Development at Mae Fah Luang University in Chiang Rai. Albert researches support for Myanmar migrant workers there; Badri brings fifteen years in Nepal's civil service.",
      outline: [
        "Title",
        "The question, and why it matters for the Mekong",
        "Where and how it is studied (data and method)",
        "What we expect to find",
        "What should be done: the policy step the paper proposes"
      ],
      briefs: [
        { title: "Corridors for trucks, not for workers?", angle: "What do migrant workers on the Mekong's cross-border corridors need, and what could East Africa's one-stop border posts teach the Mekong?" }
      ],
      link: "https://www.paragoniu.edu.kh/call-for-papers-2nd-international-conference/",
      checked: "2026-12-14"
    },
    {
      id: "utrecht-migration-2027",
      apply: "paper",
      dept: "gov",
      contested: false,
      deadline: "2027-01-15",
      due: "2027-01-08",
      title: "A paper on how migrants and refugees are supported where they live: Myanmar workers in northern Thailand and refugees in East Africa",
      ask: "An abstract of up to 300 words for an individual paper (or a panel of up to five papers) on migration, sent by email to migration@uu.nl by 15 January 2027. Decisions are planned by 15 February 2027, and the conference is in Utrecht, the Netherlands, on 24 and 25 June 2027.",
      fit: "The call is open to researchers from around the world and sets no other conditions. Registration is free and required; registration opens on 15 January 2027.",
      ideas: [
        {
          title: "Who helps when the state does not",
          problem: "Migrant workers and refugees often rely on community groups and local organisations for help that public services do not give them.",
          solution: "Compare how community support reaches Myanmar migrant workers in northern Thailand and refugees in an East African host country, and propose how local governments could work with these groups."
        },
        {
          title: "Welfare across a border",
          problem: "People who move for work or safety can lose access to welfare and services in both the country they left and the one they live in.",
          solution: "Set out which services migrants and refugees can use in one Southeast Asian and one East African host country, and suggest one practical step to close the gap."
        }
      ],
      pair: [
        { id: "albert", role: "Writes the abstract and the paper" },
        { id: "yidnekachew", role: "Co-writes, on welfare and development" }
      ],
      why: "Albert works on migration and development, migrant workers and humanitarian support; Yidnekachew, the department's expert, works on development economics, poverty and welfare.",
      outline: [
        "Title",
        "The question, and why it matters",
        "Where and how it is studied (data and method)",
        "What we expect to find",
        "What should be done: the policy step the paper proposes"
      ],
      briefs: [
        { title: "Help that arrives from neighbours", angle: "How do community groups support migrant workers and refugees when public services fall short, and what has worked in Southeast Asia that could work in East Africa?", contested: false }
      ],
      link: "https://www.uu.nl/en/news/call-for-papers-migration-and-societal-change-conference-june-2027",
      checked: "2026-12-26"
    },
    {
      id: "african-stars-att-2027",
      apply: "personal",
      dept: "health",
      contested: false,
      deadline: "2027-02-15",
      due: "2027-02-08",
      title: "An application for the African STARS Fellowship 2027 (advanced and translational training)",
      ask: "An online form with a CV on the template provided, a letter of recommendation and a video of no more than two minutes, by 15 February 2027, 23:59 South African time. The training lasts four to six months, in person, in Stellenbosch, South Africa, or Dakar, Senegal.",
      fit: "Open to early-career scientists and professionals born in or living in Africa, aged 35 or younger, with a master's degree in a relevant field awarded by July 2027, at least three years of research, innovation or industry experience, and fluent English or French. There is no application fee; funding covers travel, accommodation and a stipend. Check the full call before applying.",
      ideas: [
        {
          title: "Tests that keep up with an outbreak",
          problem: "Outbreaks that cross borders need diagnostic tests that laboratories near the border can run.",
          solution: "Build the application around learning to design genomic diagnostic tests, and using that skill in a laboratory at home after the fellowship."
        },
        {
          title: "Reading resistance early",
          problem: "Partial resistance to artemisinin is confirmed or suspected in 10 African countries, up from eight, WHO said in its World malaria report 2026.",
          solution: "Propose to learn genomics for public health, to help laboratories in East Africa follow drug resistance."
        }
      ],
      pair: [
        { id: "pavious", role: "Applies" },
        { id: "dominick", role: "Reads the drafts" }
      ],
      why: "Pavious is a biomedical laboratory scientist completing an MSc in Biochemistry at Makerere University. Dominick works on disease surveillance and outbreak preparedness.",
      outline: [
        "Why this training: the health problem you want to work on",
        "Your laboratory and research work so far",
        "The track you choose: genomics, diagnostics or vaccine manufacturing",
        "What you will do with it at home",
        "The two-minute video: script and main message",
        "Documents to gather (CV template, recommendation letter)"
      ],
      briefs: [
        { title: "Who can read the parasite? Genomics against drug-resistant malaria", angle: "How have laboratories in the Greater Mekong followed artemisinin resistance, and what could laboratories in East Africa borrow from them?" }
      ],
      link: "https://www.starsfellows.africa/call-for-applications-african-stars-advanced-and-translational-training-att-fellowship-2027/",
      checked: "2026-12-18"
    }
  ]
};
