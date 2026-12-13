// Shared by the static page generator and the existing EN/DE language switch.
// Project facts come from the sibling repositories; ownership comes from Ken's brief and CV.
const pair = (en, de) => ({ en, de });

export const studies = [
  {
    id: 'chatbot', file: 'fh-chatbot.html', name: 'FH Aachen Chatbot', image: 'chatbot',
    next: 'automated-grading.html', nextName: 'Automated Grading',
    description: 'A course-grounded AI tutor, with a modular Vue frontend and streaming answers. Frontend case study by Kenvara Solivo.',
    role: pair('University team project · Frontend engineering', 'Hochschulprojekt im Team · Frontend-Entwicklung'),
    lede: pair('A clearer way to learn with AI.', 'Mit KI verständlicher lernen.'),
    summary: pair('An AI tutor for students at FH Aachen. I worked on the frontend: breaking up the chat interface, connecting authenticated APIs, and making responses stream into the conversation.', 'Ein KI-Tutor für Studierende der FH Aachen. Mein Beitrag lag im Frontend: die Chat-Oberfläche modularisieren, authentifizierte APIs anbinden und Antworten direkt im Gespräch streamen.'),
    team: pair('10-person university team', 'Hochschulteam mit 10 Personen'),
    scope: pair('Frontend architecture · API integration · Chat UX', 'Frontend-Architektur · API-Anbindung · Chat-UX'),
    stack: 'Vue.js · JavaScript · Laravel · REST APIs',
    caption: pair('The university chatbot interface.', 'Die Oberfläche des Hochschul-Chatbots.'),
    problemTitle: pair('Help within the course.', 'Hilfe im Kurskontext.'),
    problem: pair('The chatbot helps students ask questions about their coursework. It uses selected course documents and retrieves relevant material as context for an AI-generated answer. The interface needs to make that conversation easy to follow, including the time spent waiting for a response.', 'Der Chatbot unterstützt Studierende bei Fragen zu ihren Lehrveranstaltungen. Ausgewählte Kursdokumente und passende abgerufene Inhalte dienen als Kontext für die KI-Antwort. Die Oberfläche muss das Gespräch verständlich machen, auch während eine Antwort entsteht.'),
    workflowTitle: pair('From question to answer.', 'Von der Frage zur Antwort.'),
    workflowIntro: pair('Explore how the conversation works. My contribution focused on the frontend around this flow.', 'So funktioniert das Gespräch. Mein Beitrag konzentrierte sich auf das Frontend rund um diesen Ablauf.'),
    steps: [
      { name: pair('Choose context', 'Kontext wählen'), title: pair('Start with the course.', 'Beim Kurs beginnen.'), body: pair('Students choose the documents relevant to their question. The selected document IDs travel with the message, keeping the conversation tied to the intended material.', 'Studierende wählen die für ihre Frage relevanten Dokumente. Deren IDs werden mit der Nachricht gesendet und ordnen das Gespräch dem gewünschten Material zu.'), artifact: pair('Selected documents + student question', 'Ausgewählte Dokumente + Frage') },
      { name: pair('Send a question', 'Frage senden'), title: pair('Connect the conversation.', 'Das Gespräch anbinden.'), body: pair('The frontend creates a conversation and sends the message through the authenticated API. Reusable chat actions keep request handling separate from the visual components.', 'Das Frontend erstellt ein Gespräch und sendet die Nachricht über die authentifizierte API. Wiederverwendbare Chat-Aktionen trennen die Anfrageverarbeitung von den UI-Komponenten.'), artifact: pair('Vue composable → Laravel API', 'Vue-Composable → Laravel-API') },
      { name: pair('Stream the answer', 'Antwort streamen'), title: pair('Read as the answer arrives.', 'Lesen, während die Antwort entsteht.'), body: pair('The application retrieves course context and generates a response. On the frontend, incoming chunks update the answer progressively, so students can start reading while generation continues.', 'Die Anwendung ruft Kurskontext ab und generiert eine Antwort. Im Frontend ergänzen eingehende Textabschnitte die Antwort schrittweise. So lässt sie sich bereits während der Generierung lesen.'), artifact: pair('Response stream → incremental message updates', 'Antwort-Stream → schrittweise Nachrichten-Updates') },
      { name: pair('Continue learning', 'Weiterlernen'), title: pair('Keep the state understandable.', 'Den Zustand verständlich halten.'), body: pair('Loading indicators, request state, and error handling support the conversation from sending to completion. The student can follow up in the same chat.', 'Ladeanzeigen, Anfragezustände und Fehlerbehandlung begleiten das Gespräch vom Absenden bis zum Abschluss. Im selben Chat können Studierende weiterfragen.'), artifact: pair('Loading → streaming → complete or error', 'Laden → Streaming → Abschluss oder Fehler') },
    ],
    contributionTitle: pair('My part of the build.', 'Mein Beitrag.'),
    contributions: [
      { title: pair('Break up the monolith', 'Den Monolithen aufteilen'), body: pair('Refactored the monolithic chat component into reusable modules, giving the interface clearer responsibilities and making changes easier to isolate.', 'Die monolithische Chat-Komponente in wiederverwendbare Module zerlegt. Dadurch bekamen die Teile klarere Aufgaben und Änderungen ließen sich gezielter umsetzen.') },
      { title: pair('Separate logic from UI', 'Logik von der UI trennen'), body: pair('Developed Vue composables for business logic and API communication, so chat components could focus on the experience instead of managing every request themselves.', 'Vue-Composables für Geschäftslogik und API-Kommunikation entwickelt. So konnten sich Chat-Komponenten auf die Oberfläche konzentrieren, statt jede Anfrage selbst zu verwalten.') },
      { title: pair('Make the wait readable', 'Wartezeit verständlich machen'), body: pair('Integrated authenticated REST APIs and improved token streaming, loading states, and status feedback within the existing team project.', 'Authentifizierte REST-APIs angebunden und Token-Streaming, Ladezustände und Statusanzeigen im bestehenden Teamprojekt verbessert.') },
    ],
    engineeringTitle: pair('A focused frontend boundary.', 'Ein klarer Frontend-Fokus.'),
    engineering: pair('The wider application includes a Laravel backend, course-document retrieval, and language-model integration. My case study focuses on the Vue frontend and its API boundary. The retrieval system is part of the team application, rather than a system I claim to have built alone.', 'Die Gesamtanwendung umfasst ein Laravel-Backend, die Suche in Kursdokumenten und die Anbindung von Sprachmodellen. Diese Fallstudie beschreibt mein Vue-Frontend und dessen API-Schnittstelle. Das Retrieval gehört zur Teamanwendung und wird hier nicht als meine alleinige Arbeit dargestellt.'),
    architecture: [pair('Vue components', 'Vue-Komponenten'), pair('Chat composables', 'Chat-Composables'), pair('Laravel API', 'Laravel-API'), pair('Course context + LLM', 'Kurskontext + LLM')],
    statusTitle: pair('An existing product, improved.', 'Ein bestehendes Produkt verbessern.'),
    status: pair('This was a collaborative university project. My work demonstrates how I approach an existing codebase: clarify component boundaries, reuse logic, and improve a visible interaction without rebuilding the whole system.', 'Ein gemeinsames Hochschulprojekt. Meine Arbeit zeigt meinen Umgang mit einer bestehenden Codebasis: Komponentengrenzen klären, Logik wiederverwenden und eine zentrale Interaktion verbessern, ohne das gesamte System neu zu bauen.'),
  },
  {
    id: 'grading', file: 'automated-grading.html', name: 'Automated Grading', image: 'robustabgabe', project: 'robustabgabe',
    next: 'alur-sekolah.html', nextName: 'Alur Sekolah',
    description: 'A solo-built grading MVP combining isolated code tests, rubric-based AI assessment, and lecturer review. Case study by Kenvara Solivo.',
    role: pair('Solo university project · Full-stack & Applied AI', 'Eigenständiges Hochschulprojekt · Full-Stack & Applied AI'),
    lede: pair('From submission to a reviewable grade.', 'Von der Abgabe zum prüfbaren Ergebnis.'),
    summary: pair('I designed and built an assessment workflow for programming assignments from end to end. It turns assignment sheets into rubrics, runs code in Docker, and drafts feedback for a lecturer to review.', 'Ich habe einen Bewertungsablauf für Programmieraufgaben vollständig selbst konzipiert und entwickelt. Er erstellt Bewertungsraster aus Aufgabenblättern, führt Code in Docker aus und entwirft Feedback zur Prüfung durch Lehrende.'),
    team: pair('Built independently · FH Aachen practice project', 'Allein entwickelt · Praxisprojekt an der FH Aachen'),
    scope: pair('Product · UX · Frontend · Backend · AI pipeline', 'Produkt · UX · Frontend · Backend · KI-Pipeline'),
    stack: 'Python · FastAPI · LangGraph · Docker · JavaScript',
    caption: pair('Project workflow overview. The walkthrough below focuses on the working parse, execute, grade, and review path.', 'Übersicht des Projektablaufs. Der folgende Einblick zeigt den funktionierenden Pfad aus Parsing, Ausführung, Bewertung und Prüfung.'),
    problemTitle: pair('Make grading inspectable.', 'Bewertungen nachvollziehen.'),
    problem: pair('A programming submission can contain working code, failing tests, and written explanations. These need different kinds of assessment. I built a workflow that keeps test evidence, rubric criteria, and feedback together, with a lecturer making the final decision.', 'Eine Programmierabgabe kann funktionierenden Code, fehlschlagende Tests und schriftliche Erklärungen enthalten. Dafür sind unterschiedliche Bewertungsverfahren nötig. Mein Ablauf verbindet Testergebnisse, Bewertungskriterien und Feedback. Die endgültige Entscheidung treffen Lehrende.'),
    workflowTitle: pair('Evidence before a grade.', 'Erst Belege, dann Bewertung.'),
    workflowIntro: pair('Explore the core assessment path. Every automated result remains a draft until lecturer approval.', 'Der zentrale Bewertungsablauf im Überblick. Jedes automatische Ergebnis bleibt bis zur Freigabe durch Lehrende ein Entwurf.'),
    steps: [
      { name: pair('Define the rubric', 'Raster festlegen'), title: pair('Make the criteria explicit.', 'Kriterien explizit machen.'), body: pair('The parser turns the assignment PDF into a structured rubric. A lecturer reviews the criteria and points, or imports an existing rubric, before submissions are assessed.', 'Der Parser erstellt aus dem Aufgaben-PDF ein strukturiertes Bewertungsraster. Lehrende prüfen Kriterien und Punkte oder importieren ein vorhandenes Raster, bevor Abgaben bewertet werden.'), artifact: pair('Assignment PDF + lecturer tests → reviewed rubric', 'Aufgaben-PDF + Tests der Lehrenden → geprüftes Raster') },
      { name: pair('Run the tests', 'Tests ausführen'), title: pair('Let tests determine code scores.', 'Codepunkte aus Tests ableiten.'), body: pair('Python or Java submissions run against the lecturer’s tests in an isolated Docker container. Deterministic points come from passed versus runnable tests; the language model cannot change that score.', 'Python- oder Java-Abgaben laufen gegen die Tests der Lehrenden in einem isolierten Docker-Container. Deterministische Punkte ergeben sich aus bestandenen und ausführbaren Tests. Das Sprachmodell kann diesen Wert nicht verändern.'), artifact: pair('Passed tests / runnable tests × criterion points', 'Bestandene Tests / ausführbare Tests × Kriterienpunkte') },
      { name: pair('Draft assessment', 'Bewertung entwerfen'), title: pair('Use AI where interpretation helps.', 'KI gezielt zur Einordnung nutzen.'), body: pair('The model assesses written answers against the rubric and explains failing traces. Awards are bounded by criterion limits. A verifier checks the draft against the evidence and flags uncertainty for review.', 'Das Modell beurteilt schriftliche Antworten anhand des Rasters und erklärt fehlschlagende Testläufe. Punkte sind durch die Kriterien begrenzt. Ein Verifier prüft den Entwurf anhand der Belege und markiert Unsicherheit zur Nachprüfung.'), artifact: pair('Rubric + evidence → bounded awards + feedback', 'Raster + Belege → begrenzte Punkte + Feedback') },
      { name: pair('Lecturer review', 'Lehrende prüfen'), title: pair('Keep the final decision human.', 'Die letzte Entscheidung bleibt menschlich.'), body: pair('The lecturer inspects evidence, reviews flagged criteria, edits the draft when needed, and approves the result. A generated assessment is not an official grade on its own.', 'Lehrende sehen Belege ein, prüfen markierte Kriterien, bearbeiten bei Bedarf den Entwurf und geben das Ergebnis frei. Eine generierte Bewertung ist für sich noch keine offizielle Note.'), artifact: pair('Automated draft → review → approved result', 'Automatischer Entwurf → Prüfung → freigegebenes Ergebnis') },
    ],
    contributionTitle: pair('Built from end to end.', 'Vollständig selbst entwickelt.'),
    contributions: [
      { title: pair('Design both sides', 'Beide Seiten gestalten'), body: pair('Designed and implemented student submission flows and the lecturer workspace: module selection, assignment setup, rubric editing, review queues, and result history.', 'Abgabeabläufe für Studierende und den Arbeitsbereich für Lehrende gestaltet und umgesetzt: Modulauswahl, Aufgabenanlage, Rasterbearbeitung, Prüfwarteschlangen und Ergebnisverlauf.') },
      { title: pair('Build the assessment pipeline', 'Die Bewertungspipeline bauen'), body: pair('Implemented the LangGraph pipeline, structured rubric parsing, Python and Java test execution, selective model assessment, and evidence verification behind a FastAPI backend.', 'Die LangGraph-Pipeline, strukturiertes Raster-Parsing, Python- und Java-Testausführung, gezielte Modellbewertung und Belegprüfung hinter einem FastAPI-Backend implementiert.') },
      { title: pair('Make results reviewable', 'Ergebnisse prüfbar machen'), body: pair('Connected test evidence and criterion-level feedback to the review interface. Preserved deterministic scoring and made uncertain or disputed criteria visible for lecturer review.', 'Testbelege und Feedback pro Kriterium mit der Prüfoberfläche verbunden. Deterministische Punkte erhalten und unsichere oder strittige Kriterien für Lehrende sichtbar gemacht.') },
    ],
    engineeringTitle: pair('Two kinds of assessment.', 'Zwei Arten der Bewertung.'),
    engineering: pair('Test-based criteria use deterministic scoring. Written answers and failure explanations use the model selectively. LangGraph coordinates the stages; FastAPI serves the API and web interface. Keeping these responsibilities separate makes it possible to inspect how a draft was produced.', 'Testbasierte Kriterien werden deterministisch bewertet. Für schriftliche Antworten und Fehlererklärungen wird das Modell gezielt eingesetzt. LangGraph koordiniert die Schritte, FastAPI liefert API und Weboberfläche. Die getrennten Aufgaben machen nachvollziehbar, wie ein Entwurf entstanden ist.'),
    architecture: [pair('Web workspace', 'Web-Arbeitsbereich'), pair('FastAPI', 'FastAPI'), pair('LangGraph', 'LangGraph'), pair('Docker tests / LLM', 'Docker-Tests / LLM'), pair('Lecturer approval', 'Freigabe durch Lehrende')],
    statusTitle: pair('A working assessment MVP.', 'Ein funktionierendes MVP.'),
    status: pair('The core parse, execute, and grade flow works end to end for Python, Java, and written answers. This remains a university MVP with lecturer review. Production authentication and infrastructure self-healing are outside the implemented core described here.', 'Parsing, Ausführung und Bewertung funktionieren durchgängig für Python, Java und schriftliche Antworten. Das Projekt bleibt ein Hochschul-MVP mit Prüfung durch Lehrende. Produktionsauthentifizierung und Infrastruktur-Selbstheilung gehören nicht zum hier beschriebenen implementierten Kern.'),
  },
  {
    id: 'alur', file: 'alur-sekolah.html', name: 'Alur Sekolah', image: 'alurssekolah',
    next: 'fh-chatbot.html', nextName: 'FH Aachen Chatbot',
    description: 'Alur Sekolah is a closed school platform for Indonesian schools, combining classroom workflows, family communication, and teacher-approved AI tools. Currently in development.',
    role: pair('Team project · In development', 'Teamprojekt · In Entwicklung'),
    lede: pair('School and home, connected.', 'Schule und Zuhause verbinden.'),
    summary: pair('A closed platform for Indonesian schools (kindergarten through grade 9) that brings classroom workflows, family updates, and teacher-approved AI tools into one place.', 'Eine geschlossene Plattform für indonesische Schulen (Kindergarten bis Klasse 9), die Klassenalltag, Familienkommunikation und von Lehrkräften geprüfte KI-Tools an einem Ort bündelt.'),
    team: pair('Team project · In development', 'Teamprojekt · In Entwicklung'),
    scope: pair('Product direction · UX/UI · Full-stack web', 'Produktrichtung · UX/UI · Full-Stack-Web'),
    stack: 'React · TypeScript · FastAPI · PostgreSQL · Expo · Keycloak',
    caption: pair('A preview of the Alur Sekolah website.', 'Eine Vorschau auf die Website von Alur Sekolah.'),
    problemTitle: pair('One private space for school and home.', 'Ein geschützter Raum für Schule und Zuhause.'),
    problem: pair('Many Indonesian schools still split daily communication, attendance, assignments, and grades across informal chat groups and paper records. Alur Sekolah replaces that fragmentation with a closed platform per school for teachers, administrators, parents, and students. It is designed around child privacy, clear role boundaries, and no ads or student rankings.', 'Viele indonesische Schulen verteilen tägliche Kommunikation, Anwesenheit, Aufgaben und Noten noch über informelle Chatgruppen und Papierlisten. Alur Sekolah ersetzt diese Zersplitterung durch eine geschlossene Plattform pro Schule für Lehrkräfte, Verwaltung, Eltern und Schülerinnen und Schüler. Im Mittelpunkt stehen Datenschutz für Kinder, klare Rollen und der Verzicht auf Werbung oder Ranglisten.'),
    contributionTitle: pair('Core features.', 'Zentrale Funktionen.'),
    contributions: [
      { title: pair('Classroom and family workflows', 'Klassenalltag und Familienkommunikation'), body: pair('Teachers manage class rosters, attendance, timetables, assignments, grades, report cards, and class photo stories. Parents follow their child’s school day and message teachers inside moderated, school-scoped channels.', 'Lehrkräfte verwalten Klassenlisten, Anwesenheit, Stundenpläne, Aufgaben, Noten, Zeugnisse und Klassenfotos. Eltern verfolgen den Schulalltag ihres Kindes und schreiben Lehrkräften in moderierten, auf die Schule begrenzten Kanälen.') },
      { title: pair('Teacher AI tools with approval gates', 'KI-Tools für Lehrkräfte mit Freigabeschritten'), body: pair('Built-in AI assistants help teachers draft lesson presentations, question sets, lesson plans, quiz summaries, and semester progress stories from uploaded PDFs or class records. AI only drafts: teachers review, edit, and approve each step before anything reaches students or parents, and student names are stripped before model calls.', 'Integrierte KI-Assistenten unterstützen Lehrkräfte beim Entwerfen von Unterrichtspräsentationen, Aufgabensätzen, Unterrichtsplänen, Quiz-Zusammenfassungen und Semesterberichten auf Basis hochgeladener PDFs oder Klassendaten. Die KI erstellt nur Entwürfe: Lehrkräfte prüfen, bearbeiten und geben jeden Schritt frei, bevor Inhalte an Kinder oder Eltern gelangen. Namen von Kindern werden vor Modellaufrufen entfernt.') },
      { title: pair('Age-appropriate student learning', 'Altersgerechtes Lernen für Kinder'), body: pair('Primary and junior-high students access tasks, quizzes, shared grades, and self-paced practice aligned with the Indonesian curriculum. Younger kindergarten children have a separate, parent-guided play mode with gentle learning games.', 'Schülerinnen und Schüler der Grund- und Mittelstufe greifen auf Aufgaben, Tests, freigegebene Noten und selbstständige Übungen nach dem indonesischen Lehrplan zu. Für Kindergartenkinder gibt es einen eigenen, von Eltern begleiteten Spielmodus mit ruhigen Lernspielen.') },
      { title: pair('Closed school governance and privacy', 'Mandantentrennung und Datenschutz'), body: pair('Administrators manage foundations, schools, classes, and onboarding invitations. Child accounts require parental consent, photo sharing respects parent consent flags, and families can export their child’s records.', 'Administratorinnen und Administratoren verwalten Schulträger, Schulen, Klassen und Einladungen. Kinderkonten erfordern die Zustimmung der Eltern, Klassenfotos beachten Fotofreigaben und Familien können die Daten ihres Kindes exportieren.') },
    ],
    engineeringTitle: pair('Tech stack and architecture.', 'Tech-Stack und Architektur.'),
    engineering: pair('A single FastAPI modular monolith serves both the React and TypeScript web workspace (built with Vite and TanStack Query) and the React Native Expo mobile app through OpenAPI-generated TypeScript clients. PostgreSQL isolates each school foundation in its own database schema managed with Atlas migrations. Keycloak handles authentication, files upload directly to S3-compatible object storage via presigned URLs, and background workers run asynchronous AI drafting jobs.', 'Ein modularer FastAPI-Monolith bedient sowohl den Web-Arbeitsbereich in React und TypeScript (mit Vite und TanStack Query) als auch die mobile App in React Native und Expo über aus OpenAPI generierte TypeScript-Clients. PostgreSQL trennt jeden Schulträger in einem eigenen Schema mit Atlas-Migrationen. Keycloak übernimmt die Anmeldung, Dateien gehen über vorsignierte URLs direkt in S3-kompatiblen Objektspeicher und Hintergrund-Worker führen asynchrone KI-Entwurfsaufgaben aus.'),
    architecture: [pair('React web / Expo mobile', 'React-Web / Expo-Mobile'), pair('FastAPI + Keycloak', 'FastAPI + Keycloak'), pair('PostgreSQL (per-tenant)', 'PostgreSQL (pro Mandant)'), pair('S3 storage + AI workers', 'S3-Speicher + KI-Worker')],
    statusTitle: pair('My contribution and status', 'Mein Beitrag und aktueller Stand'),
    status: pair('Alur Sekolah is actively in development with the team. I lead product and design direction and build the full-stack web application alongside the shared backend, turning complex school workflows and AI drafting tools into a clear interface for teachers and families.', 'Alur Sekolah befindet sich im Team aktiv in der Entwicklung. Ich verantworte die Produkt- und Designrichtung und entwickle die Full-Stack-Web-App am gemeinsamen Backend mit. Mein Fokus liegt darauf, komplexe Schulabläufe und KI-Werkzeuge in eine klare Oberfläche für Lehrkräfte und Familien zu übersetzen.'),
  },
];

