/* =====================================================================
   ALL TEXT + VIDEO PATHS LIVE IN THIS FILE.
   Change anything here and refresh the page, no other file needs editing.
   - Videos: put the .mp4 in /videos and set the path. Use null if there
     is no video yet: the site then shows the text instead.
   - Scale positions: 0 = left end of the scale, 100 = right end.
   ===================================================================== */

window.CONTENT = {
  site: {
    title: "From Brussels to Beijing",
    tagline: "Moving to China for work? Test yourself first.",
    intro:
      "You just accepted a job in China. Before your flight leaves Zaventem, find out how your new colleagues communicate, give feedback, make decisions and build trust. Then put it into practice in five real workplace situations.",
    team: "Kaito Oerlemans · Yoran Croes · Xerxes Vermeulen Govers · Dávid Kovács · Emmanuel Akhere Amos",
    course: "Intercultural Communication: Digital product, working in the host country",
  },

  facts: [
    { label: "Time difference", value: "+7 h", note: "+6 h during Belgian summer time" },
    { label: "Flight time", value: "≈ 11 h", note: "Brussels to Beijing, direct" },
    { label: "Business language", value: "Mandarin", note: "English varies a lot by company" },
    { label: "Essential app", value: "WeChat", note: "Used for chats, payments and business cards" },
  ],

  keyConcepts: [
    {
      term: "Mianzi",
      hanzi: "面子",
      text: "“Face”: a person’s dignity and reputation. Embarrassing someone in public damages it, so sensitive topics are handled privately.",
    },
    {
      term: "Guanxi",
      hanzi: "关系",
      text: "The network of personal relationships that makes business work. Trust is built over time, often outside the office.",
    },
    {
      term: "Hierarchy",
      hanzi: "等级",
      text: "Seniority matters. People use titles, and the most senior person often speaks first and has the final word.",
    },
  ],

  /* Erin Meyer's Culture Map. Positions are approximate,
     double-check them against the book before the final version. */
  scales: [
    {
      id: "communicating",
      name: "Communicating",
      left: "Low-context",
      right: "High-context",
      definition:
        "Is good communication explicit and simple, or layered and read between the lines?",
      belgium: 45,
      china: 85,
      belgiumText: "Belgians tend to say what they mean and expect a clear yes or no, for example about a deadline.",
      chinaText: "Meaning often lives in context, tone and what is not said. Listeners are expected to read between the lines.",
      example:
        "After a client visit, a colleague mentions that the client “seemed very busy today”. They are hinting that the client was not convinced.",
      scenario: 2,
    },
    {
      id: "evaluating",
      name: "Evaluating",
      left: "Direct negative feedback",
      right: "Indirect negative feedback",
      definition: "How openly do people criticise work, and in front of whom?",
      belgium: 42,
      china: 85,
      belgiumText: "Criticism is usually given fairly openly, sometimes even in a meeting.",
      chinaText: "Negative feedback is softened and framed with positive comments to protect face (mianzi).",
      example:
        "Your manager reads your report and says: “A good start, maybe we can look at a few parts again.” This can be serious criticism.",
      scenario: 1,
    },
    {
      id: "persuading",
      name: "Persuading",
      left: "Principles-first",
      right: "Applications-first",
      definition:
        "Do you convince people with theory and reasoning first, or with practical results first?",
      belgium: 30,
      china: 65,
      belgiumText: "Belgians often want to understand the reasoning behind an idea before they accept the conclusion.",
      notice: {
        title: "China's position is our estimate",
        text: "Erin Meyer does not place China on this scale. She says it does not fit East Asian cultures well, because they reason holistically rather than starting from either principles or applications. The China marker below is our own estimate based on that description.",
      },
      chinaText:
        "Chinese thinking tends to be holistic: people look at how an idea connects to the wider situation, the relationships involved and the long-term goals, rather than judging it in isolation.",
      example:
        "Instead of asking why a new process works, a Chinese partner asks how it performed at other factories and how it fits their long-term plans.",
      scenario: null,
    },
    {
      id: "leading",
      name: "Leading",
      left: "Egalitarian",
      right: "Hierarchical",
      definition: "How big is the distance between a boss and the team?",
      belgium: 55,
      china: 90,
      belgiumText: "Belgium sits in the middle: hierarchy exists, but you can usually question your manager.",
      chinaText: "Hierarchy is clear. Titles matter and the boss is expected to lead and decide.",
      example:
        "In a meeting, the most senior Chinese manager speaks first. Address them by title and surname, not by first name.",
      scenario: 4,
    },
    {
      id: "deciding",
      name: "Deciding",
      left: "Consensual",
      right: "Top-down",
      definition: "Are decisions made by the group, or by the person in charge?",
      belgium: 35,
      china: 80,
      belgiumText: "Belgian teams prefer to discuss options and reach a shared decision, often through compromise.",
      chinaText: "Decisions are made by senior people, often after internal discussion you will not see.",
      example:
        "A team member agrees with your plan in a meeting, but the next day their director changes it. The director’s word counts most.",
      scenario: null,
    },
    {
      id: "trusting",
      name: "Trusting",
      left: "Task-based",
      right: "Relationship-based",
      definition: "Do you trust someone because of their work, or because you know them personally?",
      belgium: 55,
      china: 90,
      belgiumText: "Trust grows from reliability and good work, although a drink after work also helps.",
      chinaText: "Trust is built through shared meals, time and personal connection (guanxi).",
      example:
        "Before talking business, new colleagues ask about your family and hometown. This is not small talk: it is how trust starts.",
      scenario: 5,
    },
    {
      id: "disagreeing",
      name: "Disagreeing",
      left: "Confrontational",
      right: "Avoids confrontation",
      definition: "Is open debate healthy, or does it damage the relationship?",
      belgium: 50,
      china: 85,
      belgiumText: "Belgians debate, but carefully, with compromise as the goal.",
      chinaText: "Open disagreement, especially in front of the boss, is avoided to keep harmony in the group.",
      example:
        "Instead of saying “I disagree”, a colleague says: “Maybe we could also consider another option.”",
      scenario: null,
    },
    {
      id: "scheduling",
      name: "Scheduling",
      left: "Linear-time",
      right: "Flexible-time",
      definition: "Is a plan fixed, or does it adapt as things change?",
      belgium: 35,
      china: 75,
      belgiumText: "Plans and agendas are followed fairly strictly, and changes are announced in advance.",
      chinaText: "Plans adapt quickly to new opportunities or instructions from management.",
      example:
        "A meeting agenda is a starting point: topics may change order, and a new item can appear when an opportunity comes up.",
      scenario: 5,
    },
  ],

  /* Five scenarios. `correct` is the id of the right choice. */
  scenarios: [
    {
      title: "The meeting mistake",
      scales: ["Communicating", "Evaluating"],
      protagonist: "Thomas",
      situation:
        "Thomas, a Belgian employee, is in a team meeting with his Chinese colleagues. One colleague presents the sales figures for 2026, but the presentation contains mistakes: it states that some of the customers are children, although the company does not sell to children. Thomas notices right away.",
      question: "What should Thomas do?",
      video: "videos/s1-intro.mp4",
      correct: "b",
      choices: {
        a: {
          label: "Point it out now",
          text: "Thomas interrupts the presentation and corrects his colleague in front of everyone.",
          video: "videos/s1-a.mp4",
          outcome:
            "Thomas corrects his colleague in front of the whole team. The colleague feels embarrassed and becomes quieter in later meetings. The presentation still has to be fixed, but working together has become harder.",
        },
        b: {
          label: "Discuss it privately",
          text: "Thomas lets his colleague finish and, after the meeting, talks to him privately about a few improvements.",
          video: "videos/s1-b.mp4",
          outcome:
            "Thomas discusses the mistakes privately. He explains the problem clearly and suggests working on improvements together. His colleague feels comfortable talking about it, and they fix the figures together.",
        },
      },
      feedback: {
        china: "Negative feedback is often given indirectly or privately, to avoid embarrassment (loss of face) and to protect the relationship.",
        belgium: "Direct feedback in a meeting is more acceptable in many Belgian workplaces, although it depends on the person and the situation.",
        lesson: "Be clear about problems, but think about how and where you give feedback.",
      },
    },
    {
      title: "The unclear answer",
      scales: ["Communicating"],
      protagonist: "Thomas",
      situation:
        "Thomas, a Belgian project manager, asks his Chinese colleague whether the project will be ready by Friday. The colleague answers: “We will try our best.” Thomas needs to report the deadline to his manager.",
      question: "What should Thomas do?",
      video: "videos/s2-intro.mp4",
      correct: "b",
      choices: {
        a: {
          label: "Promise Friday",
          text: "Thomas assumes the project will definitely be finished by Friday and promises the deadline to his manager.",
          video: "videos/s2-a.mp4",
          outcome:
            "Friday arrives and the project is not finished. His colleague never meant to guarantee the deadline. Thomas’s manager is disappointed, because Thomas promised a deadline that was never confirmed.",
        },
        b: {
          label: "Clarify first",
          text: "Thomas asks what work remains and, based on the answer, agrees on a realistic deadline.",
          video: "videos/s2-b.mp4",
          outcome:
            "Thomas finds out the websites still have to be developed. He sees that Friday is not realistic and proposes moving the deadline. He can now give his manager an accurate picture of the project.",
        },
      },
      feedback: {
        china: "Communication relies more on context, politeness and implied meaning. A vague answer can be a polite way of saying “this is difficult”.",
        belgium: "Belgian colleagues usually expect an explicit answer about whether a deadline can be met.",
        lesson: "Do not treat a polite or vague answer as a firm commitment. Clarify expectations respectfully.",
      },
    },
    {
      title: "The guest speaker",
      scales: ["Leading", "Evaluating"],
      protagonist: "Yoran",
      situation:
        "Yoran, a young Belgian employee, is invited as a guest speaker at a Chinese company. The host introduces him warmly and the audience applauds. His talk is about Belgian public transport, De Lijn and the NMBS, which are not always reliable.",
      question: "How should Yoran give his talk?",
      video: "videos/s3-intro.mp4",
      correct: "b",
      choices: {
        a: {
          label: "Casual and blunt",
          text: "Yoran shows up in a hoodie, skips the thank-you and says straight away that Belgian public services are bad, using rude language.",
          video: "videos/s3-a.mp4",
          outcome:
            "The audience is uncomfortable. By dressing casually, skipping the thanks and swearing, Yoran comes across as disrespectful to his hosts. His blunt complaints make the talk feel unprofessional, and the host loses face for inviting him.",
        },
        b: {
          label: "Formal and respectful",
          text: "Yoran dresses formally, first thanks his hosts for the invitation, and mentions the problems in a polite, balanced way.",
          video: "videos/s3-b.mp4",
          outcome:
            "Yoran thanks everyone for having him and is honest that the trains and buses are sometimes late, but frames it positively. The audience feels respected, the host looks good for inviting him, and people listen to his message.",
        },
      },
      feedback: {
        china: "Formality shows respect for the hosts and for the status of the occasion. Thanking the people who invited you comes first, and criticism is softened so nobody loses face.",
        belgium: "Belgians often appreciate a relaxed, self-mocking speaker who is blunt about problems at home, even about their own country.",
        lesson: "As a guest, dress and speak formally, thank your hosts first, and give criticism in a polite, balanced way.",
      },
    },
    {
      title: "The first meeting",
      scales: ["Leading", "Trusting"],
      protagonist: "Pieter",
      situation:
        "Pieter, a Belgian employee, arrives for his first day at a Chinese company. A senior manager comes to welcome him: “Hi, nice to meet you. Welcome to this company.” Pieter has seen the manager’s full name in his emails.",
      question: "How should Pieter greet the manager?",
      video: "videos/s4-intro.mp4",
      correct: "b",
      choices: {
        a: {
          label: "First-name basis",
          text: "Pieter shakes hands and casually calls the manager by his name, without a title, as he would with a colleague in Belgium.",
          video: "videos/s4-a.mp4",
          outcome:
            "The manager smiles politely, but the greeting feels too familiar for a first meeting with a senior person. Pieter comes across as careless about status, and the relationship starts on a slightly awkward note.",
        },
        b: {
          label: "Title and thanks",
          text: "Pieter shakes hands, addresses the manager as “Mr.” with his surname, and thanks him for having him.",
          video: "videos/s4-b.mp4",
          outcome:
            "The manager feels respected. By using his title and thanking him, Pieter shows he understands the hierarchy, and the relationship gets off to a good start.",
        },
      },
      feedback: {
        china: "Hierarchy is clear and titles matter. Senior people are addressed by title and surname, especially at a first meeting. Remember that Chinese names put the family name first.",
        belgium: "Many Belgian workplaces switch to first names quickly, even with a manager, and a casual greeting is rarely a problem.",
        lesson: "Use a title and surname with senior Chinese colleagues until they invite you to be less formal, and thank your hosts.",
      },
    },
    {
      title: "Building trust",
      scales: ["Trusting", "Scheduling"],
      protagonist: "Lucas",
      situation:
        "Lucas, a Belgian employee, has just started working with a Chinese team. In the evening a colleague sends him a message: “Hey, wanna come to the party tonight with all the coworkers?” Lucas is busy: he has a deadline at 8:00 the next morning.",
      question: "What should Lucas do?",
      video: "videos/s5-intro.mp4",
      correct: "b",
      choices: {
        a: {
          label: "Decline, work first",
          text: "Lucas replies straight away: “Too much work, can’t come, sorry.” He believes trust comes from delivering results.",
          video: "videos/s5-a.mp4",
          outcome:
            "Lucas finishes his report, but misses a chance to get to know his new colleagues, so the relationship will take longer to grow. Saying no once is fine, but avoiding these moments again and again makes working together harder.",
        },
        b: {
          label: "Make time to join",
          text: "Lucas checks what is left for his deadline, then replies that he will make some time and is glad to join everyone tonight.",
          video: "videos/s5-b.mp4",
          outcome:
            "Lucas plans his work so he can still meet the deadline, and spends the evening getting to know his colleagues. They build rapport, which makes future collaboration easier.",
        },
      },
      feedback: {
        china: "Relationship-based trust is central. Business relationships grow through shared time, meals, evenings out and personal rapport.",
        belgium: "Trust rests mainly on competence, reliability and results, although relationships matter too.",
        extra: "Scheduling: deadlines matter in both countries, but approvals and changing priorities in China can call for flexibility.",
        lesson: "Build relationships without neglecting your responsibilities. Plan ahead and be clear about deadlines.",
      },
    },
  ],

  /* Quiz: `answer` is the index (0, 1, 2) of the right option.
     Every option has its own feedback line. */
  quiz: [
    {
      q: "Your Chinese colleague says “We will try our best” about a deadline. What should you do?",
      options: [
        { t: "Assume the deadline is guaranteed", f: "Risky: a polite answer is not the same as a commitment." },
        { t: "Clarify the remaining work and agree on a realistic deadline", f: "Right: you make it concrete without putting your colleague on the spot." },
        { t: "Tell your manager the colleague is unreliable", f: "No: your colleague is being polite, not unreliable. The gap is in communication style." },
      ],
      answer: 1,
    },
    {
      q: "You notice mistakes in a colleague’s work. What is the best response?",
      options: [
        { t: "Criticise them in front of everyone", f: "This causes a loss of face and damages the relationship." },
        { t: "Ignore the mistakes", f: "The problem does not go away. Being clear still matters." },
        { t: "Give respectful, specific feedback, and discuss sensitive issues privately", f: "Right: clear about the problem, careful about where you say it." },
      ],
      answer: 2,
    },
    {
      q: "You are invited to give a presentation at a Chinese company. How do you start?",
      options: [
        { t: "Jump straight into your first slide to save time", f: "Efficient, but it skips the respect your hosts expect." },
        { t: "Thank your hosts for the invitation first", f: "Right: thanking the people who invited you shows respect and gives them face." },
        { t: "Open with a joke about your own boss", f: "Joking about a superior can feel disrespectful in a hierarchical culture." },
      ],
      answer: 1,
    },
    {
      q: "As a guest speaker you have to mention a problem in your own country. What works best in China?",
      options: [
        { t: "Be blunt and use strong language, because it sounds honest", f: "Rude language and harsh complaints come across as unprofessional." },
        { t: "Leave the problem out completely", f: "You can be honest: what matters is how you say it." },
        { t: "Mention it politely and balance it with something positive", f: "Right: honest, but softened, so nobody loses face." },
      ],
      answer: 2,
    },
    {
      q: "On your first day, a senior Chinese manager welcomes you. How do you greet him?",
      options: [
        { t: "By his name only, to keep it friendly", f: "Too familiar for a first meeting with a senior person." },
        { t: "With “Mr.” and his surname, and thank him for having you", f: "Right: the title shows respect for his position, and thanking him gives face." },
        { t: "With a joke to break the ice", f: "Humour can come later. A first meeting with a senior person calls for formality." },
      ],
      answer: 1,
    },
    {
      q: "Why can a dinner invitation be useful when working with Chinese colleagues?",
      options: [
        { t: "It guarantees a business deal", f: "Nothing is guaranteed, but it does help the relationship." },
        { t: "It can help build personal rapport and trust", f: "Right: in a relationship-based culture, trust grows through shared time." },
        { t: "It replaces meeting deadlines", f: "No: deadlines still matter. Combine both." },
      ],
      answer: 1,
    },
    {
      q: "A Chinese manager makes the final decision without asking the team. What is most likely happening?",
      options: [
        { t: "The manager is being rude", f: "Not rude: in a hierarchical culture, leaders are expected to decide." },
        { t: "Decisions are often made top-down by senior people", f: "Right: China sits on the top-down side of Meyer’s Deciding scale." },
        { t: "The team was ignored by mistake", f: "Unlikely: it is the normal decision-making process." },
      ],
      answer: 1,
    },
    {
      q: "You want to convince your Chinese colleagues of a new idea. What usually works best?",
      options: [
        { t: "Only explain the theory behind it", f: "Theory alone often doesn’t convince. Show what it delivers." },
        { t: "Show practical examples and how it fits the bigger picture", f: "Right: practical results and the bigger picture make your case." },
        { t: "Keep pushing until they agree", f: "Pressure causes discomfort and quiet resistance." },
      ],
      answer: 1,
    },
    {
      q: "A project plan in China changes after approval from management. What should you do?",
      options: [
        { t: "Refuse to change the plan", f: "Holding on to the old plan puts you against management." },
        { t: "Stay flexible and agree on new deadlines", f: "Right: adapt, and make the new deadlines explicit." },
        { t: "Ignore the change", f: "Ignoring it creates confusion and missed expectations." },
      ],
      answer: 1,
    },
  ],

  tips: [
    "Clarify vague answers such as “we will try our best” and agree on concrete next steps.",
    "Give criticism privately and start with what went well.",
    "Find out who makes the final decision and plan extra time for approvals.",
    "When you present as a guest, dress formally and thank your hosts first.",
    "Address senior colleagues by title and surname (the family name comes first in Chinese names).",
    "Don’t treat silence as agreement. Ask for concerns, including in one-on-one conversations.",
    "Make time for dinners and informal moments to build relationships.",
    "Support proposals with practical examples and results.",
  ],
};
