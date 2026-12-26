const TEMPLATE_CATEGORIES = [
  "Academic",
  "Thesis & Dissertation",
  "CV & Resume",
  "Cover Letter",
  "Presentation",
  "Report",
  "Book",
  "Homework & Assignment",
  "Exam",
  "Poster",
  "Letter",
  "Newsletter",
  "Proposal",
  "Lab Report",
  "Cheat Sheet",
  "Miscellaneous"
];

const TEMPLATES = [
  // ===== ACADEMIC =====
  {
    id: "ieee-paper",
    name: "IEEE Conference Paper",
    category: "Academic",
    description: "Two-column IEEE conference paper format",
    content: `\\documentclass[conference]{IEEEtran}
\\usepackage{amsmath,amssymb,amsfonts}
\\usepackage{graphicx}
\\usepackage{textcomp}
\\usepackage{xcolor}
\\usepackage{cite}

\\begin{document}

\\title{Your Paper Title Here}

\\author{\\IEEEauthorblockN{First Author}
\\IEEEauthorblockA{Department of Computer Science\\\\
University Name\\\\
City, Country\\\\
email@university.edu}
\\and
\\IEEEauthorblockN{Second Author}
\\IEEEauthorblockA{Department of Engineering\\\\
University Name\\\\
City, Country\\\\
email2@university.edu}}

\\maketitle

\\begin{abstract}
This document provides a template for IEEE conference papers. Replace this text with your abstract of 150--250 words.
\\end{abstract}

\\begin{IEEEkeywords}
keyword1, keyword2, keyword3
\\end{IEEEkeywords}

\\section{Introduction}
Your introduction goes here. Provide context and motivation for your research.

\\section{Related Work}
Discuss relevant prior work in your field.

\\section{Methodology}
Describe your approach and methods.

\\section{Results}
Present your findings.

\\subsection{Quantitative Results}
Include tables and figures as needed.

\\section{Conclusion}
Summarize your contributions and suggest future work.

\\begin{thebibliography}{00}
\\bibitem{b1} Author, \`\`Title of paper,'' \\textit{Journal Name}, vol. 1, no. 1, pp. 1--10, 2024.
\\end{thebibliography}

\\end{document}`
  },
  {
    id: "acm-paper",
    name: "ACM Conference Paper",
    category: "Academic",
    description: "ACM SIGCONF proceedings format",
    content: `\\documentclass[sigconf]{acmart}

\\begin{document}

\\title{Your ACM Paper Title}

\\author{First Author}
\\email{first@university.edu}
\\affiliation{
  \\institution{University Name}
  \\city{City}
  \\country{Country}
}

\\author{Second Author}
\\email{second@university.edu}
\\affiliation{
  \\institution{University Name}
  \\city{City}
  \\country{Country}
}

\\begin{abstract}
Your abstract goes here. It should concisely describe the problem, your approach, and the key results.
\\end{abstract}

\\keywords{keyword1, keyword2, keyword3}

\\maketitle

\\section{Introduction}
Introduce the problem and your contributions.

\\section{Background}
Provide necessary background information.

\\section{Approach}
Describe your methodology.

\\section{Evaluation}
Present your experimental evaluation.

\\section{Related Work}
Discuss related work in the field.

\\section{Conclusion}
Summarize your findings and future work.

\\bibliographystyle{ACM-Reference-Format}
\\bibliography{references}

\\end{document}`
  },
  {
    id: "research-article",
    name: "Research Article",
    category: "Academic",
    description: "Standard research article with abstract and sections",
    content: `\\documentclass[12pt,a4paper]{article}
\\usepackage[utf8]{inputenc}
\\usepackage[T1]{fontenc}
\\usepackage{amsmath,amssymb}
\\usepackage{graphicx}
\\usepackage{booktabs}
\\usepackage{hyperref}
\\usepackage[margin=1in]{geometry}
\\usepackage{setspace}
\\doublespacing

\\title{Title of Your Research Article}
\\author{Author Name\\\\
\\small Department of Subject, University Name\\\\
\\small \\texttt{author@university.edu}}
\\date{\\today}

\\begin{document}

\\maketitle

\\begin{abstract}
Provide a concise summary of your research including the problem statement, methodology, key findings, and conclusions. Keep it between 150--300 words.
\\end{abstract}

\\textbf{Keywords:} keyword1, keyword2, keyword3

\\section{Introduction}
Introduce the research problem, its significance, and your objectives.

\\section{Literature Review}
Review relevant previous work and identify gaps.

\\section{Methodology}
\\subsection{Data Collection}
Describe your data sources and collection methods.

\\subsection{Analysis}
Explain your analytical approach.

\\section{Results}
Present your findings with appropriate tables and figures.

\\section{Discussion}
Interpret your results and discuss implications.

\\section{Conclusion}
Summarize key findings and suggest future directions.

\\section*{Acknowledgments}
Acknowledge funding sources and contributors.

\\bibliographystyle{plain}
\\bibliography{references}

\\end{document}`
  },
  {
    id: "journal-elsevier",
    name: "Elsevier Journal Article",
    category: "Academic",
    description: "Template for Elsevier journal submissions",
    content: `\\documentclass[preprint,12pt]{elsarticle}
\\usepackage{amsmath,amssymb}
\\usepackage{graphicx}
\\usepackage{hyperref}
\\usepackage{lineno}
\\modulolinenumbers[5]

\\journal{Journal Name}

\\begin{document}

\\begin{frontmatter}

\\title{Your Article Title for Elsevier Journal}

\\author[inst1]{First Author\\corref{cor1}}
\\ead{first@university.edu}
\\author[inst2]{Second Author}

\\cortext[cor1]{Corresponding author}

\\affiliation[inst1]{organization={Department, University},
  city={City},
  country={Country}}
\\affiliation[inst2]{organization={Department, University},
  city={City},
  country={Country}}

\\begin{abstract}
Your abstract text goes here. Provide a clear summary of the work.
\\end{abstract}

\\begin{keyword}
keyword1 \\sep keyword2 \\sep keyword3
\\end{keyword}

\\end{frontmatter}

\\linenumbers

\\section{Introduction}
Your introduction text.

\\section{Materials and Methods}
Describe your methods.

\\section{Results}
Present your results.

\\section{Discussion}
Discuss the implications.

\\section{Conclusion}
Summarize your contributions.

\\section*{References}
\\bibliographystyle{elsarticle-num}
\\bibliography{references}

\\end{document}`
  },
  {
    id: "springer-paper",
    name: "Springer LNCS Paper",
    category: "Academic",
    description: "Springer Lecture Notes in Computer Science format",
    content: `\\documentclass[runningheads]{llncs}
\\usepackage{graphicx}
\\usepackage{amsmath}
\\usepackage{hyperref}

\\begin{document}

\\title{Your Paper Title}

\\author{First Author\\inst{1} \\and Second Author\\inst{2}}
\\authorrunning{F. Author et al.}
\\institute{University One, City, Country\\\\
\\email{first@uni.edu}
\\and University Two, City, Country\\\\
\\email{second@uni.edu}}

\\maketitle

\\begin{abstract}
Your abstract should summarize the contents of the paper in 150--250 words.

\\keywords{keyword1 \\and keyword2 \\and keyword3}
\\end{abstract}

\\section{Introduction}
Introduce your topic and contributions.

\\section{Related Work}
Discuss relevant prior research.

\\section{Proposed Approach}
Describe your method in detail.

\\section{Experimental Evaluation}
Present experimental setup and results.

\\subsection{Setup}
Describe the experimental configuration.

\\subsection{Results}
Present and analyze results.

\\section{Conclusion}
Summarize findings and suggest future work.

\\bibliographystyle{splncs04}
\\bibliography{references}

\\end{document}`
  },
  {
    id: "arxiv-preprint",
    name: "arXiv Preprint",
    category: "Academic",
    description: "Clean preprint format for arXiv submissions",
    content: `\\documentclass[11pt,a4paper]{article}
\\usepackage[utf8]{inputenc}
\\usepackage[T1]{fontenc}
\\usepackage{amsmath,amssymb,amsthm}
\\usepackage{graphicx}
\\usepackage{hyperref}
\\usepackage[margin=1in]{geometry}
\\usepackage{microtype}
\\usepackage{booktabs}
\\usepackage{natbib}

\\newtheorem{theorem}{Theorem}
\\newtheorem{lemma}[theorem]{Lemma}
\\newtheorem{definition}{Definition}

\\title{Your Preprint Title}
\\author{
  Author One\\thanks{Equal contribution.} \\\\
  \\small Institution One \\\\
  \\small \\texttt{author1@email.com}
  \\and
  Author Two\\footnotemark[1] \\\\
  \\small Institution Two \\\\
  \\small \\texttt{author2@email.com}
}
\\date{\\today}

\\begin{document}

\\maketitle

\\begin{abstract}
Your abstract goes here. Keep it self-contained and informative.
\\end{abstract}

\\section{Introduction}
Motivation and contributions.

\\section{Preliminaries}
Background and notation.

\\section{Main Results}
Your main theoretical or empirical results.

\\section{Experiments}
Experimental validation.

\\section{Conclusion}
Summary and future directions.

\\bibliographystyle{plainnat}
\\bibliography{references}

\\appendix
\\section{Supplementary Material}
Additional proofs or results.

\\end{document}`
  },
  // ===== THESIS & DISSERTATION =====
  {
    id: "masters-thesis",
    name: "Master's Thesis",
    category: "Thesis & Dissertation",
    description: "Complete master's thesis template with chapters",
    content: `\\documentclass[12pt,a4paper,oneside]{book}
\\usepackage[utf8]{inputenc}
\\usepackage[T1]{fontenc}
\\usepackage{amsmath,amssymb}
\\usepackage{graphicx}
\\usepackage{hyperref}
\\usepackage[margin=1in]{geometry}
\\usepackage{setspace}
\\usepackage{fancyhdr}
\\usepackage{booktabs}

\\onehalfspacing
\\pagestyle{fancy}
\\fancyhf{}
\\fancyhead[R]{\\thepage}
\\fancyhead[L]{\\leftmark}

\\begin{document}

\\frontmatter

% Title Page
\\begin{titlepage}
\\centering
\\vspace*{2cm}
{\\Large University Name\\par}
\\vspace{1cm}
{\\large Department of Subject\\par}
\\vspace{2cm}
{\\Huge\\bfseries Title of Your Thesis\\par}
\\vspace{1.5cm}
{\\Large Master's Thesis\\par}
\\vspace{2cm}
{\\large Author Name\\par}
\\vspace{1cm}
{\\large Supervisor: Prof. Supervisor Name\\par}
\\vspace{2cm}
{\\large \\today\\par}
\\end{titlepage}

% Declaration
\\chapter*{Declaration}
I hereby declare that this thesis is my own original work.

\\vspace{2cm}
\\noindent Author Name \\hfill Date

% Abstract
\\chapter*{Abstract}
Provide a comprehensive summary of your thesis work.

% Acknowledgments
\\chapter*{Acknowledgments}
Thank those who helped you.

\\tableofcontents
\\listoffigures
\\listoftables

\\mainmatter

\\chapter{Introduction}
\\section{Background}
Provide context for your research.

\\section{Problem Statement}
Define the problem you are addressing.

\\section{Objectives}
List your research objectives.

\\section{Thesis Organization}
Outline the structure of the remaining chapters.

\\chapter{Literature Review}
\\section{Theoretical Framework}
Present relevant theories.

\\section{Previous Studies}
Review existing research.

\\chapter{Methodology}
\\section{Research Design}
Describe your approach.

\\section{Data Collection}
Explain data gathering methods.

\\section{Analysis Methods}
Detail analytical techniques.

\\chapter{Results}
\\section{Main Findings}
Present your results.

\\chapter{Discussion}
\\section{Interpretation}
Discuss the meaning of your results.

\\section{Limitations}
Acknowledge limitations.

\\chapter{Conclusion}
\\section{Summary}
Summarize contributions.

\\section{Future Work}
Suggest directions for future research.

\\backmatter
\\bibliographystyle{plain}
\\bibliography{references}

\\appendix
\\chapter{Additional Data}
Supplementary material.

\\end{document}`
  },
  {
    id: "phd-thesis",
    name: "PhD Dissertation",
    category: "Thesis & Dissertation",
    description: "Comprehensive PhD dissertation template",
    content: `\\documentclass[12pt,a4paper,twoside]{book}
\\usepackage[utf8]{inputenc}
\\usepackage[T1]{fontenc}
\\usepackage{amsmath,amssymb,amsthm}
\\usepackage{graphicx}
\\usepackage{hyperref}
\\usepackage[margin=1.25in]{geometry}
\\usepackage{setspace}
\\usepackage{fancyhdr}
\\usepackage{booktabs}
\\usepackage{algorithm}
\\usepackage{algpseudocode}

\\doublespacing

\\newtheorem{theorem}{Theorem}[chapter]
\\newtheorem{definition}{Definition}[chapter]

\\begin{document}

\\frontmatter
\\begin{titlepage}
\\centering
\\vspace*{1cm}
{\\Large\\scshape University Name\\par}
\\vspace{0.5cm}
{\\large Faculty of Science\\par}
\\vspace{3cm}
{\\Huge\\bfseries Dissertation Title:\\\\[0.3cm]
A Detailed Investigation\\par}
\\vspace{2cm}
{\\Large A dissertation submitted for the degree of\\\\
Doctor of Philosophy\\par}
\\vspace{2cm}
{\\Large\\itshape Author Name\\par}
\\vspace{1cm}
{\\large Supervised by\\\\Prof. Supervisor Name\\par}
\\vfill
{\\large \\today\\par}
\\end{titlepage}

\\chapter*{Abstract}
A comprehensive summary of the dissertation.

\\chapter*{Acknowledgments}
Your acknowledgments.

\\chapter*{Publications}
List publications arising from this work.

\\tableofcontents

\\mainmatter

\\part{Background and Motivation}

\\chapter{Introduction}
\\section{Motivation}
\\section{Research Questions}
\\section{Contributions}
\\section{Outline}

\\chapter{Literature Review}

\\chapter{Theoretical Foundations}

\\part{Methodology and Results}

\\chapter{Methodology}

\\chapter{Experimental Setup}

\\chapter{Results and Analysis}

\\part{Discussion and Conclusions}

\\chapter{Discussion}

\\chapter{Conclusion and Future Work}

\\backmatter
\\bibliographystyle{plain}
\\bibliography{references}

\\end{document}`
  },
  {
    id: "bachelor-thesis",
    name: "Bachelor's Thesis",
    category: "Thesis & Dissertation",
    description: "Simple bachelor's thesis template",
    content: `\\documentclass[12pt,a4paper]{report}
\\usepackage[utf8]{inputenc}
\\usepackage{amsmath}
\\usepackage{graphicx}
\\usepackage{hyperref}
\\usepackage[margin=1in]{geometry}
\\usepackage{setspace}
\\onehalfspacing

\\begin{document}

\\begin{titlepage}
\\centering
\\vspace*{2cm}
{\\Large University Name\\par}
\\vspace{1cm}
{\\large Department\\par}
\\vspace{3cm}
{\\LARGE\\bfseries Your Bachelor's Thesis Title\\par}
\\vspace{2cm}
{\\large Author: Your Name\\par}
{\\large Student ID: 123456\\par}
\\vspace{1cm}
{\\large Supervisor: Prof. Name\\par}
\\vfill
{\\large \\today\\par}
\\end{titlepage}

\\begin{abstract}
Summarize your thesis in 200--300 words.
\\end{abstract}

\\tableofcontents

\\chapter{Introduction}
Background and objectives of your thesis.

\\chapter{Literature Review}
Review of relevant work.

\\chapter{Methodology}
Your research approach.

\\chapter{Results}
Present your findings.

\\chapter{Conclusion}
Summary and future work.

\\bibliographystyle{plain}
\\bibliography{references}

\\end{document}`
  },
  // ===== CV & RESUME =====
  {
    id: "modern-cv",
    name: "Modern CV",
    category: "CV & Resume",
    description: "Clean modern curriculum vitae",
    content: `\\documentclass[11pt,a4paper]{article}
\\usepackage[utf8]{inputenc}
\\usepackage[margin=0.75in]{geometry}
\\usepackage{titlesec}
\\usepackage{enumitem}
\\usepackage{hyperref}
\\usepackage{xcolor}
\\usepackage{fontawesome5}

\\definecolor{primary}{HTML}{2563EB}
\\definecolor{darktext}{HTML}{1a1a1a}
\\definecolor{graytext}{HTML}{666666}

\\titleformat{\\section}{\\Large\\bfseries\\color{primary}}{}{0em}{}[\\titlerule]
\\titlespacing*{\\section}{0pt}{12pt}{6pt}

\\pagestyle{empty}
\\setlist[itemize]{leftmargin=*, nosep, label={\\textcolor{primary}{\\textbullet}}}

\\begin{document}

\\begin{center}
{\\Huge\\bfseries\\color{darktext} Your Name}\\\\[6pt]
{\\color{graytext}
\\faIcon{map-marker-alt} City, Country \\quad
\\faIcon{phone} +1 234 567 890 \\quad
\\faIcon{envelope} \\href{mailto:email@example.com}{email@example.com}\\\\[2pt]
\\faIcon{linkedin} \\href{https://linkedin.com/in/yourname}{linkedin.com/in/yourname} \\quad
\\faIcon{github} \\href{https://github.com/yourname}{github.com/yourname}
}
\\end{center}

\\section{Education}
\\textbf{Master of Science in Computer Science} \\hfill 2022 -- 2024\\\\
University Name, City, Country \\hfill GPA: 3.9/4.0\\\\[4pt]
\\textbf{Bachelor of Science in Computer Science} \\hfill 2018 -- 2022\\\\
University Name, City, Country \\hfill GPA: 3.8/4.0

\\section{Experience}
\\textbf{Software Engineer} \\hfill Jan 2024 -- Present\\\\
\\textit{Company Name, City} \\\\[2pt]
\\begin{itemize}
  \\item Developed and maintained microservices handling 10M+ daily requests
  \\item Implemented CI/CD pipelines reducing deployment time by 60\\%
  \\item Led migration from monolithic to microservices architecture
\\end{itemize}

\\vspace{6pt}
\\textbf{Software Engineering Intern} \\hfill Jun 2023 -- Dec 2023\\\\
\\textit{Company Name, City} \\\\[2pt]
\\begin{itemize}
  \\item Built RESTful APIs serving 5 internal teams
  \\item Wrote comprehensive test suites achieving 95\\% code coverage
\\end{itemize}

\\section{Skills}
\\textbf{Languages:} Python, Java, JavaScript, C++, SQL\\\\
\\textbf{Technologies:} React, Node.js, Docker, Kubernetes, AWS\\\\
\\textbf{Tools:} Git, Jenkins, Terraform, PostgreSQL, MongoDB

\\section{Projects}
\\textbf{Project Name} -- \\textit{Brief description}\\\\
\\begin{itemize}
  \\item Built a full-stack web application with 1000+ active users
  \\item Tech stack: React, Node.js, PostgreSQL, Docker
\\end{itemize}

\\section{Publications}
Author, A., \\& Author, B. (2024). \`\`Paper Title.'' \\textit{Conference Name}.

\\end{document}`
  },
  {
    id: "academic-cv",
    name: "Academic CV",
    category: "CV & Resume",
    description: "Detailed CV for academic positions",
    content: `\\documentclass[11pt,a4paper]{article}
\\usepackage[utf8]{inputenc}
\\usepackage[margin=1in]{geometry}
\\usepackage{titlesec}
\\usepackage{enumitem}
\\usepackage{hyperref}

\\titleformat{\\section}{\\large\\bfseries\\scshape}{}{0em}{}[\\vspace{-4pt}\\rule{\\textwidth}{0.5pt}]
\\pagestyle{empty}

\\begin{document}

\\begin{center}
{\\LARGE\\bfseries Your Full Name}\\\\[4pt]
Department of Subject $\\cdot$ University Name\\\\
Address Line $\\cdot$ City, Country\\\\
Email: \\href{mailto:you@uni.edu}{you@uni.edu} $\\cdot$ Web: \\href{https://yoursite.com}{yoursite.com}
\\end{center}

\\section{Education}
\\textbf{Ph.D. in Subject} \\hfill 2020 -- 2024\\\\
University Name\\\\
Dissertation: \\textit{\`\`Your Dissertation Title''}\\\\
Advisor: Prof. Name\\\\[6pt]
\\textbf{M.Sc. in Subject} \\hfill 2018 -- 2020\\\\
University Name\\\\[6pt]
\\textbf{B.Sc. in Subject} \\hfill 2014 -- 2018\\\\
University Name

\\section{Research Interests}
Topic 1, Topic 2, Topic 3, Topic 4

\\section{Publications}
\\subsection*{Journal Articles}
\\begin{enumerate}
  \\item Author, A., \\textbf{Your Name}, \\& Author, C. (2024). \`\`Title.'' \\textit{Journal}, 10(2), 100--115.
  \\item \\textbf{Your Name} \\& Author, B. (2023). \`\`Title.'' \\textit{Journal}, 8(1), 50--65.
\\end{enumerate}

\\subsection*{Conference Papers}
\\begin{enumerate}
  \\item \\textbf{Your Name} et al. (2024). \`\`Title.'' In \\textit{Proceedings of Conference}.
\\end{enumerate}

\\section{Teaching Experience}
\\textbf{Instructor} -- Course Name \\hfill Spring 2024\\\\
University Name\\\\[6pt]
\\textbf{Teaching Assistant} -- Course Name \\hfill Fall 2022, Spring 2023\\\\
University Name

\\section{Awards and Honors}
\\begin{itemize}[leftmargin=*]
  \\item Best Paper Award, Conference Name, 2024
  \\item Graduate Fellowship, University Name, 2020--2024
\\end{itemize}

\\section{Service}
Reviewer: Journal 1, Conference 1\\\\
Committee Member: Department Graduate Committee, 2023--2024

\\section{References}
Available upon request.

\\end{document}`
  },
  {
    id: "minimal-resume",
    name: "Minimal One-Page Resume",
    category: "CV & Resume",
    description: "Compact single-page resume",
    content: `\\documentclass[11pt,a4paper]{article}
\\usepackage[utf8]{inputenc}
\\usepackage[margin=0.6in]{geometry}
\\usepackage{titlesec}
\\usepackage{enumitem}
\\usepackage{hyperref}

\\titleformat{\\section}{\\large\\bfseries}{}{0em}{}[\\titlerule]
\\titlespacing*{\\section}{0pt}{8pt}{4pt}
\\pagestyle{empty}
\\setlist[itemize]{nosep,leftmargin=*}

\\begin{document}

\\begin{center}
{\\LARGE\\bfseries Your Name}\\\\[4pt]
City, Country $\\mid$ +1-234-567-890 $\\mid$ email@example.com $\\mid$ linkedin.com/in/you
\\end{center}

\\section{Experience}
\\textbf{Job Title} $\\mid$ Company Name \\hfill Start -- End
\\begin{itemize}
  \\item Achievement or responsibility with quantifiable impact
  \\item Another key accomplishment
\\end{itemize}

\\textbf{Job Title} $\\mid$ Company Name \\hfill Start -- End
\\begin{itemize}
  \\item Achievement or responsibility
  \\item Another accomplishment
\\end{itemize}

\\section{Education}
\\textbf{Degree Name} $\\mid$ University Name \\hfill Year

\\section{Skills}
\\textbf{Technical:} Skill 1, Skill 2, Skill 3, Skill 4\\\\
\\textbf{Languages:} English (native), German (B2)

\\end{document}`
  },
  {
    id: "europass-cv",
    name: "Europass CV",
    category: "CV & Resume",
    description: "European standard CV format",
    content: `\\documentclass[11pt,a4paper]{article}
\\usepackage[utf8]{inputenc}
\\usepackage[margin=1in]{geometry}
\\usepackage{array}
\\usepackage{hyperref}
\\usepackage{xcolor}

\\definecolor{euBlue}{HTML}{003399}
\\pagestyle{empty}

\\newcommand{\\cventry}[2]{\\textbf{#1} & #2 \\\\[4pt]}

\\begin{document}

{\\color{euBlue}\\Large\\bfseries CURRICULUM VITAE}
\\vspace{12pt}

\\begin{tabular}{@{}>{{\\bfseries\\color{euBlue}}}p{4cm}p{10cm}@{}}
\\hline\\\\[-6pt]
PERSONAL INFORMATION & \\\\[4pt]
Name & Your Full Name \\\\
Address & Street, City, Postcode, Country \\\\
Telephone & +00 123 456 789 \\\\
Email & \\href{mailto:you@email.com}{you@email.com} \\\\
Nationality & Your Nationality \\\\
Date of birth & DD/MM/YYYY \\\\[8pt]
\\hline\\\\[-6pt]
WORK EXPERIENCE & \\\\[4pt]
Dates & January 2023 -- Present \\\\
Occupation & Job Title \\\\
Employer & Company Name, City, Country \\\\
Activities & Main activities and responsibilities \\\\[8pt]
\\hline\\\\[-6pt]
EDUCATION & \\\\[4pt]
Dates & 2019 -- 2023 \\\\
Title & Master of Science \\\\
Institution & University Name \\\\[8pt]
\\hline\\\\[-6pt]
LANGUAGES & \\\\[4pt]
Mother tongue & Language \\\\
Other languages & English (C1), German (B2) \\\\[8pt]
\\hline\\\\[-6pt]
DIGITAL SKILLS & \\\\[4pt]
& Python, Java, LaTeX, Microsoft Office \\\\[8pt]
\\hline
\\end{tabular}

\\end{document}`
  },
  // ===== COVER LETTER =====
  {
    id: "professional-cover",
    name: "Professional Cover Letter",
    category: "Cover Letter",
    description: "Formal job application cover letter",
    content: `\\documentclass[11pt,a4paper]{letter}
\\usepackage[utf8]{inputenc}
\\usepackage[margin=1in]{geometry}
\\usepackage{hyperref}

\\signature{Your Name}
\\address{Your Address\\\\City, Country\\\\Phone: +1 234 567 890\\\\Email: you@email.com}

\\begin{document}

\\begin{letter}{Hiring Manager\\\\Company Name\\\\Company Address\\\\City, Country}

\\opening{Dear Hiring Manager,}

I am writing to express my interest in the [Position Title] role at [Company Name], as advertised on [where you found the job]. With my background in [relevant field] and [X years] of experience in [relevant skill], I am confident I would be a strong addition to your team.

In my current role at [Current Company], I have [key achievement 1]. Additionally, I [key achievement 2], which resulted in [quantifiable outcome]. These experiences have equipped me with strong skills in [relevant skills].

I am particularly drawn to [Company Name] because of [specific reason -- company mission, project, technology]. I believe my experience in [relevant area] aligns well with your team's goals.

I would welcome the opportunity to discuss how my skills and experience can contribute to [Company Name]'s continued success. Thank you for considering my application.

\\closing{Sincerely,}

\\end{letter}
\\end{document}`
  },
  {
    id: "academic-cover",
    name: "Academic Cover Letter",
    category: "Cover Letter",
    description: "Cover letter for academic positions",
    content: `\\documentclass[11pt,a4paper]{article}
\\usepackage[utf8]{inputenc}
\\usepackage[margin=1in]{geometry}
\\usepackage{hyperref}

\\pagestyle{empty}

\\begin{document}

\\noindent Your Name\\\\
Department of Subject\\\\
University Name\\\\
Email: \\href{mailto:you@uni.edu}{you@uni.edu}\\\\
\\today

\\vspace{18pt}

\\noindent Search Committee Chair\\\\
Department of Subject\\\\
University Name\\\\
City, Country

\\vspace{14pt}

\\noindent Dear Members of the Search Committee,

\\vspace{8pt}

I am writing to apply for the position of [Assistant Professor / Postdoctoral Researcher] in [Department] at [University], as advertised on [source]. I am currently [your current position] at [your institution], where I work on [research area].

My research focuses on [brief description of research]. During my doctoral work, I [key research achievement]. This work resulted in [number] publications in top venues including [journal/conference names].

My teaching experience includes [courses taught]. I am prepared to teach courses in [relevant subjects] and develop new courses in [areas].

I am excited about the opportunity to join [University] because [specific reason]. I believe my research program in [area] would complement the department's existing strengths in [related areas].

My application materials include my CV, research statement, teaching statement, and [number] letters of recommendation. I look forward to the opportunity to discuss my qualifications further.

\\vspace{8pt}
\\noindent Sincerely,\\\\[18pt]
Your Name

\\end{document}`
  },
  {
    id: "internship-cover",
    name: "Internship Cover Letter",
    category: "Cover Letter",
    description: "Cover letter for student internship applications",
    content: `\\documentclass[11pt,a4paper]{article}
\\usepackage[utf8]{inputenc}
\\usepackage[margin=1in]{geometry}
\\pagestyle{empty}

\\begin{document}

\\noindent Your Name\\\\
University Name\\\\
Email: student@uni.edu\\\\
\\today

\\vspace{16pt}

\\noindent Dear Hiring Team,

\\vspace{8pt}

I am a [year] student at [University], majoring in [subject], and I am writing to apply for the [internship position] at [Company Name].

Through my coursework in [relevant courses], I have developed a strong foundation in [skills]. In a recent project, I [brief project description and outcome].

I am eager to apply these skills in a professional setting and learn from your team. I am available from [dates] and can commit [full/part]-time.

Thank you for considering my application. I look forward to hearing from you.

\\vspace{8pt}
\\noindent Best regards,\\\\[16pt]
Your Name

\\end{document}`
  },
  // ===== PRESENTATION =====
  {
    id: "beamer-modern",
    name: "Modern Beamer Presentation",
    category: "Presentation",
    description: "Clean beamer slides with metropolis theme",
    content: `\\documentclass[aspectratio=169]{beamer}
\\usetheme{metropolis}
\\usepackage{amsmath}
\\usepackage{graphicx}
\\usepackage{booktabs}

\\title{Your Presentation Title}
\\subtitle{A Subtitle if Needed}
\\author{Your Name}
\\institute{University / Organization}
\\date{\\today}

\\begin{document}

\\maketitle

\\begin{frame}{Outline}
  \\tableofcontents
\\end{frame}

\\section{Introduction}

\\begin{frame}{Motivation}
  \\begin{itemize}
    \\item First key point
    \\item Second key point
    \\item Third key point
  \\end{itemize}
\\end{frame}

\\begin{frame}{Problem Statement}
  Clearly define the problem you are addressing.

  \\begin{alertblock}{Research Question}
    What is the main question your work answers?
  \\end{alertblock}
\\end{frame}

\\section{Methodology}

\\begin{frame}{Approach}
  \\begin{enumerate}
    \\item Step one of your approach
    \\item Step two
    \\item Step three
  \\end{enumerate}
\\end{frame}

\\begin{frame}{Key Equation}
  The fundamental relationship:
  \\begin{equation}
    E = mc^2
  \\end{equation}
\\end{frame}

\\section{Results}

\\begin{frame}{Results Overview}
  \\begin{table}
    \\centering
    \\begin{tabular}{lcc}
      \\toprule
      Method & Accuracy & Speed \\\\
      \\midrule
      Baseline & 85\\% & 1.0x \\\\
      Ours & \\textbf{92\\%} & \\textbf{2.3x} \\\\
      \\bottomrule
    \\end{tabular}
    \\caption{Comparison of methods}
  \\end{table}
\\end{frame}

\\section{Conclusion}

\\begin{frame}{Summary}
  \\begin{itemize}
    \\item Key contribution 1
    \\item Key contribution 2
    \\item Future work directions
  \\end{itemize}
\\end{frame}

\\begin{frame}[standout]
  Thank you! Questions?
\\end{frame}

\\end{document}`
  },
  {
    id: "beamer-classic",
    name: "Classic Beamer Presentation",
    category: "Presentation",
    description: "Traditional beamer slides with Madrid theme",
    content: `\\documentclass{beamer}
\\usetheme{Madrid}
\\usecolortheme{default}
\\usepackage{amsmath}
\\usepackage{graphicx}

\\title[Short Title]{Full Presentation Title}
\\author{Author Name}
\\institute[Inst.]{Institution Name}
\\date{\\today}

\\begin{document}

\\begin{frame}
  \\titlepage
\\end{frame}

\\begin{frame}{Outline}
  \\tableofcontents
\\end{frame}

\\section{Introduction}

\\begin{frame}{Introduction}
  \\begin{itemize}
    \\item Background information
    \\item Motivation for this work
    \\item Overview of contributions
  \\end{itemize}
\\end{frame}

\\section{Main Content}

\\begin{frame}{Key Concepts}
  \\begin{block}{Definition}
    A clear definition of a key concept.
  \\end{block}

  \\begin{exampleblock}{Example}
    An illustrative example.
  \\end{exampleblock}
\\end{frame}

\\begin{frame}{Results}
  \\begin{itemize}
    \\item Finding 1
    \\item Finding 2
    \\item Finding 3
  \\end{itemize}
\\end{frame}

\\section{Conclusion}

\\begin{frame}{Conclusion}
  \\begin{itemize}
    \\item Summary of main points
    \\item Future work
  \\end{itemize}

  \\vspace{12pt}
  \\centering
  \\Large Thank you!
\\end{frame}

\\end{document}`
  },
  {
    id: "beamer-minimal",
    name: "Minimal Beamer Slides",
    category: "Presentation",
    description: "Minimalist presentation with no theme",
    content: `\\documentclass[aspectratio=169]{beamer}
\\setbeamertemplate{navigation symbols}{}
\\setbeamertemplate{footline}[frame number]
\\setbeamerfont{frametitle}{size=\\Large,series=\\bfseries}
\\usepackage{amsmath}

\\title{\\textbf{Minimal Presentation}}
\\author{Your Name}
\\date{\\today}

\\begin{document}

\\begin{frame}
  \\maketitle
\\end{frame}

\\begin{frame}{First Slide}
  Content goes here.
  \\begin{itemize}
    \\item Point one
    \\item Point two
  \\end{itemize}
\\end{frame}

\\begin{frame}{Equation}
  \\[
    \\int_0^\\infty e^{-x^2}\\,dx = \\frac{\\sqrt{\\pi}}{2}
  \\]
\\end{frame}

\\begin{frame}{}
  \\centering
  \\Huge Questions?
\\end{frame}

\\end{document}`
  },
  // ===== REPORT =====
  {
    id: "technical-report",
    name: "Technical Report",
    category: "Report",
    description: "Formal technical report with sections",
    content: `\\documentclass[11pt,a4paper]{article}
\\usepackage[utf8]{inputenc}
\\usepackage{amsmath}
\\usepackage{graphicx}
\\usepackage{booktabs}
\\usepackage{hyperref}
\\usepackage[margin=1in]{geometry}
\\usepackage{fancyhdr}
\\usepackage{listings}
\\usepackage{xcolor}

\\pagestyle{fancy}
\\fancyhf{}
\\rhead{Technical Report}
\\lhead{Project Name}
\\cfoot{\\thepage}

\\lstset{
  basicstyle=\\ttfamily\\small,
  frame=single,
  breaklines=true,
  backgroundcolor=\\color{gray!10}
}

\\title{Technical Report:\\\\Project Title}
\\author{Author Name\\\\Organization}
\\date{\\today}

\\begin{document}

\\maketitle
\\tableofcontents
\\newpage

\\section{Executive Summary}
Brief overview of the report's purpose and key findings.

\\section{Introduction}
\\subsection{Background}
Context for the technical work.

\\subsection{Objectives}
What this report aims to accomplish.

\\section{Technical Approach}
\\subsection{Architecture}
Describe the system architecture or methodology.

\\subsection{Implementation Details}
Key implementation decisions and their rationale.

\\section{Results}
\\subsection{Performance Metrics}
\\begin{table}[h]
\\centering
\\begin{tabular}{lcc}
\\toprule
Metric & Before & After \\\\
\\midrule
Latency (ms) & 250 & 45 \\\\
Throughput (req/s) & 100 & 850 \\\\
Error Rate & 2.1\\% & 0.3\\% \\\\
\\bottomrule
\\end{tabular}
\\caption{Performance comparison}
\\end{table}

\\section{Conclusion}
Summary and recommendations.

\\section{Appendix}
Additional data, code snippets, or configurations.

\\end{document}`
  },
  {
    id: "project-report",
    name: "Project Report",
    category: "Report",
    description: "University project report template",
    content: `\\documentclass[12pt,a4paper]{article}
\\usepackage[utf8]{inputenc}
\\usepackage{graphicx}
\\usepackage{hyperref}
\\usepackage[margin=1in]{geometry}
\\usepackage{setspace}
\\onehalfspacing

\\title{Project Report:\\\\Title of Your Project}
\\author{Student Name (ID: 123456)\\\\Course: Course Name\\\\Instructor: Prof. Name}
\\date{\\today}

\\begin{document}
\\maketitle
\\tableofcontents
\\newpage

\\section{Introduction}
Describe the project context and objectives.

\\section{Requirements}
\\subsection{Functional Requirements}
List functional requirements.

\\subsection{Non-Functional Requirements}
Performance, usability, etc.

\\section{Design}
System design and architecture decisions.

\\section{Implementation}
Key implementation details.

\\section{Testing}
Testing approach and results.

\\section{Conclusion}
What was achieved and lessons learned.

\\end{document}`
  },
  {
    id: "annual-report",
    name: "Annual Report",
    category: "Report",
    description: "Organization annual report template",
    content: `\\documentclass[11pt,a4paper]{article}
\\usepackage[utf8]{inputenc}
\\usepackage{graphicx}
\\usepackage{xcolor}
\\usepackage{booktabs}
\\usepackage[margin=1in]{geometry}
\\usepackage{hyperref}
\\usepackage{titlesec}

\\definecolor{accent}{HTML}{1a56db}
\\titleformat{\\section}{\\Large\\bfseries\\color{accent}}{}{0em}{}
\\titleformat{\\subsection}{\\large\\bfseries}{}{0em}{}

\\title{{\\color{accent}\\Huge Annual Report 2024}\\\\[8pt]Organization Name}
\\author{}
\\date{}

\\begin{document}
\\maketitle
\\tableofcontents
\\newpage

\\section{Message from the Director}
Introductory message summarizing the year's highlights.

\\section{Year in Review}
\\subsection{Key Achievements}
Major milestones reached during the year.

\\subsection{Financial Overview}
\\begin{table}[h]
\\centering
\\begin{tabular}{lrr}
\\toprule
Category & 2023 & 2024 \\\\
\\midrule
Revenue & \\$1.2M & \\$1.8M \\\\
Expenses & \\$900K & \\$1.1M \\\\
Net & \\$300K & \\$700K \\\\
\\bottomrule
\\end{tabular}
\\end{table}

\\section{Team}
Highlight team growth and key hires.

\\section{Looking Ahead}
Goals and plans for the coming year.

\\end{document}`
  },
  // ===== BOOK =====
  {
    id: "textbook",
    name: "Textbook",
    category: "Book",
    description: "Textbook with chapters, exercises, and figures",
    content: `\\documentclass[11pt,a4paper]{book}
\\usepackage[utf8]{inputenc}
\\usepackage{amsmath,amssymb,amsthm}
\\usepackage{graphicx}
\\usepackage{hyperref}
\\usepackage[margin=1in]{geometry}
\\usepackage{fancyhdr}

\\newtheorem{theorem}{Theorem}[chapter]
\\newtheorem{example}{Example}[chapter]
\\newenvironment{exercise}{\\paragraph{Exercise:}}{\\hfill$\\square$}

\\pagestyle{fancy}
\\fancyhf{}
\\fancyhead[LE,RO]{\\thepage}
\\fancyhead[RE]{\\textit{\\leftmark}}
\\fancyhead[LO]{\\textit{\\rightmark}}

\\title{Textbook Title}
\\author{Author Name}
\\date{First Edition -- \\today}

\\begin{document}
\\frontmatter
\\maketitle
\\tableofcontents

\\chapter*{Preface}
This textbook introduces the reader to...

\\mainmatter

\\chapter{Fundamentals}
\\section{Basic Concepts}
Introduce foundational ideas.

\\begin{theorem}
Statement of a fundamental theorem.
\\end{theorem}

\\begin{example}
A worked example illustrating the concept.
\\end{example}

\\begin{exercise}
Solve the following problem...
\\end{exercise}

\\chapter{Advanced Topics}
\\section{Theory}
Deeper exploration of the subject.

\\backmatter
\\chapter*{Solutions to Exercises}
Solutions here.

\\bibliographystyle{plain}
\\bibliography{references}

\\end{document}`
  },
  {
    id: "novel",
    name: "Novel / Fiction Book",
    category: "Book",
    description: "Template for fiction writing with chapters",
    content: `\\documentclass[12pt,a5paper]{book}
\\usepackage[utf8]{inputenc}
\\usepackage[margin=0.8in]{geometry}
\\usepackage{setspace}
\\usepackage{titlesec}
\\onehalfspacing

\\titleformat{\\chapter}[display]
  {\\normalfont\\huge\\bfseries\\centering}{\\chaptertitlename\\ \\thechapter}{20pt}{\\Huge}

\\title{\\vspace{3cm}{\\Huge\\bfseries Book Title}\\\\[1cm]
{\\Large A Novel}\\\\[2cm]
{\\large by Author Name}}
\\author{}
\\date{}

\\begin{document}
\\frontmatter
\\maketitle

\\chapter*{Dedication}
\\begin{center}
\\textit{For those who dream.}
\\end{center}

\\tableofcontents

\\mainmatter

\\chapter{The Beginning}
The story starts here. Write your first chapter with vivid prose and engaging characters.

\\chapter{The Journey}
Continue your narrative with rising action and plot development.

\\chapter{The Climax}
The turning point of your story.

\\chapter{The Resolution}
Wrap up your story threads and provide closure.

\\backmatter
\\chapter*{About the Author}
Brief biography of the author.

\\end{document}`
  },
  // ===== HOMEWORK & ASSIGNMENT =====
  {
    id: "homework",
    name: "Homework Assignment",
    category: "Homework & Assignment",
    description: "Clean homework submission template",
    content: `\\documentclass[11pt,a4paper]{article}
\\usepackage[utf8]{inputenc}
\\usepackage{amsmath,amssymb}
\\usepackage{enumitem}
\\usepackage[margin=1in]{geometry}
\\usepackage{fancyhdr}

\\pagestyle{fancy}
\\fancyhf{}
\\lhead{Course Name -- Homework \\#1}
\\rhead{Your Name}
\\cfoot{\\thepage}

\\title{Homework \\#1}
\\author{Your Name\\\\Student ID: 123456\\\\Course: MATH 301}
\\date{Due: January 15, 2025}

\\begin{document}
\\maketitle

\\section*{Problem 1}
\\textbf{Statement:} Prove that $\\sqrt{2}$ is irrational.

\\textbf{Solution:}
Assume for contradiction that $\\sqrt{2} = \\frac{p}{q}$ where $p, q$ are coprime integers...

\\section*{Problem 2}
\\textbf{Statement:} Evaluate $\\displaystyle\\int_0^1 x^2 e^x \\, dx$.

\\textbf{Solution:}
Using integration by parts twice:
\\begin{align}
\\int_0^1 x^2 e^x \\, dx &= \\left[x^2 e^x\\right]_0^1 - 2\\int_0^1 x e^x \\, dx \\\\
&= e - 2\\left(\\left[x e^x\\right]_0^1 - \\int_0^1 e^x \\, dx\\right) \\\\
&= e - 2(e - (e-1)) = e - 2
\\end{align}

\\section*{Problem 3}
\\textbf{Statement:} Your problem here.

\\textbf{Solution:}
Your solution here.

\\end{document}`
  },
  {
    id: "problem-set",
    name: "Problem Set",
    category: "Homework & Assignment",
    description: "Numbered problem set with solutions",
    content: `\\documentclass[11pt]{article}
\\usepackage[utf8]{inputenc}
\\usepackage{amsmath,amssymb}
\\usepackage[margin=1in]{geometry}
\\usepackage{enumitem}

\\newcounter{problem}
\\newenvironment{problem}{\\stepcounter{problem}\\noindent\\textbf{Problem \\theproblem.}\\quad}{\\vspace{12pt}}
\\newenvironment{solution}{\\noindent\\textit{Solution.}\\quad}{\\hfill$\\blacksquare$\\vspace{12pt}}

\\title{Problem Set \\#3}
\\author{Your Name}
\\date{\\today}

\\begin{document}
\\maketitle

\\begin{problem}
Find all solutions to $x^2 \\equiv 1 \\pmod{8}$.
\\end{problem}

\\begin{solution}
We check each residue class modulo 8:
$1^2 = 1$, $3^2 = 9 \\equiv 1$, $5^2 = 25 \\equiv 1$, $7^2 = 49 \\equiv 1$.
So $x \\in \\{1, 3, 5, 7\\} \\pmod{8}$.
\\end{solution}

\\begin{problem}
Prove that every finite group of even order contains an element of order 2.
\\end{problem}

\\begin{solution}
Your proof here.
\\end{solution}

\\begin{problem}
Your problem statement here.
\\end{problem}

\\begin{solution}
Your solution here.
\\end{solution}

\\end{document}`
  },
  {
    id: "lab-assignment",
    name: "Programming Assignment",
    category: "Homework & Assignment",
    description: "CS assignment with code listings",
    content: `\\documentclass[11pt,a4paper]{article}
\\usepackage[utf8]{inputenc}
\\usepackage[margin=1in]{geometry}
\\usepackage{listings}
\\usepackage{xcolor}
\\usepackage{hyperref}
\\usepackage{fancyhdr}

\\pagestyle{fancy}
\\fancyhf{}
\\lhead{CS 201 -- Assignment 2}
\\rhead{Your Name}
\\cfoot{\\thepage}

\\lstset{
  language=Python,
  basicstyle=\\ttfamily\\small,
  keywordstyle=\\color{blue}\\bfseries,
  stringstyle=\\color{red!70!black},
  commentstyle=\\color{green!50!black}\\itshape,
  numbers=left,
  numberstyle=\\tiny\\color{gray},
  frame=single,
  breaklines=true,
  backgroundcolor=\\color{gray!5}
}

\\title{Assignment 2: Data Structures}
\\author{Your Name\\\\Student ID: 123456}
\\date{\\today}

\\begin{document}
\\maketitle

\\section{Task 1: Binary Search Tree}

\\subsection{Implementation}
\\begin{lstlisting}
class TreeNode:
    def __init__(self, val):
        self.val = val
        self.left = None
        self.right = None

def insert(root, val):
    if root is None:
        return TreeNode(val)
    if val < root.val:
        root.left = insert(root.left, val)
    else:
        root.right = insert(root.right, val)
    return root
\\end{lstlisting}

\\subsection{Analysis}
Time complexity: $O(h)$ where $h$ is the height of the tree.

\\section{Task 2: Hash Table}
Your implementation and analysis here.

\\end{document}`
  },
  // ===== EXAM =====
  {
    id: "exam-paper",
    name: "Exam Paper",
    category: "Exam",
    description: "Formatted exam with questions and point values",
    content: `\\documentclass[11pt,a4paper]{article}
\\usepackage[utf8]{inputenc}
\\usepackage{amsmath}
\\usepackage[margin=1in]{geometry}
\\usepackage{enumitem}
\\usepackage{fancyhdr}

\\pagestyle{fancy}
\\fancyhf{}
\\lhead{Course: MATH 201}
\\rhead{Final Exam}
\\cfoot{Page \\thepage}

\\begin{document}

\\begin{center}
{\\Large\\bfseries MATH 201 -- Final Examination}\\\\[8pt]
{\\large Fall Semester 2024}\\\\[4pt]
Duration: 3 hours \\quad Total: 100 points
\\end{center}

\\vspace{8pt}
\\noindent\\textbf{Name:} \\hrulefill\\quad\\textbf{Student ID:} \\hrulefill

\\vspace{4pt}
\\noindent\\textbf{Instructions:}
\\begin{itemize}[nosep]
  \\item Answer all questions.
  \\item Show all work for full credit.
  \\item No calculators or notes allowed.
\\end{itemize}

\\vspace{12pt}
\\hrule
\\vspace{12pt}

\\noindent\\textbf{Question 1} (20 points)\\\\
Evaluate the following integral:
\\[ \\int_0^{\\pi} \\sin^2(x) \\, dx \\]

\\vspace{5cm}

\\noindent\\textbf{Question 2} (20 points)\\\\
Determine whether the series $\\displaystyle\\sum_{n=1}^{\\infty} \\frac{n}{2^n}$ converges or diverges.

\\vspace{5cm}

\\noindent\\textbf{Question 3} (25 points)\\\\
Find the eigenvalues and eigenvectors of:
\\[ A = \\begin{pmatrix} 3 & 1 \\\\ 1 & 3 \\end{pmatrix} \\]

\\vspace{5cm}

\\noindent\\textbf{Question 4} (15 points)\\\\
State and prove the Mean Value Theorem.

\\vspace{5cm}

\\noindent\\textbf{Question 5} (20 points)\\\\
Solve the differential equation: $y'' + 4y = \\cos(2x)$.

\\end{document}`
  },
  {
    id: "quiz",
    name: "Quiz",
    category: "Exam",
    description: "Short quiz template with multiple choice",
    content: `\\documentclass[11pt,a4paper]{article}
\\usepackage[utf8]{inputenc}
\\usepackage[margin=1in]{geometry}
\\usepackage{enumitem}

\\begin{document}

\\begin{center}
{\\Large\\bfseries Quiz \\#3 -- Physics 101}\\\\[6pt]
Time: 20 minutes \\quad Total: 25 points
\\end{center}

\\noindent Name: \\hrulefill\\quad Date: \\hrulefill

\\vspace{14pt}

\\noindent\\textbf{Part A: Multiple Choice} (2 points each)

\\begin{enumerate}
  \\item What is Newton's second law?
  \\begin{enumerate}[label=(\\alph*)]
    \\item $F = ma$
    \\item $E = mc^2$
    \\item $p = mv$
    \\item $W = Fd$
  \\end{enumerate}

  \\item The SI unit of force is:
  \\begin{enumerate}[label=(\\alph*)]
    \\item Joule
    \\item Newton
    \\item Watt
    \\item Pascal
  \\end{enumerate}

  \\item Which quantity is a vector?
  \\begin{enumerate}[label=(\\alph*)]
    \\item Speed
    \\item Mass
    \\item Velocity
    \\item Energy
  \\end{enumerate}
\\end{enumerate}

\\vspace{10pt}
\\noindent\\textbf{Part B: Short Answer} (5 points each)

\\begin{enumerate}[resume]
  \\item Explain the principle of conservation of energy.
  \\vspace{3cm}

  \\item A 5 kg object accelerates at $3\\,\\text{m/s}^2$. What is the net force?
  \\vspace{3cm}
\\end{enumerate}

\\end{document}`
  },
  // ===== POSTER =====
  {
    id: "conference-poster",
    name: "Conference Poster",
    category: "Poster",
    description: "A0 portrait research poster",
    content: `\\documentclass[a0paper,portrait]{article}
\\usepackage[utf8]{inputenc}
\\usepackage[margin=2cm]{geometry}
\\usepackage{multicol}
\\usepackage{amsmath}
\\usepackage{graphicx}
\\usepackage{xcolor}
\\usepackage{tikz}

\\definecolor{headerBg}{HTML}{1a56db}
\\definecolor{boxBg}{HTML}{f0f4ff}

\\pagestyle{empty}
\\setlength{\\columnsep}{2cm}

\\newcommand{\\posterbox}[2]{%
  \\noindent\\colorbox{boxBg}{\\parbox{\\dimexpr\\linewidth-2\\fboxsep}{%
    \\vspace{8pt}{\\Large\\bfseries\\color{headerBg}#1}\\vspace{6pt}\\\\#2\\vspace{8pt}}}\\vspace{12pt}}

\\begin{document}

% Title banner
\\noindent\\colorbox{headerBg}{\\parbox{\\dimexpr\\textwidth-2\\fboxsep}{%
  \\centering\\vspace{20pt}
  {\\fontsize{60}{72}\\selectfont\\bfseries\\color{white}Your Poster Title\\par}
  \\vspace{12pt}
  {\\Large\\color{white}Author One$^1$, Author Two$^2$, Author Three$^1$\\par}
  \\vspace{6pt}
  {\\large\\color{white!80}$^1$University One \\quad $^2$University Two\\par}
  \\vspace{20pt}
}}

\\vspace{20pt}

\\begin{multicols}{3}

\\posterbox{Introduction}{
Your introduction text goes here. Explain the problem, context, and motivation for your research. Use clear, concise language suitable for a poster format.
}

\\posterbox{Objectives}{
\\begin{itemize}
  \\item First research objective
  \\item Second research objective
  \\item Third research objective
\\end{itemize}
}

\\posterbox{Methodology}{
Describe your research methodology. Include diagrams or flowcharts if helpful.

The key equation:
\\[ \\mathcal{L} = -\\sum_{i} y_i \\log(\\hat{y}_i) \\]
}

\\posterbox{Results}{
Present your main results here. Use tables, charts, and figures.

\\begin{tabular}{lcc}
\\hline
Method & Precision & Recall \\\\
\\hline
Baseline & 0.78 & 0.72 \\\\
\\textbf{Ours} & \\textbf{0.91} & \\textbf{0.88} \\\\
\\hline
\\end{tabular}
}

\\posterbox{Discussion}{
Interpret your results. What do the findings mean? How do they compare to prior work?
}

\\posterbox{Conclusion}{
\\begin{itemize}
  \\item Key finding 1
  \\item Key finding 2
  \\item Future work direction
\\end{itemize}
}

\\posterbox{References}{
\\small
[1] Author, \`\`Title,'' Journal, 2024.\\\\
[2] Author, \`\`Title,'' Conference, 2023.
}

\\posterbox{Contact}{
\\textbf{Email:} author@university.edu\\\\
\\textbf{Web:} www.yourlab.com
}

\\end{multicols}

\\end{document}`
  },
  {
    id: "landscape-poster",
    name: "Landscape Poster",
    category: "Poster",
    description: "A0 landscape research poster",
    content: `\\documentclass[a0paper,landscape]{article}
\\usepackage[utf8]{inputenc}
\\usepackage[margin=2cm]{geometry}
\\usepackage{multicol}
\\usepackage{amsmath}
\\usepackage{xcolor}

\\definecolor{accent}{HTML}{2e7d32}
\\pagestyle{empty}
\\setlength{\\columnsep}{2cm}

\\begin{document}

\\noindent\\colorbox{accent}{\\parbox{\\dimexpr\\textwidth-2\\fboxsep}{%
  \\centering\\vspace{16pt}
  {\\fontsize{50}{60}\\selectfont\\bfseries\\color{white}Poster Title Here\\par}
  \\vspace{8pt}
  {\\Large\\color{white}Author Names -- Institution\\par}
  \\vspace{16pt}
}}

\\vspace{16pt}

\\begin{multicols}{4}

{\\Large\\bfseries\\color{accent} Introduction}\\\\[6pt]
Background and motivation text.

\\vspace{12pt}
{\\Large\\bfseries\\color{accent} Methods}\\\\[6pt]
Description of your methods.

\\vspace{12pt}
{\\Large\\bfseries\\color{accent} Results}\\\\[6pt]
Key findings and data.

\\vspace{12pt}
{\\Large\\bfseries\\color{accent} Conclusion}\\\\[6pt]
Summary and implications.

\\end{multicols}

\\end{document}`
  },
  // ===== LETTER =====
  {
    id: "formal-letter",
    name: "Formal Letter",
    category: "Letter",
    description: "Standard formal business letter",
    content: `\\documentclass[11pt,a4paper]{letter}
\\usepackage[utf8]{inputenc}
\\usepackage[margin=1in]{geometry}

\\signature{Your Name\\\\Your Title}
\\address{Your Organization\\\\Street Address\\\\City, Postal Code\\\\Country}

\\begin{document}

\\begin{letter}{Recipient Name\\\\Organization\\\\Address\\\\City, Country}

\\opening{Dear Mr./Ms. Recipient,}

I am writing regarding [subject of the letter]. Please find below the details of [topic].

[Body paragraph 1 -- main point]

[Body paragraph 2 -- supporting details]

[Body paragraph 3 -- call to action or next steps]

Please do not hesitate to contact me if you have any questions.

\\closing{Yours sincerely,}

\\encl{Attachment 1\\\\Attachment 2}
\\cc{CC Recipient}

\\end{letter}
\\end{document}`
  },
  {
    id: "recommendation-letter",
    name: "Letter of Recommendation",
    category: "Letter",
    description: "Academic or professional recommendation letter",
    content: `\\documentclass[11pt,a4paper]{article}
\\usepackage[utf8]{inputenc}
\\usepackage[margin=1in]{geometry}
\\pagestyle{empty}

\\begin{document}

\\noindent\\textbf{Your Name, Title}\\\\
Department / Organization\\\\
Address\\\\
Email: you@email.com\\\\
\\today

\\vspace{18pt}

\\noindent To Whom It May Concern,

\\vspace{10pt}

I am writing to recommend [Student/Colleague Name] for [position/program/scholarship]. I have known [Name] for [duration] in my capacity as [your relationship -- professor, supervisor, etc.].

During [his/her/their] time in [context -- course, project, job], [Name] demonstrated exceptional [qualities]. [Specific example of achievement or skill]. This experience showcased [his/her/their] ability to [relevant skill].

[Name] possesses strong [analytical/communication/leadership] skills and consistently [positive trait]. I was particularly impressed by [specific anecdote or accomplishment].

I give [Name] my highest recommendation without reservation. [He/She/They] would be an excellent addition to your [program/team/organization].

Please feel free to contact me if you need any additional information.

\\vspace{14pt}
\\noindent Sincerely,

\\vspace{24pt}
\\noindent Your Name\\\\
Title\\\\
Institution

\\end{document}`
  },
  // ===== NEWSLETTER =====
  {
    id: "newsletter",
    name: "Newsletter",
    category: "Newsletter",
    description: "Two-column newsletter layout",
    content: `\\documentclass[10pt,a4paper]{article}
\\usepackage[utf8]{inputenc}
\\usepackage[margin=0.75in]{geometry}
\\usepackage{multicol}
\\usepackage{graphicx}
\\usepackage{xcolor}
\\usepackage{titlesec}

\\definecolor{accent}{HTML}{1565c0}
\\titleformat{\\section}{\\large\\bfseries\\color{accent}}{}{0em}{}[\\vspace{-4pt}\\color{accent}\\rule{\\columnwidth}{0.5pt}]

\\pagestyle{empty}

\\begin{document}

\\noindent\\colorbox{accent}{\\parbox{\\dimexpr\\textwidth-2\\fboxsep}{%
  \\centering\\vspace{10pt}
  {\\Huge\\bfseries\\color{white}The Monthly Update\\par}
  \\vspace{4pt}
  {\\large\\color{white!80}Volume 1, Issue 1 \\quad--\\quad \\today\\par}
  \\vspace{10pt}
}}

\\vspace{12pt}

\\begin{multicols}{2}

\\section{Lead Story}
Your main story goes here. Write an engaging lead paragraph that captures the reader's attention and conveys the most important information.

Continue with supporting details and quotes. Keep paragraphs short for readability.

\\section{Upcoming Events}
\\begin{itemize}
  \\item \\textbf{Jan 15} -- Workshop on LaTeX
  \\item \\textbf{Jan 22} -- Team Building Event
  \\item \\textbf{Feb 1} -- Annual Conference
\\end{itemize}

\\section{Feature Article}
A longer article on a topic of interest to your readers. Include relevant details and analysis.

\\section{Announcements}
\\begin{itemize}
  \\item New team members joining in February
  \\item Office hours changing to 9 AM -- 5 PM
  \\item Submission deadline for proposals: March 1
\\end{itemize}

\\section{Spotlight}
Highlight a person, project, or achievement worth celebrating.

\\section{Contact}
Email: newsletter@organization.com\\\\
Web: www.organization.com

\\end{multicols}

\\end{document}`
  },
  // ===== PROPOSAL =====
  {
    id: "research-proposal",
    name: "Research Proposal",
    category: "Proposal",
    description: "Academic research grant proposal",
    content: `\\documentclass[11pt,a4paper]{article}
\\usepackage[utf8]{inputenc}
\\usepackage[margin=1in]{geometry}
\\usepackage{hyperref}
\\usepackage{setspace}
\\onehalfspacing

\\title{Research Proposal:\\\\[4pt]
{\\large Title of Your Proposed Research}}
\\author{Principal Investigator: Your Name\\\\
Department of Subject, University Name\\\\
Email: pi@university.edu}
\\date{\\today}

\\begin{document}
\\maketitle

\\section{Abstract}
Brief summary of the proposed research (200 words).

\\section{Introduction and Background}
Context for the research. Why is this problem important? What gap in knowledge does this address?

\\section{Research Objectives}
\\begin{enumerate}
  \\item Primary objective
  \\item Secondary objective
  \\item Tertiary objective
\\end{enumerate}

\\section{Literature Review}
Key relevant studies and how your work differs.

\\section{Methodology}
\\subsection{Research Design}
Describe your approach.

\\subsection{Data Collection}
How you will gather data.

\\subsection{Analysis Plan}
How you will analyze the data.

\\section{Timeline}
\\begin{tabular}{ll}
Months 1--3 & Literature review and setup \\\\
Months 4--8 & Data collection \\\\
Months 9--10 & Analysis \\\\
Months 11--12 & Writing and dissemination \\\\
\\end{tabular}

\\section{Budget}
\\begin{tabular}{lr}
Personnel & \\$50,000 \\\\
Equipment & \\$10,000 \\\\
Travel & \\$5,000 \\\\
Other & \\$5,000 \\\\
\\hline
\\textbf{Total} & \\textbf{\\$70,000} \\\\
\\end{tabular}

\\section{Expected Outcomes}
What results you anticipate and their significance.

\\section{References}
List references here.

\\end{document}`
  },
  {
    id: "project-proposal",
    name: "Project Proposal",
    category: "Proposal",
    description: "Business or engineering project proposal",
    content: `\\documentclass[11pt,a4paper]{article}
\\usepackage[utf8]{inputenc}
\\usepackage[margin=1in]{geometry}
\\usepackage{enumitem}
\\usepackage{booktabs}

\\title{Project Proposal:\\\\Project Name}
\\author{Prepared by: Your Name\\\\Organization}
\\date{\\today}

\\begin{document}
\\maketitle

\\section{Executive Summary}
One-paragraph overview of the project.

\\section{Problem Statement}
What problem does this project solve?

\\section{Proposed Solution}
How will you solve it?

\\section{Scope}
\\subsection{In Scope}
\\begin{itemize}
  \\item Deliverable 1
  \\item Deliverable 2
\\end{itemize}

\\subsection{Out of Scope}
\\begin{itemize}
  \\item Item not included
\\end{itemize}

\\section{Timeline}
\\begin{tabular}{lll}
\\toprule
Phase & Duration & Deliverable \\\\
\\midrule
Planning & 2 weeks & Project plan \\\\
Development & 8 weeks & Working prototype \\\\
Testing & 2 weeks & Test report \\\\
Launch & 1 week & Production release \\\\
\\bottomrule
\\end{tabular}

\\section{Budget}
Estimated cost breakdown.

\\section{Team}
Key personnel and their roles.

\\section{Risks}
Potential risks and mitigation strategies.

\\end{document}`
  },
  // ===== LAB REPORT =====
  {
    id: "lab-report",
    name: "Lab Report",
    category: "Lab Report",
    description: "Science lab report with data tables",
    content: `\\documentclass[11pt,a4paper]{article}
\\usepackage[utf8]{inputenc}
\\usepackage[margin=1in]{geometry}
\\usepackage{amsmath}
\\usepackage{graphicx}
\\usepackage{booktabs}
\\usepackage{siunitx}

\\title{Lab Report:\\\\Experiment Title}
\\author{Your Name\\\\Lab Partner: Partner Name\\\\
Section: Thursday 2:00 PM\\\\
Instructor: Prof. Name}
\\date{Performed: January 10, 2025\\\\Submitted: January 17, 2025}

\\begin{document}
\\maketitle

\\section{Objective}
State the purpose of the experiment.

\\section{Theory}
Relevant theoretical background and equations:
\\[ F = -kx \\]
where $k$ is the spring constant and $x$ is displacement.

\\section{Apparatus}
\\begin{itemize}
  \\item Equipment item 1
  \\item Equipment item 2
  \\item Measurement tool with precision
\\end{itemize}

\\section{Procedure}
\\begin{enumerate}
  \\item Step one of the experiment
  \\item Step two
  \\item Step three
\\end{enumerate}

\\section{Data}
\\begin{table}[h]
\\centering
\\begin{tabular}{S[table-format=1.1] S[table-format=2.2] S[table-format=1.3]}
\\toprule
{Mass (kg)} & {Force (N)} & {Extension (m)} \\\\
\\midrule
0.5 & 4.90 & 0.025 \\\\
1.0 & 9.81 & 0.050 \\\\
1.5 & 14.72 & 0.074 \\\\
2.0 & 19.62 & 0.100 \\\\
\\bottomrule
\\end{tabular}
\\caption{Measured force and extension data}
\\end{table}

\\section{Analysis}
Analyze the data. Calculate the spring constant:
\\[ k = \\frac{F}{x} = \\frac{19.62}{0.100} = \\SI{196.2}{N/m} \\]

\\section{Discussion}
Discuss sources of error and how results compare to expected values.

\\section{Conclusion}
Summarize findings. The spring constant was determined to be approximately \\SI{196}{N/m}.

\\end{document}`
  },
  {
    id: "chemistry-lab",
    name: "Chemistry Lab Report",
    category: "Lab Report",
    description: "Chemistry experiment report with reactions",
    content: `\\documentclass[11pt,a4paper]{article}
\\usepackage[utf8]{inputenc}
\\usepackage[margin=1in]{geometry}
\\usepackage{amsmath}
\\usepackage{mhchem}
\\usepackage{booktabs}
\\usepackage{siunitx}

\\title{Chemistry Lab Report:\\\\Titration of Acetic Acid}
\\author{Your Name\\\\Chemistry 201, Section A}
\\date{\\today}

\\begin{document}
\\maketitle

\\section{Objective}
Determine the concentration of acetic acid in vinegar using acid-base titration.

\\section{Introduction}
The neutralization reaction:
\\[ \\ce{CH3COOH + NaOH -> CH3COONa + H2O} \\]

\\section{Materials}
Vinegar sample, \\SI{0.1}{M} NaOH, phenolphthalein indicator, burette, Erlenmeyer flask.

\\section{Procedure}
\\begin{enumerate}
  \\item Pipette \\SI{25.0}{mL} of vinegar into flask
  \\item Add 2--3 drops of phenolphthalein
  \\item Titrate with \\SI{0.1}{M} NaOH until persistent pink color
  \\item Record volume of NaOH used
\\end{enumerate}

\\section{Data and Calculations}
\\begin{table}[h]
\\centering
\\begin{tabular}{lSSS}
\\toprule
& {Trial 1} & {Trial 2} & {Trial 3} \\\\
\\midrule
Initial reading (mL) & 0.00 & 0.10 & 0.05 \\\\
Final reading (mL) & 24.50 & 24.70 & 24.55 \\\\
Volume NaOH (mL) & 24.50 & 24.60 & 24.50 \\\\
\\bottomrule
\\end{tabular}
\\end{table}

Average volume: \\SI{24.53}{mL}

\\section{Conclusion}
The concentration of acetic acid was determined to be approximately \\SI{0.098}{M}.

\\end{document}`
  },
  // ===== CHEAT SHEET =====
  {
    id: "math-cheatsheet",
    name: "Math Cheat Sheet",
    category: "Cheat Sheet",
    description: "Compact reference sheet for math formulas",
    content: `\\documentclass[8pt,a4paper,landscape]{article}
\\usepackage[utf8]{inputenc}
\\usepackage[margin=0.5cm]{geometry}
\\usepackage{multicol}
\\usepackage{amsmath,amssymb}
\\usepackage{enumitem}
\\usepackage{xcolor}

\\setlength{\\columnsep}{8pt}
\\setlength{\\parindent}{0pt}
\\pagestyle{empty}
\\setlist{nosep,leftmargin=*}

\\newcommand{\\sheetsection}[1]{\\vspace{4pt}{\\color{blue!70!black}\\textbf{#1}}\\vspace{2pt}\\hrule\\vspace{4pt}}

\\begin{document}

\\begin{center}
{\\large\\bfseries Calculus Cheat Sheet}
\\end{center}
\\vspace{4pt}

\\begin{multicols}{4}

\\sheetsection{Derivatives}
$\\frac{d}{dx}[c] = 0$\\\\
$\\frac{d}{dx}[x^n] = nx^{n-1}$\\\\
$\\frac{d}{dx}[e^x] = e^x$\\\\
$\\frac{d}{dx}[\\ln x] = \\frac{1}{x}$\\\\
$\\frac{d}{dx}[\\sin x] = \\cos x$\\\\
$\\frac{d}{dx}[\\cos x] = -\\sin x$\\\\
$\\frac{d}{dx}[\\tan x] = \\sec^2 x$

\\sheetsection{Derivative Rules}
Product: $(fg)' = f'g + fg'$\\\\
Quotient: $(f/g)' = \\frac{f'g - fg'}{g^2}$\\\\
Chain: $(f \\circ g)' = f'(g) \\cdot g'$

\\sheetsection{Integrals}
$\\int x^n\\,dx = \\frac{x^{n+1}}{n+1} + C$\\\\
$\\int e^x\\,dx = e^x + C$\\\\
$\\int \\frac{1}{x}\\,dx = \\ln|x| + C$\\\\
$\\int \\sin x\\,dx = -\\cos x + C$\\\\
$\\int \\cos x\\,dx = \\sin x + C$

\\sheetsection{Integration Techniques}
By parts: $\\int u\\,dv = uv - \\int v\\,du$\\\\
Substitution: Let $u = g(x)$

\\sheetsection{Series}
Geometric: $\\sum_{n=0}^{\\infty} ar^n = \\frac{a}{1-r}$\\\\
Taylor: $f(x) = \\sum \\frac{f^{(n)}(a)}{n!}(x-a)^n$\\\\
$e^x = \\sum \\frac{x^n}{n!}$\\\\
$\\sin x = \\sum \\frac{(-1)^n x^{2n+1}}{(2n+1)!}$

\\sheetsection{Limits}
$\\lim_{x \\to 0} \\frac{\\sin x}{x} = 1$\\\\
$\\lim_{n \\to \\infty} (1 + \\frac{1}{n})^n = e$\\\\
L'H\\^opital: $\\lim \\frac{f}{g} = \\lim \\frac{f'}{g'}$

\\sheetsection{Vectors}
$\\vec{a} \\cdot \\vec{b} = |a||b|\\cos\\theta$\\\\
$|\\vec{a} \\times \\vec{b}| = |a||b|\\sin\\theta$

\\sheetsection{Multivariable}
Gradient: $\\nabla f = (f_x, f_y, f_z)$\\\\
Divergence: $\\nabla \\cdot \\vec{F}$\\\\
Curl: $\\nabla \\times \\vec{F}$

\\end{multicols}

\\end{document}`
  },
  {
    id: "physics-cheatsheet",
    name: "Physics Cheat Sheet",
    category: "Cheat Sheet",
    description: "Quick reference for physics formulas",
    content: `\\documentclass[8pt,a4paper,landscape]{article}
\\usepackage[utf8]{inputenc}
\\usepackage[margin=0.5cm]{geometry}
\\usepackage{multicol}
\\usepackage{amsmath}
\\usepackage{xcolor}
\\usepackage{siunitx}

\\setlength{\\columnsep}{8pt}
\\setlength{\\parindent}{0pt}
\\pagestyle{empty}

\\newcommand{\\sect}[1]{\\vspace{3pt}{\\color{red!70!black}\\textbf{#1}}\\vspace{2pt}\\hrule\\vspace{3pt}}

\\begin{document}

\\begin{center}
{\\large\\bfseries Physics Formula Sheet}
\\end{center}

\\begin{multicols}{4}

\\sect{Kinematics}
$v = v_0 + at$\\\\
$x = x_0 + v_0 t + \\frac{1}{2}at^2$\\\\
$v^2 = v_0^2 + 2a(x - x_0)$

\\sect{Forces}
$F = ma$\\\\
$F_g = mg$\\quad($g = \\SI{9.81}{m/s^2}$)\\\\
$f = \\mu N$\\\\
$F = -kx$\\quad(Hooke's law)

\\sect{Energy}
$KE = \\frac{1}{2}mv^2$\\\\
$PE = mgh$\\\\
$PE = \\frac{1}{2}kx^2$\\\\
$W = Fd\\cos\\theta$\\\\
$P = \\frac{W}{t} = Fv$

\\sect{Momentum}
$p = mv$\\\\
$J = F\\Delta t = \\Delta p$\\\\
$m_1v_1 + m_2v_2 = \\text{const}$

\\sect{Rotation}
$\\tau = rF\\sin\\theta = I\\alpha$\\\\
$L = I\\omega$\\\\
$KE_{rot} = \\frac{1}{2}I\\omega^2$

\\sect{Electromagnetism}
$F = k\\frac{q_1 q_2}{r^2}$\\\\
$E = \\frac{F}{q} = k\\frac{Q}{r^2}$\\\\
$V = \\frac{U}{q} = k\\frac{Q}{r}$\\\\
$V = IR$\\quad $P = IV$

\\sect{Waves}
$v = f\\lambda$\\\\
$f = \\frac{1}{T}$

\\sect{Constants}
$c = \\SI{3e8}{m/s}$\\\\
$G = \\SI{6.674e-11}{N.m^2/kg^2}$\\\\
$k = \\SI{8.99e9}{N.m^2/C^2}$\\\\
$h = \\SI{6.626e-34}{J.s}$

\\end{multicols}

\\end{document}`
  },
  {
    id: "cs-cheatsheet",
    name: "CS Algorithms Cheat Sheet",
    category: "Cheat Sheet",
    description: "Data structures and algorithms reference",
    content: `\\documentclass[8pt,a4paper,landscape]{article}
\\usepackage[utf8]{inputenc}
\\usepackage[margin=0.5cm]{geometry}
\\usepackage{multicol}
\\usepackage{amsmath}
\\usepackage{xcolor}

\\setlength{\\columnsep}{8pt}
\\setlength{\\parindent}{0pt}
\\pagestyle{empty}

\\newcommand{\\sect}[1]{\\vspace{3pt}{\\color{teal}\\textbf{#1}}\\vspace{2pt}\\hrule\\vspace{3pt}}

\\begin{document}
\\begin{center}
{\\large\\bfseries Data Structures \\& Algorithms}
\\end{center}

\\begin{multicols}{4}

\\sect{Complexity}
\\begin{tabular}{ll}
Array access & $O(1)$ \\\\
Array search & $O(n)$ \\\\
Binary search & $O(\\log n)$ \\\\
Hash lookup & $O(1)$ avg \\\\
BST search & $O(\\log n)$ avg \\\\
Heap insert & $O(\\log n)$ \\\\
\\end{tabular}

\\sect{Sorting}
\\begin{tabular}{ll}
Bubble & $O(n^2)$ \\\\
Merge & $O(n \\log n)$ \\\\
Quick & $O(n \\log n)$ avg \\\\
Heap & $O(n \\log n)$ \\\\
Counting & $O(n + k)$ \\\\
Radix & $O(nk)$ \\\\
\\end{tabular}

\\sect{Trees}
BST: left $<$ root $<$ right\\\\
AVL: balanced BST, $O(\\log n)$\\\\
Red-Black: balanced BST\\\\
B-Tree: multi-way, disk-friendly\\\\
Trie: prefix tree for strings

\\sect{Graphs}
BFS: $O(V + E)$, shortest path\\\\
DFS: $O(V + E)$, topological sort\\\\
Dijkstra: $O(E \\log V)$\\\\
Bellman-Ford: $O(VE)$\\\\
Floyd-Warshall: $O(V^3)$\\\\
MST Kruskal: $O(E \\log E)$

\\sect{Dynamic Programming}
1. Define subproblems\\\\
2. Write recurrence\\\\
3. Base cases\\\\
4. Compute bottom-up or memoize

\\sect{Common Patterns}
Two pointers\\\\
Sliding window\\\\
Divide and conquer\\\\
Greedy\\\\
Backtracking

\\end{multicols}
\\end{document}`
  },
  // ===== MISCELLANEOUS =====
  {
    id: "meeting-minutes",
    name: "Meeting Minutes",
    category: "Miscellaneous",
    description: "Template for recording meeting notes",
    content: `\\documentclass[11pt,a4paper]{article}
\\usepackage[utf8]{inputenc}
\\usepackage[margin=1in]{geometry}
\\usepackage{enumitem}
\\usepackage{xcolor}

\\pagestyle{empty}

\\begin{document}

\\begin{center}
{\\Large\\bfseries Meeting Minutes}\\\\[8pt]
{\\large Project Name / Team Name}
\\end{center}

\\vspace{10pt}

\\begin{tabular}{ll}
\\textbf{Date:} & \\today \\\\
\\textbf{Time:} & 10:00 AM -- 11:00 AM \\\\
\\textbf{Location:} & Room 101 / Zoom \\\\
\\textbf{Chair:} & Person Name \\\\
\\textbf{Attendees:} & Person A, Person B, Person C \\\\
\\textbf{Absent:} & Person D \\\\
\\end{tabular}

\\vspace{14pt}
\\hrule
\\vspace{10pt}

\\section*{Agenda}
\\begin{enumerate}
  \\item Review of previous action items
  \\item Discussion topic 1
  \\item Discussion topic 2
  \\item Any other business
\\end{enumerate}

\\section*{Discussion}
\\subsection*{1. Previous Action Items}
\\begin{itemize}
  \\item \\textbf{[Person A]} -- Task description: \\textcolor{green!60!black}{Completed}
  \\item \\textbf{[Person B]} -- Task description: \\textcolor{red!70!black}{In progress}
\\end{itemize}

\\subsection*{2. Topic 1}
Key points discussed and decisions made.

\\subsection*{3. Topic 2}
Key points discussed and decisions made.

\\section*{Action Items}
\\begin{tabular}{llll}
\\textbf{\\#} & \\textbf{Action} & \\textbf{Owner} & \\textbf{Due Date} \\\\
\\hline
1 & Task description & Person A & Jan 20 \\\\
2 & Task description & Person B & Jan 25 \\\\
3 & Task description & Person C & Jan 22 \\\\
\\end{tabular}

\\vspace{14pt}
\\noindent\\textbf{Next Meeting:} January 20, 2025 at 10:00 AM

\\end{document}`
  },
  {
    id: "invoice",
    name: "Invoice",
    category: "Miscellaneous",
    description: "Professional invoice template",
    content: `\\documentclass[11pt,a4paper]{article}
\\usepackage[utf8]{inputenc}
\\usepackage[margin=0.75in]{geometry}
\\usepackage{array}
\\usepackage{booktabs}
\\usepackage{xcolor}

\\definecolor{accent}{HTML}{1a56db}
\\pagestyle{empty}

\\begin{document}

\\noindent
\\begin{minipage}{0.5\\textwidth}
{\\Huge\\bfseries\\color{accent} INVOICE}\\\\[4pt]
{\\large Invoice \\#: 2024-001}\\\\
Date: \\today\\\\
Due Date: February 15, 2025
\\end{minipage}
\\hfill
\\begin{minipage}{0.4\\textwidth}
\\raggedleft
{\\large\\bfseries Your Company Name}\\\\
Street Address\\\\
City, Country\\\\
Email: billing@company.com\\\\
Phone: +1 234 567 890
\\end{minipage}

\\vspace{20pt}
\\hrule
\\vspace{14pt}

\\noindent\\textbf{Bill To:}\\\\
Client Name\\\\
Client Organization\\\\
Client Address\\\\
City, Country

\\vspace{20pt}

\\begin{tabular}{p{6cm}rrr}
\\toprule
\\textbf{Description} & \\textbf{Qty} & \\textbf{Rate} & \\textbf{Amount} \\\\
\\midrule
Web Development Services & 40 hrs & \\$75.00 & \\$3,000.00 \\\\
UI/UX Design & 20 hrs & \\$65.00 & \\$1,300.00 \\\\
Server Setup \\& Configuration & 1 & \\$500.00 & \\$500.00 \\\\
Monthly Hosting (Jan 2025) & 1 & \\$50.00 & \\$50.00 \\\\
\\midrule
& & \\textbf{Subtotal} & \\$4,850.00 \\\\
& & Tax (10\\%) & \\$485.00 \\\\
\\midrule
& & {\\Large\\bfseries Total} & {\\Large\\bfseries \\$5,335.00} \\\\
\\bottomrule
\\end{tabular}

\\vspace{20pt}

\\noindent\\textbf{Payment Details:}\\\\
Bank: Bank Name\\\\
Account: 1234567890\\\\
IBAN: XX00 1234 5678 9012

\\vspace{10pt}
\\noindent\\textit{Thank you for your business!}

\\end{document}`
  },
  {
    id: "recipe",
    name: "Recipe Card",
    category: "Miscellaneous",
    description: "Formatted recipe with ingredients and steps",
    content: `\\documentclass[11pt,a4paper]{article}
\\usepackage[utf8]{inputenc}
\\usepackage[margin=1in]{geometry}
\\usepackage{enumitem}
\\usepackage{xcolor}
\\usepackage{multicol}

\\definecolor{accent}{HTML}{c0392b}
\\pagestyle{empty}

\\begin{document}

\\begin{center}
{\\color{accent}\\rule{\\textwidth}{2pt}}
\\vspace{6pt}
{\\Huge\\bfseries Recipe Name}\\\\[4pt]
{\\large\\itshape A brief description of the dish}\\\\[6pt]
{\\color{accent}\\rule{\\textwidth}{2pt}}
\\end{center}

\\vspace{10pt}

\\begin{multicols}{2}

\\noindent{\\Large\\bfseries\\color{accent} Ingredients}

\\begin{itemize}[leftmargin=*]
  \\item 2 cups all-purpose flour
  \\item 1 cup sugar
  \\item 3 eggs
  \\item 1/2 cup butter, softened
  \\item 1 cup milk
  \\item 1 tsp vanilla extract
  \\item 2 tsp baking powder
  \\item 1/4 tsp salt
\\end{itemize}

\\columnbreak

\\noindent{\\Large\\bfseries\\color{accent} Details}

\\begin{tabular}{ll}
\\textbf{Prep Time:} & 15 minutes \\\\
\\textbf{Cook Time:} & 30 minutes \\\\
\\textbf{Servings:} & 8 \\\\
\\textbf{Difficulty:} & Easy \\\\
\\end{tabular}

\\end{multicols}

\\vspace{8pt}

{\\Large\\bfseries\\color{accent} Instructions}

\\begin{enumerate}[leftmargin=*]
  \\item Preheat oven to 350°F (175°C). Grease and flour a 9-inch pan.
  \\item In a large bowl, cream together butter and sugar until light and fluffy.
  \\item Beat in eggs one at a time, then stir in vanilla.
  \\item Combine flour, baking powder, and salt. Gradually blend into the creamed mixture, alternating with milk.
  \\item Pour batter into prepared pan.
  \\item Bake for 30 minutes or until a toothpick comes out clean.
  \\item Let cool before serving. Enjoy!
\\end{enumerate}

\\vspace{10pt}
\\noindent{\\bfseries\\color{accent} Notes:} Store leftovers in an airtight container for up to 3 days.

\\end{document}`
  },
  {
    id: "calendar",
    name: "Monthly Calendar",
    category: "Miscellaneous",
    description: "Printable monthly calendar",
    content: `\\documentclass[11pt,landscape]{article}
\\usepackage[utf8]{inputenc}
\\usepackage[margin=0.5in]{geometry}
\\usepackage{array}
\\usepackage{xcolor}

\\definecolor{header}{HTML}{1565c0}
\\pagestyle{empty}

\\begin{document}

\\begin{center}
{\\color{header}\\Huge\\bfseries January 2025}
\\end{center}

\\vspace{10pt}

\\renewcommand{\\arraystretch}{3}
\\begin{tabular}{|*{7}{>{{\\centering\\arraybackslash}}p{3.5cm}|}}
\\hline
\\rowcolor{header}
\\textcolor{white}{\\textbf{Mon}} & \\textcolor{white}{\\textbf{Tue}} & \\textcolor{white}{\\textbf{Wed}} & \\textcolor{white}{\\textbf{Thu}} & \\textcolor{white}{\\textbf{Fri}} & \\textcolor{white}{\\textbf{Sat}} & \\textcolor{white}{\\textbf{Sun}} \\\\
\\hline
 & & 1 & 2 & 3 & 4 & 5 \\\\
\\hline
6 & 7 & 8 & 9 & 10 & 11 & 12 \\\\
\\hline
13 & 14 & 15 & 16 & 17 & 18 & 19 \\\\
\\hline
20 & 21 & 22 & 23 & 24 & 25 & 26 \\\\
\\hline
27 & 28 & 29 & 30 & 31 & & \\\\
\\hline
\\end{tabular}

\\end{document}`
  },
  {
    id: "flashcards",
    name: "Flashcards",
    category: "Miscellaneous",
    description: "Printable study flashcards",
    content: `\\documentclass[a4paper]{article}
\\usepackage[utf8]{inputenc}
\\usepackage[margin=0.5in]{geometry}
\\usepackage{tikz}
\\usepackage{xcolor}

\\pagestyle{empty}

\\newcommand{\\flashcard}[2]{%
\\begin{tikzpicture}
  \\draw[rounded corners=8pt, thick, draw=gray] (0,0) rectangle (8,5);
  \\node[align=center, font=\\large\\bfseries, text width=7cm] at (4,3.5) {#1};
  \\draw[dashed, gray] (0.5,2) -- (7.5,2);
  \\node[align=center, font=\\normalsize, text width=7cm] at (4,1) {#2};
\\end{tikzpicture}
\\hspace{4pt}
}

\\begin{document}

\\begin{center}
{\\Large\\bfseries Study Flashcards}
\\end{center}
\\vspace{10pt}

\\flashcard{What is the derivative of $\\sin(x)$?}{$\\cos(x)$}
\\flashcard{What is the integral of $e^x$?}{$e^x + C$}

\\flashcard{Newton's Second Law?}{$F = ma$\\\\Force equals mass times acceleration}
\\flashcard{Ohm's Law?}{$V = IR$\\\\Voltage equals current times resistance}

\\flashcard{What is $O(n \\log n)$?}{Typical complexity of efficient sorting algorithms like mergesort and heapsort}
\\flashcard{What is a hash table?}{Data structure mapping keys to values with $O(1)$ average lookup}

\\end{document}`
  },
  {
    id: "contract",
    name: "Simple Contract",
    category: "Miscellaneous",
    description: "Basic agreement / contract template",
    content: `\\documentclass[11pt,a4paper]{article}
\\usepackage[utf8]{inputenc}
\\usepackage[margin=1in]{geometry}
\\usepackage{enumitem}

\\pagestyle{empty}

\\begin{document}

\\begin{center}
{\\Large\\bfseries SERVICE AGREEMENT}\\\\[6pt]
{\\large Contract No: 2025-001}
\\end{center}

\\vspace{14pt}

This Agreement is entered into on \\today{} by and between:

\\vspace{8pt}
\\noindent\\textbf{Party A (Service Provider):}\\\\
Name / Company\\\\
Address

\\vspace{8pt}
\\noindent\\textbf{Party B (Client):}\\\\
Name / Company\\\\
Address

\\vspace{14pt}

\\section*{1. Scope of Services}
Party A agrees to provide the following services to Party B:
\\begin{itemize}
  \\item Service description 1
  \\item Service description 2
\\end{itemize}

\\section*{2. Duration}
This agreement is effective from [Start Date] to [End Date].

\\section*{3. Compensation}
Party B agrees to pay Party A a total of [Amount] for the services described above.

\\section*{4. Terms and Conditions}
\\begin{enumerate}
  \\item All work shall be completed by the agreed deadline.
  \\item Payment is due within 30 days of invoice.
  \\item Either party may terminate with 30 days written notice.
\\end{enumerate}

\\section*{5. Confidentiality}
Both parties agree to maintain confidentiality of proprietary information.

\\section*{6. Signatures}

\\vspace{20pt}

\\noindent
\\begin{minipage}{0.45\\textwidth}
\\hrule\\vspace{4pt}
Party A: Name\\\\
Date:
\\end{minipage}
\\hfill
\\begin{minipage}{0.45\\textwidth}
\\hrule\\vspace{4pt}
Party B: Name\\\\
Date:
\\end{minipage}

\\end{document}`
  },
  {
    id: "syllabus",
    name: "Course Syllabus",
    category: "Miscellaneous",
    description: "University course syllabus template",
    content: `\\documentclass[11pt,a4paper]{article}
\\usepackage[utf8]{inputenc}
\\usepackage[margin=1in]{geometry}
\\usepackage{enumitem}
\\usepackage{booktabs}
\\usepackage{hyperref}

\\title{\\vspace{-1cm}\\textbf{CS 301: Data Structures and Algorithms}\\\\
\\large Fall Semester 2025 -- Course Syllabus}
\\author{}
\\date{}

\\begin{document}
\\maketitle
\\vspace{-1cm}

\\section*{Instructor Information}
\\begin{tabular}{ll}
\\textbf{Instructor:} & Prof. Your Name \\\\
\\textbf{Email:} & professor@university.edu \\\\
\\textbf{Office:} & Building A, Room 305 \\\\
\\textbf{Office Hours:} & Tue/Thu 2:00--3:30 PM \\\\
\\end{tabular}

\\section*{Course Description}
This course covers fundamental data structures and algorithms including arrays, linked lists, trees, graphs, sorting, searching, and algorithm analysis.

\\section*{Learning Objectives}
By the end of this course, students will be able to:
\\begin{enumerate}
  \\item Analyze the time and space complexity of algorithms
  \\item Implement fundamental data structures
  \\item Apply appropriate algorithms to solve problems
  \\item Design efficient solutions using algorithmic paradigms
\\end{enumerate}

\\section*{Textbook}
\\textit{Introduction to Algorithms} by Cormen, Leiserson, Rivest, and Stein (4th edition).

\\section*{Grading}
\\begin{tabular}{lr}
\\toprule
Component & Weight \\\\
\\midrule
Homework Assignments (5) & 25\\% \\\\
Midterm Exam & 25\\% \\\\
Final Exam & 30\\% \\\\
Programming Projects (2) & 15\\% \\\\
Participation & 5\\% \\\\
\\bottomrule
\\end{tabular}

\\section*{Schedule}
\\begin{tabular}{lll}
\\toprule
Week & Topic & Reading \\\\
\\midrule
1 & Introduction, Analysis & Ch. 1--2 \\\\
2--3 & Sorting Algorithms & Ch. 6--8 \\\\
4--5 & Trees and BSTs & Ch. 12--13 \\\\
6 & Hash Tables & Ch. 11 \\\\
7 & \\textbf{Midterm Exam} & \\\\
8--9 & Graphs: BFS, DFS & Ch. 22 \\\\
10--11 & Shortest Paths & Ch. 24--25 \\\\
12 & Dynamic Programming & Ch. 15 \\\\
13 & Greedy Algorithms & Ch. 16 \\\\
14 & Review & \\\\
15 & \\textbf{Final Exam} & \\\\
\\bottomrule
\\end{tabular}

\\section*{Policies}
\\textbf{Late Work:} 10\\% penalty per day, up to 3 days.\\\\
\\textbf{Academic Integrity:} All work must be your own. See university policy.\\\\
\\textbf{Accommodations:} Contact the instructor in the first week.

\\end{document}`
  },
  {
    id: "plain-article",
    name: "Blank Article",
    category: "Miscellaneous",
    description: "Minimal starting point for any document",
    content: `\\documentclass[12pt,a4paper]{article}
\\usepackage[utf8]{inputenc}
\\usepackage{amsmath}
\\usepackage{graphicx}
\\usepackage{hyperref}
\\usepackage[margin=1in]{geometry}

\\title{Document Title}
\\author{Your Name}
\\date{\\today}

\\begin{document}

\\maketitle

\\section{Introduction}
Start writing here.

\\end{document}`
  },
  {
    id: "two-column",
    name: "Two-Column Article",
    category: "Miscellaneous",
    description: "Two-column layout article",
    content: `\\documentclass[10pt,a4paper,twocolumn]{article}
\\usepackage[utf8]{inputenc}
\\usepackage{amsmath}
\\usepackage{graphicx}
\\usepackage{hyperref}
\\usepackage[margin=0.75in]{geometry}
\\usepackage{abstract}

\\title{Two-Column Article Title}
\\author{Author Name}
\\date{\\today}

\\begin{document}

\\maketitle

\\begin{onecolabstract}
This is the abstract for a two-column article. It spans the full width of the page. Write your summary here.
\\end{onecolabstract}

\\section{Introduction}
Your introduction in two-column format.

\\section{Methods}
Description of methods used.

\\section{Results}
Key findings and data.

\\section{Conclusion}
Summary of the work.

\\end{document}`
  },
  {
    id: "math-notes",
    name: "Lecture Notes",
    category: "Miscellaneous",
    description: "Lecture notes with theorems and definitions",
    content: `\\documentclass[11pt,a4paper]{article}
\\usepackage[utf8]{inputenc}
\\usepackage{amsmath,amssymb,amsthm}
\\usepackage[margin=1in]{geometry}
\\usepackage{fancyhdr}
\\usepackage{xcolor}

\\theoremstyle{definition}
\\newtheorem{definition}{Definition}[section]
\\newtheorem{example}{Example}[section]
\\theoremstyle{plain}
\\newtheorem{theorem}{Theorem}[section]
\\newtheorem{lemma}[theorem]{Lemma}
\\newtheorem{corollary}[theorem]{Corollary}
\\theoremstyle{remark}
\\newtheorem*{remark}{Remark}

\\pagestyle{fancy}
\\fancyhf{}
\\lhead{Course Name -- Lecture Notes}
\\rhead{Week 1}
\\cfoot{\\thepage}

\\title{Lecture Notes: Course Name}
\\author{Lecturer: Prof. Name\\\\Notes by: Student Name}
\\date{\\today}

\\begin{document}
\\maketitle
\\tableofcontents
\\newpage

\\section{Lecture 1: Introduction}

\\begin{definition}[Group]
A \\textbf{group} $(G, \\cdot)$ is a set $G$ equipped with a binary operation $\\cdot$ satisfying closure, associativity, identity, and invertibility.
\\end{definition}

\\begin{example}
$(\\mathbb{Z}, +)$ is a group with identity element $0$.
\\end{example}

\\begin{theorem}[Uniqueness of Identity]
The identity element in a group is unique.
\\end{theorem}

\\begin{proof}
Suppose $e$ and $e'$ are both identity elements. Then $e = e \\cdot e' = e'$.
\\end{proof}

\\begin{remark}
This proof technique is common in algebra.
\\end{remark}

\\section{Lecture 2: Subgroups}
Continue with more content...

\\end{document}`
  },
  {
    id: "memo",
    name: "Memo",
    category: "Miscellaneous",
    description: "Internal office memo template",
    content: `\\documentclass[11pt,a4paper]{article}
\\usepackage[utf8]{inputenc}
\\usepackage[margin=1in]{geometry}

\\pagestyle{empty}

\\begin{document}

\\begin{center}
{\\Large\\bfseries MEMORANDUM}
\\end{center}

\\vspace{10pt}
\\hrule
\\vspace{10pt}

\\noindent
\\begin{tabular}{ll}
\\textbf{TO:} & All Staff \\\\
\\textbf{FROM:} & Your Name, Title \\\\
\\textbf{DATE:} & \\today \\\\
\\textbf{RE:} & Subject of the Memo \\\\
\\end{tabular}

\\vspace{10pt}
\\hrule
\\vspace{14pt}

This memo is to inform you about [subject].

\\textbf{Background:} Provide context for the memo.

\\textbf{Key Points:}
\\begin{itemize}
  \\item First important point
  \\item Second important point
  \\item Third important point
\\end{itemize}

\\textbf{Action Required:} Describe what recipients need to do and by when.

Please direct any questions to [contact person] at [email/phone].

\\end{document}`
  }
];