export const studyTranslations = {
  'study.read': pair('Explore the case study', 'Fallstudie entdecken'),
  'study.readOverview': pair('Explore the overview', 'Überblick ansehen'),
  'study.back': pair('← Back to projects', '← Zurück zu den Projekten'),
  'study.team': pair('Context', 'Kontext'),
  'study.next': pair('Next case study', 'Nächste Fallstudie'),
  'study.nextProject': pair('Next project', 'Nächstes Projekt'),
  'study.map': pair('Workflow illustration', 'Illustration des Ablaufs'),
  'study.case': pair('Case study ↗', 'Fallstudie ↗'),
  'study.overview': pair('Project overview ↗', 'Projektübersicht ↗'),
  'study.selected': pair('Selected case study', 'Ausgewählte Fallstudie'),
  'groups.team': pair('Team projects', 'Teamprojekte'),
  'groups.team.body': pair('Shared products. My role spans product decisions, design, and full-stack development.', 'Gemeinsame Produkte. Mein Beitrag umfasst Produktentscheidungen, Design und Full-Stack-Entwicklung.'),
  'groups.school': pair('University projects', 'Hochschulprojekte'),
  'groups.school.body': pair('Applied AI and engineering work at FH Aachen, with my contribution explained in depth.', 'Applied AI und Softwareentwicklung an der FH Aachen, mit ausführlichem Einblick in meinen Beitrag.'),
  'groups.solo': pair('Independent projects', 'Eigenständige Projekte'),
  'groups.solo.body': pair('Products and prototypes I build on my own, along with smaller collaborations.', 'Eigene Produkte und Prototypen sowie kleinere Gemeinschaftsprojekte.'),
  'groups.fun': pair('For fun', 'Zum Spaß'),
  'groups.fun.body': pair('Smaller experiments in interaction, visuals, and the browser.', 'Kleinere Experimente mit Interaktion, Gestaltung und dem Browser.'),
  'groups.all': pair('All projects', 'Alle Projekte'),
  'sort.label': pair('Sort by', 'Sortieren nach'),
  'sort.category': pair('Category', 'Kategorie'),
  'sort.date': pair('Latest first', 'Neueste zuerst'),
  'groups.intro': pair('Browse team projects, university work, independent projects, and experiments.', 'Entdecke Teamprojekte, Hochschularbeiten, eigenständige Projekte und Experimente.'),
  'work.alur.body': pair('A platform for teachers and families at Indonesian schools, currently in development.', 'Eine Plattform für Lehrkräfte und Familien an indonesischen Schulen, derzeit in Entwicklung.'),
  'work.grading.updated': pair('A solo-built grading workflow: isolated code tests, rubric-based AI assessment, and feedback for lecturers to review and approve.', 'Ein selbst entwickelter Bewertungsablauf: isolierte Codetests, KI-Bewertung nach Kriterien und Feedback zur Prüfung und Freigabe durch Lehrende.'),
  'work.chatbot.updated': pair('A course-grounded AI tutor. In the university team, I modularised the Vue frontend, integrated APIs, and improved streaming and chat states.', 'Ein KI-Tutor mit Kurskontext. Im Hochschulteam habe ich das Vue-Frontend modularisiert, APIs angebunden und Streaming sowie Chat-Zustände verbessert.'),
};

for (const study of studies) {
  for (const [key, value] of Object.entries(study)) {
    if (value?.en && value?.de) studyTranslations[`study.${study.id}.${key}`] = value;
  }
  for (const [index, step] of (study.steps ?? []).entries()) {
    for (const [key, value] of Object.entries(step)) studyTranslations[`study.${study.id}.step${index}.${key}`] = value;
  }
  for (const [index, contribution] of (study.contributions ?? []).entries()) {
    for (const [key, value] of Object.entries(contribution)) studyTranslations[`study.${study.id}.contribution${index}.${key}`] = value;
  }
  for (const [index, node] of (study.architecture ?? []).entries()) studyTranslations[`study.${study.id}.architecture${index}`] = node;
}
