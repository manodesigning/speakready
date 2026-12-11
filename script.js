/* ============================================================
   SpeakReady · Sprint 1
   Learn → Understand → Practice → Voice → Review
   Plain HTML, CSS and JavaScript. All progress stays in LocalStorage.
   ============================================================ */
(function () {
  'use strict';

  /* ---------------------------------------------------------
     1. Static content
     --------------------------------------------------------- */

  const STORAGE_KEY = 'speakready.v1';
  const APP_VERSION = 'Sprint 1 · v1.0';

  const STAGES = [
    { key: 'learn', label: 'Learn', short: 'Learn', xp: 10, desc: 'Understand the pattern with simple explanations and Tamil support.' },
    { key: 'understand', label: 'Understand', short: 'Understand', xp: 20, desc: 'Check the idea with a “why” after every answer.' },
    { key: 'practice', label: 'Practice', short: 'Practice', xp: 20, desc: 'Fill, arrange, translate and write your own sentences.' },
    { key: 'voice', label: 'Voice', short: 'Voice', xp: 30, desc: 'Speak your introduction, or type it if voice is unavailable.' },
    { key: 'review', label: 'Review', short: 'Review', xp: 35, desc: 'See mistakes, improved sentences and your next steps.' }
  ];

  const XP_RULES = {
    learn: 10,
    understandBase: 10,
    understandPerCorrect: 2,
    practiceBase: 10,
    practicePerCorrect: 2,
    voice: 25,
    voiceBonus: 5,
    review: 15,
    completion: 20,
    drill: 10
  };

  const GAMIFICATION_LEVELS = [
    { n: 1, name: 'Beginner', min: 0 },
    { n: 2, name: 'Foundation Builder', min: 150 },
    { n: 3, name: 'Communicator', min: 400 },
    { n: 4, name: 'Workplace Speaker', min: 750 },
    { n: 5, name: 'Interview Ready', min: 1150 },
    { n: 6, name: 'Corporate Ready', min: 1600 }
  ];

  const ACHIEVEMENTS = [
    { id: 'first-learn', name: 'First Steps', desc: 'Finished the Learn stage of Lesson 1.', icon: 'spark' },
    { id: 'first-practice', name: 'Sentence Builder', desc: 'Completed the guided practice.', icon: 'practice' },
    { id: 'first-voice', name: 'Brave Speaker', desc: 'Checked your first spoken or typed answer.', icon: 'mic' },
    { id: 'lesson-one', name: 'Foundation Started', desc: 'Completed Lesson 1 and reviewed your work.', icon: 'trophy' },
    { id: 'daily-goal', name: 'Daily Goal', desc: 'Reached your daily XP goal.', icon: 'target' },
    { id: 'streak-3', name: 'Three-Day Streak', desc: 'Practised three days in a row.', icon: 'flame' },
    { id: 'plan-start', name: 'Journey Started', desc: 'Started the 30-day interview and conversation plan.', icon: 'calendar' },
    { id: 'plan-week', name: 'First Week Done', desc: 'Completed 7 days of the 30-day plan.', icon: 'star' },
    { id: 'plan-30', name: 'Thirty Days Strong', desc: 'Completed all 30 days of the plan.', icon: 'trophy' }
  ];

  const CURRICULUM = [
    {
      id: 'level-1', num: 1, name: 'English Foundation', tagline: 'Build the base: simple sentences, everyday words, first conversations.',
      modules: [
        { id: 'm1', num: 1, name: 'Basic sentence formation', topics: ['I am · I have · I can', 'I want · I need · I like', 'I know · I work · I study'], ready: true, lessonId: 'm1-l1', meta: 'Lesson 1 · Simple sentences · 15 min' },
        { id: 'm2', num: 2, name: 'Basic sentence structure', topics: ['Subject, verb and object', 'Positive and negative sentences', 'Simple questions'], meta: 'Word order, negative forms, first questions' },
        { id: 'm3', num: 3, name: 'Everyday conversation', topics: ['Greetings and small talk', 'Asking and answering questions', 'Expressing needs politely'], meta: 'Short, practical conversations' },
        { id: 'm4', num: 4, name: 'Basic vocabulary', topics: ['Daily activities and time', 'Education and technology', 'Work and people'], meta: 'The 100 words you will use most' }
      ]
    },
    {
      id: 'level-2', num: 2, name: 'Personal Communication', tagline: 'Talk about you: education, skills, interests, achievements and goals.',
      modules: [
        { id: 'm5', num: 5, name: 'Introduce yourself', topics: ['Name, role and background', 'A clear 30-second intro', 'Formal and friendly versions'], meta: 'Your first confident introduction' },
        { id: 'm6', num: 6, name: 'Talk about your education', topics: ['Your degree or course', 'Favourite subjects', 'Projects and learning'], meta: 'Explain what you studied simply' },
        { id: 'm7', num: 7, name: 'Talk about your skills', topics: ['Design tools', 'Frontend basics', 'Soft skills with examples'], meta: 'Describe what you can do' },
        { id: 'm8', num: 8, name: 'Talk about your interests', topics: ['Design and technology', 'Learning English', 'Hobbies and free time'], meta: 'Sound natural, not memorised' },
        { id: 'm9', num: 9, name: 'Talk about your achievements', topics: ['Projects and results', 'Positive feedback', 'Awards and milestones'], meta: 'Show progress with evidence' },
        { id: 'm10', num: 10, name: 'Talk about your career goals', topics: ['Short-term goals', 'Long-term direction', 'Why this role fits'], meta: 'Connect today to your future' }
      ]
    },
    {
      id: 'level-3', num: 3, name: 'Professional English', tagline: 'Speak clearly at work: updates, opinions, meetings, emails and clients.',
      modules: [
        { id: 'm11', num: 11, name: 'Workplace vocabulary', topics: ['Tasks and deadlines', 'Meetings and feedback', 'Roles and teams'], meta: 'The words used in real offices' },
        { id: 'm12', num: 12, name: 'Professional sentence patterns', topics: ['Polite requests', 'Clear updates', 'Formal and informal tone'], meta: 'Say it clearly and politely' },
        { id: 'm13', num: 13, name: 'Asking for clarification', topics: ['Checking understanding', 'Asking someone to repeat', 'Confirming next steps'], meta: 'Never stay confused in silence' },
        { id: 'm14', num: 14, name: 'Giving updates', topics: ['Progress and status', 'Blockers', 'What happens next'], meta: 'A simple update structure' },
        { id: 'm15', num: 15, name: 'Expressing opinions', topics: ['Agreeing and disagreeing', 'Softening your tone', 'Giving reasons'], meta: 'Share ideas without friction' },
        { id: 'm16', num: 16, name: 'Professional communication', topics: ['Tone and clarity', 'Courtesy phrases', 'Fixing misunderstandings'], meta: 'Sound calm, clear and helpful' },
        { id: 'm17', num: 17, name: 'Email and message basics', topics: ['Greetings and closings', 'Requests and follow-ups', 'Short professional messages'], meta: 'Write messages that get replies' },
        { id: 'm18', num: 18, name: 'Meeting communication', topics: ['Joining a meeting', 'Contributing an idea', 'Summarising decisions'], meta: 'Take part, not just listen' }
      ]
    },
    {
      id: 'level-4', num: 4, name: 'Interview Preparation', tagline: 'Prepare, practise and simulate the questions that decide the interview.',
      modules: [
        { id: 'm19', num: 19, name: 'Tell me about yourself', topics: ['Present, past, future', 'Skills and proof', 'A 60-second answer'], meta: 'The question every interview starts with' },
        { id: 'm20', num: 20, name: 'Why should we hire you?', topics: ['Match skills to the role', 'One clear proof point', 'Close with confidence'], meta: 'Connect your value to their need' },
        { id: 'm21', num: 21, name: 'What are your strengths?', topics: ['Choose two strengths', 'Give a real example', 'Link to the job'], meta: 'Evidence beats adjectives' },
        { id: 'm22', num: 22, name: 'What are your weaknesses?', topics: ['An honest weakness', 'What you are doing about it', 'Show growth'], meta: 'Be honest without hurting yourself' },
        { id: 'm23', num: 23, name: 'Explain your projects', topics: ['Problem and goal', 'Your process and role', 'Result and learning'], meta: 'Turn a project into a story' },
        { id: 'm24', num: 24, name: 'Explain your skills', topics: ['Tools you use', 'Your level', 'Proof of work'], meta: 'Describe skills with confidence' },
        { id: 'm25', num: 25, name: 'Why do you want this job?', topics: ['The company', 'The role', 'Your growth'], meta: 'Show genuine interest' },
        { id: 'm26', num: 26, name: 'Behavioral interview questions', topics: ['STAR structure', 'Teamwork stories', 'Handling pressure'], meta: 'Answer with situations and results' },
        { id: 'm27', num: 27, name: 'HR interview', topics: ['Salary and notice period', 'Relocation', 'Questions to ask them'], meta: 'Handle the practical questions' },
        { id: 'm28', num: 28, name: 'Full mock interview', topics: ['Mixed HR questions', 'Role questions', 'Follow-up questions'], meta: 'Put everything together' }
      ]
    },
    {
      id: 'level-5', num: 5, name: 'Corporate Simulation', tagline: 'Step into the workplace: stand-ups, reviews, clients and presentations.',
      modules: [
        { id: 'm29', num: 29, name: 'First day at work', topics: ['Introduce yourself', 'Ask about responsibilities', 'Learn the routines'], meta: 'A calm, confident first day' },
        { id: 'm30', num: 30, name: 'Meet your manager', topics: ['Priorities and expectations', 'Check-ins', 'Asking for help'], meta: 'Build a good working relationship' },
        { id: 'm31', num: 31, name: 'Introduce yourself to teammates', topics: ['A short team intro', 'Your role', 'How you like to work'], meta: 'Start on the right foot' },
        { id: 'm32', num: 32, name: 'Daily stand-up meeting', topics: ['Yesterday', 'Today', 'Blockers'], meta: 'A 60-second update that works' },
        { id: 'm33', num: 33, name: 'Project progress discussion', topics: ['Status and risks', 'Decisions needed', 'Next steps'], meta: 'Report clearly under pressure' },
        { id: 'm34', num: 34, name: 'Design review', topics: ['Explain design decisions', 'Take feedback', 'Respond professionally'], meta: 'Defend the work, not the ego' },
        { id: 'm35', num: 35, name: 'Client meeting', topics: ['Requirements', 'Clarifying questions', 'Explaining a proposal'], meta: 'Speak to clients with clarity' },
        { id: 'm36', num: 36, name: 'Presentation', topics: ['Open and signpost', 'Explain problem and solution', 'Conclude'], meta: 'Present without reading slides' },
        { id: 'm37', num: 37, name: 'Handling feedback', topics: ['Listen and clarify', 'Respond politely', 'Improve and follow up'], meta: 'Turn feedback into progress' },
        { id: 'm38', num: 38, name: 'Workplace problems', topics: ['Describe the issue', 'Suggest solutions', 'Agree next steps'], meta: 'Solve problems calmly' },
        { id: 'm39', num: 39, name: 'Team communication', topics: ['Updates and handoffs', 'Asking for help', 'Keeping people informed'], meta: 'Be the teammate people trust' },
        { id: 'm40', num: 40, name: 'Full corporate simulation', topics: ['A complete workday', 'Multiple conversations', 'One final review'], meta: 'The full workplace challenge' }
      ]
    }
  ];

  const TOTAL_MODULES = CURRICULUM.reduce((n, l) => n + l.modules.length, 0);

  /* ---------------------------------------------------------
     30-day interview + conversation plan
     --------------------------------------------------------- */

  const PLAN_XP = 20;

  const PLAN_TASKS = [
    { key: 'learn', label: 'Learn the pattern', sub: 'Read the examples and say each one slowly.', icon: 'learn' },
    { key: 'speak', label: 'Speak it aloud', sub: 'Record on your phone and listen once.', icon: 'mic' },
    { key: 'interview', label: 'Interview answer', sub: 'Write 3–5 sentences, then say them.', icon: 'briefcase' },
    { key: 'talk', label: 'Real conversation', sub: 'Use it in a real chat, call or self-talk.', icon: 'message' }
  ];

  const PLAN_WEEKS = [
    { n: 1, name: 'Foundation & daily talk', range: 'Days 1–7', note: 'Simple sentences you can use today.' },
    { n: 2, name: 'Interview core', range: 'Days 8–14', note: 'The questions almost every interview asks.' },
    { n: 3, name: 'Behavioural & workplace', range: 'Days 15–21', note: 'STAR stories, salary and follow-up.' },
    { n: 4, name: 'Real calls & final mock', range: 'Days 22–30', note: 'Phone calls, small talk and two full mocks.' }
  ];

  const PLAN_DAYS = [
    {
      d: 1, week: 1, title: 'Introduce yourself in three sentences',
      focus: 'I am · I have · I can', minutes: 25,
      pattern: ['I am a designer.', 'I have design skills.', 'I can build simple pages.'],
      interview: '“Tell me about yourself.” Answer in three short sentences using I am, I have and I can.',
      model: 'Hello, I am a designer. I have design skills and some project experience. I can build clean, simple websites.',
      talk: 'Introduce yourself to one person in English today — even a shopkeeper or a friend.',
      tamil: 'I am + பெயர்/வேலை, I have + பொருள்/அனுபவம், I can + செயல் — இந்த மூன்று வடிவங்களில் அறிமுகம் செய்யுங்கள்.',
      words: ['designer', 'experience', 'confident']
    },
    {
      d: 2, week: 1, title: 'Talk about your daily routine',
      focus: 'Present simple', minutes: 25,
      pattern: ['I wake up at 7.', 'I study English every day.', 'I work from home.'],
      interview: '“What do you do every day?” Describe your routine in three sentences.',
      model: 'I wake up at seven. I study English for thirty minutes. Then I work on design projects.',
      talk: 'Say three things you did this morning, in English.',
      tamil: 'தினசரி வழக்கத்தை present simple-ல் சொல்லுங்கள்: I wake up, I study, I work.',
      words: ['routine', 'every day', 'usually']
    },
    {
      d: 3, week: 1, title: 'Ask simple questions',
      focus: 'What · Where · When', minutes: 25,
      pattern: ['What is your name?', 'Where do you work?', 'When do you start?'],
      interview: 'Prepare two polite questions to ask the interviewer at the end.',
      model: 'What does a normal day look like in this role? When would I start if I am selected?',
      talk: 'Ask one question to a friend in English today.',
      tamil: 'கேள்வி கேட்க What / Where / When + do அல்லது are சேர்க்கவும்.',
      words: ['question', 'role', 'start']
    },
    {
      d: 4, week: 1, title: 'Talk about yesterday',
      focus: 'Past simple', minutes: 25,
      pattern: ['I studied design.', 'I built a website last month.', 'I learned English for one hour.'],
      interview: '“What did you do in your last project?” Use past simple.',
      model: 'I designed the pages. I worked with one developer. We finished the project in two weeks.',
      talk: 'Tell someone three things you did yesterday.',
      tamil: 'நேற்று செய்ததை past simple-ல் சொல்லுங்கள்: I worked, I studied, I built.',
      words: ['yesterday', 'finished', 'built']
    },
    {
      d: 5, week: 1, title: 'Ask politely',
      focus: 'Can I · Could you · I would like', minutes: 25,
      pattern: ['Could you repeat that, please?', 'Can I ask a question?', 'I would like to apply for this job.'],
      interview: 'Practise asking the interviewer to repeat a question politely.',
      model: 'I am sorry, could you repeat the question a little slower, please?',
      talk: 'Order something or ask for help using “Could you…”.',
      tamil: 'கோரிக்கைக்கு Could you / Can I / I would like பயன்படுத்துங்கள்; மரியாதையாக இருக்கும்.',
      words: ['please', 'repeat', 'apply']
    },
    {
      d: 6, week: 1, title: 'Numbers, time and dates',
      focus: 'Experience · notice period · dates', minutes: 25,
      pattern: ['I have two years of experience.', 'I can join in 30 days.', 'My interview is on 12 December.'],
      interview: '“When can you join?” Give a clear notice-period answer.',
      model: 'I can join within 30 days. I will complete my current work properly before I move.',
      talk: 'Say today’s date, the time and one number in English.',
      tamil: 'எண், நேரம், தேதி சொல்லப் பயிற்சி செய்யுங்கள்: two years, 30 days, 12 December.',
      words: ['experience', 'notice period', 'join']
    },
    {
      d: 7, week: 1, title: 'Week 1 review: 60-second intro',
      focus: 'Combine days 1–6', minutes: 25,
      pattern: ['Who I am.', 'What I have done.', 'What I can do.', 'What I want.'],
      interview: 'Record a 60-second “Tell me about yourself” using everything from this week.',
      model: 'Hello, I am Manoharan. I am a UI designer. I have two years of freelance experience. I can use Figma and build simple frontend pages. I am learning English to work in a bigger company.',
      talk: 'Introduce yourself to a new person, slowly and clearly.',
      tamil: 'மெதுவாக, குறுகிய வாக்கியங்களில் பேசுங்கள் — 5 சிறிய வாக்கியங்கள் போதும்.',
      words: ['introduce', 'freelance', 'frontend']
    },
    {
      d: 8, week: 2, title: 'The 60-second interview intro',
      focus: 'Present → Past → Future', minutes: 30,
      pattern: ['I am…', 'I have…', 'I can…', 'I want…'],
      interview: 'Structure your intro: who you are, what you have done, what you can do, what you want next.',
      model: 'I am a UI designer. I have two years of experience in web design. I can use Figma and build simple frontend pages. I am learning English to work in a bigger company. I want to grow as a product designer.',
      talk: 'Say your intro to a mirror three times without reading.',
      tamil: 'அறிமுகம் 4 படிகள்: யார், என்ன அனுபவம், என்ன திறன், என்ன இலக்கு.',
      words: ['structure', 'product designer', 'grow']
    },
    {
      d: 9, week: 2, title: 'Education and projects',
      focus: 'I studied · I built · It helped', minutes: 30,
      pattern: ['I studied computer science.', 'I built a college website.', 'It helped 500 students.'],
      interview: '“Tell me about your education and projects.” Pick one project and explain it simply.',
      model: 'I studied computer science. My final project was a college website. I designed the pages and built the front end. It helped students find information faster, and my teachers liked the result.',
      talk: 'Describe one project in three sentences.',
      tamil: 'படிப்பு, project, result — மூன்று வாக்கியங்களில் சொல்லுங்கள்.',
      words: ['project', 'final year', 'result']
    },
    {
      d: 10, week: 2, title: 'Skills and tools',
      focus: 'I can use · I am good at', minutes: 25,
      pattern: ['I am good at UI design.', 'I can use Figma, HTML and CSS.', 'I am improving my English.'],
      interview: '“What are your skills?” Name three skills and one tool for each.',
      model: 'I am good at UI design. I can use Figma, HTML and CSS. I have strong attention to detail. I am also improving my English communication every day.',
      talk: 'Tell someone three skills you have.',
      tamil: 'திறன்களை “I can use…”, “I am good at…” என்று சொல்லுங்கள்.',
      words: ['skill', 'tool', 'attention to detail']
    },
    {
      d: 11, week: 2, title: 'Strengths and weaknesses',
      focus: 'Honest + improving', minutes: 25,
      pattern: ['My strength is…', 'My weakness is…', 'I am working on it by…'],
      interview: '“What is your greatest strength and weakness?” Keep the weakness real but show action.',
      model: 'My strength is patience. I check my work carefully before I send it. My weakness is speaking English confidently, so I practise every day and record my answers.',
      talk: 'Say one strength and one weakness with your improvement plan.',
      tamil: 'பலம் சொல்லி, பலவீனத்துடன் அதை சரிசெய்யும் முயற்சியையும் சொல்லுங்கள்.',
      words: ['strength', 'weakness', 'improve']
    },
    {
      d: 12, week: 2, title: 'Experience or fresher answer',
      focus: 'Freelance, college, self-learning', minutes: 30,
      pattern: ['I have … experience.', 'I worked with …', 'I am ready to learn …'],
      interview: '“Tell me about your work experience.” If you are a fresher, use projects and freelance work.',
      model: 'I have two years of freelance design experience. I worked with small clients and delivered websites on time. I am ready to learn your process quickly and work with your team.',
      talk: 'Explain one piece of work you are proud of.',
      tamil: 'அனுபவம் இல்லாவிட்டாலும் freelance, college project, self-learning சொல்லலாம்.',
      words: ['client', 'deliver', 'team']
    },
    {
      d: 13, week: 2, title: 'Why this company and role',
      focus: 'Research + connect', minutes: 25,
      pattern: ['I like …', 'This role matches …', 'I want to …'],
      interview: '“Why do you want to join our company?” Give one specific reason, not a generic answer.',
      model: 'I like your products and your design quality. This role matches my design skills. I want to work on real projects with a strong team and grow with the company.',
      talk: 'Say one reason you like a company you know.',
      tamil: 'நிறுவனத்தைப் பற்றி ஒரு நல்ல விஷயம் சொல்லி, உங்கள் திறனுடன் இணைக்கவும்.',
      words: ['company', 'quality', 'opportunity']
    },
    {
      d: 14, week: 2, title: 'Week 2 mock: HR round',
      focus: 'Full HR interview', minutes: 35,
      pattern: ['Intro', 'Education', 'Skills', 'Strength', 'Why us'],
      interview: 'Answer five questions in one go: intro, education, skills, strength and why this company.',
      model: 'Use your own answers from days 8–13. Pause for two seconds between answers. Do not memorise word by word.',
      talk: 'Do a mock interview with a friend, or record yourself and watch it once.',
      tamil: 'பதில் சொல்லும் முன் 2 வினாடி யோசிக்கலாம்; அது தவறு இல்லை.',
      words: ['interview', 'pause', 'answer']
    },
    {
      d: 15, week: 3, title: 'The STAR method',
      focus: 'Situation · Task · Action · Result', minutes: 30,
      pattern: ['Situation: …', 'Task: …', 'Action: …', 'Result: …'],
      interview: '“Tell me about a challenge you solved.” Answer with STAR in 30–45 seconds.',
      model: 'In my last project, the client wanted a new design in one week. I planned the pages, designed them daily and tested with users. We delivered on time and the client approved it.',
      talk: 'Tell one short story using situation, action and result.',
      tamil: 'STAR = Situation, Task, Action, Result. 30–45 வினாடிகளில் முடிக்கவும்.',
      words: ['challenge', 'action', 'result']
    },
    {
      d: 16, week: 3, title: 'Teamwork story',
      focus: 'I helped · We finished', minutes: 30,
      pattern: ['In college, we …', 'I designed …', 'We finished …'],
      interview: '“Tell me about a time you worked in a team.”',
      model: 'In college, four of us built a website. I designed the interface and coordinated with the developers. We finished two days early and presented it together.',
      talk: 'Describe a time you helped someone.',
      tamil: 'Teamwork கதையில் நீங்கள் என்ன செய்தீர்கள் என்பதை மையமாக வைக்கவும்.',
      words: ['team', 'coordinate', 'together']
    },
    {
      d: 17, week: 3, title: 'Problem-solving story',
      focus: 'Problem → Fix → Result', minutes: 30,
      pattern: ['The problem was …', 'I changed …', 'As a result, …'],
      interview: '“Tell me about a problem you fixed.”',
      model: 'A page was slow on mobile. I reduced the image sizes and simplified the layout. The page loaded twice as fast and users stopped complaining.',
      talk: 'Explain one problem and how you solved it.',
      tamil: 'பிரச்சினை → செய்த மாற்றம் → முடிவு என்ற வரிசையில் சொல்லுங்கள்.',
      words: ['problem', 'solve', 'improve']
    },
    {
      d: 18, week: 3, title: 'Feedback and disagreement',
      focus: 'Listen · Ask · Change', minutes: 25,
      pattern: ['I listen first.', 'I ask what can improve.', 'Then I change it.'],
      interview: '“How do you handle feedback or disagreement with a teammate?”',
      model: 'I listen first and do not argue. I ask what exactly can improve. Then I make the change and show the result. I stay calm and focus on the work, not the person.',
      talk: 'Ask someone for one piece of feedback on your English today.',
      tamil: 'Feedback-ஐ கேட்டு, நன்றி சொல்லி, மாற்றம் செய்யுங்கள்.',
      words: ['feedback', 'calm', 'improve']
    },
    {
      d: 19, week: 3, title: 'Salary and notice period',
      focus: 'Polite and flexible', minutes: 25,
      pattern: ['I am open to …', 'I can join within …', 'I am focused on …'],
      interview: '“What is your expected salary?” and “What is your notice period?”',
      model: 'I am open to a fair salary based on the role and my experience. I can join within 30 days. I am more focused on learning and growing with the company.',
      talk: 'Practise both answers out loud, calmly.',
      tamil: 'சம்பளம் பற்றி பேசும்போது “fair” மற்றும் “open to learn” சொல்லுங்கள்.',
      words: ['salary', 'fair', 'notice period']
    },
    {
      d: 20, week: 3, title: 'Your questions and follow-up',
      focus: 'Ask · Thank · Follow up', minutes: 25,
      pattern: ['What does a normal day look like?', 'What skills matter most?', 'Thank you for your time.'],
      interview: '“Do you have any questions for us?” Prepare two and a short thank-you line.',
      model: 'Yes. What does a normal day look like in this role? And what skills are most important for this team? Thank you for your time today.',
      talk: 'Write a short thank-you message after a practice interview.',
      tamil: 'கடைசியில் 2 கேள்வி கேட்பது நல்ல அறிகுறி.',
      words: ['follow-up', 'team', 'thank you']
    },
    {
      d: 21, week: 3, title: 'Week 3 mock: behavioural round',
      focus: 'Three STAR stories', minutes: 35,
      pattern: ['Teamwork', 'Problem solving', 'Feedback'],
      interview: 'Answer three behavioural questions using your stories from days 15–18.',
      model: 'Keep each story to 45 seconds. End with a clear result. If you forget a word, describe it simply and continue.',
      talk: 'Record yourself and count filler words like “um” and “actually”.',
      tamil: 'ஒரே கதையை மூன்று முறை பேசிப் பாருங்கள்; தெளிவு வரும்.',
      words: ['behavioural', 'story', 'clear']
    },
    {
      d: 22, week: 4, title: 'Phone call basics',
      focus: 'Hello · May I · Could you', minutes: 25,
      pattern: ['Hello, this is Manoharan.', 'May I speak to the manager?', 'Could you say that again?'],
      interview: 'Practise a two-minute phone screening: greet, confirm your name and answer one question.',
      model: 'Hello, this is Manoharan. Thank you for calling. Yes, I am available for the interview. Could you please tell me the time?',
      talk: 'Make one short call in English, or pretend with a friend.',
      tamil: 'Phone-ல் மெதுவாக, தெளிவாக பேசுங்கள்; முதல் வாக்கியம் உங்கள் பெயர்.',
      words: ['call', 'available', 'manager']
    },
    {
      d: 23, week: 4, title: 'Shop, travel and directions',
      focus: 'How much · Where is · I would like', minutes: 25,
      pattern: ['How much is this?', 'Where is the station?', 'I would like one ticket, please.'],
      interview: 'Not interview-specific — this is real-life confidence practice.',
      model: 'Excuse me, where is the bus station? How much is a ticket to the city centre? I would like one ticket, please.',
      talk: 'Ask for a price or a direction in English today.',
      tamil: 'விலை/திசை கேட்க “How much”, “Where is” பயன்படுத்துங்கள்.',
      words: ['ticket', 'direction', 'price']
    },
    {
      d: 24, week: 4, title: 'Small talk at work',
      focus: 'Weekend · Weather · Project', minutes: 20,
      pattern: ['How was your weekend?', 'Nice to meet you.', 'How is the project going?'],
      interview: 'Small talk is part of the interview. Practise a friendly opening and closing.',
      model: 'Good morning. Nice to meet you. How is your day going? … Thank you, it was nice talking to you.',
      talk: 'Start one small conversation today.',
      tamil: 'Small talk-ல் நீளமான பதில் தேவை இல்லை; ஒரு வாக்கியம் போதும்.',
      words: ['weekend', 'weather', 'nice']
    },
    {
      d: 25, week: 4, title: 'Give a work update',
      focus: 'Finished · Working on · Need', minutes: 25,
      pattern: ['I finished the design.', 'I am working on the mobile page.', 'I need two more days.'],
      interview: '“Give me a quick update on your work.” Use three short sentences.',
      model: 'I finished the homepage design. I am working on the mobile version now. I need two more days to complete the testing.',
      talk: 'Give a three-sentence update on anything you did today.',
      tamil: 'வேலை update: முடிந்தது, செய்கிறேன், தேவை — மூன்று வாக்கியங்கள்.',
      words: ['update', 'finished', 'deadline']
    },
    {
      d: 26, week: 4, title: 'Client call: confirm details',
      focus: 'Let me confirm · So, you need…', minutes: 25,
      pattern: ['Let me confirm.', 'You need three pages by Friday.', 'I will send the file today.', 'Is that correct?'],
      interview: 'Practise repeating instructions back to confirm you understood.',
      model: 'Let me confirm. You need three pages by Friday. I will send the first design tomorrow. Is that correct?',
      talk: 'Repeat back one instruction to confirm it.',
      tamil: 'கேட்டதைத் திரும்பச் சொல்லி உறுதிப்படுத்துங்கள்: “So, you need…”',
      words: ['confirm', 'instructions', 'correct']
    },
    {
      d: 27, week: 4, title: 'Delay and apology',
      focus: 'Sorry · New time · Thank you', minutes: 25,
      pattern: ['I am sorry for the delay.', 'I will send it by tomorrow evening.', 'Thank you for your patience.'],
      interview: '“Tell me about a time you missed a deadline.” Be honest and show your fix.',
      model: 'I am sorry for the delay. The client changed the requirements late. I will send the final design by tomorrow evening. Thank you for your patience.',
      talk: 'Practise a polite apology message.',
      tamil: 'தாமதத்திற்கு மன்னிப்பு + புதிய நேரம் + நன்றி — மூன்றும் சொல்லுங்கள்.',
      words: ['delay', 'apology', 'patience']
    },
    {
      d: 28, week: 4, title: 'Full mock interview #1',
      focus: 'Eight questions, ten minutes', minutes: 40,
      pattern: ['Intro', 'Education', 'Skills', 'Strength', 'STAR', 'Salary', 'Questions'],
      interview: 'Run a full mock: intro, education, skills, strength, one STAR story, salary, your questions.',
      model: 'Use your own best answers. Record the full session on your phone. Do not stop for small mistakes — finish the answer.',
      talk: 'Watch the recording once. Write one good thing and one fix.',
      tamil: 'Mock interview-ஐ record செய்து, ஒரு நல்ல விஷயம் + ஒரு திருத்தம் எழுதுங்கள்.',
      words: ['mock', 'record', 'review']
    },
    {
      d: 29, week: 4, title: 'Mock #2: fix three mistakes',
      focus: 'Repeat and improve', minutes: 40,
      pattern: ['Same questions', 'Better answers', 'Less filler'],
      interview: 'Repeat the full mock. Fix only the three mistakes you noted yesterday.',
      model: 'Speak slower than yesterday. Pause instead of saying “um”. End every STAR story with a result.',
      talk: 'Ask a friend to listen and give one tip.',
      tamil: 'நேற்றைய 3 தவறுகளை மட்டும் இன்று சரிசெய்யுங்கள்.',
      words: ['improve', 'pause', 'confidence']
    },
    {
      d: 30, week: 4, title: 'Final review and next steps',
      focus: '90-second intro + 3 STAR answers', minutes: 40,
      pattern: ['Who I am', 'What I can do', 'Proof', 'What I want'],
      interview: 'Final mock: a 90-second introduction and three STAR answers. Then review your notebook.',
      model: 'My name is Manoharan. I am a UI designer with two years of experience. I can design clean interfaces and build simple pages. I am learning English to work in a professional team. I want to grow as a product designer.',
      talk: 'Write your 30-day summary in five English sentences.',
      tamil: '30 நாட்கள் முடிந்ததும் வாரம் ஒரு mock interview தொடர்ந்து செய்யுங்கள்.',
      words: ['summary', 'progress', 'next step']
    }
  ];

  const LESSON = {
    id: 'm1-l1',
    moduleId: 'm1',
    moduleLabel: 'Module 1 · Basic sentence formation',
    title: 'How to build simple English sentences',
    subtitle: 'Use I am, I have and I can to introduce yourself clearly — the three patterns you will use every day.',
    minutes: 15,
    objectives: [
      'Build a correct sentence with “I am”, “I have” and “I can”.',
      'Notice the difference between Tamil and English word order.',
      'Avoid the three most common beginner mistakes.',
      'Introduce yourself in three short sentences.'
    ],
    vocab: [
      { word: 'designer', tamil: 'வடிவமைப்பாளர்', say: 'I am a UI designer.', meaning: 'A person who plans how something looks.' },
      { word: 'experience', tamil: 'அனுபவம்', say: 'I have two years of experience.', meaning: 'Time you have spent doing a job.' },
      { word: 'skill', tamil: 'திறன்', say: 'I have good design skills.', meaning: 'Something you can do well.' },
      { word: 'project', tamil: 'திட்டப்பணி', say: 'I have a design project.', meaning: 'A piece of planned work.' },
      { word: 'team', tamil: 'குழு', say: 'I can work in a team.', meaning: 'A group of people working together.' },
      { word: 'create', tamil: 'உருவாக்கு', say: 'I can create simple websites.', meaning: 'To make something new.' },
      { word: 'learn', tamil: 'கற்றுக்கொள்', say: 'I am learning English every day.', meaning: 'To get new knowledge or skill.' },
      { word: 'confident', tamil: 'நம்பிக்கையான', say: 'I want to sound confident.', meaning: 'Sure about yourself and your ability.' }
    ],
    patterns: [
      {
        title: 'I am + a person / a feeling / a place',
        sub: 'Use “am” only with I.',
        formula: 'I am + <span class="slot">a person / an adjective / a place</span>',
        tamil: 'நான் + ஒரு நபர் / ஒரு உணர்வு / ஒரு இடம்.',
        examples: [
          { text: 'I am a UI designer.', note: 'role' },
          { text: 'I am ready for the interview.', note: 'feeling' },
          { text: 'I am from Chennai.', note: 'place' }
        ],
        tip: 'Never put two verbs together: “I am have a laptop” is wrong. Use “I have a laptop”.'
      },
      {
        title: 'I have + a thing / experience / a quality',
        sub: 'Something that belongs to you or is with you.',
        formula: 'I have + <span class="slot">a thing / experience / a skill</span>',
        tamil: 'என்னிடம் + ஒரு பொருள் / அனுபவம் / திறன் இருக்கு.',
        examples: [
          { text: 'I have a laptop.', note: 'thing' },
          { text: 'I have two years of experience.', note: 'experience' },
          { text: 'I have good communication skills.', note: 'quality' }
        ],
        tip: 'For age, say “I am 22 years old”, not “I have 22 years”.'
      },
      {
        title: 'I can + a verb (an action)',
        sub: 'Talk about ability. No “to” after can.',
        formula: 'I can + <span class="slot">verb (base form)</span>',
        tamil: 'என்னால் + ஒரு செயலைச் செய்ய முடியும்.',
        examples: [
          { text: 'I can design mobile apps.', note: 'ability' },
          { text: 'I can work in a team.', note: 'ability' },
          { text: 'I can learn new tools quickly.', note: 'ability' }
        ],
        tip: 'Say “I can design”, not “I can to design”.'
      }
    ],
    mistakes: [
      { wrong: 'I am have a laptop.', right: 'I have a laptop.', why: 'Use one verb. “Have” already carries the meaning.', tamil: '“I am have” இரண்டு வினைச்சொற்கள். “I have” மட்டும் போதும்.' },
      { wrong: 'I can to design websites.', right: 'I can design websites.', why: 'After “can”, use the base verb without “to”.', tamil: '“can” வந்த பிறகு “to” சேர்க்கக்கூடாது.' },
      { wrong: 'I have 22 years.', right: 'I am 22 years old.', why: 'Age uses “I am … years old”. “I have” is for experience.', tamil: 'வயதுக்கு “I am … years old” என்று சொல்லணும்.' }
    ],
    understand: [
      {
        type: 'match',
        id: 'u1',
        prompt: 'Match each English sentence with its Tamil meaning.',
        tamil: 'ஒவ்வொரு ஆங்கில வாக்கியத்துக்கும் சரியான தமிழ் அர்த்தத்தை இணைக்கவும்.',
        pairs: [
          { id: 'a', en: 'I am a UI designer.', ta: 'நான் ஒரு UI வடிவமைப்பாளர்.' },
          { id: 'b', en: 'I have two years of experience.', ta: 'எனக்கு இரண்டு வருட அனுபவம் இருக்கு.' },
          { id: 'c', en: 'I can work in a team.', ta: 'என்னால குழுவா வேலை செய்ய முடியும்.' }
        ],
        rightOrder: [2, 0, 1],
        explanation: '“I am” describes who you are. “I have” describes what is with you. “I can” describes ability.',
        tamilExplanation: '“I am” யார் என்பதைச் சொல்லும். “I have” உங்களிடம் இருப்பதைச் சொல்லும். “I can” உங்கள் திறனைச் சொல்லும்.'
      },
      {
        type: 'mcq',
        id: 'u2',
        prompt: 'Which sentence is correct?',
        tamil: 'எந்த வாக்கியம் சரியானது?',
        options: ['I am have a laptop.', 'I have a laptop.', 'I have am a laptop.'],
        optionNotes: [
          'Two verbs together: “am” and “have”. Choose one.',
          'Correct. “Have” is the verb, so no “am” is needed.',
          'The words are in the wrong order. The verb comes before the object.'
        ],
        correct: 1,
        explanation: '“I have a laptop” uses one clear verb. Do not add “am” before “have”.',
        tamilExplanation: '“I have a laptop” — இதில் “have” ஒரே வினைச்சொல். அதுக்கு முன்னாடி “am” சேர்க்கக்கூடாது.'
      },
      {
        type: 'mcq',
        id: 'u3',
        prompt: 'Find the mistake: “I can to design websites.”',
        tamil: 'தவறைக் கண்டுபிடிக்கவும்: “I can to design websites.”',
        options: ['“can to”', '“design”', '“websites”'],
        optionNotes: [
          'Correct. After “can”, remove “to”: “I can design”.',
          '“Design” is correct here. It is the action after “can”.',
          '“Websites” is a correct object. The problem is earlier in the sentence.'
        ],
        correct: 0,
        explanation: 'After “can”, use the base verb directly. “Can design”, “can speak”, “can learn”.',
        tamilExplanation: '“can” வந்த பிறகு வினைச்சொல் நேரடியாக வரணும்: “can design”. “can to design” தவறு.'
      },
      {
        type: 'mcq',
        id: 'u4',
        prompt: 'Which introduction sounds most professional in an interview?',
        tamil: 'நேர்காணலில் எந்த அறிமுகம் மிகவும் தொழில்முறையாக இருக்கும்?',
        options: ['I am design.', 'Me designer.', 'I am a designer with a focus on UI/UX.'],
        optionNotes: [
          '“Design” is a noun or verb, not a role here. Add “a designer”.',
          'This is not a complete sentence. Add “I am”.',
          'Correct. It is a complete, clear sentence with a specific focus.'
        ],
        correct: 2,
        explanation: 'In a professional introduction, say your role clearly: “I am a designer.” Add your focus to sound specific.',
        tamilExplanation: 'தொழில்முறை அறிமுகத்தில் உங்கள் பங்கைத் தெளிவாகச் சொல்லுங்கள்: “I am a designer.”'
      },
      {
        type: 'mcq',
        id: 'u5',
        prompt: 'Which sentence correctly talks about age?',
        tamil: 'வயதைப் பற்றி சரியாகச் சொல்வது எது?',
        options: ['I have 22 years.', 'I am 22 years old.', 'I am have 22 years.'],
        optionNotes: [
          '“Have” is for things and experience, not age.',
          'Correct. Age uses “I am … years old”.',
          'Two verbs again: “am” and “have”. Choose one pattern.'
        ],
        correct: 1,
        explanation: 'Use “I am … years old” for age. Use “I have … years of experience” for work experience.',
        tamilExplanation: 'வயதுக்கு “I am … years old”. வேலை அனுபவத்துக்கு “I have … years of experience”.'
      }
    ],
    practice: [
      {
        type: 'fill',
        id: 'p1',
        prompt: 'Complete the sentence.',
        sentence: 'I ___ a UI designer.',
        tamil: 'நான் ஒரு UI வடிவமைப்பாளர்.',
        answers: ['am'],
        placeholder: 'Type the missing word',
        hint: 'Use “am” with “I” when you describe who you are.',
        hint2: 'The missing word is the verb “am”: I am a UI designer.',
        explanation: '“I am a UI designer” describes your role.',
        tamilExplanation: '“I am a UI designer” உங்கள் பங்கைச் சொல்கிறது.'
      },
      {
        type: 'arrange',
        id: 'p2',
        prompt: 'Put the words in the correct order.',
        tamil: 'வார்த்தைகளை சரியான வரிசையில் அமைக்கவும்.',
        tokens: ['I', 'can', 'design', 'mobile', 'apps'],
        answer: 'I can design mobile apps',
        hint: 'Start with “I”, then the ability word “can”, then the action.',
        hint2: 'Full order: I → can → design → mobile → apps.',
        explanation: 'English order here is: who → ability → action → what. “I can design mobile apps.”',
        tamilExplanation: 'யார் → திறன் → செயல் → எது. “I can design mobile apps.”'
      },
      {
        type: 'translate',
        id: 'p3',
        prompt: 'Translate this thought into English.',
        tamil: 'இந்த எண்ணத்தை ஆங்கிலத்தில் சொல்லுங்கள்.',
        tamilText: 'எனக்கு English கத்துக்க பிடிக்கும்.',
        answers: ['i like learning english', 'i like to learn english', 'i love learning english', 'i enjoy learning english'],
        placeholder: 'Write your English sentence',
        hint: 'Use “I like + verb-ing”: I like learning …',
        hint2: 'A correct sentence is: I like learning English. “I like to learn English” is also correct.',
        explanation: '“I like learning English” uses “like + verb-ing”. “I like to learn English” is also correct.',
        tamilExplanation: '“I like learning English” அல்லது “I like to learn English” — இரண்டும் சரி.'
      },
      {
        type: 'correct',
        id: 'p4',
        prompt: 'Correct the mistake.',
        wrong: 'I am have a laptop.',
        tamil: 'தவறைச் சரிசெய்யவும்.',
        answers: ['i have a laptop'],
        placeholder: 'Rewrite the full sentence',
        hint: 'Keep only one verb. You do not need “am” here.',
        hint2: 'Remove “am”. The correct sentence is: I have a laptop.',
        explanation: '“I have a laptop” is correct. “Have” is already the verb.',
        tamilExplanation: '“I have a laptop” சரி. “have” ஏற்கனவே வினைச்சொல், “am” தேவையில்லை.'
      },
      {
        type: 'write',
        id: 'p5',
        prompt: 'Write your own sentence about your skills.',
        tamil: 'உங்கள் திறனைப் பற்றி உங்கள் சொந்த வாக்கியத்தை எழுதுங்கள்.',
        instruction: 'Use the pattern “I can + action”.',
        placeholder: 'Example: I can design clean interfaces.',
        hint: 'Start with “I can”, then add an action and what you can do it with.',
        hint2: 'Example: I can design clean interfaces. Use your own skill if you prefer.',
        model: 'I can design simple, clean interfaces.',
        explanation: 'This checks your sentence structure, not your whole grammar. Keep the pattern: I can + action.',
        tamilExplanation: '“I can + செயல்” என்ற அமைப்பைப் பயன்படுத்துங்கள்.'
      }
    ],
    voice: {
      prompt: 'Introduce yourself in three short sentences. Tell me your name, one skill you have, and one thing you can do.',
      tamil: 'உங்களைப் பற்றி மூன்று சிறிய வாக்கியங்களில் சொல்லுங்கள். உங்கள் பெயர், உங்களிடம் இருக்கும் ஒரு திறன், நீங்கள் செய்யக்கூடிய ஒரு விஷயம்.',
      checklist: [
        'Say who you are with “I am …” or “My name is …”.',
        'Mention something you have with “I have …”.',
        'Mention an ability with “I can …”.',
        'Connect it to design, frontend or your career goal.',
        'Aim for 12 words or more.'
      ],
      sample: 'Hello, I am Manoharan. I am a UI/UX designer. I have a strong interest in web design, and I can build simple frontend pages. I am learning English every day to become a confident communicator.',
      sampleTamil: 'வணக்கம், நான் மனோகரன். நான் ஒரு UI/UX வடிவமைப்பாளர். வெப் டிசைனில் எனக்கு ஆர்வம் இருக்கு, எளிய frontend பக்கங்களை உருவாக்க முடியும். நம்பிக்கையானவராகப் பேச ஆங்கிலம் தினமும் கற்றுக்கொள்கிறேன்.'
    }
  };

  const INTERVIEW_PREVIEWS = [
    {
      id: 'ip1', q: 'Tell me about yourself.', module: 'Module 19', level: 'Beginner',
      structure: ['Who you are now (name, role, focus)', 'What you studied or did before', 'One skill or project that proves it', 'What you can do for this role', 'Your career goal'],
      tamil: 'முதலில் உங்களை அறிமுகப்படுத்துங்கள், பிறகு கல்வி/அனுபவம், ஒரு திறன், நிறுவனத்துக்கு உங்கள் பயன், இறுதியில் உங்கள் இலக்கு.',
      sample: 'Hello, I am Manoharan. I am a UI/UX designer focused on simple, usable interfaces. I have a background in design and I can build frontend pages with HTML and CSS. I am looking for a role where I can keep learning and help a team ship better products.'
    },
    {
      id: 'ip2', q: 'Why should we hire you?', module: 'Module 20', level: 'Beginner',
      structure: ['Name the role’s main need', 'Match two of your skills to it', 'Give one small proof point', 'Show willingness to learn', 'Close with confidence'],
      tamil: 'நிறுவனத்துக்கு என்ன தேவை, அதற்கு உங்கள் திறன் எப்படிப் பொருந்துகிறது, ஒரு உதாரணம், கற்றுக்கொள்ளும் ஆர்வம், நம்பிக்கையான முடிவு.',
      sample: 'You need a designer who can turn ideas into clean, usable screens. I can do that with UI design and basic frontend skills. In my last project, I designed a simple booking flow and built the pages with HTML and CSS. I learn quickly, and I would be glad to grow with your team.'
    },
    {
      id: 'ip3', q: 'What are your strengths?', module: 'Module 21', level: 'Beginner',
      structure: ['Choose two strengths that fit the job', 'For each, give a short real example', 'Say what the result was', 'Link it back to the role'],
      tamil: 'வேலைக்குப் பொருந்தும் இரண்டு பலங்களைத் தேர்ந்தெடுத்து, ஒவ்வொன்றுக்கும் ஒரு சிறிய உண்மையான உதாரணம் சொல்லுங்கள்.',
      sample: 'My first strength is attention to detail. I check spacing, colours and mobile layouts before I share a design. My second strength is learning fast. When I needed to build my portfolio, I learned the basics of frontend development and completed it in a few weeks.'
    },
    {
      id: 'ip4', q: 'Explain one of your projects.', module: 'Module 23', level: 'Intermediate',
      structure: ['The problem or goal', 'Your specific role', 'The process you followed', 'The result', 'What you learned'],
      tamil: 'பிரச்சனை, உங்கள் பங்கு, நீங்கள் செய்த வேலை, முடிவு, கற்றுக்கொண்டது — இந்த வரிசையில் சொல்லுங்கள்.',
      sample: 'I designed a food ordering app for a small local restaurant. The goal was to make ordering simple for first-time users. I researched three similar apps, created wireframes and tested a clickable prototype with five people. The final flow reduced the steps to place an order from seven to four. I learned how important clear labels are for new users.'
    },
    {
      id: 'ip5', q: 'Full mock interview', module: 'Module 28', level: 'Advanced',
      structure: ['Introduction', 'Education and skills', 'Project deep-dive', 'Behavioural questions', 'Your questions for the interviewer'],
      tamil: 'அனைத்து வகையான கேள்விகளையும் ஒன்றாகப் பயிற்சி செய்யுங்கள். ஒவ்வொரு பதிலும் 45–90 வினாடிகளில் இருக்கட்டும்.',
      sample: 'A full mock interview mixes question types. You will introduce yourself, explain a project, describe how you handled a challenge, and ask two thoughtful questions at the end.'
    }
  ];

  const CORPORATE_SCENARIOS = [
    { id: 's1', name: 'First day at work', focus: 'Introduce yourself, meet your manager, ask about your responsibilities.' },
    { id: 's2', name: 'Daily stand-up', focus: 'Yesterday, today, blockers — in under 60 seconds.' },
    { id: 's3', name: 'Project discussion', focus: 'Explain progress, ask questions, discuss challenges.' },
    { id: 's4', name: 'Design review', focus: 'Explain a design, describe decisions, receive feedback.' },
    { id: 's5', name: 'Client meeting', focus: 'Understand requirements, ask clarifying questions, explain a proposal.' },
    { id: 's6', name: 'Team problem', focus: 'Describe an issue, stay polite, suggest solutions.' },
    { id: 's7', name: 'Presentation', focus: 'Introduce, explain the problem and solution, conclude.' }
  ];

  const DRILL_QUESTIONS = [
    {
      id: 'd1', prompt: 'Which sentence correctly introduces your job?',
      options: ['I am have a designer.', 'I am a UI designer.', 'I have am designer.'],
      correct: 1,
      why: '“I am a UI designer” has one clear verb and the article “a” before the role.'
    },
    {
      id: 'd2', prompt: 'Complete the sentence: I ___ two years of experience.',
      options: ['am', 'have', 'can'],
      correct: 1,
      why: 'Experience belongs to you, so use “I have two years of experience”.'
    },
    {
      id: 'd3', prompt: 'Which sentence shows an ability?',
      options: ['I have a laptop.', 'I can design mobile apps.', 'I am from Chennai.'],
      correct: 1,
      why: '“I can + action” shows ability. The others describe a thing and a place.'
    },
    {
      id: 'd4', prompt: 'What is the correct word order?',
      options: ['I design mobile apps.', 'I mobile apps design.', 'Design I mobile apps.'],
      correct: 0,
      why: 'English order is who → action → what: I / design / mobile apps.'
    },
    {
      id: 'd5', prompt: 'Fix the mistake: “I have 22 years.”',
      options: ['I am 22 years old.', 'I have 22 years old.', 'I can 22 years.'],
      correct: 0,
      why: 'Age uses “I am … years old”. “I have” is for experience, not age.'
    }
  ];

  const SKILL_DEFS = [
    { key: 'reading', label: 'English reading' },
    { key: 'writing', label: 'English writing' },
    { key: 'grammar', label: 'English grammar' },
    { key: 'vocabulary', label: 'English vocabulary' },
    { key: 'listening', label: 'English listening' },
    { key: 'speaking', label: 'English speaking' },
    { key: 'tamil', label: 'Tamil', native: true }
  ];

  /* ---------------------------------------------------------
     2. State, dates and storage
     --------------------------------------------------------- */

  function todayKey(d) {
    const date = d ? new Date(d) : new Date();
    const y = date.getFullYear();
    const m = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    return y + '-' + m + '-' + day;
  }

  function yesterdayKey() {
    const d = new Date();
    d.setDate(d.getDate() - 1);
    return todayKey(d);
  }

  function formatDate(value) {
    const d = value ? new Date(value) : new Date();
    if (isNaN(d.getTime())) return '';
    return d.toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });
  }

  function formatShortDate(value) {
    const d = new Date(value);
    if (isNaN(d.getTime())) return '';
    return d.toLocaleDateString('en-IN', { day: 'numeric', month: 'short' });
  }

  function uid() {
    return Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
  }

  function esc(value) {
    return String(value == null ? '' : value)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function escAttr(value) {
    return esc(value);
  }

  function norm(value) {
    return String(value || '')
      .toLowerCase()
      .replace(/[\u2018\u2019]/g, "'")
      .replace(/[^a-z0-9'\s]/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();
  }

  function clamp(n, min, max) {
    return Math.max(min, Math.min(max, n));
  }

  function pct(part, total) {
    if (!total) return 0;
    return Math.round((part / total) * 100);
  }

  function defaultLessonState() {
    return {
      started: false,
      startedAt: null,
      completed: false,
      completedAt: null,
      attempts: 0,
      currentStep: 'learn',
      stageDone: { learn: false, understand: false, practice: false, voice: false, review: false },
      xpByStage: {},
      understand: { answers: {}, viewing: null },
      practice: { answers: {}, hints: {}, viewing: null },
      voice: { attempts: 0, bestScore: null, lastScore: null, lastText: '', analysed: false },
      reviewSeen: false
    };
  }

  function defaultState() {
    return {
      version: 1,
      createdAt: new Date().toISOString(),
      profile: {
        name: 'Manoharan',
        nativeLanguage: 'Tamil',
        learningLanguage: 'English',
        selfLevel: 'Beginner to lower-intermediate',
        estimatedScore: 45,
        scoreIsEstimated: true,
        careerObjective: 'Get a job and communicate confidently in a company.',
        careerAreas: ['UI/UX Design', 'Product Design', 'Web Design', 'Frontend Development'],
        explanationLanguage: 'Tamil',
        dailyGoal: 50,
        showTamil: true,
        voicePreferred: true,
        skills: {
          reading: 35,
          writing: 30,
          grammar: 25,
          vocabulary: 30,
          listening: 30,
          speaking: 25,
          tamil: 95
        }
      },
      xp: 0,
      streak: { count: 0, lastDate: null, best: 0 },
      lessons: { [LESSON.id]: defaultLessonState() },
      activity: [],
      mistakes: [],
      achievements: [],
      drill: { claimedDates: [], lastScore: null, attempts: 0 },
      plan: { startedAt: null, days: {} }
    };
  }

  function mergeState(parsed) {
    const base = defaultState();
    if (!parsed || typeof parsed !== 'object') return base;
    const merged = Object.assign({}, base, parsed);
    merged.profile = Object.assign({}, base.profile, parsed.profile || {});
    merged.profile.skills = Object.assign({}, base.profile.skills, (parsed.profile || {}).skills || {});
    if (!Array.isArray(merged.profile.careerAreas) || !merged.profile.careerAreas.length) {
      merged.profile.careerAreas = base.profile.careerAreas;
    }
    merged.streak = Object.assign({}, base.streak, parsed.streak || {});
    merged.drill = Object.assign({}, base.drill, parsed.drill || {});
    merged.plan = Object.assign({}, base.plan, parsed.plan || {});
    merged.plan.days = Object.assign({}, (parsed.plan || {}).days || {});
    Object.keys(merged.plan.days).forEach(function (key) {
      const rec = merged.plan.days[key] || {};
      rec.tasks = Object.assign({}, rec.tasks || {});
      merged.plan.days[key] = rec;
    });
    merged.activity = Array.isArray(parsed.activity) ? parsed.activity.slice(0, 120) : [];
    merged.mistakes = Array.isArray(parsed.mistakes) ? parsed.mistakes : [];
    merged.achievements = Array.isArray(parsed.achievements) ? parsed.achievements : [];

    const savedLesson = parsed.lessons && parsed.lessons[LESSON.id];
    const lesson = defaultLessonState();
    if (savedLesson && typeof savedLesson === 'object') {
      Object.assign(lesson, savedLesson);
      lesson.stageDone = Object.assign({}, defaultLessonState().stageDone, savedLesson.stageDone || {});
      lesson.xpByStage = Object.assign({}, savedLesson.xpByStage || {});
      lesson.understand = {
        answers: Object.assign({}, (savedLesson.understand || {}).answers || {}),
        viewing: (savedLesson.understand || {}).viewing || null
      };
      lesson.practice = {
        answers: Object.assign({}, (savedLesson.practice || {}).answers || {}),
        hints: Object.assign({}, (savedLesson.practice || {}).hints || {}),
        viewing: (savedLesson.practice || {}).viewing || null
      };
      lesson.voice = Object.assign({}, defaultLessonState().voice, savedLesson.voice || {});
    }
    merged.lessons = { [LESSON.id]: lesson };
    return merged;
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return defaultState();
      return mergeState(JSON.parse(raw));
    } catch (err) {
      console.warn('SpeakReady: could not read saved progress.', err);
      return defaultState();
    }
  }

  let state = loadState();
  let saveTimer = null;

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (err) {
      console.warn('SpeakReady: could not save progress.', err);
      toast('Progress could not be saved. Your browser storage may be full.', 'error');
    }
  }

  function scheduleSave() {
    if (saveTimer) return;
    saveTimer = window.setTimeout(function () {
      saveTimer = null;
      saveState();
    }, 250);
  }

  function lessonState() {
    if (!state.lessons[LESSON.id]) state.lessons[LESSON.id] = defaultLessonState();
    return state.lessons[LESSON.id];
  }

  /* ---------------------------------------------------------
     3. Progress, XP and achievements
     --------------------------------------------------------- */

  function levelFor(xp) {
    let current = GAMIFICATION_LEVELS[0];
    GAMIFICATION_LEVELS.forEach(function (l) {
      if (xp >= l.min) current = l;
    });
    return current;
  }

  function nextLevelFor(xp) {
    return GAMIFICATION_LEVELS.find(function (l) { return l.min > xp; }) || null;
  }

  function totalXpToday() {
    const today = todayKey();
    return state.activity.reduce(function (sum, item) {
      return item.date === today ? sum + (Number(item.xp) || 0) : sum;
    }, 0);
  }

  function touchStreak() {
    const today = todayKey();
    if (state.streak.lastDate === today) return;
    if (state.streak.lastDate === yesterdayKey()) {
      state.streak.count += 1;
    } else {
      state.streak.count = 1;
    }
    state.streak.lastDate = today;
    state.streak.best = Math.max(state.streak.best || 0, state.streak.count);
  }

  function addXp(amount, label, options) {
    const opts = options || {};
    const value = Math.max(0, Math.round(Number(amount) || 0));
    if (!value) return;
    state.xp += value;
    state.activity.unshift({
      id: uid(),
      date: todayKey(),
      ts: Date.now(),
      label: label || 'Learning activity',
      xp: value,
      lessonId: LESSON.id
    });
    state.activity = state.activity.slice(0, 80);
    touchStreak();
    if (state.streak.count >= 3) unlockAchievement('streak-3', true);
    const goal = Number(state.profile.dailyGoal) || 50;
    if (totalXpToday() >= goal) unlockAchievement('daily-goal', true);
    saveState();
    if (!opts.quiet) {
      toast('+' + value + ' XP · ' + (label || 'Nice work'), 'success');
    }
  }

  function unlockAchievement(id, quiet) {
    if (state.achievements.some(function (a) { return a.id === id; })) return false;
    const def = ACHIEVEMENTS.find(function (a) { return a.id === id; });
    if (!def) return false;
    state.achievements.unshift({ id: id, date: new Date().toISOString() });
    state.achievements = state.achievements.slice(0, 20);
    saveState();
    if (!quiet) toast('Badge unlocked · ' + def.name, 'success');
    return true;
  }

  function hasAchievement(id) {
    return state.achievements.some(function (a) { return a.id === id; });
  }

  /* ---------------- 30-day plan helpers ---------------- */

  function planStarted() {
    return !!state.plan.startedAt;
  }

  function planDayRecord(day) {
    return state.plan.days[String(day)] || null;
  }

  function planDayState(day) {
    const key = String(day);
    if (!state.plan.days[key]) {
      state.plan.days[key] = { tasks: {}, doneAt: null, xpAwarded: false };
    }
    const rec = state.plan.days[key];
    rec.tasks = Object.assign({}, rec.tasks || {});
    return rec;
  }

  function planDayMeta(day) {
    return PLAN_DAYS.find(function (d) { return d.d === Number(day); }) || null;
  }

  function planDayDone(day) {
    const rec = planDayRecord(day);
    return !!(rec && rec.doneAt);
  }

  function planTaskChecked(day, task) {
    const rec = planDayRecord(day);
    return !!(rec && rec.tasks && rec.tasks[task]);
  }

  function planAllTasks(day) {
    const rec = planDayRecord(day);
    if (!rec || !rec.tasks) return false;
    return PLAN_TASKS.every(function (t) { return !!rec.tasks[t.key]; });
  }

  function planCompletedCount() {
    return PLAN_DAYS.reduce(function (sum, d) { return sum + (planDayDone(d.d) ? 1 : 0); }, 0);
  }

  function planCurrentDay() {
    const firstOpen = PLAN_DAYS.find(function (d) { return !planDayDone(d.d); });
    return firstOpen ? firstOpen.d : PLAN_DAYS[PLAN_DAYS.length - 1].d;
  }

  function planDayStatus(day) {
    if (planDayDone(day)) return { key: 'done', label: 'Done' };
    if (day === planCurrentDay()) return { key: 'today', label: 'Today' };
    if (day < planCurrentDay()) return { key: 'today', label: 'Catch up' };
    return { key: 'next', label: 'Upcoming' };
  }

  function planCompletedOn(day) {
    const rec = planDayRecord(day);
    return rec && rec.doneAt ? formatShortDate(rec.doneAt) : '';
  }

  function startPlan() {
    if (!planStarted()) {
      state.plan.startedAt = new Date().toISOString();
      state.plan.days = state.plan.days || {};
      if (state.plan.weekStartedAt == null) state.plan.weekStartedAt = todayKey();
      saveState();
      unlockAchievement('plan-start');
      toast('30-day plan started. Day 1 is ready.', 'success');
    }
    goto('/plan');
  }

  function togglePlanTask(day, task) {
    const meta = planDayMeta(day);
    if (!meta) return;
    if (planDayDone(day)) {
      toast('Day ' + day + ' is already complete. You can still revise the examples.', 'info');
      return;
    }
    const rec = planDayState(day);
    if (!PLAN_TASKS.some(function (t) { return t.key === task; })) return;
    rec.tasks[task] = !rec.tasks[task];
    saveState();
    renderPage();
    const again = document.querySelector('[data-action="plan-toggle-task"][data-day="' + day + '"][data-task="' + task + '"]');
    if (again) again.focus({ preventScroll: true });
  }

  function completePlanDay(day) {
    const meta = planDayMeta(day);
    if (!meta) return;
    if (!planAllTasks(day)) {
      toast('Tick all 4 tasks before finishing Day ' + day + '.', 'error');
      return;
    }
    const rec = planDayState(day);
    const wasDone = !!rec.doneAt;
    rec.doneAt = new Date().toISOString();
    if (!rec.xpAwarded) {
      rec.xpAwarded = true;
      addXp(PLAN_XP, 'Day ' + day + ' · ' + meta.title, { quiet: true });
    }
    saveState();
    const count = planCompletedCount();
    if (count >= 7) unlockAchievement('plan-week', true);
    if (count >= 30) unlockAchievement('plan-30', true);
    renderPage();
    toast(wasDone ? 'Day ' + day + ' is already complete.' : 'Day ' + day + ' complete · +' + PLAN_XP + ' XP', 'success');
  }

  function openPlanRestartModal() {
    openModal({
      title: 'Restart the 30-day plan?',
      body: '<p>This clears every tick and completed day in the plan so you can start again from Day 1.</p>' +
        '<ul class="topic-list"><li>Your XP, level and streak are <strong>kept</strong>.</li><li>Badges, lesson answers and the mistake notebook are <strong>kept</strong>.</li><li>You will begin again at Day 1.</li></ul>',
      actions: '<button class="btn btn-secondary" data-action="close-modal">Cancel</button><button class="btn btn-primary" data-action="plan-restart-confirm">' + icon('refresh') + 'Restart plan</button>'
    });
  }

  function restartPlan() {
    state.plan = { startedAt: new Date().toISOString(), days: {}, weekStartedAt: todayKey() };
    Object.keys(planOpen).forEach(function (key) { delete planOpen[key]; });
    saveState();
    closeModal();
    renderPage();
    toast('Plan restarted at Day 1. XP and badges were kept.', 'success');
  }

  function awardStage(stage, amount, label) {
    const lesson = lessonState();
    if (lesson.xpByStage[stage] != null) return false;
    lesson.xpByStage[stage] = amount;
    addXp(amount, label || (stage.charAt(0).toUpperCase() + stage.slice(1) + ' complete'));
    return true;
  }

  function stageDone(lesson, key) {
    return !!(lesson.stageDone && lesson.stageDone[key]);
  }

  function lessonComplete(lesson) {
    return stageDone(lesson, 'review');
  }

  function nextStage(lesson) {
    return STAGES.find(function (s) { return !stageDone(lesson, s.key); }) || null;
  }

  function stageNumber(key) {
    return STAGES.findIndex(function (s) { return s.key === key; }) + 1;
  }

  function stepUnlocked(lesson, key) {
    const index = STAGES.findIndex(function (s) { return s.key === key; });
    if (index <= 0) return true;
    return stageDone(lesson, STAGES[index - 1].key);
  }

  function currentStepKey(lesson) {
    const next = nextStage(lesson);
    return next ? next.key : 'review';
  }

  function lessonXpEarned(lesson) {
    return Object.keys(lesson.xpByStage).reduce(function (sum, key) {
      return sum + (Number(lesson.xpByStage[key]) || 0);
    }, 0);
  }

  function understandStats(lesson) {
    const answers = lesson.understand.answers || {};
    let done = 0;
    let correct = 0;
    LESSON.understand.forEach(function (q) {
      const a = answers[q.id];
      if (a && a.done) {
        done += 1;
        if (a.firstTryCorrect) correct += 1;
      }
    });
    return { done: done, correct: correct, total: LESSON.understand.length, accuracy: pct(correct, done || 0) };
  }

  function practiceStats(lesson) {
    const answers = lesson.practice.answers || {};
    let done = 0;
    let correct = 0;
    LESSON.practice.forEach(function (q) {
      const a = answers[q.id];
      if (a && a.done) {
        done += 1;
        if (a.firstTryCorrect) correct += 1;
      }
    });
    return { done: done, correct: correct, total: LESSON.practice.length, accuracy: pct(correct, done || 0) };
  }

  function overallScore(lesson) {
    const u = understandStats(lesson);
    const p = practiceStats(lesson);
    const voiceScore = lesson.voice.bestScore != null ? lesson.voice.bestScore : lesson.voice.lastScore;
    if (voiceScore == null) {
      return Math.round((u.accuracy + p.accuracy) / 2);
    }
    return Math.round(u.accuracy * 0.35 + p.accuracy * 0.35 + voiceScore * 0.30);
  }

  /* ---------------------------------------------------------
     4. Icons
     --------------------------------------------------------- */

  function icon(name, extraClass) {
    const paths = {
      home: '<path d="M3 10.7 12 3.4l9 7.3"/><path d="M5.2 9.4V21h13.6V9.4"/><path d="M9.4 21v-6.6h5.2V21"/>',
      learn: '<path d="M4 4.8A2.8 2.8 0 0 1 6.8 2H20v18H6.8A2.8 2.8 0 0 0 4 22z"/><path d="M4 17.2A2.8 2.8 0 0 1 6.8 14H20"/><path d="M8 6.5h8"/>',
      practice: '<path d="M4 20l4.4-1L19.8 7.6a2.1 2.1 0 0 0-3-3L5.4 16z"/><path d="M14.6 6.4l3 3"/><path d="M13 20h7"/>',
      mic: '<rect x="9" y="2.5" width="6" height="11.5" rx="3"/><path d="M5.5 10.5v2a6.5 6.5 0 0 0 13 0v-2"/><path d="M12 19v3"/><path d="M8.8 22h6.4"/>',
      review: '<rect x="5" y="4" width="14" height="18" rx="2.5"/><path d="M9 4V2.8h6V4"/><path d="M9 9h6M9 13h6M9 17h3.5"/>',
      user: '<circle cx="12" cy="8" r="4"/><path d="M4.5 21a7.5 7.5 0 0 1 15 0"/>',
      flame: '<path d="M12 22c4 0 6.5-2.7 6.5-6.2 0-3-1.7-4.9-3.2-6.6C13.8 7.5 13 5.7 13 3c-2.6 1.4-4 3.8-4 6.2 0 1.2.4 2.1.4 2.1S8.1 9.8 7 8.6c-.6 1.3-1.5 3-1.5 5.2C5.5 19.3 8 22 12 22z"/>',
      bolt: '<path d="M13.5 2 5 13h5.5L9.8 22 19 10.5h-5.7z"/>',
      star: '<path d="m12 3 2.7 5.5 6 .9-4.3 4.2 1 6-5.4-2.8-5.4 2.8 1-6L3.3 9.4l6-.9z"/>',
      trophy: '<path d="M8 4h8v5a4 4 0 0 1-8 0z"/><path d="M8 6H4.5v2.5A3.5 3.5 0 0 0 8 12M16 6h3.5v2.5A3.5 3.5 0 0 1 16 12"/><path d="M12 13v4M8 21h8M9.5 21c0-2 .8-4 2.5-4s2.5 2 2.5 4"/>',
      target: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.3"/>',
      check: '<path d="m4.5 12.5 5 5 10-11"/>',
      x: '<path d="M6 6l12 12M18 6 6 18"/>',
      lock: '<rect x="4.5" y="10" width="15" height="11" rx="2.5"/><path d="M8 10V7.5a4 4 0 0 1 8 0V10"/>',
      volume: '<path d="M4 9.5v5h3.5L12 19V5L7.5 9.5z"/><path d="M16 8.5a5 5 0 0 1 0 7M18.8 5.8a9 9 0 0 1 0 12.4"/>',
      'volume-off': '<path d="M4 9.5v5h3.5L12 19V5L7.5 9.5z"/><path d="m16 9 5 6M21 9l-5 6"/>',
      'arrow-right': '<path d="M4 12h16M13 5l7 7-7 7"/>',
      'arrow-left': '<path d="M20 12H4M11 5l-7 7 7 7"/>',
      'chevron-right': '<path d="m9 5 7 7-7 7"/>',
      'chevron-down': '<path d="m5 9 7 7 7-7"/>',
      refresh: '<path d="M20 11a8 8 0 1 0-2.3 6.1"/><path d="M20 4v7h-7"/>',
      info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 7.5v.5"/>',
      spark: '<path d="M12 3v4M12 17v4M3 12h4M17 12h4M5.6 5.6l2.8 2.8M15.6 15.6l2.8 2.8M18.4 5.6l-2.8 2.8M8.4 15.6l-2.8 2.8"/>',
      clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
      chart: '<path d="M4 20V5M4 20h16"/><path d="M8 16v-4M12 16V8M16 16v-6"/>',
      calendar: '<rect x="3.5" y="5" width="17" height="16" rx="2.5"/><path d="M3.5 10h17M8 3v4M16 3v4"/>',
      'check-circle': '<circle cx="12" cy="12" r="9"/><path d="m8 12.2 2.7 2.7 5.5-5.6"/>',
      'x-circle': '<circle cx="12" cy="12" r="9"/><path d="m9 9 6 6M15 9l-6 6"/>',
      headphones: '<path d="M4 14v-2a8 8 0 0 1 16 0v2"/><rect x="3" y="14" width="4" height="6" rx="1.6"/><rect x="17" y="14" width="4" height="6" rx="1.6"/>',
      message: '<path d="M21 12a8.5 8.5 0 0 1-8.5 8.5H4l1.7-4A8.5 8.5 0 1 1 21 12z"/>',
      briefcase: '<rect x="3" y="7.5" width="18" height="13" rx="2.5"/><path d="M9 7.5V6a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v1.5M3 12.5h18"/><path d="M10.5 12.5v2h3v-2"/>',
      users: '<circle cx="9" cy="8" r="3.5"/><path d="M2.8 21a6.2 6.2 0 0 1 12.4 0"/><path d="M16 5.2a3.5 3.5 0 0 1 0 6.6M18.5 21a5.8 5.8 0 0 0-2.4-4.7"/>',
      flag: '<path d="M5 21V4"/><path d="M5 4h13l-2.5 4L18 12H5"/>',
      play: '<path d="M8 5.5v13l10-6.5z"/>',
      stop: '<rect x="6" y="6" width="12" height="12" rx="2"/>',
      edit: '<path d="M4 20h4l11-11a2.1 2.1 0 0 0-3-3L5 17z"/><path d="M13.5 6.5l3 3"/>',
      'trash': '<path d="M4 7h16M9 7V4.5h6V7M6 7l1 13h10l1-13M10 11v5M14 11v5"/>',
      settings: '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.9l.1.1-2.8 2.8-.1-.1a1.7 1.7 0 0 0-1.9-.3 1.7 1.7 0 0 0-1 1.6v.2h-4v-.2a1.7 1.7 0 0 0-1-1.6 1.7 1.7 0 0 0-1.9.3l-.1.1L4.2 17l.1-.1a1.7 1.7 0 0 0 .3-1.9 1.7 1.7 0 0 0-1.6-1H2.8v-4H3a1.7 1.7 0 0 0 1.6-1 1.7 1.7 0 0 0-.3-1.9L4.2 7 7 4.2l.1.1A1.7 1.7 0 0 0 9 4.6a1.7 1.7 0 0 0 1-1.6v-.2h4V3a1.7 1.7 0 0 0 1 1.6 1.7 1.7 0 0 0 1.9-.3l.1-.1L19.8 7l-.1.1a1.7 1.7 0 0 0-.3 1.9 1.7 1.7 0 0 0 1.6 1h.2v4H21a1.7 1.7 0 0 0-1.6 1z"/>'
    };
    const body = paths[name] || paths.info;
    return '<svg class="' + (extraClass || '') + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">' + body + '</svg>';
  }

  /* ---------------------------------------------------------
     5. Speech, toast and modal
     --------------------------------------------------------- */

  const synth = window.speechSynthesis || null;
  const Recognition = window.SpeechRecognition || window.webkitSpeechRecognition || null;
  let currentUtterance = null;
  let listening = false;
  let recognition = null;

  function speakText(text, slow) {
    if (!synth) {
      toast('Speech playback is not supported in this browser. Read the sentence aloud instead.', 'error');
      return;
    }
    try {
      synth.cancel();
      const utter = new SpeechSynthesisUtterance(String(text));
      utter.lang = 'en-US';
      utter.rate = slow ? 0.72 : 0.9;
      const voices = synth.getVoices ? synth.getVoices() : [];
      const preferred = voices.find(function (v) { return /en-IN/i.test(v.lang); }) ||
        voices.find(function (v) { return /en-US/i.test(v.lang); }) ||
        voices.find(function (v) { return /^en/i.test(v.lang); });
      if (preferred) utter.voice = preferred;
      currentUtterance = utter;
      synth.speak(utter);
    } catch (err) {
      console.warn('Speech synthesis failed', err);
      toast('Audio could not play. Please read the sentence aloud.', 'error');
    }
  }

  function stopSpeech() {
    if (synth) {
      try { synth.cancel(); } catch (err) { /* noop */ }
    }
    currentUtterance = null;
  }

  function stopListening() {
    if (recognition) {
      try { recognition.stop(); } catch (err) { /* noop */ }
    }
    listening = false;
  }

  let toastTimer = null;
  function toast(message, type) {
    const el = document.getElementById('toast');
    if (!el) return;
    el.textContent = message;
    el.className = 'toast show' + (type ? ' ' + type : '');
    if (toastTimer) window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(function () {
      el.className = 'toast';
    }, 3400);
  }

  const modalRoot = document.getElementById('modal-root');
  let lastFocused = null;

  function openModal(options) {
    const opts = options || {};
    if (!modalRoot) return;
    lastFocused = document.activeElement;
    modalRoot.innerHTML =
      '<div class="modal-backdrop" data-modal-backdrop>' +
        '<div class="modal" role="dialog" aria-modal="true" aria-labelledby="modal-title" tabindex="-1">' +
          '<div class="modal-head">' +
            '<h2 id="modal-title">' + esc(opts.title || 'SpeakReady') + '</h2>' +
            '<button class="icon-btn sm" data-action="close-modal" aria-label="Close dialog">' + icon('x') + '</button>' +
          '</div>' +
          '<div class="modal-body">' + (opts.body || '') + '</div>' +
          (opts.actions ? '<div class="modal-actions">' + opts.actions + '</div>' : '') +
        '</div>' +
      '</div>';
    const appEl = document.getElementById('app');
    if (appEl) appEl.setAttribute('inert', '');
    document.body.style.overflow = 'hidden';
    const dialog = modalRoot.querySelector('.modal');
    const focusable = modalRoot.querySelector('[data-action="close-modal"], .btn, button, input, select, textarea');
    if (focusable) focusable.focus();
    if (dialog) dialog.focus();
    modalRoot.addEventListener('keydown', modalKeydown);
  }

  function modalKeydown(event) {
    if (event.key === 'Escape') {
      event.preventDefault();
      closeModal();
      return;
    }
    if (event.key !== 'Tab') return;
    const focusables = Array.from(modalRoot.querySelectorAll('button:not([disabled]), a[href], input:not([disabled]), select:not([disabled]), textarea:not([disabled])'));
    if (!focusables.length) return;
    const first = focusables[0];
    const last = focusables[focusables.length - 1];
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  }

  function closeModal() {
    if (!modalRoot) return;
    modalRoot.removeEventListener('keydown', modalKeydown);
    modalRoot.innerHTML = '';
    const appEl = document.getElementById('app');
    if (appEl) appEl.removeAttribute('inert');
    document.body.style.overflow = '';
    if (lastFocused && typeof lastFocused.focus === 'function') lastFocused.focus();
  }

  /* ---------------------------------------------------------
     6. Shared UI builders
     --------------------------------------------------------- */

  const APP = document.getElementById('app');
  const NAV_ITEMS = [
    { key: 'home', href: '#/home', label: 'Home', icon: 'home' },
    { key: 'learn', href: '#/learn', label: 'Learn', icon: 'learn' },
    { key: 'practice', href: '#/practice', label: 'Practice', icon: 'practice' },
    { key: 'simulate', href: '#/simulate', label: 'Simulate', icon: 'mic' },
    { key: 'review', href: '#/review', label: 'Review', icon: 'review' },
    { key: 'profile', href: '#/profile', label: 'Profile', icon: 'user' }
  ];

  const SIDE_ITEMS = NAV_ITEMS.slice();
  SIDE_ITEMS.splice(2, 0, { key: 'plan', href: '#/plan', label: '30-day plan', icon: 'calendar' });

  function profileInitials(name) {
    const parts = String(name || 'S').trim().split(/\s+/).filter(Boolean);
    if (!parts.length) return 'S';
    if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
    return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
  }

  function speakButton(text, label, small) {
    return '<button class="' + (small ? 'speak-btn' : 'icon-btn') + '" data-action="speak" data-text="' + escAttr(text) + '" aria-label="' + escAttr(label || ('Play: ' + text)) + '" title="' + escAttr(label || 'Play audio') + '">' + icon('volume') + '</button>';
  }

  function miniStepper(lesson) {
    return '<div class="mini-steps" aria-hidden="true">' +
      STAGES.map(function (s, i) {
        const done = stageDone(lesson, s.key);
        const current = !done && nextStage(lesson) && nextStage(lesson).key === s.key;
        return '<div class="mini-step ' + (done ? 'done' : current ? 'current' : 'locked') + '">' +
          '<span class="dot">' + (done ? icon('check') : (i + 1)) + '</span>' +
          '<span>' + s.short + '</span></div>';
      }).join('') +
    '</div>';
  }

  function stageStepper(lesson, activeKey) {
    return '<nav class="stepper" aria-label="Lesson stages">' +
      STAGES.map(function (s, i) {
        const done = stageDone(lesson, s.key);
        const unlocked = stepUnlocked(lesson, s.key);
        const current = activeKey === s.key;
        const status = done ? 'done' : current ? 'current' : unlocked ? '' : 'locked';
        return '<button class="step-nav ' + status + '" data-action="go-step" data-step="' + s.key + '"' +
          (unlocked ? '' : ' data-locked="true"') +
          ' aria-current="' + (current ? 'step' : 'false') + '" aria-label="Step ' + (i + 1) + ': ' + s.label + (done ? ', completed' : unlocked ? '' : ', locked') + '">' +
          '<span class="step-dot">' + (done ? icon('check') : (i + 1)) + '</span>' +
          '<span>' + s.short + '</span></button>';
      }).join('') +
    '</nav>';
  }

  function statusChipFor(lesson, stage) {
    if (stageDone(lesson, stage.key)) return '<span class="badge green">Done</span>';
    if (!stepUnlocked(lesson, stage.key)) return '<span class="badge grey">Locked</span>';
    if (currentStepKey(lesson) === stage.key) return '<span class="badge">Current</span>';
    return '<span class="badge">Ready</span>';
  }

  function goto(path) {
    stopSpeech();
    stopListening();
    if (location.hash === '#' + path) {
      renderApp({ scroll: true, focus: true });
    } else {
      location.hash = path;
    }
  }

  /* ---------------------------------------------------------
     7. Router + app shell
     --------------------------------------------------------- */

  function parseRoute() {
    const raw = (location.hash || '#/home').replace(/^#\/?/, '');
    const parts = raw.split('?')[0].split('/').filter(Boolean);
    return { raw: raw, parts: parts };
  }

  function routeView(route) {
    const root = route.parts[0] || 'home';
    if (root === 'home') return { nav: 'home', title: 'Home', html: renderHome() };
    if (root === 'plan') return { nav: 'plan', title: '30-day plan', html: renderPlan() };
    if (root === 'learn') return { nav: 'learn', title: 'Learning path', html: renderLearn() };
    if (root === 'lesson') {
      if (route.parts[1] && route.parts[1] !== LESSON.id) return notFoundView();
      const step = route.parts[2];
      if (!step) return { nav: 'learn', title: LESSON.title, html: renderLessonOverview() };
      if (!STAGES.some(function (s) { return s.key === step; })) return notFoundView();
      return { nav: 'learn', title: stageTitle(step), html: renderStepPage(step) };
    }
    if (root === 'practice') return { nav: 'practice', title: 'Practice gym', html: renderPracticeHub() };
    if (root === 'simulate') return { nav: 'simulate', title: 'Interview & workplace simulations', html: renderSimulateHub() };
    if (root === 'review') return { nav: 'review', title: 'Review & improve', html: renderReviewHub() };
    if (root === 'notebook') return { nav: 'review', title: 'Mistake notebook', html: renderNotebook() };
    if (root === 'profile') return { nav: 'profile', title: 'Profile & settings', html: renderProfile() };
    if (root === 'progress') return { nav: 'profile', title: 'Progress dashboard', html: renderProgress() };
    return notFoundView();
  }

  function notFoundView() {
    return {
      nav: 'home',
      title: 'Page not found',
      html: '<div class="page"><div class="card empty"><div class="empty-ico">' + icon('info') + '</div><h3>This page does not exist</h3><p>The link may be old. Let’s go back to your dashboard.</p><a class="btn btn-primary" href="#/home">Go to Home</a></div></div>'
    };
  }

  function stageTitle(step) {
    const stage = STAGES.find(function (s) { return s.key === step; });
    return (stage ? stage.label : 'Lesson') + ' · ' + LESSON.title;
  }

  function topPills() {
    return '<div class="top-pills">' +
      '<span class="pill" title="Experience points">' + icon('bolt') + state.xp + '<span class="pill-muted">XP</span></span>' +
      '<span class="pill" title="Daily streak">' + icon('flame') + state.streak.count + '<span class="pill-muted">day' + (state.streak.count === 1 ? '' : 's') + '</span></span>' +
    '</div>';
  }

  function shell(page, route) {
    const today = totalXpToday();
    const goal = Number(state.profile.dailyGoal) || 50;
    const goalPct = clamp(pct(today, goal), 0, 100);
    const navLink = function (item) {
      return '<a class="side-link ' + (page.nav === item.key ? 'active' : '') + '" href="' + item.href + '"' +
        (page.nav === item.key ? ' aria-current="page"' : '') + '>' +
        icon(item.icon) + '<span>' + item.label + '</span><span class="side-dot"></span></a>';
    };
    const tab = function (item) {
      const active = page.nav === item.key || (page.nav === 'plan' && item.key === 'learn');
      return '<a class="tab ' + (active ? 'active' : '') + '" href="' + item.href + '"' +
        (active ? ' aria-current="page"' : '') + '>' +
        '<span class="tab-ico">' + icon(item.icon) + '</span><span>' + item.label + '</span></a>';
    };
    return '<div class="app-shell">' +
      '<aside class="sidebar" aria-label="Main navigation">' +
        '<a class="sidebar-brand" href="#/home" aria-label="SpeakReady home"><span class="brand-mark">S</span><span>SpeakReady<small>Learn · Speak · Grow</small></span></a>' +
        '<nav class="side-nav">' + SIDE_ITEMS.map(navLink).join('') + '</nav>' +
        '<div class="side-card">' +
          '<div class="sc-head"><span>Daily goal</span><span>' + today + ' / ' + goal + ' XP</span></div>' +
          '<div class="bar thin"><span style="width:' + goalPct + '%"></span></div>' +
          '<a class="side-profile" href="#/profile">' +
            '<span class="avatar">' + esc(profileInitials(state.profile.name)) + '</span>' +
            '<span><span class="sp-name">' + esc(state.profile.name) + '</span><span class="sp-level">' + esc(levelFor(state.xp).name) + '</span></span>' +
            '<span class="sp-arrow">' + icon('chevron-right') + '</span>' +
          '</a>' +
        '</div>' +
        '<div class="side-footer">Learn first. Understand. Practice. Speak. Improve.</div>' +
      '</aside>' +
      '<div class="app-main">' +
        '<header class="mobile-topbar">' +
          '<a class="brand" href="#/home"><span class="brand-mark">S</span><span class="brand-text">SpeakReady<small>Learn · Speak · Grow</small></span></a>' +
          topPills() +
        '</header>' +
        '<main id="main" tabindex="-1">' + page.html + '</main>' +
        '<footer class="site-foot">SpeakReady · ' + APP_VERSION + ' · Progress is stored in this browser.</footer>' +
        '<nav class="tabbar" aria-label="Main navigation">' + NAV_ITEMS.map(tab).join('') + '</nav>' +
      '</div>' +
    '</div>';
  }

  let lastRouteRaw = null;
  let firstRender = true;

  function renderApp(options) {
    const opts = options || {};
    const route = parseRoute();
    const initialRender = firstRender;
    if (!route.parts.length) {
      history.replaceState(null, '', '#/home');
      route.parts = ['home'];
    }
    const page = routeView(route);
    document.title = page.title + ' · SpeakReady';
    document.documentElement.classList.toggle('hide-tamil', !state.profile.showTamil);
    APP.innerHTML = shell(page, route);
    APP.querySelectorAll('[data-tamil], .tamil, .q-tamil').forEach(function (el) {
      el.setAttribute('lang', 'ta');
    });
    const isNewRoute = firstRender || route.raw !== lastRouteRaw;
    if (isNewRoute) {
      if (opts.scroll !== false) window.scrollTo(0, 0);
      if (opts.focus !== false && !initialRender) {
        const main = document.getElementById('main');
        if (main) window.requestAnimationFrame(function () { main.focus({ preventScroll: true }); });
      }
    }
    lastRouteRaw = route.raw;
    firstRender = false;
  }

  function renderPage() {
    renderApp({ scroll: false, focus: false });
  }

  /* ---------------------------------------------------------
     8. Dashboard
     --------------------------------------------------------- */

  function missionFor(lesson) {
    const goal = Number(state.profile.dailyGoal) || 50;
    const today = totalXpToday();
    const remaining = Math.max(0, goal - today);
    const next = nextStage(lesson);
    if (today >= goal) {
      return {
        label: 'Goal complete',
        title: 'Daily goal reached — keep it warm.',
        text: 'You earned ' + today + ' XP today. A short review helps the words stay with you.',
        btn: 'Open practice gym',
        href: '#/practice',
        xp: 'Bonus practice · +10 XP'
      };
    }
    if (!lesson.started) {
      return {
        label: 'Today’s mission',
        title: 'Start Lesson 1: simple sentences.',
        text: 'Learn three patterns, understand why they work, then say your own introduction.',
        btn: 'Start the lesson',
        href: '#/lesson/' + LESSON.id,
        xp: 'About 15 minutes · up to 115 XP'
      };
    }
    if (next) {
      const stage = STAGES.find(function (s) { return s.key === next.key; });
      return {
        label: 'Today’s mission',
        title: 'Continue: ' + stage.label + ' stage.',
        text: stage.desc,
        btn: 'Continue lesson',
        href: '#/lesson/' + LESSON.id + '/' + next.key,
        xp: 'Remaining daily goal · ' + remaining + ' XP'
      };
    }
    return {
      label: 'Today’s mission',
      title: 'Keep your streak alive.',
      text: 'Your lesson is complete. Run a five-question drill or revisit your voice answer.',
      btn: 'Practice for 2 minutes',
      href: '#/practice',
      xp: 'Daily goal · ' + remaining + ' XP to go'
    };
  }

  function continueHref(lesson) {
    if (!lesson.started) return '#/lesson/' + LESSON.id;
    if (lessonComplete(lesson)) return '#/lesson/' + LESSON.id + '/review';
    return '#/lesson/' + LESSON.id + '/' + currentStepKey(lesson);
  }

  function renderHome() {
    const profile = state.profile;
    const lesson = lessonState();
    const lvl = levelFor(state.xp);
    const nextLvl = nextLevelFor(state.xp);
    const levelProgress = nextLvl ? clamp(Math.round(((state.xp - lvl.min) / (nextLvl.min - lvl.min)) * 100), 0, 100) : 100;
    const today = totalXpToday();
    const goal = Number(profile.dailyGoal) || 50;
    const goalPct = clamp(pct(today, goal), 0, 100);
    const next = nextStage(lesson);
    const mission = missionFor(lesson);
    const completed = lessonComplete(lesson);
    const score = clamp(Number(profile.estimatedScore) || 45, 0, 100);
    const continueLabel = !lesson.started ? 'Start Lesson 1' : completed ? 'Review Lesson 1' : 'Continue learning';
    const nextLabel = next ? STAGES.find(function (s) { return s.key === next.key; }).label : 'Review';
    const earnedBadges = state.achievements.slice(0, 3).map(function (a) {
      return ACHIEVEMENTS.find(function (d) { return d.id === a.id; });
    }).filter(Boolean);
    const lockedBadges = ACHIEVEMENTS.filter(function (a) { return !hasAchievement(a.id); }).slice(0, Math.max(0, 3 - earnedBadges.length));
    const levelOne = CURRICULUM[0];

    return '<div class="page home">' +
      '<section class="hero" aria-labelledby="home-title">' +
        '<div class="hero-copy">' +
          '<span class="eyebrow">Vanakkam, ' + esc(profile.name) + ' 👋</span>' +
          '<h1 id="home-title">Speak English with confidence — one sentence at a time.</h1>' +
          '<p class="lead">' + esc(profile.careerObjective) + ' Start with simple, correct sentences you can use in interviews and at work.</p>' +
          '<div class="hero-actions">' +
            '<a class="btn btn-primary" href="' + continueHref(lesson) + '">' + (completed ? icon('refresh') : icon('play')) + continueLabel + '</a>' +
            '<a class="btn btn-secondary" href="#/learn">See learning path</a>' +
          '</div>' +
          '<div class="chip-row mt-2">' +
            '<span class="chip yellow">' + icon('bolt') + 'Level ' + lvl.n + ' · ' + lvl.name + '</span>' +
            '<span class="chip">' + icon('flag') + 'Foundation stage</span>' +
          '</div>' +
        '</div>' +
        '<div class="hero-score">' +
          '<div class="score-side">' +
            '<div class="score-ring" style="--score:' + score + '" role="img" aria-label="Estimated English score ' + score + ' out of 100">' +
              '<div class="score-ring-inner"><strong>' + score + '</strong><span>/ 100</span></div>' +
            '</div>' +
            '<div class="score-caption"><span class="badge">Estimated</span> Starting score, not a verified test. <button class="info-dot" data-action="score-info" aria-label="What does the estimated score mean?">i</button></div>' +
          '</div>' +
        '</div>' +
      '</section>' +

      '<section class="stat-grid" aria-label="Your progress at a glance">' +
        statCard('bolt', state.xp, 'Total XP', '') +
        statCard('flame', state.streak.count, 'Day streak', 'red') +
        statCard('target', today + ' / ' + goal, 'Today’s XP', 'green') +
        statCard('trophy', completed ? '1 / 1' : '0 / 1', 'Lessons done', '') +
      '</section>' +

      planHomeCard() +

      '<div class="home-grid two">' +
        '<section class="card lesson-now" aria-labelledby="current-lesson-title">' +
          '<div class="card-head">' +
            '<div><span class="module-tag">' + LESSON.moduleLabel + '</span><h2 id="current-lesson-title">' + LESSON.title + '</h2><p class="lesson-sub">' + LESSON.subtitle + '</p></div>' +
            '<span class="badge ' + (completed ? 'green' : '') + '">' + (completed ? 'Completed' : lesson.started ? 'In progress' : 'Ready') + '</span>' +
          '</div>' +
          miniStepper(lesson) +
          '<div class="progress-wrap">' +
            '<div class="bar-label"><span>Lesson progress</span><span>' + (completed ? '5 of 5 stages' : stageNumber(currentStepKey(lesson)) + ' of 5 stages') + '</span></div>' +
            '<div class="bar"><span style="width:' + (completed ? 100 : Math.round(((stageNumber(currentStepKey(lesson)) - 1) / 5) * 100)) + '%"></span></div>' +
          '</div>' +
          '<a class="btn btn-primary btn-block" href="' + continueHref(lesson) + '">' + (completed ? 'Review your work' : lesson.started ? 'Continue · ' + nextLabel : 'Start the lesson') + icon('arrow-right') + '</a>' +
        '</section>' +
        '<section class="mission-card" aria-labelledby="mission-title">' +
          '<span class="mission-label">' + icon('target') + mission.label + '</span>' +
          '<h2 id="mission-title">' + mission.title + '</h2>' +
          '<p>' + mission.text + '</p>' +
          '<span class="xp-chip">' + mission.xp + '</span><br>' +
          '<a class="btn" href="' + mission.href + '">' + mission.btn + icon('arrow-right') + '</a>' +
        '</section>' +
      '</div>' +

      '<div class="home-grid two">' +
        '<section class="card" aria-labelledby="path-preview-title">' +
          '<div class="card-head"><div><h2 id="path-preview-title">Your foundation path</h2><p class="muted">Level 1 · English Foundation</p></div><a class="btn btn-ghost btn-sm" href="#/learn">Full path ' + icon('arrow-right') + '</a></div>' +
          '<div class="module-list" style="padding:0;">' +
            levelOne.modules.map(moduleButton).join('') +
          '</div>' +
        '</section>' +
        '<section class="card" aria-labelledby="badges-title">' +
          '<div class="card-head"><div><h2 id="badges-title">Achievements</h2><p class="muted">' + state.achievements.length + ' earned</p></div><a class="btn btn-ghost btn-sm" href="#/progress">Progress ' + icon('arrow-right') + '</a></div>' +
          '<div class="badge-list">' +
            (earnedBadges.length ? earnedBadges.map(function (b) { return badgeRow(b, true); }).join('') : '') +
            lockedBadges.map(function (b) { return badgeRow(b, false); }).join('') +
            (!earnedBadges.length && !lockedBadges.length ? '<div class="empty"><p>Your badges will appear here.</p></div>' : '') +
          '</div>' +
        '</section>' +
      '</div>' +
    '</div>';
  }

  function statCard(iconName, value, label, tone) {
    return '<div class="stat-card"><span class="stat-ico ' + (tone || '') + '">' + icon(iconName) + '</span><span><span class="stat-value">' + esc(value) + '</span><span class="stat-label">' + esc(label) + '</span></span></div>';
  }

  function badgeRow(def, earned) {
    return '<div class="badge-item ' + (earned ? '' : 'locked') + '">' +
      '<span class="badge-ico ' + (earned ? '' : 'locked') + '">' + icon(earned ? def.icon : 'lock') + '</span>' +
      '<span><strong>' + esc(def.name) + '</strong><span>' + esc(earned ? def.desc : def.desc + ' Locked for now.') + '</span></span>' +
    '</div>';
  }

  /* ---------------------------------------------------------
     9. Learning path
     --------------------------------------------------------- */

  function moduleButton(module) {
    const lesson = lessonState();
    const isReady = !!module.ready;
    const isCurrent = isReady && !lessonComplete(lesson);
    const status = isReady ? (lessonComplete(lesson) ? 'Review' : lesson.started ? 'Continue' : 'Ready') : 'Locked';
    return '<button class="module-btn ' + (isReady ? 'ready' : 'locked') + '" data-action="open-module" data-module="' + module.id + '" aria-label="Module ' + module.num + ': ' + escAttr(module.name) + ' — ' + status + '">' +
      '<span class="module-num">' + (isReady ? (lessonComplete(lesson) ? icon('check') : module.num) : icon('lock')) + '</span>' +
      '<span class="module-info"><strong>' + esc(module.name) + '</strong><span>' + esc(isReady ? module.meta : 'Locked · opens after the foundation lessons') + '</span></span>' +
      (isReady ? '<span class="go-mini">' + icon('chevron-right') + '</span>' : '<span class="status-chip locked">Soon</span>') +
    '</button>';
  }

  function renderLearn() {
    const lesson = lessonState();
    const completedModules = lessonComplete(lesson) ? 1 : 0;
    const overall = completedModules ? 100 : 0;

    return '<div class="page">' +
      '<div class="page-head">' +
        '<span class="eyebrow neutral">' + icon('learn') + 'Learning path</span>' +
        '<h1 class="page-title">Your English journey, step by step.</h1>' +
        '<p class="page-sub">Five levels take you from simple sentences to a full workplace simulation. Foundations must be completed before advanced modules unlock.</p>' +
      '</div>' +

      '<div class="path-summary">' +
        '<div class="ps-copy"><span class="ps-num">' + completedModules + ' <small>/ 1 available lesson</small></span><span class="tiny muted">Sprint 1 build · full ' + TOTAL_MODULES + '-module map below</span></div>' +
        '<div class="bar-wrap"><div class="bar-label"><span>Available lesson progress</span><span>' + overall + '%</span></div><div class="bar"><span style="width:' + overall + '%"></span></div></div>' +
        '<a class="btn btn-secondary btn-sm" href="' + continueHref(lesson) + '">' + (lessonComplete(lesson) ? 'Review lesson' : 'Continue lesson') + '</a>' +
      '</div>' +

      '<p class="path-note">' + icon('info') + 'Only one lesson is playable in this Sprint 1 build. Locked modules are shown so you can see the full path; they open progressively as lessons are added in later sprints.</p>' +

      planHomeCard() +

      CURRICULUM.map(function (level, index) {
        const doneCount = level.modules.filter(function (m) { return m.ready && lessonComplete(lesson); }).length;
        const open = index === 0;
        return '<details class="level-block ' + (index === 0 ? 'current' : '') + '" ' + (open ? 'open' : '') + '>' +
          '<summary class="level-head">' +
            '<span class="level-num">' + level.num + '</span>' +
            '<span class="level-meta"><h2>Level ' + level.num + ' · ' + esc(level.name) + '</h2><p>' + esc(level.tagline) + '</p></span>' +
            '<span class="status-chip ' + (index === 0 ? 'available' : 'locked') + '">' + (index === 0 ? (doneCount ? 'Completed' : 'Start here') : 'Locked') + '</span>' +
            '<span class="level-arrow">' + icon('chevron-right') + '</span>' +
          '</summary>' +
          '<div class="module-list">' + level.modules.map(moduleButton).join('') + '</div>' +
        '</details>';
      }).join('') +
    '</div>';
  }

  /* ---------------------------------------------------------
     9b. 30-day interview + conversation plan
     --------------------------------------------------------- */

  const planOpen = {};

  function planTaskRow(day, task) {
    const checked = planTaskChecked(day, task.key);
    const done = planDayDone(day);
    return '<button class="plan-task ' + (checked ? 'done' : '') + (done ? ' locked' : '') + '" data-action="plan-toggle-task" data-day="' + day + '" data-task="' + task.key + '" aria-pressed="' + (checked ? 'true' : 'false') + '">' +
      '<span class="plan-check">' + (checked ? icon('check') : '') + '</span>' +
      '<span class="plan-task-info"><strong>' + esc(task.label) + '</strong><span>' + esc(task.sub) + '</span></span>' +
      '<span class="plan-xp">+' + Math.round(PLAN_XP / PLAN_TASKS.length) + ' XP</span>' +
    '</button>';
  }

  function planDayBody(day) {
    const meta = planDayMeta(day);
    if (!meta) return '';
    const done = planDayDone(day);
    const all = planAllTasks(day);
    const doneOn = planCompletedOn(day);
    return '<div class="plan-day-body">' +
      '<div class="plan-focus">' +
        '<span class="plan-label">' + icon('learn') + 'Pattern to learn</span>' +
        '<strong class="plan-focus-title">' + esc(meta.focus) + '</strong>' +
        '<div class="plan-examples">' +
          meta.pattern.map(function (line) {
            return '<div class="plan-example"><span>' + esc(line) + '</span>' + speakButton(line, 'Play example', true) + '</div>';
          }).join('') +
        '</div>' +
      '</div>' +

      '<div class="plan-tasks" aria-label="Day ' + day + ' tasks">' +
        PLAN_TASKS.map(function (t) { return planTaskRow(day, t); }).join('') +
      '</div>' +

      '<div class="plan-interview">' +
        '<span class="plan-label">' + icon('briefcase') + 'Interview practice</span>' +
        '<p class="plan-q">' + esc(meta.interview) + '</p>' +
        '<div class="callout neutral"><strong>Model answer</strong><span>“' + esc(meta.model) + '”</span></div>' +
      '</div>' +

      '<div class="callout"><strong>Today’s real-life task</strong><span>' + esc(meta.talk) + '</span></div>' +
      '<div class="tamil-block" data-tamil lang="ta">' + meta.tamil + '</div>' +

      '<div class="chip-row mt-1">' + meta.words.map(function (w) { return '<span class="chip">' + esc(w) + '</span>'; }).join('') + '</div>' +

      '<div class="plan-complete-row">' +
        '<button class="btn btn-primary" data-action="plan-complete-day" data-day="' + day + '"' + (done || !all ? ' disabled' : '') + '>' +
          (done ? icon('check-circle') + 'Day ' + day + ' complete' : icon('check') + 'Finish Day ' + day + ' · +' + PLAN_XP + ' XP') +
        '</button>' +
        '<span class="tiny muted">' + (done ? 'Completed ' + esc(doneOn) + '. You can still read the examples.' : all ? 'All tasks ticked. Finish when you are ready.' : 'Tick all 4 tasks to unlock the finish button.') + '</span>' +
      '</div>' +
    '</div>';
  }

  function planDayCard(day) {
    const meta = planDayMeta(day);
    if (!meta) return '';
    const status = planDayStatus(day);
    const done = planDayDone(day);
    const open = !!planOpen[String(day)];
    return '<details class="plan-day ' + status.key + '" data-plan-day="' + day + '"' + (open ? ' open' : '') + '>' +
      '<summary class="plan-day-head">' +
        '<span class="plan-num ' + (done ? 'done' : '') + '">' + (done ? icon('check') : day) + '</span>' +
        '<span class="plan-day-info"><strong>Day ' + day + ' · ' + esc(meta.title) + '</strong><span>' + esc(meta.focus) + ' · ' + meta.minutes + ' min</span></span>' +
        '<span class="plan-status ' + status.key + '">' + status.label + '</span>' +
        '<span class="plan-chevron">' + icon('chevron-right') + '</span>' +
      '</summary>' +
      planDayBody(day) +
    '</details>';
  }

  function planIntro() {
    const points = [
      { icon: 'calendar', title: '25 minutes a day', text: 'Four small tasks: learn, speak, interview answer and real conversation.' },
      { icon: 'briefcase', title: 'Interview focus', text: 'HR round, behavioural STAR stories, salary talk and two full mock interviews.' },
      { icon: 'message', title: 'Daily conversation', text: 'Phone calls, small talk, directions, work updates and client calls.' },
      { icon: 'bolt', title: '+20 XP every day', text: 'Finish all four tasks to complete the day. XP and streak grow with you.' }
    ];
    return '<section class="plan-intro card" aria-labelledby="plan-intro-title">' +
      '<span class="eyebrow yellow">' + icon('calendar') + '30-day journey</span>' +
      '<h2 id="plan-intro-title">Two goals, one daily habit.</h2>' +
      '<p class="lead">In 30 days you will practise the interview answers that matter and the everyday conversations you avoid. Each day is short, practical and explained in Tamil when you need it.</p>' +
      '<div class="plan-intro-grid">' +
        points.map(function (p) {
          return '<div class="plan-intro-item"><span class="pii-ico">' + icon(p.icon) + '</span><span><strong>' + p.title + '</strong><span>' + p.text + '</span></span></div>';
        }).join('') +
      '</div>' +
      '<div class="btn-row mt-2"><button class="btn btn-primary" data-action="plan-start">' + icon('play') + 'Start the 30-day plan</button><a class="btn btn-secondary" href="#/learn">Back to learning path</a></div>' +
      '<p class="tiny muted mt-1">You can start today and do Day 1 right away. No payment, no sign-up — your progress stays in this browser.</p>' +
    '</section>' +
    '<div class="plan-week-overview">' +
      PLAN_WEEKS.map(function (week) {
        const days = PLAN_DAYS.filter(function (d) { return d.week === week.n; });
        return '<section class="card plan-week-card">' +
          '<span class="week-num">Week ' + week.n + '</span>' +
          '<h3>' + esc(week.name) + '</h3>' +
          '<p class="tiny muted">' + week.range + ' · ' + esc(week.note) + '</p>' +
          '<div class="plan-week-list">' + days.map(function (d) { return '<span class="plan-week-day">' + d.d + '. ' + esc(d.title) + '</span>'; }).join('') + '</div>' +
        '</section>';
      }).join('') +
    '</div>';
  }

  function renderPlan() {
    const started = planStarted();
    const completed = planCompletedCount();
    const current = planCurrentDay();
    const percent = Math.round((completed / PLAN_DAYS.length) * 100);
    const meta = planDayMeta(current);
    const allDone = completed === PLAN_DAYS.length;

    if (!started) {
      return '<div class="page">' +
        '<div class="page-head">' +
          '<span class="eyebrow neutral">' + icon('calendar') + '30-day plan</span>' +
          '<h1 class="page-title">Thirty days. Interview ready.</h1>' +
          '<p class="page-sub">A daily plan for interviews and normal conversation — built for a Tamil speaker who already knows some English.</p>' +
        '</div>' +
        planIntro() +
      '</div>';
    }

    let body = '<div class="page">' +
      '<div class="page-head">' +
        '<span class="eyebrow yellow">' + icon('calendar') + '30-day plan</span>' +
        '<h1 class="page-title">Day ' + current + ' of 30' + (allDone ? ' — finished!' : '') + '</h1>' +
        '<p class="page-sub">One focused session each day: learn a pattern, speak it, prepare the interview answer, then use it in real conversation.</p>' +
      '</div>' +

      '<section class="plan-strip" aria-label="Plan progress">' +
        '<div class="plan-strip-stat"><span class="ps-num">' + completed + '<small>/30 days</small></span><span class="tiny muted">' + percent + '% complete' + (state.plan.startedAt ? ' · started ' + esc(formatShortDate(state.plan.startedAt)) : '') + '</span></div>' +
        '<div class="plan-strip-bar"><div class="bar-label"><span>Plan progress</span><span>' + completed + ' of 30</span></div><div class="bar"><span style="width:' + percent + '%"></span></div></div>' +
        '<button class="btn btn-ghost btn-sm" data-action="plan-restart">' + icon('refresh') + 'Restart</button>' +
      '</section>';

    if (allDone) {
      body += '<section class="card plan-done">' +
        '<span class="plan-done-ico">' + icon('trophy') + '</span>' +
        '<h2>Thirty days complete.</h2>' +
        '<p>You built a routine, practised every interview answer and spoke English daily. Now keep it warm: repeat one mock interview each week and keep using your mistake notebook.</p>' +
        '<div class="chip-row mt-2"><span class="chip green">' + icon('check') + '30 days done</span><span class="chip yellow">' + icon('bolt') + (PLAN_XP * 30) + ' plan XP</span><span class="chip">' + icon('flame') + 'Keep the streak</span></div>' +
        '<div class="btn-row mt-2"><a class="btn btn-primary" href="#/lesson/' + LESSON.id + '/review">Review Lesson 1</a><a class="btn btn-secondary" href="#/notebook">Open mistake notebook</a><a class="btn btn-secondary" href="#/progress">See progress</a></div>' +
      '</section>';
    } else {
      body += '<section class="plan-today" aria-labelledby="plan-today-title">' +
        '<div class="plan-today-head">' +
          '<span class="badge yellow">' + icon('calendar') + 'Today · Day ' + current + '</span>' +
          '<span class="chip">' + icon('clock') + meta.minutes + ' min</span>' +
          '<span class="chip">' + icon('bolt') + '+' + PLAN_XP + ' XP</span>' +
        '</div>' +
        '<h2 id="plan-today-title">' + esc(meta.title) + '</h2>' +
        '<p class="muted">' + esc(meta.focus) + '</p>' +
        planDayBody(current) +
      '</section>';
    }

    body += '<div class="plan-weeks">' +
      PLAN_WEEKS.map(function (week) {
        const days = PLAN_DAYS.filter(function (d) { return d.week === week.n; });
        const doneInWeek = days.filter(function (d) { return planDayDone(d.d); }).length;
        const open = days.some(function (d) { return d.d === current; });
        return '<details class="plan-week"' + (open ? ' open' : '') + '>' +
          '<summary class="plan-week-head">' +
            '<span class="week-num">Week ' + week.n + '</span>' +
            '<span class="plan-week-info"><strong>' + esc(week.name) + '</strong><span class="tiny muted">' + week.range + ' · ' + esc(week.note) + '</span></span>' +
            '<span class="week-count">' + doneInWeek + '/' + days.length + '</span>' +
            '<span class="week-chevron">' + icon('chevron-down') + '</span>' +
          '</summary>' +
          '<div class="plan-days">' + days.map(function (d) { return planDayCard(d.d); }).join('') + '</div>' +
        '</details>';
      }).join('') +
    '</div>' +
    '</div>';

    return body;
  }

  function planHomeCard() {
    if (!planStarted()) {
      return '<section class="plan-banner" aria-label="30-day interview and conversation plan">' +
        '<span class="plan-banner-ico">' + icon('calendar') + '</span>' +
        '<div class="plan-banner-copy"><strong>30-day interview + conversation plan</strong><span>25 minutes a day · 4 small tasks · built for your current level</span></div>' +
        '<button class="btn btn-primary btn-sm" data-action="plan-start">' + icon('play') + 'Start plan</button>' +
      '</section>';
    }
    const completed = planCompletedCount();
    const current = planCurrentDay();
    const meta = planDayMeta(current);
    const percent = Math.round((completed / PLAN_DAYS.length) * 100);
    const allDone = completed === PLAN_DAYS.length;
    return '<section class="plan-banner started" aria-label="30-day plan progress">' +
      '<span class="plan-banner-ico">' + icon('calendar') + '</span>' +
      '<div class="plan-banner-copy"><strong>' + (allDone ? '30-day plan complete 🎉' : 'Day ' + current + ' of 30 · ' + esc(meta.title)) + '</strong>' +
        '<span>' + completed + ' days done · ' + percent + '% complete' + (allDone ? '' : ' · +' + PLAN_XP + ' XP today') + '</span>' +
        '<div class="bar thin mt-1"><span style="width:' + percent + '%"></span></div>' +
      '</div>' +
      '<a class="btn btn-secondary btn-sm" href="#/plan">' + (allDone ? 'Review plan' : 'Open today’s plan') + icon('arrow-right') + '</a>' +
    '</section>';
  }

  /* ---------------------------------------------------------
     10. Lesson overview + stage helpers
     --------------------------------------------------------- */

  function lessonStatusText(lesson, stage) {
    if (stageDone(lesson, stage.key)) return 'Completed · review any time';
    if (!stepUnlocked(lesson, stage.key)) {
      const prev = STAGES[STAGES.findIndex(function (s) { return s.key === stage.key; }) - 1];
      return 'Locked · finish ' + (prev ? prev.label : 'the previous stage') + ' first';
    }
    if (currentStepKey(lesson) === stage.key) return 'Current stage';
    return 'Ready to start';
  }

  function renderLessonOverview() {
    const lesson = lessonState();
    const completed = lessonComplete(lesson);
    const next = nextStage(lesson);
    const cta = !lesson.started ? 'Start Lesson 1' : completed ? 'Review Lesson 1' : 'Continue: ' + STAGES.find(function (s) { return s.key === next.key; }).label;
    const ctaHref = '#/lesson/' + LESSON.id + '/' + currentStepKey(lesson);

    return '<div class="page">' +
      '<a class="btn btn-ghost btn-sm" href="#/learn" style="margin-left:-12px;">' + icon('arrow-left') + 'Learning path</a>' +
      '<section class="lesson-hero mt-1">' +
        '<span class="eyebrow">' + esc(LESSON.moduleLabel) + '</span>' +
        '<h1>' + esc(LESSON.title) + '</h1>' +
        '<p>' + esc(LESSON.subtitle) + '</p>' +
        '<div class="chip-row mt-2">' +
          '<span class="chip">' + icon('clock') + LESSON.minutes + ' min</span>' +
          '<span class="chip">' + icon('learn') + '5 stages</span>' +
          '<span class="chip yellow">' + icon('bolt') + 'Up to 115 XP</span>' +
          '<span class="chip ' + (completed ? 'green' : '') + '">' + icon(completed ? 'check-circle' : 'flag') + (completed ? 'Completed' : lesson.started ? 'In progress' : 'Not started') + '</span>' +
        '</div>' +
        '<div class="btn-row mt-2">' +
          '<button class="btn btn-primary" data-action="start-lesson" data-step="' + currentStepKey(lesson) + '">' + (completed ? icon('refresh') : icon('play')) + cta + '</button>' +
          '<a class="btn btn-secondary" href="#/learn">Back to path</a>' +
        '</div>' +
      '</section>' +

      '<div class="two-col mt-2">' +
        '<section class="card" aria-labelledby="stages-title">' +
          '<div class="card-head"><div><h2 id="stages-title">The five-stage cycle</h2><p class="muted">Learn before you perform. Retry as often as you need.</p></div></div>' +
          '<div class="stage-list">' +
            STAGES.map(function (stage, i) {
              const done = stageDone(lesson, stage.key);
              const unlocked = stepUnlocked(lesson, stage.key);
              const current = currentStepKey(lesson) === stage.key;
              return '<button class="stage-item ' + (done ? 'done' : '') + ' ' + (current ? 'current' : '') + ' ' + (unlocked ? '' : 'locked') + '" data-action="go-step" data-step="' + stage.key + '"' + (unlocked ? '' : ' data-locked="true"') + '>' +
                '<span class="stage-num">' + (done ? icon('check') : i + 1) + '</span>' +
                '<span class="stage-item-info"><strong>' + stage.label + '</strong><span>' + lessonStatusText(lesson, stage) + ' · ' + stage.desc + '</span></span>' +
                '<span class="stage-xp">+' + stage.xp + ' XP</span>' +
              '</button>';
            }).join('') +
          '</div>' +
        '</section>' +

        '<div style="display:grid;gap:13px;align-content:start;">' +
          '<section class="card" aria-labelledby="objectives-title">' +
            '<div class="card-head"><div><h2 id="objectives-title">By the end, you can…</h2></div></div>' +
            '<ul class="objective-list">' + LESSON.objectives.map(function (o) { return '<li>' + icon('check-circle') + '<span>' + esc(o) + '</span></li>'; }).join('') + '</ul>' +
          '</section>' +
          '<div class="callout">' + icon('info') + '<span><strong>Voice is optional.</strong> The microphone uses your browser’s speech-to-text. If it is unavailable, everything still works with typing.</span></div>' +
          '<div class="callout neutral">' + icon('mic') + '<span><strong>How feedback works.</strong> We check sentence structure, key words and missing information — not pronunciation. No AI score is invented.</span></div>' +
        '</div>' +
      '</div>' +
    '</div>';
  }

  function renderLockedStep(step) {
    const lesson = lessonState();
    const index = STAGES.findIndex(function (s) { return s.key === step; });
    const prev = STAGES[index - 1];
    const target = prev ? prev.key : 'learn';
    return '<div class="page">' +
      '<div class="card locked-panel mt-2">' +
        '<div class="locked-ico">' + icon('lock') + '</div>' +
        '<h2>This stage is locked</h2>' +
        '<p>Finish the ' + (prev ? prev.label : 'previous') + ' stage first. SpeakReady builds each skill before asking you to use it.</p>' +
        '<div class="btn-row mt-2" style="justify-content:center;">' +
          '<a class="btn btn-primary" href="#/lesson/' + LESSON.id + '/' + target + '">Go to ' + (prev ? prev.label : 'Learn') + '</a>' +
          '<a class="btn btn-secondary" href="#/lesson/' + LESSON.id + '">Lesson overview</a>' +
        '</div>' +
      '</div>' +
    '</div>';
  }

  function renderStepPage(step) {
    const lesson = lessonState();
    if (!stepUnlocked(lesson, step)) return renderLockedStep(step);
    if (!lesson.started) {
      lesson.started = true;
      lesson.startedAt = lesson.startedAt || new Date().toISOString();
      saveState();
    }
    if (step === 'learn') return renderLearnStep(lesson);
    if (step === 'understand') return renderUnderstandStep(lesson);
    if (step === 'practice') return renderPracticeStep(lesson);
    if (step === 'voice') return renderVoiceStep(lesson);
    return renderReviewStep(lesson);
  }

  /* ---------------------------------------------------------
     11. Stage 1 — Learn
     --------------------------------------------------------- */

  function renderLearnStep(lesson) {
    const done = stageDone(lesson, 'learn');
    const isRetry = !done && lesson.xpByStage.learn != null;

    return '<div class="page">' +
      '<a class="btn btn-ghost btn-sm" href="#/lesson/' + LESSON.id + '" style="margin-left:-12px;">' + icon('arrow-left') + 'Lesson overview</a>' +
      stageStepper(lesson, 'learn') +
      '<div class="stage-head">' +
        '<span class="stage-kicker">Stage 1 of 5 · Learn</span>' +
        '<h1 id="learn-title">The sentence machine: who → action → what</h1>' +
        '<p>You do not need difficult grammar words today. You need three patterns you can use immediately. Listen, read, and say each sentence aloud once.</p>' +
      '</div>' +

      '<section class="big-idea" aria-labelledby="big-idea-title">' +
        '<h2 id="big-idea-title" style="font-size:1.02rem;">One idea makes English easier</h2>' +
        '<p style="margin-top:6px;font-size:.92rem;color:var(--ink-2);">English sentences are built in a line: <strong>WHO</strong> → <strong>ACTION</strong> → <strong>WHAT</strong>. Tamil often puts the action at the end. English puts it early. Practise this order and hundreds of sentences become possible.</p>' +
        '<div class="order-row" aria-label="English word order example">' +
          '<div class="order-cell"><span>Who</span><b>I</b></div><span class="order-arrow" aria-hidden="true">→</span>' +
          '<div class="order-cell"><span>Action</span><b>design</b></div><span class="order-arrow" aria-hidden="true">→</span>' +
          '<div class="order-cell"><span>What</span><b>mobile apps</b></div>' +
        '</div>' +
        '<div class="tamil-block" data-tamil><span class="tamil-tag">தமிழ் விளக்கம்</span>ஆங்கில வாக்கியத்தில் முதலில் <strong>யார்</strong> (I), அடுத்து <strong>செயல்</strong> (design), பிறகு <strong>எது</strong> (mobile apps) வரும். தமிழில் வினைச்சொல் கடைசியில் வரும்; ஆங்கிலத்தில் செயலுக்குப் பிறகு வரும்.</div>' +
      '</section>' +

      '<div class="learn-block"><h2>' + icon('spark') + 'Three patterns to remember</h2><p>Each pattern is a frame. Change the words at the end, and the sentence still works.</p></div>' +

      LESSON.patterns.map(function (p, i) {
        return '<section class="pattern-card" aria-labelledby="pattern-' + i + '">' +
          '<div class="pattern-top"><span class="pattern-num">' + (i + 1) + '</span><span><span class="pattern-title" id="pattern-' + i + '">' + esc(p.title) + '</span><span class="pattern-sub">' + esc(p.sub) + '</span></span></div>' +
          '<div class="formula">' + p.formula + '</div>' +
          '<ul class="example-list">' +
            p.examples.map(function (ex) {
              return '<li class="example-row"><span class="ex-text">' + esc(ex.text) + '<span class="ex-note">' + esc(ex.note) + '</span></span>' + speakButton(ex.text) + '</li>';
            }).join('') +
          '</ul>' +
          '<div class="tamil-block" data-tamil><span class="tamil-tag">தமிழ்</span>' + p.tamil + '</div>' +
          '<p class="mistake-why" style="margin-top:8px;">' + icon('info') + ' ' + esc(p.tip) + '</p>' +
        '</section>';
      }).join('') +

      '<section class="card tight mb-2" aria-labelledby="negative-title">' +
        '<div class="card-head"><div><h2 id="negative-title">Making it negative (simple)</h2><p class="muted">Add “not” after the first helping verb.</p></div></div>' +
        '<ul class="example-list">' +
          '<li class="example-row"><span class="ex-text">I am <b>not</b> a beginner forever.<span class="ex-note">I am not = நான் இல்லை</span></span>' + speakButton('I am not a beginner forever.') + '</li>' +
          '<li class="example-row"><span class="ex-text">I do <b>not</b> have a lot of experience yet.<span class="ex-note">I do not have = என்னிடம் இல்லை</span></span>' + speakButton('I do not have a lot of experience yet.') + '</li>' +
          '<li class="example-row"><span class="ex-text">I <b>cannot</b> speak perfectly yet, but I am learning.<span class="ex-note">cannot / can’t = முடியாது</span></span>' + speakButton('I cannot speak perfectly yet, but I am learning.') + '</li>' +
        '</ul>' +
      '</section>' +

      '<div class="two-col">' +
        '<section class="card" aria-labelledby="formal-title">' +
          '<div class="card-head"><div><h2 id="formal-title">Formal vs friendly</h2><p class="muted">Both are correct. Choose by situation.</p></div></div>' +
          '<table class="formal-table"><thead><tr><th>Formal / interview</th><th>Friendly / everyday</th></tr></thead><tbody>' +
            '<tr><td>I am a designer.</td><td>I’m a designer.</td></tr>' +
            '<tr><td>I cannot join today.</td><td>I can’t join today.</td></tr>' +
            '<tr><td>I do not have experience yet.</td><td>I don’t have experience yet.</td></tr>' +
          '</tbody></table>' +
          '<p class="small muted" style="margin-top:9px;">In interviews, full forms sound slightly more careful. With teammates, contractions sound natural.</p>' +
        '</section>' +
        '<section class="card" aria-labelledby="context-title">' +
          '<div class="card-head"><div><h2 id="context-title">When you will use this</h2></div></div>' +
          '<ul class="objective-list">' +
            '<li>' + icon('check-circle') + '<span>Introducing yourself on your first day.</span></li>' +
            '<li>' + icon('check-circle') + '<span>Answering “Tell me about yourself” in an interview.</span></li>' +
            '<li>' + icon('check-circle') + '<span>Giving a one-minute update in a stand-up meeting.</span></li>' +
            '<li>' + icon('check-circle') + '<span>Introducing yourself to a client on a call.</span></li>' +
          '</ul>' +
          '<div class="callout green mt-2">' + icon('check-circle') + '<span><strong>Start simple.</strong> A short correct sentence sounds more confident than a long confusing one.</span></div>' +
        '</section>' +
      '</div>' +

      '<section class="card mt-2" aria-labelledby="mistakes-title">' +
        '<div class="card-head"><div><h2 id="mistakes-title">Three mistakes to avoid</h2><p class="muted">These are the most common beginner errors. Notice them now, and you will hear them later.</p></div></div>' +
        '<div class="mistake-pair">' +
          LESSON.mistakes.map(function (m) {
            return '<div style="padding:10px 0;border-bottom:1px solid #f6f2ea;">' +
              '<div class="mistake-x"><b>✗</b><span>' + esc(m.wrong) + '</span></div>' +
              '<div class="mistake-ok"><b>✓</b><span>' + esc(m.right) + '</span></div>' +
              '<p class="mistake-why">' + esc(m.why) + '</p>' +
              '<div class="tamil-block" data-tamil style="margin-top:6px;padding:8px 10px;">' + m.tamil + '</div>' +
            '</div>';
          }).join('') +
        '</div>' +
      '</section>' +

      '<section class="card mt-2" aria-labelledby="vocab-title">' +
        '<div class="card-head"><div><h2 id="vocab-title">Vocabulary for this lesson</h2><p class="muted">Tap a word to hear the example sentence.</p></div><span class="chip">' + LESSON.vocab.length + ' words</span></div>' +
        '<div class="vocab-grid">' +
          LESSON.vocab.map(function (v) {
            return '<button class="vocab-item" data-action="speak" data-text="' + escAttr(v.say) + '" aria-label="Play example for ' + escAttr(v.word) + ': ' + escAttr(v.say) + '">' +
              '<span class="vocab-word">' + esc(v.word) + icon('volume') + '</span>' +
              '<span class="vocab-tamil">' + v.tamil + '</span>' +
            '</button>';
          }).join('') +
        '</div>' +
        '<p class="tiny muted mt-1">Tamil meanings are a support, not a translation to memorise. Try to connect the English word to the idea.</p>' +
      '</section>' +

      '<section class="card mt-2" aria-labelledby="aloud-title">' +
        '<div class="card-head"><div><h2 id="aloud-title">Say these three sentences aloud</h2><p class="muted">Listening and speaking now makes the voice stage easier.</p></div></div>' +
        '<ul class="example-list">' +
          ['I am a UI designer.', 'I have two years of experience.', 'I can design mobile apps.'].map(function (s) {
            return '<li class="example-row"><span class="ex-text" style="font-weight:650;">' + esc(s) + '</span>' + speakButton(s, 'Listen and repeat: ' + s) + '</li>';
          }).join('') +
        '</ul>' +
      '</section>' +

      '<div class="stage-actions">' +
        '<a class="btn btn-secondary" href="#/lesson/' + LESSON.id + '">' + icon('arrow-left') + 'Lesson overview</a>' +
        '<button class="btn btn-primary" data-action="complete-learn">' + (done ? 'Continue to Understand' : (isRetry ? 'Continue to Understand' : 'I understand — Understand stage')) + ' ' + icon('arrow-right') + '</button>' +
      '</div>' +
      (done ? '<p class="tiny muted center mt-1">' + icon('check-circle') + ' Learn stage completed. Review it any time.</p>' : '<p class="tiny muted center mt-1">Completing this stage adds +10 XP the first time.</p>') +
    '</div>';
  }

  /* ---------------------------------------------------------
     12. Stage 2 — Understand
     --------------------------------------------------------- */

  function firstUnfinishedUnderstand(lesson) {
    return LESSON.understand.find(function (q) {
      const a = lesson.understand.answers[q.id];
      return !(a && a.done);
    });
  }

  function understandAnswer(lesson, q) {
    const map = lesson.understand.answers;
    if (!map[q.id]) {
      map[q.id] = {
        attempts: 0,
        wrong: 0,
        firstTryCorrect: null,
        done: false,
        chosen: null,
        lastWrong: null,
        matched: [],
        selectedLeft: null,
        wrongPair: null
      };
    }
    return map[q.id];
  }

  function understandXpPreview(lesson) {
    const stats = understandStats(lesson);
    return XP_RULES.understandBase + stats.correct * XP_RULES.understandPerCorrect;
  }

  function renderUnderstandStep(lesson) {
    const viewId = lesson.understand.viewing;
    const viewed = viewId ? LESSON.understand.find(function (item) { return item.id === viewId; }) : null;
    const viewedAnswer = viewed ? lesson.understand.answers[viewed.id] : null;
    const q = viewed && viewedAnswer && viewedAnswer.done ? viewed : firstUnfinishedUnderstand(lesson);
    const stats = understandStats(lesson);
    const stageComplete = stageDone(lesson, 'understand');
    const awarded = lesson.xpByStage.understand;
    const qNumber = q ? LESSON.understand.indexOf(q) + 1 : 0;

    let body;
    if (!q) {
      body = '<section class="card practice-summary">' +
        '<div class="score-bubble">' + pct(stats.correct, stats.total) + '%</div>' +
        '<h2>' + (stageComplete ? 'Understanding stage complete' : 'You checked every idea') + '</h2>' +
        '<p>' + stats.correct + ' of ' + stats.total + ' questions correct on the first try. ' + (awarded != null ? 'XP earned: ' + awarded : 'Finish to collect your XP.') + '</p>' +
        '<div class="result-grid" style="max-width:520px;margin:14px auto;">' +
          '<div class="result-tile"><b>' + stats.correct + '</b><span>first-try correct</span></div>' +
          '<div class="result-tile"><b>' + (stats.total - stats.correct) + '</b><span>needed retries</span></div>' +
          '<div class="result-tile"><b>' + (awarded != null ? awarded : understandXpPreview(lesson)) + '</b><span>XP</span></div>' +
        '</div>' +
        '<div class="btn-row" style="justify-content:center;">' +
          '<button class="btn btn-primary" data-action="finish-understand">' + (awarded != null ? 'Continue to Practice' : 'Finish & continue') + icon('arrow-right') + '</button>' +
          '<button class="btn btn-secondary" data-action="review-answers" data-stage="understand">Review answers</button>' +
        '</div>' +
      '</section>';
    } else {
      body = '<section class="card question-card" aria-labelledby="q-title">' +
        '<div class="q-meta"><span class="badge">Question ' + qNumber + ' of ' + stats.total + '</span><span class="tiny muted">Explain why · retry freely</span></div>' +
        '<div class="question-progress"><div class="bar thin"><span style="width:' + pct(stats.done, stats.total) + '%"></span></div><span>' + stats.done + '/' + stats.total + '</span></div>' +
        (q.type === 'match' ? renderMatchQuestion(lesson, q) : renderMcqQuestion(lesson, q)) +
      '</section>';
    }

    return '<div class="page">' +
      '<a class="btn btn-ghost btn-sm" href="#/lesson/' + LESSON.id + '" style="margin-left:-12px;">' + icon('arrow-left') + 'Lesson overview</a>' +
      stageStepper(lesson, 'understand') +
      '<div class="stage-head"><span class="stage-kicker">Stage 2 of 5 · Understand</span><h1>Check the idea, not your memory.</h1><p>Every answer comes with a reason. A wrong answer is information, not a punishment — try again as many times as you need.</p></div>' +
      body +
      '<div class="callout neutral mt-2">' + icon('info') + '<span>Your first answer counts toward the practice accuracy. Retries are unlimited and never reduce your learning XP below the completion reward.</span></div>' +
    '</div>';
  }

  function renderMcqQuestion(lesson, q) {
    const a = understandAnswer(lesson, q);
    const showCorrect = !!a.done;
    const showWrong = !a.done && a.lastWrong != null;
    return '<h2 class="q-prompt" id="q-title">' + esc(q.prompt) + '</h2>' +
      '<p class="q-tamil" data-tamil>' + q.tamil + '</p>' +
      '<div class="q-body"><div class="options" role="group" aria-labelledby="q-title">' +
        q.options.map(function (opt, i) {
          let cls = 'option';
          let disabled = showCorrect;
          if (showCorrect && i === q.correct) cls += ' correct';
          if (showWrong && i === a.lastWrong) cls += ' wrong';
          if (showWrong && i === q.correct && a.done) cls += ' correct';
          return '<button class="' + cls + '" data-action="answer-mcq" data-q="' + q.id + '" data-opt="' + i + '"' + (disabled ? ' disabled' : '') + '>' +
            '<span class="option-letter">' + String.fromCharCode(65 + i) + '</span>' +
            '<span class="option-text">' + esc(opt) + '</span>' +
            (showCorrect && i === q.correct ? icon('check-circle', 'tick') : '') +
          '</button>';
        }).join('') +
      '</div>' +
      (showCorrect ?
        '<div class="explain green"><strong>' + icon('check-circle') + 'Correct — here is why</strong>' + esc(q.explanation) +
          '<div class="tamil-block" data-tamil>' + q.tamilExplanation + '</div>' +
          '<div class="btn-row mt-1"><button class="btn btn-primary btn-sm" data-action="next-understand">' + (firstUnfinishedUnderstand(lesson) ? 'Next question' : 'See my result') + icon('arrow-right') + '</button></div>' +
        '</div>' :
        showWrong ?
        '<div class="explain wrong"><strong>' + icon('x-circle') + 'Not quite — let’s look at why</strong>' + esc(q.optionNotes[a.lastWrong] || 'Read the sentence again and check the verb pattern.') + '<p class="tiny muted mt-1">Try another option. The explanation will stay with you.</p></div>' :
        '') +
      '</div>';
  }

  function renderMatchQuestion(lesson, q) {
    const a = understandAnswer(lesson, q);
    const leftPairs = q.pairs;
    const rightPairs = q.rightOrder.map(function (i) { return q.pairs[i]; });
    const allMatched = q.pairs.every(function (p) { return a.matched.indexOf(p.id) !== -1; });
    return '<h2 class="q-prompt" id="q-title">' + esc(q.prompt) + '</h2>' +
      '<p class="q-tamil" data-tamil>' + q.tamil + '</p>' +
      '<div class="q-body">' +
        '<div class="match-wrap">' +
          '<div><div class="match-col-title">English</div><div class="match-col">' +
            leftPairs.map(function (p) {
              const matched = a.matched.indexOf(p.id) !== -1;
              const selected = a.selectedLeft === p.id;
              return '<button class="match-btn ' + (selected ? 'selected ' : '') + (matched ? 'matched' : '') + (a.wrongPair && a.wrongPair.left === p.id ? ' wrong-flash' : '') + '" data-action="match-left" data-pair="' + p.id + '"' + (matched ? ' disabled' : '') + '>' +
                '<span>' + esc(p.en) + '</span>' + (matched ? '<span class="mini-check">' + icon('check') + '</span>' : '') +
              '</button>';
            }).join('') +
          '</div></div>' +
          '<div><div class="match-col-title">தமிழ்</div><div class="match-col">' +
            rightPairs.map(function (p) {
              const matched = a.matched.indexOf(p.id) !== -1;
              return '<button class="match-btn ' + (matched ? 'matched' : '') + '" data-action="match-right" data-pair="' + p.id + '"' + (matched ? ' disabled' : '') + '>' +
                '<span class="tamil">' + p.ta + '</span>' + (matched ? '<span class="mini-check">' + icon('check') + '</span>' : '') +
              '</button>';
            }).join('') +
          '</div></div>' +
        '</div>' +
        (a.wrongPair && !allMatched ? '<div class="explain wrong"><strong>' + icon('x-circle') + 'Not a match</strong>Look again at the verb. “I am” tells us who someone is. “I have” tells us what is with them. “I can” tells us an ability.</div>' : '') +
        (allMatched ?
          '<div class="explain green"><strong>' + icon('check-circle') + 'All matched</strong>' + esc(q.explanation) +
            '<div class="tamil-block" data-tamil>' + q.tamilExplanation + '</div>' +
            '<div class="btn-row mt-1"><button class="btn btn-primary btn-sm" data-action="next-understand">' + (firstUnfinishedUnderstand(lesson) ? 'Next question' : 'See my result') + icon('arrow-right') + '</button></div>' +
          '</div>' :
          '<p class="tiny muted mt-1">' + (a.selectedLeft ? 'Now choose the matching Tamil meaning.' : 'Tap an English sentence first, then its Tamil meaning.') + '</p>') +
      '</div>';
  }

  /* ---------------------------------------------------------
     13. Stage 3 — Practice
     --------------------------------------------------------- */

  function firstUnfinishedPractice(lesson) {
    return LESSON.practice.find(function (q) {
      const a = lesson.practice.answers[q.id];
      return !(a && a.done);
    });
  }

  function practiceAnswer(lesson, q) {
    const map = lesson.practice.answers;
    if (!map[q.id]) {
      map[q.id] = {
        attempts: 0,
        wrong: 0,
        firstTryCorrect: null,
        done: false,
        draft: '',
        built: [],
        feedback: null,
        submitted: ''
      };
    }
    if (!Array.isArray(map[q.id].built)) map[q.id].built = [];
    return map[q.id];
  }

  function practiceXpPreview(lesson) {
    const stats = practiceStats(lesson);
    return XP_RULES.practiceBase + stats.correct * XP_RULES.practicePerCorrect;
  }

  function renderPracticeStep(lesson) {
    const viewId = lesson.practice.viewing;
    const viewed = viewId ? LESSON.practice.find(function (item) { return item.id === viewId; }) : null;
    const viewedAnswer = viewed ? lesson.practice.answers[viewed.id] : null;
    const q = viewed && viewedAnswer && viewedAnswer.done ? viewed : firstUnfinishedPractice(lesson);
    const stats = practiceStats(lesson);
    const stageComplete = stageDone(lesson, 'practice');
    const awarded = lesson.xpByStage.practice;
    const qNumber = q ? LESSON.practice.indexOf(q) + 1 : 0;

    let body;
    if (!q) {
      body = '<section class="card practice-summary">' +
        '<div class="score-bubble">' + pct(stats.correct, stats.total) + '%</div>' +
        '<h2>' + (stageComplete ? 'Practice stage complete' : 'Every sentence built') + '</h2>' +
        '<p>' + stats.correct + ' of ' + stats.total + ' answers were correct on the first try. ' + (awarded != null ? 'XP earned: ' + awarded : 'Finish to collect your XP.') + '</p>' +
        '<div class="result-grid" style="max-width:520px;margin:14px auto;">' +
          '<div class="result-tile"><b>' + stats.correct + '</b><span>first-try correct</span></div>' +
          '<div class="result-tile"><b>' + (stats.total - stats.correct) + '</b><span>needed retries</span></div>' +
          '<div class="result-tile"><b>' + (awarded != null ? awarded : practiceXpPreview(lesson)) + '</b><span>XP</span></div>' +
        '</div>' +
        '<div class="btn-row" style="justify-content:center;">' +
          '<button class="btn btn-primary" data-action="finish-practice">' + (awarded != null ? 'Continue to Voice' : 'Finish & continue') + icon('arrow-right') + '</button>' +
          '<button class="btn btn-secondary" data-action="review-answers" data-stage="practice">Review answers</button>' +
        '</div>' +
        '<button class="btn btn-ghost btn-sm mt-1" data-action="redo-practice">Practise these again (no extra XP)</button>' +
      '</section>';
    } else {
      body = '<section class="card question-card" aria-labelledby="p-title">' +
        '<div class="q-meta"><span class="badge">Practice ' + qNumber + ' of ' + stats.total + '</span><span class="tiny muted">Hints available · retry freely</span></div>' +
        '<div class="question-progress"><div class="bar thin"><span style="width:' + pct(stats.done, stats.total) + '%"></span></div><span>' + stats.done + '/' + stats.total + '</span></div>' +
        renderPracticeQuestion(lesson, q) +
      '</section>';
    }

    return '<div class="page">' +
      '<a class="btn btn-ghost btn-sm" href="#/lesson/' + LESSON.id + '" style="margin-left:-12px;">' + icon('arrow-left') + 'Lesson overview</a>' +
      stageStepper(lesson, 'practice') +
      '<div class="stage-head"><span class="stage-kicker">Stage 3 of 5 · Practice</span><h1>Build the sentence yourself.</h1><p>Fill, arrange, translate and correct. Use a hint whenever you need one — hints are a tool, not a penalty.</p></div>' +
      body +
      '<div class="callout neutral mt-2">' + icon('info') + '<span>This stage checks the pattern you just learned. It is not a full grammar test, and you can retry every question.</span></div>' +
    '</div>';
  }

  function renderPracticeQuestion(lesson, q) {
    const a = practiceAnswer(lesson, q);
    const hintLevel = Number(lesson.practice.hints[q.id]) || 0;
    let inputHtml = '';

    if (q.type === 'fill') {
      inputHtml = '<p class="q-prompt" id="p-title">' + esc(q.prompt) + '</p>' +
        (q.sentence ? '<div class="formula" style="margin:10px 0 13px;font-size:1.05rem;">' + esc(q.sentence) + '</div>' : '') +
        (q.tamil ? '<p class="q-tamil" data-tamil>' + q.tamil + '</p>' : '') +
        '<label class="sr-only" for="practice-input">Your answer</label>' +
        '<input class="input" id="practice-input" data-practice-input="' + q.id + '" type="text" autocomplete="off" autocapitalize="none" spellcheck="false" placeholder="' + escAttr(q.placeholder || 'Type your answer') + '" value="' + escAttr(a.draft || '') + '">';
    } else if (q.type === 'arrange') {
      const built = a.done && a.submitted ? norm(a.submitted).split(' ') : a.built;
      inputHtml = '<p class="q-prompt" id="p-title">' + esc(q.prompt) + '</p><p class="q-tamil" data-tamil>' + q.tamil + '</p>' +
        '<div class="q-body">' +
          '<div class="answer-zone" aria-label="Your sentence">' +
            built.map(function (w) {
              return a.done ? '<span class="answer-chip">' + esc(w) + '</span>' : '<button class="answer-chip" data-action="remove-word" data-word="' + escAttr(w) + '">' + esc(w) + '<span aria-hidden="true"> ×</span><span class="sr-only"> remove</span></button>';
            }).join('') +
          '</div>' +
          (a.done ? '<p class="small green-text mt-1">' + esc(q.explanation) + '</p>' :
          '<div class="word-bank">' + q.tokens.map(function (w) {
            const used = a.built.indexOf(w) !== -1;
            return '<button class="word ' + (used ? 'used' : '') + '" data-action="add-word" data-word="' + escAttr(w) + '"' + (used ? ' disabled' : '') + '>' + esc(w) + '</button>';
          }).join('') + '</div>') +
        '</div>';
    } else if (q.type === 'translate') {
      inputHtml = '<p class="q-prompt" id="p-title">' + esc(q.prompt) + '</p>' +
        '<div class="formula" style="margin:10px 0 12px;font-family:var(--tamil-font);">' + q.tamilText + '</div>' +
        '<label class="sr-only" for="practice-input">Your English translation</label>' +
        '<input class="input" id="practice-input" data-practice-input="' + q.id + '" type="text" autocomplete="off" autocapitalize="sentences" placeholder="' + escAttr(q.placeholder || 'Write your answer') + '" value="' + escAttr(a.draft || '') + '">';
    } else if (q.type === 'correct') {
      inputHtml = '<p class="q-prompt" id="p-title">' + esc(q.prompt) + '</p><p class="q-tamil" data-tamil>' + q.tamil + '</p>' +
        '<p class="mistake-x" style="margin:10px 0 12px;"><b>✗</b><span>' + esc(q.wrong) + '</span></p>' +
        '<label class="sr-only" for="practice-input">Your corrected sentence</label>' +
        '<input class="input" id="practice-input" data-practice-input="' + q.id + '" type="text" autocomplete="off" autocapitalize="sentences" placeholder="' + escAttr(q.placeholder || 'Rewrite the sentence') + '" value="' + escAttr(a.draft || '') + '">';
    } else if (q.type === 'write') {
      inputHtml = '<p class="q-prompt" id="p-title">' + esc(q.prompt) + '</p><p class="q-tamil" data-tamil>' + q.tamil + '</p>' +
        '<p class="small muted mt-1">' + esc(q.instruction) + '</p>' +
        '<label class="sr-only" for="practice-input">Your sentence</label>' +
        '<textarea class="textarea" id="practice-input" data-practice-input="' + q.id + '" placeholder="' + escAttr(q.placeholder || 'Write your sentence') + '" style="margin-top:9px;">' + esc(a.draft || '') + '</textarea>';
    }

    return inputHtml +
      (hintLevel >= 1 ? '<div class="practice-hint"><strong>Hint 1:</strong> ' + esc(q.hint) + '</div>' : '') +
      (hintLevel >= 2 && q.hint2 ? '<div class="practice-hint strong"><strong>Hint 2:</strong> ' + esc(q.hint2) + '</div>' : '') +
      (a.feedback === 'wrong' && !a.done ? '<div class="explain wrong practice-feedback"><strong>' + icon('x-circle') + 'Not quite — try again</strong>' + esc(a.done ? '' : (q.type === 'write' ? 'Your sentence should start with “I can” and include an action.' : 'Check the pattern and the verb. Use the hint if you need it, then try once more.')) + '</div>' : '') +
      (a.done ?
        '<div class="explain green practice-feedback"><strong>' + icon('check-circle') + 'Correct</strong>' + esc(q.explanation) +
          (q.type === 'write' && q.model ? '<p class="mt-1"><strong>Model:</strong> “' + esc(q.model) + '”</p>' : '') +
          '<div class="tamil-block" data-tamil>' + q.tamilExplanation + '</div>' +
          '<div class="btn-row mt-1"><button class="btn btn-primary btn-sm" data-action="next-practice">' + (firstUnfinishedPractice(lesson) ? 'Next practice' : 'See my result') + icon('arrow-right') + '</button></div>' +
        '</div>' :
        '<div class="hint-row">' +
          '<button class="btn btn-primary" data-action="check-practice" data-q="' + q.id + '">Check answer</button>' +
          '<button class="btn btn-secondary" data-action="show-hint" data-q="' + q.id + '"' + (hintLevel >= 2 || !q.hint2 ? ' disabled' : '') + '>' + icon('info') + (hintLevel === 0 ? 'Hint' : hintLevel === 1 && q.hint2 ? 'Another hint' : 'Hints shown') + '</button>' +
        '</div>');
  }

  function checkPracticeInput(q, raw) {
    const value = norm(raw);
    if (!value) return false;
    if (q.type === 'write') {
      const words = value.split(' ').filter(Boolean);
      return words.length >= 3 && value.indexOf('i can ') === 0 && words[1] === 'can';
    }
    if (q.type === 'arrange') {
      return value === norm(q.answer);
    }
    const accepted = (q.answers || []).map(norm);
    return accepted.indexOf(value) !== -1;
  }

  /* ---------------------------------------------------------
     14. Stage 4 — Voice simulation
     --------------------------------------------------------- */

  function analyseVoice(text) {
    const words = norm(text).split(' ').filter(Boolean);
    const checks = [
      { id: 'intro', label: 'Introduced yourself with “I am” or “My name is”', pass: /\b(i am|i'm|my name is|this is)\b/.test(norm(text)) },
      { id: 'have', label: 'Mentioned something you have', pass: /\b(i have|i've)\b/.test(norm(text)) },
      { id: 'can', label: 'Mentioned an ability with “I can”', pass: /\bi can\b/.test(norm(text)) },
      { id: 'career', label: 'Connected to design, frontend or the web', pass: /\b(design|designer|ui|ux|frontend|front end|web)\b/.test(norm(text)) },
      { id: 'goal', label: 'Mentioned learning English or a career goal', pass: /\b(english|learn|learning|goal|job|career|interview)\b/.test(norm(text)) },
      { id: 'length', label: 'Used 12 words or more', pass: words.length >= 12 }
    ];
    const issues = [];
    const n = norm(text);
    if (/\bi am have\b/.test(n)) issues.push('Do not put “am” and “have” together. Use “I have …”.');
    if (/\bi can to\b/.test(n)) issues.push('After “can”, use the verb without “to”.');
    if (/\bi have \d+ years\b/.test(n) && !/\byears of experience\b/.test(n)) issues.push('For age, use “I am … years old”. For experience, use “I have … years of experience”.');
    if (/\bi am design\b|\bi am frontend\b/.test(n)) issues.push('Add “a” before the role: “I am a designer”.');
    if (/\bme is\b/.test(n)) issues.push('Use “I am”, not “me is”.');
    if (/\bi am agree\b/.test(n)) issues.push('Say “I agree”, not “I am agree”.');

    const passed = checks.filter(function (c) { return c.pass; }).length;
    const rawScore = Math.round((passed / checks.length) * 100);
    const score = clamp(rawScore - issues.length * 8, 0, 100);
    return {
      score: score,
      checks: checks,
      issues: issues,
      wordCount: words.length,
      sentenceCount: Math.max(1, (String(text).match(/[.!?]+/g) || []).length || 1)
    };
  }

  function updateVoiceDom(isListening, message) {
    const mic = document.getElementById('voice-mic');
    const label = document.getElementById('voice-mic-label');
    const status = document.getElementById('voice-status');
    const dot = document.getElementById('voice-dot');
    const wave = document.getElementById('voice-wave');
    const stop = document.getElementById('voice-stop');
    if (mic) {
      mic.classList.toggle('listening', !!isListening);
      mic.setAttribute('aria-label', isListening ? 'Stop listening' : 'Start voice recording');
    }
    if (label) label.textContent = isListening ? 'Listening… tap to stop' : 'Tap to speak';
    if (status && message) status.textContent = message;
    if (dot) {
      dot.className = 'status-dot ' + (isListening ? 'red' : 'green');
    }
    if (wave) wave.classList.toggle('on', !!isListening);
    if (stop) stop.classList.toggle('hide', !isListening);
  }

  function recognitionErrorMessage(code) {
    switch (code) {
      case 'not-allowed':
      case 'service-not-allowed':
        return 'Microphone access was blocked. Allow it in your browser settings, or type your answer below.';
      case 'no-speech':
        return 'I did not catch any speech. Tap the mic and try again, or type your answer.';
      case 'audio-capture':
        return 'No microphone was found. You can still type your answer below.';
      case 'network':
        return 'Speech recognition needs a connection in this browser. Please type your answer.';
      case 'aborted':
        return 'Recording stopped.';
      default:
        return 'Speech recognition had a problem. Try again or type your answer below.';
    }
  }

  function startVoiceRecognition() {
    if (!Recognition) {
      toast('Speech recognition is not supported here. Type your answer instead.', 'error');
      return;
    }
    if (listening) {
      stopListening();
      updateVoiceDom(false, 'Recording stopped. Check your text or try again.');
      return;
    }
    if (synth) {
      try { synth.cancel(); } catch (err) { /* noop */ }
    }
    let finalText = '';
    try {
      recognition = new Recognition();
      recognition.lang = 'en-IN';
      recognition.interimResults = true;
      recognition.continuous = false;
      recognition.maxAlternatives = 1;

      recognition.onstart = function () {
        listening = true;
        updateVoiceDom(true, 'Listening… speak naturally in English.');
      };

      recognition.onresult = function (event) {
        let interim = '';
        for (let i = event.resultIndex; i < event.results.length; i += 1) {
          const transcript = event.results[i][0].transcript;
          if (event.results[i].isFinal) {
            finalText += ' ' + transcript;
          } else {
            interim += transcript;
          }
        }
        const textarea = document.getElementById('voice-text');
        if (textarea) {
          textarea.value = (finalText + ' ' + interim).replace(/\s+/g, ' ').trim();
          lessonState().voice.lastText = textarea.value;
          scheduleSave();
        }
        const status = document.getElementById('voice-status');
        if (status) {
          const lastResult = event.results[event.results.length - 1];
          status.textContent = lastResult && lastResult.isFinal
            ? 'Captured. Check your answer when you are ready.'
            : 'Listening… keep speaking.';
        }
      };

      recognition.onerror = function (event) {
        listening = false;
        updateVoiceDom(false, recognitionErrorMessage(event.error));
        if (event.error === 'not-allowed' || event.error === 'service-not-allowed') {
          toast('Microphone permission was not granted.', 'error');
        }
      };

      recognition.onend = function () {
        listening = false;
        const textarea = document.getElementById('voice-text');
        const hasText = textarea && textarea.value.trim();
        updateVoiceDom(false, hasText ? 'Captured. Check your answer when you are ready.' : 'Tap the mic to try again, or type your answer.');
      };

      recognition.start();
    } catch (err) {
      listening = false;
      updateVoiceDom(false, 'Could not start the microphone. Please type your answer below.');
      console.warn('Speech recognition failed to start', err);
    }
  }

  function renderVoiceStep(lesson) {
    const v = lesson.voice;
    const analysed = v.analysed && v.lastText;
    const result = analysed ? analyseVoice(v.lastText) : null;
    const voiceStageDone = stageDone(lesson, 'voice');
    const canListen = !!Recognition;
    const canSpeak = !!synth;

    return '<div class="page">' +
      '<a class="btn btn-ghost btn-sm" href="#/lesson/' + LESSON.id + '" style="margin-left:-12px;">' + icon('arrow-left') + 'Lesson overview</a>' +
      stageStepper(lesson, 'voice') +
      '<div class="stage-head"><span class="stage-kicker">Stage 4 of 5 · Voice simulation</span><h1>Now say it in your own words.</h1><p>This is a safe rehearsal. Speak slowly, use short sentences, and retry as many times as you like. Typing is always available.</p></div>' +

      '<div class="two-col">' +
        '<section class="voice-prompt" aria-labelledby="voice-task-title">' +
          '<div class="between"><h3 id="voice-task-title">Your speaking task</h3><button class="speak-btn" data-action="speak" data-text="' + escAttr(LESSON.voice.prompt) + '" aria-label="Listen to the speaking task">' + icon('volume') + '</button></div>' +
          '<div class="prompt-quote">' + esc(LESSON.voice.prompt) + '</div>' +
          '<div class="tamil-block" data-tamil><span class="tamil-tag">தமிழ்</span>' + LESSON.voice.tamil + '</div>' +
          '<ul class="checklist">' + LESSON.voice.checklist.map(function (c) { return '<li>' + icon('check-circle') + '<span>' + esc(c) + '</span></li>'; }).join('') + '</ul>' +
        '</section>' +
        '<section class="card" aria-labelledby="voice-support-title">' +
          '<div class="card-head"><div><h2 id="voice-support-title">Browser support</h2><p class="muted">We show exactly what this browser can do.</p></div></div>' +
          '<div class="check-list" style="margin-top:0;">' +
            '<div class="voice-status-row" style="justify-content:flex-start;margin-top:0;"><span class="status-dot ' + (canSpeak ? 'green' : 'amber') + '"></span>' + (canSpeak ? 'Example audio is available.' : 'Audio playback is not available. Read the examples aloud.') + '</div>' +
            '<div class="voice-status-row" style="justify-content:flex-start;margin-top:6px;"><span class="status-dot ' + (canListen ? 'green' : 'amber') + '"></span>' + (canListen ? 'Speech-to-text is available in this browser.' : 'Speech input is not supported here — type your answer.') + '</div>' +
          '</div>' +
          '<p class="tiny muted mt-1">Recognition language: English (India) via your browser. Audio is processed by your browser, not uploaded by SpeakReady.</p>' +
          '<div class="voice-note">' + icon('info') + '<span>We check <strong>words, structure and missing information</strong>. We do <strong>not</strong> measure pronunciation or fluency, and we will not pretend to.</span></div>' +
        '</section>' +
      '</div>' +

      '<section class="card voice-box mt-2" aria-labelledby="voice-record-title">' +
        '<div class="card-head"><div><h2 id="voice-record-title">Record or type your answer</h2><p class="muted">Aim for three sentences. You can edit the text after speaking.</p></div><span class="badge ' + (v.attempts ? 'green' : '') + '">' + v.attempts + ' attempt' + (v.attempts === 1 ? '' : 's') + '</span></div>' +
        '<div class="mic-area">' +
          '<button class="mic-btn" id="voice-mic" data-action="voice-mic" aria-label="Start voice recording"' + (canListen ? '' : ' disabled title="Speech recognition is not supported here"') + '>' + icon('mic') + '</button>' +
          '<span class="mic-label" id="voice-mic-label">' + (canListen ? 'Tap to speak' : 'Type below instead') + '</span>' +
          '<div class="wave" id="voice-wave" aria-hidden="true"><span></span><span></span><span></span><span></span><span></span><span></span><span></span><span></span><span></span></div>' +
          '<div class="voice-status-row" role="status" aria-live="polite"><span class="status-dot" id="voice-dot"></span><span id="voice-status">' + (canListen ? 'Ready when you are.' : 'Voice input is unavailable. Your text answer works the same way.') + '</span></div>' +
          '<button class="btn btn-secondary btn-sm hide" id="voice-stop" data-action="stop-voice">' + icon('stop') + 'Stop listening</button>' +
        '</div>' +
        '<div class="voice-transcript">' +
          '<label for="voice-text">Your answer (speech appears here, or type it yourself)</label>' +
          '<textarea class="textarea" id="voice-text" placeholder="Example: Hello, I am Manoharan. I am a UI designer. I have design skills, and I can build simple web pages.">' + esc(v.lastText || '') + '</textarea>' +
          '<div class="voice-actions">' +
            '<button class="btn btn-primary" data-action="check-voice">Check my answer</button>' +
            '<button class="btn btn-secondary" data-action="voice-retry">' + icon('refresh') + 'Retry</button>' +
            '<button class="btn btn-ghost btn-sm" data-action="speak" data-text="' + escAttr(LESSON.voice.sample) + '" data-slow="true">' + icon('volume') + 'Hear a model answer</button>' +
          '</div>' +
          '<p class="tiny muted mt-1">Checked as text: ' + (v.lastText ? norm(v.lastText).split(' ').filter(Boolean).length + ' words' : 'nothing yet') + '. Use “Retry” to clear and start again.</p>' +
        '</div>' +

        (result ?
          '<div class="voice-result" id="voice-result">' +
            '<div class="voice-score-head">' +
              '<div class="voice-score-ring" style="--score:' + result.score + '"><b>' + result.score + '</b></div>' +
              '<div><h3>' + (result.score >= 70 ? 'Strong structure' : result.score >= 45 ? 'A good start' : 'Let’s build it up') + '</h3><p>Structure and content check · ' + result.wordCount + ' words · about ' + result.sentenceCount + ' sentence' + (result.sentenceCount === 1 ? '' : 's') + '. Not a pronunciation score.</p></div>' +
            '</div>' +
            '<ul class="check-list">' +
              result.checks.map(function (c) {
                return '<li class="' + (c.pass ? 'pass' : 'fail') + '">' + icon(c.pass ? 'check-circle' : 'info') + '<span>' + esc(c.label) + '</span></li>';
              }).join('') +
            '</ul>' +
            (result.issues.length ? '<div class="explain wrong"><strong>' + icon('x-circle') + 'Small fixes</strong><ul class="grammar-tips">' + result.issues.map(function (i) { return '<li>' + esc(i) + '</li>'; }).join('') + '</ul></div>' : '') +
            (result.checks.filter(function (c) { return !c.pass; }).length ? '<div class="callout mt-1">' + icon('info') + '<span><strong>Next try:</strong> add ' + result.checks.filter(function (c) { return !c.pass; }).map(function (c) { return c.label.toLowerCase(); }).join('; ') + '.</span></div>' : '<div class="callout green mt-1">' + icon('check-circle') + '<span><strong>All key information is there.</strong> Try it once more slowly, without reading, to build confidence.</span></div>') +
            '<div class="model-answer">' +
              '<div class="model-answer-head"><strong>Improved example</strong><button class="speak-btn" data-action="speak" data-text="' + escAttr(LESSON.voice.sample) + '" data-slow="true" aria-label="Listen to the improved example">' + icon('volume') + '</button></div>' +
              '<p class="mt-1">' + esc(LESSON.voice.sample) + '</p>' +
              '<div class="tamil-block" data-tamil>' + LESSON.voice.sampleTamil + '</div>' +
              '<p class="tiny" style="margin-top:6px;">You do not need to memorise this. Borrow the structure, not the exact words.</p>' +
            '</div>' +
            '<div class="btn-row mt-2">' +
              '<button class="btn btn-primary" data-action="finish-voice">Continue to Review' + icon('arrow-right') + '</button>' +
              '<button class="btn btn-secondary" data-action="voice-retry">' + icon('refresh') + 'Speak again</button>' +
            '</div>' +
            (v.bestScore != null ? '<p class="tiny muted mt-1">Best structure score so far: ' + v.bestScore + '/100. Retries do not reduce your XP.</p>' : '') +
          '</div>' :
          '<div class="voice-note">' + icon('info') + '<span>After you check your answer, you will see what was clear, what was missing, and one improved example. Continue is available after your first check.</span></div>') +
      '</section>' +

      '<div class="stage-actions">' +
        '<a class="btn btn-secondary" href="#/lesson/' + LESSON.id + '/practice">' + icon('arrow-left') + 'Back to Practice</a>' +
        (voiceStageDone ? '<button class="btn btn-primary" data-action="finish-voice">Continue to Review ' + icon('arrow-right') + '</button>' : '<span class="small muted">Say or type your answer to unlock Review.</span>') +
      '</div>' +
    '</div>';
  }

  /* ---------------------------------------------------------
     15. Stage 5 — Review
     --------------------------------------------------------- */

  function ensureReviewComplete(lesson) {
    if (stageDone(lesson, 'review')) return 0;
    lesson.stageDone.review = true;
    lesson.reviewSeen = true;
    lesson.completed = true;
    if (!lesson.completedAt) lesson.completedAt = new Date().toISOString();
    lesson.currentStep = 'review';
    let earned = 0;
    if (lesson.xpByStage.review == null) {
      lesson.xpByStage.review = XP_RULES.review;
      addXp(XP_RULES.review, 'Review stage complete', { quiet: true });
      earned += XP_RULES.review;
    }
    if (lesson.xpByStage.completion == null) {
      lesson.xpByStage.completion = XP_RULES.completion;
      addXp(XP_RULES.completion, 'Lesson 1 completion bonus', { quiet: true });
      earned += XP_RULES.completion;
    }
    unlockAchievement('lesson-one', true);
    saveState();
    if (earned) {
      toast('+' + earned + ' XP · Lesson 1 complete', 'success');
      launchConfetti();
    }
    return earned;
  }

  function launchConfetti() {
    try {
      if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
      const wrap = document.createElement('div');
      wrap.className = 'celebrate';
      const colours = ['#FFD24C', '#1F9D6B', '#F2B705', '#FFE49A', '#FF8C7A'];
      for (let i = 0; i < 26; i += 1) {
        const piece = document.createElement('span');
        piece.className = 'confetti';
        piece.style.left = Math.round(Math.random() * 100) + '%';
        piece.style.background = colours[i % colours.length];
        piece.style.setProperty('--drift', (Math.round(Math.random() * 160) - 80) + 'px');
        piece.style.animationDelay = (Math.random() * 0.5) + 's';
        piece.style.animationDuration = (1.9 + Math.random() * 1.2) + 's';
        wrap.appendChild(piece);
      }
      document.body.appendChild(wrap);
      window.setTimeout(function () { wrap.remove(); }, 3200);
    } catch (err) { /* decorative only */ }
  }

  function areasToImprove(lesson) {
    const list = [];
    LESSON.understand.forEach(function (q) {
      const a = lesson.understand.answers[q.id];
      if (a && a.done && !a.firstTryCorrect) list.push('Revisit the idea: ' + q.prompt);
    });
    LESSON.practice.forEach(function (q) {
      const a = lesson.practice.answers[q.id];
      if (a && a.done && !a.firstTryCorrect) list.push('Practise again: ' + q.prompt.replace(/\.$/, ''));
    });
    if (lesson.voice.lastText) {
      analyseVoice(lesson.voice.lastText).checks.forEach(function (c) {
        if (!c.pass) list.push('In your introduction, add: ' + c.label.toLowerCase() + '.');
      });
    }
    if (!list.length) {
      list.push('Keep the patterns warm: run the five-question drill in the Practice gym.');
      list.push('Record your introduction again without reading, and aim for a calm, slower pace.');
    }
    return list.slice(0, 5);
  }

  function strengthsFor(lesson) {
    const u = understandStats(lesson);
    const p = practiceStats(lesson);
    const list = [];
    if (u.done && u.accuracy >= 80) list.push('You understood the three core sentence patterns.');
    if (p.done && p.accuracy >= 80) list.push('You built and corrected sentences accurately.');
    if (lesson.voice.lastText) {
      const passed = analyseVoice(lesson.voice.lastText).checks.filter(function (c) { return c.pass; });
      if (passed.length >= 4) list.push('Your introduction included most of the key information.');
    }
    if (!list.length) list.push('You completed the full learning cycle — that is the hardest step.');
    return list.slice(0, 4);
  }

  function xpBreakdown(lesson) {
    const labels = {
      learn: 'Learn stage',
      understand: 'Understand stage',
      practice: 'Practice stage',
      voice: 'Voice simulation',
      review: 'Review stage',
      completion: 'Lesson completion bonus'
    };
    return Object.keys(lesson.xpByStage).map(function (key) {
      return { key: key, label: labels[key] || key, amount: lesson.xpByStage[key] };
    });
  }

  function renderReviewStep(lesson) {
    ensureReviewComplete(lesson);
    const u = understandStats(lesson);
    const p = practiceStats(lesson);
    const score = overallScore(lesson);
    const mistakes = state.mistakes.filter(function (m) { return m.lessonId === LESSON.id; });
    const openMistakes = mistakes.filter(function (m) { return !m.resolved; });
    const xpLines = xpBreakdown(lesson);
    const totalXp = lessonXpEarned(lesson);
    const bestVoice = lesson.voice.bestScore;
    const areas = areasToImprove(lesson);
    const strengths = strengthsFor(lesson);

    return '<div class="page">' +
      '<a class="btn btn-ghost btn-sm" href="#/lesson/' + LESSON.id + '" style="margin-left:-12px;">' + icon('arrow-left') + 'Lesson overview</a>' +
      stageStepper(lesson, 'review') +

      '<section class="review-hero" aria-labelledby="review-title">' +
        '<div class="trophy">' + icon('trophy') + '</div>' +
        '<span class="badge green">Lesson complete</span>' +
        '<h1 id="review-title">You finished the cycle.</h1>' +
        '<p>Learn → Understand → Practice → Speak → Review. That is how confidence is built.</p>' +
        '<div class="result-grid" style="max-width:620px;margin:14px auto;">' +
          '<div class="result-tile"><b>' + score + '</b><span>lesson score / 100</span></div>' +
          '<div class="result-tile"><b>' + totalXp + '</b><span>XP earned</span></div>' +
          '<div class="result-tile"><b>' + (bestVoice != null ? bestVoice : '—') + '</b><span>voice structure / 100</span></div>' +
        '</div>' +
        '<div class="hero-actions">' +
          '<button class="btn btn-secondary" data-action="retry-lesson">' + icon('refresh') + 'Retry lesson</button>' +
          '<a class="btn btn-primary" href="#/home">Back to Home' + icon('arrow-right') + '</a>' +
        '</div>' +
        '<p class="tiny muted mt-1">Practice score is based on this lesson, not a formal English exam.</p>' +
      '</section>' +

      '<div class="score-banner mt-2">' +
        '<div><div class="big-score">' + score + '<small>/100</small></div><span class="tiny muted">overall lesson</span></div>' +
        '<div class="sb-copy">' +
          '<div class="bar-label"><span>Understanding ' + u.accuracy + '% · Practice ' + p.accuracy + '% · Voice ' + (bestVoice != null ? bestVoice + '%' : 'not scored') + '</span></div>' +
          '<div class="bar green"><span style="width:' + score + '%"></span></div>' +
        '</div>' +
      '</div>' +

      '<div class="two-col">' +
        '<section class="card" aria-labelledby="strengths-title">' +
          '<div class="card-head"><div><h2 id="strengths-title">What went well</h2><p class="muted">Keep doing these.</p></div><span class="badge green">' + u.correct + '/' + u.total + ' understanding</span></div>' +
          '<ul class="objective-list">' + strengths.map(function (s) { return '<li>' + icon('check-circle') + '<span>' + esc(s) + '</span></li>'; }).join('') + '</ul>' +
          '<div class="divider"></div>' +
          '<div class="bar-label"><span>Practice first-try accuracy</span><span>' + p.accuracy + '%</span></div>' +
          '<div class="bar"><span style="width:' + p.accuracy + '%"></span></div>' +
        '</section>' +
        '<section class="card" aria-labelledby="improve-title">' +
          '<div class="card-head"><div><h2 id="improve-title">Areas to improve</h2><p class="muted">Small, specific next steps.</p></div></div>' +
          '<ul class="objective-list">' + areas.map(function (s) { return '<li>' + icon('target') + '<span>' + esc(s) + '</span></li>'; }).join('') + '</ul>' +
        '</section>' +
      '</div>' +

      '<div class="two-col mt-2">' +
        '<section class="card" aria-labelledby="mistakes-title">' +
          '<div class="card-head"><div><h2 id="mistakes-title">Your mistakes from this lesson</h2><p class="muted">' + openMistakes.length + ' open · ' + mistakes.length + ' total</p></div><a class="btn btn-ghost btn-sm" href="#/notebook">Notebook ' + icon('arrow-right') + '</a></div>' +
          (mistakes.length ? '<div class="mistake-list">' + mistakes.slice(0, 5).map(function (m) { return mistakeCardHtml(m); }).join('') + '</div>' :
            '<div class="empty"><div class="empty-ico">' + icon('check-circle') + '</div><h3>No mistakes recorded</h3><p>That is a clean first pass. Your notebook will collect anything you miss in future lessons.</p></div>') +
        '</section>' +
        '<div style="display:grid;gap:13px;align-content:start;">' +
          '<section class="card" aria-labelledby="voice-result-title">' +
            '<div class="card-head"><div><h2 id="voice-result-title">Voice simulation</h2><p class="muted">Structure and content check only.</p></div></div>' +
            (lesson.voice.lastText ?
              '<p class="small" style="color:var(--ink-2);"><strong>What you said:</strong> “' + esc(lesson.voice.lastText) + '”</p>' +
              '<div class="bar-label mt-1"><span>Best structure score</span><span>' + (bestVoice != null ? bestVoice : 0) + '/100</span></div><div class="bar green"><span style="width:' + (bestVoice || 0) + '%"></span></div>' +
              '<p class="tiny muted mt-1">Pronunciation and fluency are not measured. A person would need to listen for that.</p>' :
              '<p class="small muted">No voice text was recorded.</p>') +
          '</section>' +
          '<section class="card" aria-labelledby="vocab-review-title">' +
            '<div class="card-head"><div><h2 id="vocab-review-title">Vocabulary you learned</h2></div><span class="chip">' + LESSON.vocab.length + '</span></div>' +
            '<div class="chip-row">' + LESSON.vocab.map(function (v) { return '<button class="chip" data-action="speak" data-text="' + escAttr(v.say) + '" aria-label="Play ' + escAttr(v.say) + '">' + icon('volume') + esc(v.word) + '</button>'; }).join('') + '</div>' +
          '</section>' +
        '</div>' +
      '</div>' +

      '<div class="two-col mt-2">' +
        '<section class="card" aria-labelledby="xp-title">' +
          '<div class="card-head"><div><h2 id="xp-title">XP earned</h2><p class="muted">Rewarded for completed learning, not clicks.</p></div><span class="badge yellow">' + totalXp + ' XP</span></div>' +
          '<div class="xp-breakdown">' +
            (xpLines.length ? xpLines.map(function (line) {
              return '<div class="xp-line"><span>' + esc(line.label) + '</span><span class="xp-amount">+' + line.amount + ' XP</span></div>';
            }).join('') : '<div class="xp-line"><span>No XP recorded yet</span><span class="xp-amount">0 XP</span></div>') +
            '<div class="xp-line"><span>Total for this lesson</span><span class="xp-amount">' + totalXp + ' XP</span></div>' +
          '</div>' +
          '<p class="tiny muted mt-1">Retries never remove XP. Repeating a completed stage does not farm extra XP.</p>' +
        '</section>' +
        '<section class="card" aria-labelledby="next-title">' +
          '<div class="card-head"><div><h2 id="next-title">What next?</h2><p class="muted">One small action is enough today.</p></div></div>' +
          '<div class="detail-list">' +
            '<div class="detail-row pass">' + icon('check-circle') + '<span class="dr-main"><b>Review your notebook</b><span>Mark mistakes as learned when you can explain them.</span></span></div>' +
            '<div class="detail-row pass">' + icon('check-circle') + '<span class="dr-main"><b>Run the practice drill</b><span>Five questions, about two minutes, +10 XP once a day.</span></span></div>' +
            '<div class="detail-row pass">' + icon('check-circle') + '<span class="dr-main"><b>Speak once more</b><span>Say your introduction without reading. Slower is better.</span></span></div>' +
          '</div>' +
          '<div class="btn-row mt-2">' +
            '<a class="btn btn-primary" href="#/practice">Practice gym</a>' +
            '<a class="btn btn-secondary" href="#/notebook">Mistake notebook</a>' +
          '</div>' +
        '</section>' +
      '</div>' +

      '<div class="card mt-2" style="text-align:center;">' +
        '<p class="small muted">SpeakReady · Learn first. Understand. Practice. Speak. Improve.</p>' +
        '<div class="btn-row mt-1" style="justify-content:center;">' +
          '<button class="btn btn-ghost btn-sm" data-action="retry-lesson">' + icon('refresh') + 'Retry this lesson</button>' +
          '<button class="btn btn-ghost btn-sm" data-action="open-score-info">What does the lesson score mean?</button>' +
        '</div>' +
      '</div>' +
    '</div>';
  }

  /* ---------------------------------------------------------
     16. Mistakes
     --------------------------------------------------------- */

  function recordMistake(data) {
    const key = data.lessonId + '|' + data.key;
    const now = new Date().toISOString();
    const existing = state.mistakes.find(function (m) { return m.key === key; });
    if (existing) {
      existing.times = (existing.times || 1) + 1;
      existing.lastSeen = now;
      existing.resolved = false;
      existing.yourAnswer = data.yourAnswer;
      existing.correct = data.correct;
      existing.why = data.why || existing.why;
      existing.prompt = data.prompt || existing.prompt;
    } else {
      state.mistakes.unshift({
        key: key,
        lessonId: data.lessonId || LESSON.id,
        prompt: data.prompt,
        yourAnswer: data.yourAnswer,
        correct: data.correct,
        why: data.why || '',
        tamil: data.tamil || '',
        date: now,
        lastSeen: now,
        times: 1,
        resolved: false
      });
    }
    state.mistakes = state.mistakes.slice(0, 100);
    saveState();
  }

  function mistakeCardHtml(m, withActions) {
    return '<div class="mistake-card ' + (m.resolved ? 'resolved' : '') + '">' +
      '<div class="mc-prompt">' + esc(m.prompt) + '</div>' +
      '<div class="mc-answer"><b>Your answer:</b> ' + esc(m.yourAnswer || '—') + '</div>' +
      '<div class="mc-correct"><b>Correct:</b> ' + esc(m.correct || '—') + '</div>' +
      (m.why ? '<div class="mc-why">' + esc(m.why) + '</div>' : '') +
      '<div class="mc-foot"><span class="mc-date">' + formatShortDate(m.lastSeen || m.date) + ' · seen ' + (m.times || 1) + '×</span>' +
        (withActions ? '<button class="btn btn-ghost btn-sm" data-action="' + (m.resolved ? 'reopen-mistake' : 'resolve-mistake') + '" data-key="' + escAttr(m.key) + '">' + (m.resolved ? 'Reopen' : 'Mark as learned') + '</button>' : '') +
      '</div>' +
    '</div>';
  }

  /* ---------------------------------------------------------
     17. Practice gym
     --------------------------------------------------------- */

  let drillSession = null;

  function drillClaimedToday() {
    return state.drill.claimedDates.indexOf(todayKey()) !== -1;
  }

  function finishDrill() {
    if (!drillSession) return;
    drillSession.done = true;
    state.drill.attempts += 1;
    state.drill.lastScore = drillSession.correct;
    const claimed = drillClaimedToday();
    if (drillSession.correct >= 3 && !claimed) {
      state.drill.claimedDates.push(todayKey());
      state.drill.claimedDates = state.drill.claimedDates.slice(-14);
      drillSession.xpClaimed = true;
      addXp(XP_RULES.drill, 'Practice gym drill · ' + drillSession.correct + '/5');
    } else {
      saveState();
    }
    renderPage();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function renderDrillCard() {
    if (!drillSession) {
      return '<section class="card" aria-labelledby="drill-title">' +
        '<div class="card-head"><div><h2 id="drill-title">Two-minute practice drill</h2><p class="muted">Five quick questions from Lesson 1.</p></div><span class="badge yellow">+10 XP</span></div>' +
        '<p class="small" style="color:var(--ink-2);">A fast, low-pressure way to keep the patterns warm. You can retry as many times as you like. XP is awarded once per day when you score 3 or more.</p>' +
        '<ul class="objective-list mt-1">' +
          '<li>' + icon('check-circle') + '<span>Recognise the correct “I am / I have / I can” pattern.</span></li>' +
          '<li>' + icon('check-circle') + '<span>Spot the mistake in a sentence.</span></li>' +
          '<li>' + icon('check-circle') + '<span>Finish in about two minutes.</span></li>' +
        '</ul>' +
        '<div class="btn-row mt-2">' +
          '<button class="btn btn-primary" data-action="drill-start">' + icon('play') + 'Start the drill</button>' +
          (state.drill.lastScore != null ? '<span class="chip">Last score: ' + state.drill.lastScore + '/5</span>' : '') +
        '</div>' +
        (drillClaimedToday() ? '<p class="tiny muted mt-1">' + icon('check-circle') + ' Today’s drill XP has been claimed. Extra practice still helps.</p>' : '') +
      '</section>';
    }

    if (drillSession.done) {
      const score = drillSession.correct;
      const scorePct = pct(score, DRILL_QUESTIONS.length);
      return '<section class="card practice-summary" aria-labelledby="drill-result-title">' +
        '<div class="score-bubble">' + score + '/5</div>' +
        '<h2 id="drill-result-title">' + (score >= 4 ? 'Strong work.' : score >= 3 ? 'Good — the patterns are forming.' : 'Keep going — mistakes are data.') + '</h2>' +
        '<p>You answered ' + score + ' of 5 correctly (' + scorePct + '%).</p>' +
        '<div class="result-grid" style="max-width:480px;margin:14px auto;">' +
          '<div class="result-tile"><b>' + score + '</b><span>correct</span></div>' +
          '<div class="result-tile"><b>' + (5 - score) + '</b><span>to review</span></div>' +
          '<div class="result-tile"><b>' + (drillSession.xpClaimed ? '+10' : '0') + '</b><span>XP this round</span></div>' +
        '</div>' +
        '<div class="callout ' + (drillSession.xpClaimed ? 'green' : 'neutral') + '" style="text-align:left;">' + icon('info') + '<span>' +
          (drillSession.xpClaimed ? 'Daily drill XP claimed. Come back tomorrow for another reward.' :
            drillClaimedToday() ? 'Today’s XP was already claimed. This round is for practice.' :
            score >= 3 ? 'XP could not be saved this round.' : 'Score 3 or more to claim +10 XP. Try again whenever you are ready.') +
        '</span></div>' +
        '<div class="btn-row mt-2" style="justify-content:center;">' +
          '<button class="btn btn-primary" data-action="drill-start">' + icon('refresh') + 'Try again</button>' +
          '<a class="btn btn-secondary" href="#/lesson/' + LESSON.id + '/practice">Lesson practice</a>' +
          '<a class="btn btn-ghost" href="#/notebook">Mistakes</a>' +
        '</div>' +
      '</section>';
    }

    const q = DRILL_QUESTIONS[drillSession.index];
    const selected = drillSession.selected;
    return '<section class="card question-card" aria-labelledby="drill-q-title">' +
      '<div class="q-meta"><span class="badge">Question ' + (drillSession.index + 1) + ' of ' + DRILL_QUESTIONS.length + '</span><span class="tiny muted">' + drillSession.correct + ' correct so far</span></div>' +
      '<div class="question-progress"><div class="bar thin"><span style="width:' + pct(drillSession.index, DRILL_QUESTIONS.length) + '%"></span></div><span>' + drillSession.index + '/' + DRILL_QUESTIONS.length + '</span></div>' +
      '<h2 class="q-prompt" id="drill-q-title">' + esc(q.prompt) + '</h2>' +
      '<div class="q-body"><div class="options" role="group" aria-labelledby="drill-q-title">' +
        q.options.map(function (opt, i) {
          let cls = 'option';
          if (selected != null) {
            if (i === q.correct) cls += ' correct';
            else if (i === selected) cls += ' wrong';
          }
          return '<button class="' + cls + '" data-action="drill-answer" data-opt="' + i + '"' + (selected != null ? ' disabled' : '') + '>' +
            '<span class="option-letter">' + String.fromCharCode(65 + i) + '</span><span class="option-text">' + esc(opt) + '</span>' +
          '</button>';
        }).join('') +
      '</div>' +
      (selected != null ?
        '<div class="explain ' + (selected === q.correct ? 'green' : 'wrong') + '"><strong>' + icon(selected === q.correct ? 'check-circle' : 'x-circle') + (selected === q.correct ? 'Correct' : 'Not this one') + '</strong>' + esc(q.why) +
          '<div class="btn-row mt-1"><button class="btn btn-primary btn-sm" data-action="drill-next">' + (drillSession.index === DRILL_QUESTIONS.length - 1 ? 'See my score' : 'Next question') + icon('arrow-right') + '</button></div>' +
        '</div>' : '') +
      '</div>' +
    '</section>';
  }

  function renderPracticeHub() {
    const lesson = lessonState();
    const u = understandStats(lesson);
    const p = practiceStats(lesson);
    const openMistakes = state.mistakes.filter(function (m) { return !m.resolved; }).length;
    const practiceUnlocked = stepUnlocked(lesson, 'practice');
    const voiceUnlocked = stepUnlocked(lesson, 'voice');

    return '<div class="page">' +
      '<div class="page-head">' +
        '<span class="eyebrow green">' + icon('practice') + 'Practice gym</span>' +
        '<h1 class="page-title">A little practice, every day.</h1>' +
        '<p class="page-sub">Short drills and guided practice keep the sentence patterns ready for real conversations. Practice is never punished.</p>' +
      '</div>' +
      '<div class="stat-grid">' +
        statCard('target', p.done ? p.accuracy + '%' : '—', 'Practice accuracy', 'green') +
        statCard('learn', u.done ? u.accuracy + '%' : '—', 'Understanding', '') +
        statCard('bolt', state.xp, 'Total XP', '') +
        statCard('flame', state.streak.count, 'Day streak', 'red') +
      '</div>' +
      renderDrillCard() +
      '<div class="home-grid two">' +
        '<section class="card" aria-labelledby="guided-title">' +
          '<div class="card-head"><div><h2 id="guided-title">Guided lesson practice</h2><p class="muted">Fill, arrange, translate, correct and write.</p></div><span class="badge ' + (stageDone(lesson, 'practice') ? 'green' : '') + '">' + (stageDone(lesson, 'practice') ? 'Completed' : practiceUnlocked ? 'Ready' : 'Locked') + '</span></div>' +
          '<p class="small muted">' + (stageDone(lesson, 'practice') ? 'You completed this practice. You can revisit your answers or practise the questions again without earning duplicate XP.' : practiceUnlocked ? 'Five questions with hints and full explanations.' : 'Finish the Understand stage to unlock guided practice.') + '</p>' +
          '<div class="btn-row mt-2">' +
            (practiceUnlocked ? '<a class="btn btn-secondary" href="#/lesson/' + LESSON.id + '/practice">' + (stageDone(lesson, 'practice') ? 'Review practice' : 'Open practice') + '</a>' : '<a class="btn btn-secondary" href="#/lesson/' + LESSON.id + '/understand">Go to Understand</a>') +
          '</div>' +
        '</section>' +
        '<section class="card" aria-labelledby="speak-practice-title">' +
          '<div class="card-head"><div><h2 id="speak-practice-title">Speak it out loud</h2><p class="muted">Your introduction, with text fallback.</p></div><span class="badge ' + (stageDone(lesson, 'voice') ? 'green' : '') + '">' + (stageDone(lesson, 'voice') ? 'Practised' : voiceUnlocked ? 'Ready' : 'Locked') + '</span></div>' +
          '<p class="small muted">' + (voiceUnlocked ? 'Record three short sentences, or type them. You get structure and content feedback — never a fake pronunciation score.' : 'Voice practice unlocks after the Practice stage.') + '</p>' +
          '<div class="btn-row mt-2">' +
            (voiceUnlocked ? '<a class="btn btn-secondary" href="#/lesson/' + LESSON.id + '/voice">' + (stageDone(lesson, 'voice') ? 'Speak again' : 'Open voice practice') + '</a>' : '<a class="btn btn-secondary" href="#/lesson/' + LESSON.id + '/practice">Go to Practice</a>') +
          '</div>' +
        '</section>' +
      '</div>' +
      '<div class="callout neutral mt-2">' + icon('review') + '<span><strong>Your notebook has ' + openMistakes + ' open mistake' + (openMistakes === 1 ? '' : 's') + '.</strong> Reviewing a mistake once is worth more than repeating what you already know. <a href="#/notebook" style="text-decoration:underline;font-weight:700;">Open mistake notebook</a></span></div>' +
    '</div>';
  }

  /* ---------------------------------------------------------
     18. Simulate hub (Sprint 4–5 preview)
     --------------------------------------------------------- */

  function renderSimulateHub() {
    const lesson = lessonState();
    const voiceUnlocked = stepUnlocked(lesson, 'voice');
    return '<div class="page">' +
      '<div class="page-head">' +
        '<span class="eyebrow">' + icon('briefcase') + 'Simulation studio</span>' +
        '<h1 class="page-title">Practise the conversations that matter.</h1>' +
        '<p class="page-sub">Interview and workplace simulations are built in Sprints 4–5. This sprint maps the question bank and teaches the answer structures, so nothing here is a fake AI demo.</p>' +
      '</div>' +
      '<div class="callout">' + icon('info') + '<span><strong>Honest status:</strong> full voice simulation is not enabled in Sprint 1. You can study real questions, answer structures and samples now. Feedback during simulations will stay rule-based unless a real AI service is added and disclosed.</span></div>' +

      '<div class="home-grid two mt-2">' +
        '<section class="card" aria-labelledby="interview-preview-title">' +
          '<div class="card-head"><div><h2 id="interview-preview-title">Interview question previews</h2><p class="muted">Tap a question to learn the structure.</p></div><span class="badge grey">Unlocks Sprint 4</span></div>' +
          INTERVIEW_PREVIEWS.map(function (item, i) {
            return '<details class="preview">' +
              '<summary><span class="sum-ico">' + icon('message') + '</span><span>' + esc(item.q) + '</span><span class="status-chip locked">' + esc(item.mode || item.module) + '</span><span class="sum-arrow">' + icon('chevron-right') + '</span></summary>' +
              '<div class="preview-body">' +
                '<div class="chip-row"><span class="chip">' + esc(item.level) + '</span><span class="chip">' + esc(item.module) + '</span><span class="chip grey">Guided practice · Sprint 4</span></div>' +
                '<h4>How to structure your answer</h4>' +
                '<ol>' + item.structure.map(function (s) { return '<li>' + esc(s) + '</li>'; }).join('') + '</ol>' +
                '<div class="tamil-block" data-tamil><span class="tamil-tag">தமிழ் விளக்கம்</span>' + item.tamil + '</div>' +
                '<h4>Sample answer</h4>' +
                '<div class="sample-line">“' + esc(item.sample) + '” ' + speakButton(item.sample, 'Listen to the sample answer', true) + '</div>' +
                '<p class="tiny muted mt-1">This is a model, not a script. Your answer should use your own education, projects and goals.</p>' +
              '</div>' +
            '</details>';
          }).join('') +
        '</section>' +

        '<div style="display:grid;gap:13px;align-content:start;">' +
          '<section class="card" aria-labelledby="unlock-title">' +
            '<div class="card-head"><div><h2 id="unlock-title">What opens when</h2></div></div>' +
            '<div class="detail-list">' +
              '<div class="detail-row pass">' + icon('check-circle') + '<span class="dr-main"><b>Sprint 1 · Learn</b><span>Lesson engine, voice practice, review and notebook.</span></span></div>' +
              '<div class="detail-row fail">' + icon('lock') + '<span class="dr-main"><b>Sprint 4 · Interview simulator</b><span>HR, self-introduction, skills, projects and full interview, with rule-based feedback.</span></span></div>' +
              '<div class="detail-row fail">' + icon('lock') + '<span class="dr-main"><b>Sprint 5 · Corporate simulator</b><span>Stand-ups, design reviews, client meetings, presentations and workplace problems.</span></span></div>' +
            '</div>' +
            '<div class="btn-row mt-2">' +
              (voiceUnlocked ? '<a class="btn btn-primary" href="#/lesson/' + LESSON.id + '/voice">Practise your introduction now</a>' : '<a class="btn btn-primary" href="' + continueHref(lesson) + '">Continue Sprint 1 lesson</a>') +
              '<a class="btn btn-secondary" href="#/learn">See full path</a>' +
            '</div>' +
          '</section>' +
          '<section class="card" aria-labelledby="corporate-title">' +
            '<div class="card-head"><div><h2 id="corporate-title">Corporate scenarios mapped</h2><p class="muted">Seven realistic situations from Modules 29–40.</p></div></div>' +
            '<div class="scenario-grid">' +
              CORPORATE_SCENARIOS.map(function (s) {
                return '<div class="scenario"><span class="sc-ico">' + icon('briefcase') + '</span><span><strong>' + esc(s.name) + '</strong><span>' + esc(s.focus) + '</span></span></div>';
              }).join('') +
            '</div>' +
          '</section>' +
        '</div>' +
      '</div>' +
    '</div>';
  }

  /* ---------------------------------------------------------
     19. Review hub
     --------------------------------------------------------- */

  function renderReviewHub() {
    const lesson = lessonState();
    const u = understandStats(lesson);
    const p = practiceStats(lesson);
    const score = overallScore(lesson);
    const completed = lessonComplete(lesson);
    const mistakes = state.mistakes.slice().sort(function (a, b) { return new Date(b.lastSeen) - new Date(a.lastSeen); });
    const open = mistakes.filter(function (m) { return !m.resolved; });
    const recent = state.activity.slice(0, 6);

    return '<div class="page">' +
      '<div class="page-head">' +
        '<span class="eyebrow neutral">' + icon('review') + 'Review & improve</span>' +
        '<h1 class="page-title">Look back, then go forward.</h1>' +
        '<p class="page-sub">Review is where the learning sticks. Revisit mistakes, hear the vocabulary, and see what changed.</p>' +
      '</div>' +

      '<div class="score-banner">' +
        '<div><div class="big-score">' + (u.done || p.done ? score : '—') + '<small>/100</small></div><span class="tiny muted">lesson score</span></div>' +
        '<div class="sb-copy"><div class="bar-label"><span>' + (completed ? 'Lesson completed' : stageDone(lesson, 'learn') ? 'Lesson in progress' : 'Not started yet') + '</span><span>' + (completed ? '5 / 5 stages' : '') + '</span></div><div class="bar green"><span style="width:' + (completed ? 100 : (u.done || p.done ? score : 0)) + '%"></span></div></div>' +
        '<a class="btn btn-secondary btn-sm" href="' + continueHref(lesson) + '">' + (completed ? 'Open review' : 'Continue') + '</a>' +
      '</div>' +

      '<div class="stat-grid">' +
        statCard('target', u.done ? u.accuracy + '%' : '—', 'Understanding', '') +
        statCard('practice', p.done ? p.accuracy + '%' : '—', 'Practice', 'green') +
        statCard('mic', lesson.voice.bestScore != null ? lesson.voice.bestScore + '/100' : '—', 'Voice structure', '') +
        statCard('review', open.length, 'Open mistakes', open.length ? 'red' : 'green') +
      '</div>' +

      '<div class="home-grid two">' +
        '<section class="card" aria-labelledby="notebook-preview-title">' +
          '<div class="card-head"><div><h2 id="notebook-preview-title">Mistake notebook</h2><p class="muted">' + open.length + ' open · ' + mistakes.length + ' total</p></div><a class="btn btn-ghost btn-sm" href="#/notebook">See all ' + icon('arrow-right') + '</a></div>' +
          (open.length ? '<div class="mistake-list">' + open.slice(0, 3).map(function (m) { return mistakeCardHtml(m); }).join('') + '</div>' :
            '<div class="empty"><div class="empty-ico">' + icon('check-circle') + '</div><h3>Nothing open right now</h3><p>Mistakes from lessons and drills appear here so you can review them later.</p></div>') +
        '</section>' +

        '<div style="display:grid;gap:13px;align-content:start;">' +
          '<section class="card" aria-labelledby="lesson-review-title">' +
            '<div class="card-head"><div><h2 id="lesson-review-title">Lesson 1</h2><p class="muted">' + esc(LESSON.title) + '</p></div><span class="badge ' + (completed ? 'green' : '') + '">' + (completed ? 'Complete' : lesson.started ? 'In progress' : 'Not started') + '</span></div>' +
            '<div class="btn-row">' +
              '<a class="btn btn-secondary" href="#/lesson/' + LESSON.id + '">Lesson map</a>' +
              (completed ? '<button class="btn btn-ghost btn-sm" data-action="retry-lesson">' + icon('refresh') + 'Retry lesson</button>' : '') +
            '</div>' +
          '</section>' +
          '<section class="card" aria-labelledby="activity-title">' +
            '<div class="card-head"><div><h2 id="activity-title">Recent practice</h2><p class="muted">Your latest activity.</p></div></div>' +
            (recent.length ? '<div class="history-list">' + recent.map(activityRow).join('') + '</div>' : '<div class="empty"><p>No activity yet. Your practice history will appear here.</p></div>') +
          '</section>' +
        '</div>' +
      '</div>' +

      '<section class="card mt-2" aria-labelledby="vocab-bank-title">' +
        '<div class="card-head"><div><h2 id="vocab-bank-title">Vocabulary bank</h2><p class="muted">Tap any word to hear the example. Repetition builds recall.</p></div><span class="chip">' + LESSON.vocab.length + ' words</span></div>' +
        '<div class="vocab-grid">' +
          LESSON.vocab.map(function (v) {
            return '<button class="vocab-item" data-action="speak" data-text="' + escAttr(v.say) + '"><span class="vocab-word">' + esc(v.word) + icon('volume') + '</span><span class="vocab-tamil">' + v.tamil + '</span></button>';
          }).join('') +
        '</div>' +
      '</section>' +
    '</div>';
  }

  function activityRow(item) {
    return '<div class="history-row"><span class="history-dot ' + (item.xp >= 15 ? 'green' : '') + '"></span>' +
      '<span class="hr-main">' + esc(item.label) + '<span>' + formatDate(item.ts) + '</span></span>' +
      '<span class="hr-xp">+' + item.xp + ' XP</span></div>';
  }

  /* ---------------------------------------------------------
     20. Mistake notebook
     --------------------------------------------------------- */

  let notebookFilter = 'open';

  function renderNotebook() {
    const all = state.mistakes.slice().sort(function (a, b) { return new Date(b.lastSeen || b.date) - new Date(a.lastSeen || a.date); });
    const open = all.filter(function (m) { return !m.resolved; });
    const fixed = all.filter(function (m) { return m.resolved; });
    const shown = notebookFilter === 'open' ? open : notebookFilter === 'fixed' ? fixed : all;

    return '<div class="page">' +
      '<a class="btn btn-ghost btn-sm" href="#/review" style="margin-left:-12px;">' + icon('arrow-left') + 'Review</a>' +
      '<div class="page-head">' +
        '<span class="eyebrow neutral">' + icon('review') + 'Mistake notebook</span>' +
        '<h1 class="page-title">Your mistakes, made useful.</h1>' +
        '<p class="page-sub">A mistake is a sentence you have not finished learning yet. Read the reason, say the correct version aloud, and mark it learned when it feels easy.</p>' +
      '</div>' +
      '<div class="notebook-toolbar">' +
        '<div class="seg" role="group" aria-label="Filter mistakes">' +
          '<button class="' + (notebookFilter === 'open' ? 'on' : '') + '" data-action="filter-notebook" data-filter="open" aria-pressed="' + (notebookFilter === 'open') + '">Open (' + open.length + ')</button>' +
          '<button class="' + (notebookFilter === 'fixed' ? 'on' : '') + '" data-action="filter-notebook" data-filter="fixed" aria-pressed="' + (notebookFilter === 'fixed') + '">Learned (' + fixed.length + ')</button>' +
          '<button class="' + (notebookFilter === 'all' ? 'on' : '') + '" data-action="filter-notebook" data-filter="all" aria-pressed="' + (notebookFilter === 'all') + '">All (' + all.length + ')</button>' +
        '</div>' +
        '<a class="btn btn-secondary btn-sm" href="#/lesson/' + LESSON.id + '/practice">Practise again</a>' +
      '</div>' +
      (shown.length ?
        shown.map(function (m) {
          return '<div class="notebook-entry ' + (m.resolved ? 'resolved' : '') + '">' +
            '<div class="ne-top"><span class="ne-prompt">' + esc(m.prompt) + '</span><span class="ne-times">seen ' + (m.times || 1) + '×</span></div>' +
            '<div class="ne-answer"><b>You wrote:</b> ' + esc(m.yourAnswer || '—') + '</div>' +
            '<div class="ne-correct"><b>Correct:</b> ' + esc(m.correct || '—') + '</div>' +
            (m.why ? '<div class="ne-why">' + esc(m.why) + '</div>' : '') +
            (m.tamil ? '<div class="tamil-block" data-tamil style="margin-top:7px;padding:8px 10px;font-size:.82rem;">' + m.tamil + '</div>' : '') +
            '<div class="ne-foot"><span class="ne-date">' + formatDate(m.lastSeen || m.date) + '</span>' +
              '<span class="btn-row"><a class="btn btn-ghost btn-sm" href="#/lesson/' + LESSON.id + '">Review lesson</a>' +
              '<button class="btn btn-secondary btn-sm" data-action="' + (m.resolved ? 'reopen-mistake' : 'resolve-mistake') + '" data-key="' + escAttr(m.key) + '">' + (m.resolved ? 'Reopen' : 'Mark as learned') + '</button></span>' +
            '</div>' +
          '</div>';
        }).join('') :
        '<div class="card empty"><div class="empty-ico">' + icon(notebookFilter === 'fixed' ? 'star' : 'check-circle') + '</div><h3>' + (notebookFilter === 'fixed' ? 'No learned mistakes yet' : 'Your notebook is clear') + '</h3><p>' + (notebookFilter === 'fixed' ? 'Mark a mistake as learned when you can explain and correct it without help.' : 'Mistakes you make in lessons and drills will be collected here.') + '</p><a class="btn btn-primary btn-sm" href="#/lesson/' + LESSON.id + '/practice">Open practice</a></div>') +
    '</div>';
  }

  /* ---------------------------------------------------------
     21. Profile and settings
     --------------------------------------------------------- */

  function skillLabel(value, native) {
    if (native) return 'Native · Strong';
    if (value >= 85) return 'Strong';
    if (value >= 70) return 'Good';
    if (value >= 50) return 'Developing';
    if (value >= 30) return 'Basic';
    return 'Needs improvement';
  }

  function renderProfile() {
    const p = state.profile;
    const lvl = levelFor(state.xp);
    const nextLvl = nextLevelFor(state.xp);
    const score = clamp(Number(p.estimatedScore) || 45, 0, 100);
    const toastNote = 'Estimated starting score';

    return '<div class="page">' +
      '<div class="page-head">' +
        '<span class="eyebrow neutral">' + icon('user') + 'Profile</span>' +
        '<h1 class="page-title">Your learning profile.</h1>' +
        '<p class="page-sub">SpeakReady adapts to your goal, your level and your preferred explanations. Update anything that changes.</p>' +
      '</div>' +

      '<section class="profile-head-card" aria-labelledby="profile-name">' +
        '<span class="avatar">' + esc(profileInitials(p.name)) + '</span>' +
        '<div><h2 id="profile-name" style="font-size:1.35rem;font-weight:800;letter-spacing:-.02em;">' + esc(p.name) + '</h2>' +
          '<p class="ph-sub">' + esc(p.selfLevel) + ' · Native language: ' + esc(p.nativeLanguage) + '</p>' +
          '<div class="chip-row mt-1"><span class="chip yellow">Level ' + lvl.n + ' · ' + lvl.name + '</span><span class="chip">' + icon('bolt') + state.xp + ' XP</span><span class="chip">' + icon('flame') + state.streak.count + '-day streak</span></div>' +
        '</div>' +
        '<a class="btn btn-secondary btn-sm ph-actions" href="#/progress">' + icon('chart') + 'Progress</a>' +
      '</section>' +

      '<div class="two-col mt-2">' +
        '<section class="card" aria-labelledby="score-title">' +
          '<div class="score-panel">' +
            '<div class="score-ring" style="--score:' + score + '" role="img" aria-label="Estimated English score ' + score + ' out of 100"><div class="score-ring-inner"><strong>' + score + '</strong><span>/ 100</span></div></div>' +
            '<div class="sp-copy"><h2 id="score-title">English score <span class="badge">Estimated</span> <button class="info-dot" data-action="score-info" aria-label="About the estimated score">i</button></h2>' +
              '<p>' + toastNote + ', based on your starting self-assessment. It is <strong>not</strong> a verified test result. A diagnostic assessment is planned for a later sprint.</p>' +
              '<p class="tiny muted mt-1">Goal: ' + esc(p.careerObjective) + '</p>' +
            '</div>' +
          '</div>' +
          '<div class="divider"></div>' +
          '<div class="chip-row">' + p.careerAreas.map(function (a) { return '<span class="chip">' + esc(a) + '</span>'; }).join('') + '</div>' +
          '<p class="tiny muted mt-1">Daily goal: ' + p.dailyGoal + ' XP · Explanation language: ' + esc(p.explanationLanguage) + ' + simple English.</p>' +
        '</section>' +

        '<section class="card" aria-labelledby="skills-title">' +
          '<div class="card-head"><div><h2 id="skills-title">Starting skill snapshot</h2><p class="muted">Self-reported, not an exam. A diagnostic will update this.</p></div></div>' +
          '<div class="skill-list">' +
            SKILL_DEFS.map(function (s) {
              const val = Number(p.skills[s.key]) || 0;
              return '<div class="skill-row"><span class="sk-name">' + esc(s.label) + '</span><span class="sk-level ' + (s.native ? 'strong' : val < 40 ? 'basic' : '') + '">' + skillLabel(val, s.native) + '</span><div class="bar thin"><span style="width:' + clamp(val, 0, 100) + '%"></span></div></div>';
            }).join('') +
          '</div>' +
          '<p class="tiny muted mt-1">Based on your earlier description: basic reading and writing, grammar needs work, limited vocabulary, listening needs practice, and speaking needs confidence. Tamil is a strong foundation.</p>' +
        '</section>' +
      '</div>' +

      '<section class="card mt-2" aria-labelledby="edit-title">' +
        '<div class="card-head"><div><h2 id="edit-title">Edit profile & settings</h2><p class="muted">Saved in this browser only.</p></div><span class="badge grey">' + APP_VERSION + '</span></div>' +
        '<form id="profile-form" class="form-grid" novalidate>' +
          '<div class="field"><label for="pf-name">Your name</label><input class="input" id="pf-name" name="name" type="text" maxlength="40" required value="' + escAttr(p.name) + '"><p class="f-hint">Used in greetings and your dashboard.</p></div>' +
          '<div class="field"><label for="pf-level">Self-assessed English level</label><select class="select" id="pf-level" name="selfLevel">' +
            ['Beginner', 'Beginner to lower-intermediate', 'Lower-intermediate', 'Intermediate'].map(function (l) { return '<option' + (p.selfLevel === l ? ' selected' : '') + '>' + l + '</option>'; }).join('') +
          '</select><p class="f-hint">This is your own estimate, and it can change.</p></div>' +
          '<div class="field span-2"><label for="pf-score">Estimated English score: <output id="score-output" for="pf-score">' + score + '</output> / 100</label>' +
            '<input type="range" id="pf-score" name="estimatedScore" min="0" max="100" step="1" value="' + score + '" style="width:100%;accent-color:var(--yellow-deep);">' +
            '<p class="f-hint">Still an estimate. The app labels it “Estimated” everywhere.</p></div>' +
          '<div class="field span-2"><label for="pf-objective">Career objective</label><textarea class="textarea" id="pf-objective" name="careerObjective" rows="2" maxlength="220">' + esc(p.careerObjective) + '</textarea></div>' +
          '<div class="field span-2"><label for="pf-areas">Career areas <span class="muted" style="font-weight:600;">(comma separated)</span></label><input class="input" id="pf-areas" name="careerAreas" type="text" value="' + escAttr(p.careerAreas.join(', ')) + '"></div>' +
          '<div class="field"><label for="pf-goal">Daily XP goal</label><select class="select" id="pf-goal" name="dailyGoal">' +
            [30, 50, 80].map(function (g) { return '<option value="' + g + '"' + (Number(p.dailyGoal) === g ? ' selected' : '') + '>' + g + ' XP per day</option>'; }).join('') +
          '</select><p class="f-hint">Small and repeatable beats big and rare.</p></div>' +
          '<div class="field"><label>Tamil explanations</label>' +
            '<label class="switch"><input type="checkbox" id="pf-tamil" name="showTamil"' + (p.showTamil ? ' checked' : '') + '><span class="track" aria-hidden="true"></span><span>Show Tamil support blocks</span></label>' +
            '<p class="f-hint">English practice exercises stay the same.</p></div>' +
          '<div class="span-2 btn-row" style="justify-content:flex-end;"><button class="btn btn-primary" type="submit">' + icon('check') + 'Save profile</button></div>' +
        '</form>' +
      '</section>' +

      '<div class="two-col mt-2">' +
        '<section class="card" aria-labelledby="data-title">' +
          '<div class="card-head"><div><h2 id="data-title">Your data</h2><p class="muted">LocalStorage only. Nothing leaves this browser.</p></div></div>' +
          '<div class="settings-list">' +
            '<div class="setting-row"><span><strong>Progress saved</strong><span>' + (state.activity.length ? 'Last activity ' + formatDate(state.activity[0].ts) : 'No activity yet') + '</span></span><span class="badge green">Local</span></div>' +
            '<div class="setting-row"><span><strong>Speech synthesis</strong><span>Teaching audio in supported browsers</span></span><span class="badge ' + (synth ? 'green' : 'grey') + '">' + (synth ? 'Available' : 'Unavailable') + '</span></div>' +
            '<div class="setting-row"><span><strong>Speech recognition</strong><span>Browser speech-to-text for voice answers</span></span><span class="badge ' + (Recognition ? 'green' : 'grey') + '">' + (Recognition ? 'Available' : 'Typing only') + '</span></div>' +
            '<div class="setting-row"><span><strong>Reset progress</strong><span>Delete lessons, XP, streak, badges and mistakes. Profile stays.</span></span><button class="btn btn-secondary btn-sm" data-action="reset-open">Reset…</button></div>' +
          '</div>' +
        '</section>' +
        '<section class="card" aria-labelledby="about-title">' +
          '<div class="card-head"><div><h2 id="about-title">About SpeakReady</h2><p class="muted">Learn first. Understand. Practice. Speak. Improve.</p></div></div>' +
          '<p class="about-box">SpeakReady is a personal English and career-communication trainer built with plain HTML, CSS and JavaScript. It does not use an AI API, a backend or a database. Voice feedback checks recognised words and sentence structure — it does not measure pronunciation.</p>' +
          '<div class="divider"></div>' +
          '<p class="about-box"><strong>Build:</strong> ' + APP_VERSION + '<br><strong>Curriculum:</strong> ' + TOTAL_MODULES + ' modules mapped, 1 playable lesson in Sprint 1<br><strong>Storage key:</strong> ' + STORAGE_KEY + '</p>' +
        '</section>' +
      '</div>' +
    '</div>';
  }

  /* ---------------------------------------------------------
     22. Progress dashboard
     --------------------------------------------------------- */

  function renderProgress() {
    const lesson = lessonState();
    const lvl = levelFor(state.xp);
    const nextLvl = nextLevelFor(state.xp);
    const levelPct = nextLvl ? clamp(Math.round(((state.xp - lvl.min) / (nextLvl.min - lvl.min)) * 100), 0, 100) : 100;
    const u = understandStats(lesson);
    const p = practiceStats(lesson);
    const completed = lessonComplete(lesson);
    const openMistakes = state.mistakes.filter(function (m) { return !m.resolved; }).length;
    const skills = SKILL_DEFS.map(function (s) { return { def: s, value: Number(state.profile.skills[s.key]) || 0 }; }).filter(function (s) { return !s.def.native; });
    const sorted = skills.slice().sort(function (a, b) { return a.value - b.value; });
    const weakest = sorted.slice(0, 2);
    const strongest = sorted.slice(-2).reverse();
    const activity = state.activity.slice(0, 8);
    const planDone = planCompletedCount();
    const planPercent = Math.round((planDone / PLAN_DAYS.length) * 100);

    return '<div class="page">' +
      '<a class="btn btn-ghost btn-sm" href="#/profile" style="margin-left:-12px;">' + icon('arrow-left') + 'Profile</a>' +
      '<div class="page-head">' +
        '<span class="eyebrow green">' + icon('chart') + 'Progress dashboard</span>' +
        '<h1 class="page-title">Your progress, honestly measured.</h1>' +
        '<p class="page-sub">Only completed learning adds XP. Scores here reflect your answers and lesson practice — not a verified English exam.</p>' +
      '</div>' +

      '<section class="card" aria-labelledby="level-progress-title">' +
        '<div class="card-head"><div><h2 id="level-progress-title">Level ' + lvl.n + ' · ' + lvl.name + '</h2><p class="muted">' + state.xp + ' XP total' + (nextLvl ? ' · ' + (nextLvl.min - state.xp) + ' XP to Level ' + nextLvl.n : ' · highest level reached') + '</p></div><span class="badge yellow">' + state.xp + ' XP</span></div>' +
        '<div class="bar lg"><span style="width:' + levelPct + '%"></span></div>' +
        '<div class="bar-label mt-1"><span>' + lvl.name + '</span><span>' + (nextLvl ? nextLvl.name : 'Corporate Ready') + '</span></div>' +
      '</section>' +

      '<div class="stat-grid">' +
        statCard('trophy', completed ? '1 / 1' : '0 / 1', 'Lessons completed', 'green') +
        statCard('target', u.done || p.done ? overallScore(lesson) + '%' : '—', 'Lesson score', '') +
        statCard('review', openMistakes, 'Open mistakes', openMistakes ? 'red' : 'green') +
        statCard('flame', state.streak.best || 0, 'Best streak', '') +
      '</div>' +

      '<section class="plan-strip compact" aria-label="30-day plan progress">' +
        '<div class="plan-strip-stat"><span class="ps-num">' + planDone + '<small>/30 days</small></span><span class="tiny muted">30-day interview + conversation plan</span></div>' +
        '<div class="plan-strip-bar"><div class="bar-label"><span>Plan progress</span><span>' + planPercent + '%</span></div><div class="bar"><span style="width:' + planPercent + '%"></span></div></div>' +
        '<a class="btn btn-secondary btn-sm" href="#/plan">' + (planStarted() ? 'Open plan' : 'Start plan') + icon('arrow-right') + '</a>' +
      '</section>' +

      '<div class="progress-grid">' +
        '<section class="card" aria-labelledby="category-title">' +
          '<div class="card-head"><div><h2 id="category-title">Progress by level</h2><p class="muted">Only Level 1 has a playable lesson in this sprint.</p></div></div>' +
          CURRICULUM.map(function (level) {
            const done = level.modules.filter(function (m) { return m.ready && completed; }).length;
            const percent = Math.round((done / level.modules.length) * 100);
            return '<div class="category-row"><div class="cr-head"><span>Level ' + level.num + ' · ' + esc(level.name) + '</span><span>' + done + ' / ' + level.modules.length + ' modules</span></div><div class="bar thin"><span style="width:' + percent + '%"></span></div></div>';
          }).join('') +
        '</section>' +
        '<section class="card" aria-labelledby="areas-title">' +
          '<div class="card-head"><div><h2 id="areas-title">Strong and weak areas</h2><p class="muted">Based on your starting self-assessment.</p></div></div>' +
          '<p class="tiny muted">Prioritise these first:</p>' +
          '<div class="chip-row mt-1">' + weakest.map(function (s) { return '<span class="chip red">' + esc(s.def.label) + ' · ' + skillLabel(s.value) + '</span>'; }).join('') + '</div>' +
          '<p class="tiny muted mt-2">Build on these:</p>' +
          '<div class="chip-row mt-1">' + strongest.map(function (s) { return '<span class="chip green">' + esc(s.def.label) + ' · ' + skillLabel(s.value) + '</span>'; }).join('') + '</div>' +
          '<div class="divider"></div>' +
          '<div class="bar-label"><span>Understanding first-try accuracy</span><span>' + (u.done ? u.accuracy + '%' : '—') + '</span></div><div class="bar thin mb-1"><span style="width:' + u.accuracy + '%"></span></div>' +
          '<div class="bar-label"><span>Practice first-try accuracy</span><span>' + (p.done ? p.accuracy + '%' : '—') + '</span></div><div class="bar thin green"><span style="width:' + p.accuracy + '%"></span></div>' +
        '</section>' +
      '</div>' +

      '<div class="two-col mt-2">' +
        '<section class="card" aria-labelledby="history-title">' +
          '<div class="card-head"><div><h2 id="history-title">Recent practice history</h2><p class="muted">Newest first.</p></div></div>' +
          (activity.length ? '<div class="history-list">' + activity.map(activityRow).join('') + '</div>' : '<div class="empty"><p>No saved activity yet. Finish the Learn stage to begin.</p></div>') +
        '</section>' +
        '<section class="card" aria-labelledby="manage-title">' +
          '<div class="card-head"><div><h2 id="manage-title">Manage progress</h2><p class="muted">This is your data, in your browser.</p></div></div>' +
          '<div class="btn-row">' +
            '<a class="btn btn-secondary" href="#/notebook">' + icon('review') + 'Mistake notebook</a>' +
            '<a class="btn btn-secondary" href="#/plan">' + icon('calendar') + '30-day plan</a>' +
            '<a class="btn btn-secondary" href="#/profile">' + icon('settings') + 'Profile settings</a>' +
          '</div>' +
          '<div class="callout neutral mt-2">' + icon('info') + '<span><strong>Reset progress</strong> deletes XP, streaks, badges, lesson answers and mistakes. Your profile details are kept. You will be asked to confirm.</span></div>' +
          '<button class="btn btn-danger btn-sm mt-2" data-action="reset-open">' + icon('trash') + 'Reset all progress</button>' +
        '</section>' +
      '</div>' +
    '</div>';
  }

  /* ---------------------------------------------------------
     23. Modals
     --------------------------------------------------------- */

  function openScoreInfo() {
    openModal({
      title: 'About your estimated score',
      body: '<p><strong>45 / 100 is an estimate, not a test result.</strong> It comes from your starting self-assessment and the skill snapshot in your profile.</p>' +
        '<p>It is here to give us a starting point, not to label you. A proper diagnostic assessment — listening, reading, speaking tasks — is planned for a later sprint and will replace this estimate with evidence.</p>' +
        '<div class="callout neutral">' + icon('info') + '<span>SpeakReady never turns a self-assessment into a fake certificate. Progress is measured by the lessons and practice you actually complete.</span></div>',
      actions: '<button class="btn btn-primary" data-action="close-modal">Got it</button>'
    });
  }

  function openModuleModal(moduleId) {
    let foundModule = null;
    let foundLevel = null;
    CURRICULUM.forEach(function (level) {
      level.modules.forEach(function (m) {
        if (m.id === moduleId) { foundModule = m; foundLevel = level; }
      });
    });
    if (!foundModule) return;
    const lesson = lessonState();
    const isReady = !!foundModule.ready;
    const status = isReady ? (lessonComplete(lesson) ? 'Lesson complete' : lesson.started ? 'In progress' : 'Ready to start') : 'Locked in this sprint';
    openModal({
      title: 'Module ' + foundModule.num + ' · ' + foundModule.name,
      body: '<div class="chip-row"><span class="chip">Level ' + foundLevel.num + ' · ' + esc(foundLevel.name) + '</span><span class="chip ' + (isReady ? 'green' : 'grey') + '">' + status + '</span></div>' +
        '<p class="mt-1">' + esc(foundLevel.tagline) + '</p>' +
        '<h3 style="font-size:.9rem;margin-top:14px;">What this module teaches</h3>' +
        '<ul class="topic-list">' + foundModule.topics.map(function (t) { return '<li>' + esc(t) + '</li>'; }).join('') + '</ul>' +
        (isReady ? '<div class="callout green mt-2">' + icon('check-circle') + '<span>This module has a playable lesson now. The other modules in the path open progressively in later sprints.</span></div>' :
          '<div class="callout neutral mt-2">' + icon('lock') + '<span>This module is mapped but not playable in Sprint 1. Finish the available foundation lesson first, then continue when the module is released. No fake content or dead practice tests.</span></div>'),
      actions: '<button class="btn btn-secondary" data-action="close-modal">Close</button>' +
        (isReady ? '<button class="btn btn-primary" data-action="modal-go-lesson">' + (lessonComplete(lesson) ? 'Review Lesson 1' : lesson.started ? 'Continue Lesson 1' : 'Start Lesson 1') + '</button>' :
          '<button class="btn btn-primary" data-action="modal-go-lesson">Open available lesson</button>')
    });
  }

  function openAnswersModal(stage) {
    let html = '';
    if (stage === 'understand') {
      html = LESSON.understand.map(function (q) {
        const a = lessonState().understand.answers[q.id];
        if (!a || !a.done) return '<div class="detail-row fail">' + icon('info') + '<span class="dr-main"><b>' + esc(q.prompt) + '</b><span>Not completed.</span></span></div>';
        return '<div class="detail-row ' + (a.firstTryCorrect ? 'pass' : 'fail') + '">' + icon(a.firstTryCorrect ? 'check-circle' : 'refresh') +
          '<span class="dr-main"><b>' + esc(q.prompt) + '</b><span>' + (a.firstTryCorrect ? 'Correct on the first try.' : 'Needed a retry. ' + esc(q.explanation)) + '</span></span></div>';
      }).join('');
    } else {
      html = LESSON.practice.map(function (q) {
        const a = lessonState().practice.answers[q.id];
        if (!a || !a.done) return '<div class="detail-row fail">' + icon('info') + '<span class="dr-main"><b>' + esc(q.prompt) + '</b><span>Not completed.</span></span></div>';
        return '<div class="detail-row ' + (a.firstTryCorrect ? 'pass' : 'fail') + '">' + icon(a.firstTryCorrect ? 'check-circle' : 'refresh') +
          '<span class="dr-main"><b>' + esc(q.prompt) + '</b><span>Your answer: “' + esc(a.submitted || a.draft || '—') + '” · ' + (a.firstTryCorrect ? 'first-try correct.' : 'needed a retry.') + '</span></span></div>';
      }).join('');
    }
    openModal({
      title: stage === 'understand' ? 'Understanding answers' : 'Practice answers',
      body: '<div class="detail-list">' + html + '</div><p class="tiny muted mt-2">Accuracy counts your first attempt. Retrying is always allowed and does not remove XP.</p>',
      actions: '<button class="btn btn-primary" data-action="close-modal">Close</button>'
    });
  }

  function openRetryModal() {
    openModal({
      title: 'Retry Lesson 1?',
      body: '<p>This clears your answers and stage progress for Lesson 1 so you can learn the cycle again.</p>' +
        '<ul class="topic-list"><li>Your XP, level and streak are <strong>kept</strong>.</li><li>Badges and the mistake notebook are <strong>kept</strong>.</li><li>You will start again at the Learn stage.</li><li>Completing stages again does not award duplicate XP.</li></ul>',
      actions: '<button class="btn btn-secondary" data-action="close-modal">Cancel</button><button class="btn btn-primary" data-action="retry-confirm">' + icon('refresh') + 'Retry lesson</button>'
    });
  }

  function openResetModal() {
    openModal({
      title: 'Reset all progress?',
      body: '<p><strong>This cannot be undone.</strong> It deletes:</p>' +
        '<ul class="topic-list"><li>Lesson answers and stage progress</li><li>All XP, level progress and daily goal history</li><li>Streak and achievements</li><li>Every entry in the mistake notebook</li></ul>' +
        '<p class="mt-1">Your <strong>profile</strong> (name, level, career goal, settings and Tamil support) stays.</p>',
      actions: '<button class="btn btn-secondary" data-action="close-modal">Cancel</button><button class="btn btn-danger" data-action="reset-confirm">' + icon('trash') + 'Reset everything</button>'
    });
  }

  /* ---------------------------------------------------------
     24. Actions
     --------------------------------------------------------- */

  function actionGoStep(el) {
    if (el.dataset.locked === 'true') {
      toast('Finish the previous stage first. Learning builds in order.', 'error');
      return;
    }
    goto('/lesson/' + LESSON.id + '/' + el.dataset.step);
  }

  function actionStartLesson(el) {
    const lesson = lessonState();
    if (!lesson.started) {
      lesson.started = true;
      lesson.startedAt = new Date().toISOString();
    }
    saveState();
    goto('/lesson/' + LESSON.id + '/' + (el.dataset.step || currentStepKey(lesson)));
  }

  function actionCompleteLearn() {
    const lesson = lessonState();
    lesson.started = true;
    lesson.stageDone.learn = true;
    if (lesson.xpByStage.learn == null) {
      awardStage('learn', XP_RULES.learn, 'Learn stage complete');
    } else {
      saveState();
    }
    unlockAchievement('first-learn');
    saveState();
    goto('/lesson/' + LESSON.id + '/understand');
  }

  function actionAnswerMcq(el) {
    const lesson = lessonState();
    const q = LESSON.understand.find(function (item) { return item.id === el.dataset.q; });
    if (!q) return;
    const a = understandAnswer(lesson, q);
    if (a.done) return;
    const idx = Number(el.dataset.opt);
    a.attempts += 1;
    a.chosen = idx;
    if (idx === q.correct) {
      a.done = true;
      lesson.understand.viewing = q.id;
      a.lastWrong = null;
      if (a.firstTryCorrect == null) a.firstTryCorrect = true;
      saveState();
      renderPage();
      return;
    }
    a.wrong += 1;
    a.lastWrong = idx;
    if (a.firstTryCorrect == null) a.firstTryCorrect = false;
    recordMistake({
      lessonId: LESSON.id,
      key: q.id,
      prompt: q.prompt,
      yourAnswer: q.options[idx],
      correct: q.options[q.correct],
      why: q.explanation,
      tamil: q.tamilExplanation
    });
    saveState();
    renderPage();
  }

  function actionMatchLeft(el) {
    const lesson = lessonState();
    const q = LESSON.understand.find(function (item) { return item.type === 'match'; });
    const a = understandAnswer(lesson, q);
    if (a.done) return;
    a.selectedLeft = el.dataset.pair;
    a.wrongPair = null;
    saveState();
    renderPage();
  }

  function actionMatchRight(el) {
    const lesson = lessonState();
    const q = LESSON.understand.find(function (item) { return item.type === 'match'; });
    const a = understandAnswer(lesson, q);
    if (a.done) return;
    if (!a.selectedLeft) {
      toast('Choose an English sentence first, then its Tamil meaning.');
      return;
    }
    const leftId = a.selectedLeft;
    const rightId = el.dataset.pair;
    if (leftId === rightId) {
      if (a.matched.indexOf(leftId) === -1) a.matched.push(leftId);
      a.selectedLeft = null;
      a.wrongPair = null;
      if (q.pairs.every(function (p) { return a.matched.indexOf(p.id) !== -1; })) {
        a.done = true;
        lesson.understand.viewing = q.id;
        if (a.firstTryCorrect == null) a.firstTryCorrect = a.wrong === 0;
      }
      saveState();
      renderPage();
      return;
    }
    a.wrong += 1;
    a.firstTryCorrect = false;
    a.wrongPair = { left: leftId, right: rightId };
    a.selectedLeft = null;
    const leftPair = q.pairs.find(function (p) { return p.id === leftId; });
    const rightPair = q.pairs.find(function (p) { return p.id === rightId; });
    recordMistake({
      lessonId: LESSON.id,
      key: q.id + '-' + leftId,
      prompt: 'Match the English sentence with its Tamil meaning.',
      yourAnswer: (leftPair ? leftPair.en : '') + ' ↔ ' + (rightPair ? rightPair.ta : ''),
      correct: (leftPair ? leftPair.en : '') + ' ↔ ' + (leftPair ? leftPair.ta : ''),
      why: q.explanation,
      tamil: q.tamilExplanation
    });
    saveState();
    renderPage();
  }

  function actionFinishUnderstand() {
    const lesson = lessonState();
    const stats = understandStats(lesson);
    lesson.stageDone.understand = true;
    if (lesson.xpByStage.understand == null) {
      const amount = XP_RULES.understandBase + stats.correct * XP_RULES.understandPerCorrect;
      awardStage('understand', amount, 'Understand stage complete');
    } else {
      saveState();
    }
    goto('/lesson/' + LESSON.id + '/practice');
  }

  function actionCheckPractice(el) {
    const lesson = lessonState();
    const q = LESSON.practice.find(function (item) { return item.id === el.dataset.q; });
    if (!q) return;
    const a = practiceAnswer(lesson, q);
    if (a.done) return;

    let raw = a.built.join(' ');
    if (q.type !== 'arrange') {
      const input = document.getElementById('practice-input');
      raw = input ? input.value : (a.draft || '');
      a.draft = raw;
    }
    if (!String(raw).trim()) {
      toast('Write or arrange an answer first.');
      return;
    }
    a.attempts += 1;
    const correct = checkPracticeInput(q, raw);
    a.submitted = raw;
    if (correct) {
      a.done = true;
      a.feedback = 'correct';
      lesson.practice.viewing = q.id;
      if (a.firstTryCorrect == null) a.firstTryCorrect = true;
      saveState();
      renderPage();
      const feedback = document.querySelector('.practice-feedback');
      if (feedback) feedback.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      return;
    }
    a.wrong += 1;
    a.feedback = 'wrong';
    if (a.firstTryCorrect == null) a.firstTryCorrect = false;
    const correctDisplay = q.type === 'write' ? q.model : q.type === 'arrange' ? q.answer : (q.answers && q.answers[0]) || q.model || '';
    recordMistake({
      lessonId: LESSON.id,
      key: q.id,
      prompt: q.prompt,
      yourAnswer: raw,
      correct: correctDisplay,
      why: q.explanation,
      tamil: q.tamilExplanation
    });
    saveState();
    renderPage();
    const feedback = document.querySelector('.practice-feedback');
    if (feedback) feedback.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }

  function actionAddWord(el) {
    const lesson = lessonState();
    const q = LESSON.practice.find(function (item) { return item.type === 'arrange' && firstUnfinishedPractice(lesson) && firstUnfinishedPractice(lesson).id === item.id; });
    if (!q) return;
    const a = practiceAnswer(lesson, q);
    if (a.done) return;
    a.built.push(el.dataset.word);
    saveState();
    renderPage();
  }

  function actionRemoveWord(el) {
    const lesson = lessonState();
    const q = firstUnfinishedPractice(lesson);
    if (!q) return;
    const a = practiceAnswer(lesson, q);
    if (a.done) return;
    const index = a.built.lastIndexOf(el.dataset.word);
    if (index !== -1) a.built.splice(index, 1);
    saveState();
    renderPage();
  }

  function actionFinishPractice() {
    const lesson = lessonState();
    const stats = practiceStats(lesson);
    lesson.stageDone.practice = true;
    if (lesson.xpByStage.practice == null) {
      const amount = XP_RULES.practiceBase + stats.correct * XP_RULES.practicePerCorrect;
      awardStage('practice', amount, 'Practice stage complete');
    } else {
      saveState();
    }
    unlockAchievement('first-practice');
    saveState();
    goto('/lesson/' + LESSON.id + '/voice');
  }

  function actionRedoPractice() {
    const lesson = lessonState();
    lesson.practice.answers = {};
    lesson.practice.hints = {};
    lesson.practice.viewing = null;
    saveState();
    renderPage();
    window.scrollTo({ top: 0, behavior: 'smooth' });
    toast('Practice questions reset. XP stays as already earned.');
  }

  function actionCheckVoice() {
    const lesson = lessonState();
    const textarea = document.getElementById('voice-text');
    const text = textarea ? textarea.value : (lesson.voice.lastText || '');
    const words = norm(text).split(' ').filter(Boolean);
    if (words.length < 3) {
      toast('Add a short sentence or two before checking. Speak or type your answer.', 'error');
      if (textarea) textarea.focus();
      return;
    }
    const result = analyseVoice(text);
    const firstCompletion = !stageDone(lesson, 'voice');
    lesson.voice.lastText = text;
    lesson.voice.attempts += 1;
    lesson.voice.analysed = true;
    lesson.voice.lastScore = result.score;
    lesson.voice.bestScore = Math.max(lesson.voice.bestScore || 0, result.score);
    lesson.voice.checks = result.checks;
    lesson.stageDone.voice = true;
    if (lesson.xpByStage.voice == null) {
      const amount = XP_RULES.voice + (result.score >= 60 ? XP_RULES.voiceBonus : 0);
      lesson.xpByStage.voice = amount;
      addXp(amount, 'Voice stage complete' + (result.score >= 60 ? ' · key information included' : ''));
    } else {
      saveState();
    }
    unlockAchievement('first-voice');
    saveState();
    renderPage();
    window.setTimeout(function () {
      const resultEl = document.getElementById('voice-result');
      if (resultEl) resultEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 80);
    if (firstCompletion) {
      toast('Voice stage checked. Feedback is about structure, not pronunciation.', 'success');
    }
  }

  function actionFinishVoice() {
    const lesson = lessonState();
    if (!stageDone(lesson, 'voice')) {
      toast('Check your answer first, then continue to Review.');
      return;
    }
    goto('/lesson/' + LESSON.id + '/review');
  }

  function actionVoiceRetry() {
    const lesson = lessonState();
    lesson.voice.lastText = '';
    lesson.voice.analysed = false;
    lesson.voice.lastScore = null;
    saveState();
    renderPage();
    window.scrollTo({ top: 0, behavior: 'smooth' });
    toast('Cleared. Take a breath and try again.');
  }

  function actionDrillStart() {
    drillSession = { index: 0, selected: null, correct: 0, answers: [], done: false, xpClaimed: false };
    renderPage();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function actionDrillAnswer(el) {
    if (!drillSession || drillSession.done || drillSession.selected != null) return;
    const q = DRILL_QUESTIONS[drillSession.index];
    const idx = Number(el.dataset.opt);
    drillSession.selected = idx;
    drillSession.answers.push(idx);
    if (idx === q.correct) {
      drillSession.correct += 1;
    } else {
      recordMistake({
        lessonId: LESSON.id,
        key: 'drill-' + q.id,
        prompt: q.prompt,
        yourAnswer: q.options[idx],
        correct: q.options[q.correct],
        why: q.why
      });
    }
    renderPage();
  }

  function actionDrillNext() {
    if (!drillSession || drillSession.selected == null) return;
    if (drillSession.index >= DRILL_QUESTIONS.length - 1) {
      finishDrill();
      return;
    }
    drillSession.index += 1;
    drillSession.selected = null;
    renderPage();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function saveProfile(form) {
    const fd = new FormData(form);
    const name = String(fd.get('name') || '').trim();
    if (!name) {
      toast('Please enter your name.', 'error');
      const input = form.querySelector('#pf-name');
      if (input) input.focus();
      return;
    }
    const score = clamp(parseInt(fd.get('estimatedScore'), 10) || 45, 0, 100);
    const areas = String(fd.get('careerAreas') || '')
      .split(',')
      .map(function (s) { return s.trim(); })
      .filter(Boolean)
      .slice(0, 8);
    const goalValue = Number(fd.get('dailyGoal'));
    const goal = [30, 50, 80].indexOf(goalValue) !== -1 ? goalValue : 50;
    const objective = String(fd.get('careerObjective') || '').trim().slice(0, 220);
    state.profile.name = name.slice(0, 40);
    state.profile.selfLevel = String(fd.get('selfLevel') || state.profile.selfLevel).slice(0, 60);
    state.profile.estimatedScore = score;
    state.profile.careerObjective = objective || state.profile.careerObjective;
    state.profile.careerAreas = areas.length ? areas : state.profile.careerAreas;
    state.profile.dailyGoal = goal;
    state.profile.showTamil = fd.get('showTamil') === 'on';
    saveState();
    renderPage();
    toast('Profile saved.', 'success');
  }

  function resetLessonForRetry() {
    const lesson = lessonState();
    lesson.stageDone = { learn: false, understand: false, practice: false, voice: false, review: false };
    lesson.understand = { answers: {}, viewing: null };
    lesson.practice = { answers: {}, hints: {}, viewing: null };
    const bestVoice = lesson.voice.bestScore;
    lesson.voice = { attempts: 0, bestScore: bestVoice, lastScore: null, lastText: '', analysed: false };
    lesson.reviewSeen = false;
    lesson.completed = false;
    lesson.currentStep = 'learn';
    lesson.started = true;
    lesson.attempts = (lesson.attempts || 0) + 1;
    saveState();
    closeModal();
    goto('/lesson/' + LESSON.id + '/learn');
    toast('Lesson reset. Your XP, streak and badges are kept.', 'success');
  }

  function resetAllProgress() {
    const profile = JSON.parse(JSON.stringify(state.profile));
    const fresh = defaultState();
    fresh.profile = profile;
    state = fresh;
    drillSession = null;
    notebookFilter = 'open';
    Object.keys(planOpen).forEach(function (key) { delete planOpen[key]; });
    saveState();
    closeModal();
    goto('/home');
    toast('Progress reset. Your profile details were kept.', 'success');
  }

  function handleAction(el, event) {
    const action = el.dataset.action;
    if (!action) return;
    switch (action) {
      case 'speak':
        speakText(el.dataset.text || '', el.dataset.slow === 'true');
        break;
      case 'score-info':
      case 'open-score-info':
        openScoreInfo();
        break;
      case 'close-modal':
        closeModal();
        break;
      case 'open-module':
        openModuleModal(el.dataset.module);
        break;
      case 'modal-go-lesson':
        closeModal();
        goto('/lesson/' + LESSON.id);
        break;
      case 'start-lesson':
        actionStartLesson(el);
        break;
      case 'plan-start':
        startPlan();
        break;
      case 'plan-toggle-task':
        togglePlanTask(Number(el.dataset.day), el.dataset.task);
        break;
      case 'plan-complete-day':
        completePlanDay(Number(el.dataset.day));
        break;
      case 'plan-restart':
        openPlanRestartModal();
        break;
      case 'plan-restart-confirm':
        restartPlan();
        break;
      case 'go-step':
        actionGoStep(el);
        break;
      case 'complete-learn':
        actionCompleteLearn();
        break;
      case 'answer-mcq':
        actionAnswerMcq(el);
        break;
      case 'match-left':
        actionMatchLeft(el);
        break;
      case 'match-right':
        actionMatchRight(el);
        break;
      case 'next-understand':
        lessonState().understand.viewing = null;
        renderPage();
        window.scrollTo({ top: 0, behavior: 'smooth' });
        break;
      case 'finish-understand':
        actionFinishUnderstand();
        break;
      case 'show-hint': {
        const lesson = lessonState();
        const qid = el.dataset.q;
        const current = Number(lesson.practice.hints[qid]) || 0;
        lesson.practice.hints[qid] = Math.min(2, current + 1);
        saveState();
        renderPage();
        break;
      }
      case 'check-practice':
        actionCheckPractice(el);
        break;
      case 'add-word':
        actionAddWord(el);
        break;
      case 'remove-word':
        actionRemoveWord(el);
        break;
      case 'next-practice':
        lessonState().practice.viewing = null;
        renderPage();
        window.scrollTo({ top: 0, behavior: 'smooth' });
        break;
      case 'finish-practice':
        actionFinishPractice();
        break;
      case 'redo-practice':
        actionRedoPractice();
        break;
      case 'review-answers':
        openAnswersModal(el.dataset.stage);
        break;
      case 'voice-mic':
        startVoiceRecognition();
        break;
      case 'stop-voice':
        stopListening();
        updateVoiceDom(false, 'Recording stopped. Check your text or try again.');
        break;
      case 'check-voice':
        actionCheckVoice();
        break;
      case 'voice-retry':
        actionVoiceRetry();
        break;
      case 'finish-voice':
        actionFinishVoice();
        break;
      case 'drill-start':
        actionDrillStart();
        break;
      case 'drill-answer':
        actionDrillAnswer(el);
        break;
      case 'drill-next':
        actionDrillNext();
        break;
      case 'filter-notebook':
        notebookFilter = el.dataset.filter || 'open';
        renderPage();
        break;
      case 'resolve-mistake': {
        const m = state.mistakes.find(function (item) { return item.key === el.dataset.key; });
        if (m) {
          m.resolved = true;
          saveState();
          renderPage();
          toast('Marked as learned. Well done.');
        }
        break;
      }
      case 'reopen-mistake': {
        const m = state.mistakes.find(function (item) { return item.key === el.dataset.key; });
        if (m) {
          m.resolved = false;
          saveState();
          renderPage();
          toast('Moved back to open mistakes.');
        }
        break;
      }
      case 'retry-lesson':
        openRetryModal();
        break;
      case 'retry-confirm':
        resetLessonForRetry();
        break;
      case 'reset-open':
        openResetModal();
        break;
      case 'reset-confirm':
        resetAllProgress();
        break;
      default:
        break;
    }
  }

  /* ---------------------------------------------------------
     25. Events
     --------------------------------------------------------- */

  const skipLink = document.querySelector('.skip-link');
  if (skipLink) {
    skipLink.addEventListener('click', function (event) {
      event.preventDefault();
      const main = document.getElementById('main');
      if (main) {
        main.focus({ preventScroll: true });
        main.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  }

  APP.addEventListener('click', function (event) {
    const target = event.target.closest('[data-action]');
    if (!target) return;
    handleAction(target, event);
  });

  APP.addEventListener('toggle', function (event) {
    const el = event.target;
    if (el && el.classList && el.classList.contains('plan-day') && el.dataset.planDay) {
      planOpen[el.dataset.planDay] = el.open;
    }
  }, true);

  modalRoot.addEventListener('click', function (event) {
    if (event.target.matches('[data-modal-backdrop]')) {
      closeModal();
      return;
    }
    const target = event.target.closest('[data-action]');
    if (!target) return;
    handleAction(target, event);
  });

  APP.addEventListener('submit', function (event) {
    if (event.target && event.target.id === 'profile-form') {
      event.preventDefault();
      saveProfile(event.target);
    }
  });

  APP.addEventListener('input', function (event) {
    const target = event.target;
    if (target.matches('[data-practice-input]')) {
      const qid = target.dataset.practiceInput;
      const q = LESSON.practice.find(function (item) { return item.id === qid; });
      if (q) {
        const a = practiceAnswer(lessonState(), q);
        a.draft = target.value;
        scheduleSave();
      }
    }
    if (target.id === 'voice-text') {
      lessonState().voice.lastText = target.value;
      scheduleSave();
    }
    if (target.id === 'pf-score') {
      const out = document.getElementById('score-output');
      if (out) out.textContent = target.value;
    }
  });

  APP.addEventListener('keydown', function (event) {
    const target = event.target;
    if (event.key === 'Enter' && target.matches('[data-practice-input]') && target.tagName !== 'TEXTAREA') {
      event.preventDefault();
      const btn = document.querySelector('[data-action="check-practice"][data-q="' + target.dataset.practiceInput + '"]');
      if (btn) btn.click();
    }
    if (event.key === 'Enter' && (event.ctrlKey || event.metaKey) && target.id === 'voice-text') {
      event.preventDefault();
      const btn = document.querySelector('[data-action="check-voice"]');
      if (btn) btn.click();
    }
  });

  window.addEventListener('hashchange', function () {
    stopSpeech();
    stopListening();
    renderApp();
  });

  window.addEventListener('beforeunload', function () {
    stopSpeech();
    if (recognition) {
      try { recognition.abort(); } catch (err) { /* noop */ }
    }
  });

  document.addEventListener('visibilitychange', function () {
    if (document.hidden) {
      stopSpeech();
      stopListening();
      if (listening) updateVoiceDom(false, 'Recording stopped when the tab changed.');
    }
  });

  window.addEventListener('error', function (event) {
    console.warn('SpeakReady runtime error:', event.message);
  });

  /* ---------------------------------------------------------
     26. Start
     --------------------------------------------------------- */

  if (!location.hash) {
    history.replaceState(null, '', '#/home');
  }
  renderApp();
})();
