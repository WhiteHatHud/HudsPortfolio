# Portfolio Content Dictionary

Edit any `title`, `two_liner`, or `links` below (copy & paste your repo / live demo / video / post URLs into the quotes).
When you're done, just tell me **"sync PORTFOLIO_CONTENT_DICTIONARY.md"** and I'll wire all the images and content straight into the website!

> **Tip on `links`:** When a visitor clicks the project preview card on the site, it opens `primary` first (or falls back to `live` → `video` → `repo`).

---

## 1. Hackathons & Competitions

```yaml
duedilly_google_builder_cup:
  image: "src/assets/images/GoogleBuilderCup.jpg"
  section: "projects"
  category: "Hackathon"
  title: "DueDilly — Google Cloud Builder Cup"
  badge: "Top 50 International Finalists"
  date: "2025"
  two_liner: |
    Represented Singapore and placed Top 50 internationally at the Google Cloud Builder Cup with DueDilly.
    Built an AI-assisted global due diligence and sanctions-risk watchlist platform with interactive world risk mapping.
  links:
    primary: "https://duedilly-uat-gqthvx5oha-as.a.run.app/portal/compliance"
    live: "https://duedilly-uat-gqthvx5oha-as.a.run.app/portal/compliance"
    video: "https://youtu.be/DqFB6EApUzc?si=encJQHkwJUiQComk"
    repo: "https://github.com/TanJunHern/SafeGlobe"
  tags: ["Hackathon", "Google Cloud", "Hack2Skill", "AI", "Finalist"]

star_ai_hacx_hackathon:
  image: "src/assets/images/HACXHackathon.jpg"
  section: "projects"
  category: "Hackathon"
  title: "Star AI — HACX! (HTX × Microsoft)"
  badge: "2nd Prize Winner (S$5,000)"
  date: "2025"
  two_liner: |
    Won 2nd Place (S$5,000) in Code Core at HACX! organised by HTX and Microsoft with Team Mak's Men.
    Built an Anomaly Detection Dashboard supporting both static CSV dataset analysis and active system log detection.
  links:
    primary: ""
    live: ""
    video: ""
    repo: "https://github.com/WhiteHatHud/STARAI"
  tags: ["Hackathon", "HTX", "Microsoft", "AI", "2nd Place"]

buddybeasts_wit_hackathon:
  image: "src/assets/images/WITHackathon.jpg"
  section: "projects"
  category: "Hackathon"
  title: "BuddyBeasts — WIT Hackathon NTU"
  badge: "1st Runner's Up"
  date: "2026"
  two_liner: |
    Clinched 1st Runner's Up at WIT Hackathon NTU with Team Wehavethefounder.
    Created a pixel-art gamified campus companion hub where students complete quests and build streaks together.
  links:
    primary: ""
    live: ""
    video: ""
    repo: "https://github.com/alyssahx-wong/BuddyBeasts"
  tags: ["Hackathon", "WIT NTU", "Full-Stack", "Gamification", "1st Runner Up"]

lecompliancer_tiktok_jam:
  image: "src/assets/images/TiktokHackathon.jpg"
  section: "projects"
  category: "Hackathon"
  title: "LeCompliancer — TikTok TechJam"
  badge: "TikTok Jam"
  date: "2025"
  two_liner: |
    Built a Geo-Compliance Auto-Screen tool for TikTok TechJam that analyzes feature prompts against regional laws.
    Automatically detects jurisdictions (e.g. California SB-976), assesses risk levels, and generates legal recommendations.
  links:
    primary: ""
    live: ""
    video: ""
    repo: "https://github.com/kuehlapis/TTJ_2025"
  tags: ["Hackathon", "TikTok Jam", "Compliance", "AI"]

officedrama_build_with_gemini:
  image: "src/assets/images/BuildWithGemini.jpg"
  section: "projects"
  category: "Hackathon"
  title: "OfficeDrama — Build with Gemini Buildathon"
  badge: "Google Cloud Buildathon"
  date: "2026"
  two_liner: |
    Participated in Google Cloud's Build with Gemini Buildathon in Singapore using Gemini and Antigravity.
    Built the Passive-Aggressive Sign Maker—a playful AI app that turns petty office grievances into custom workplace signs.
  links:
    primary: ""
    live: ""
    video: ""
    repo: "https://github.com/WhiteHatHud/OfficeDrama"
  tags: ["Hackathon", "Gemini", "Google Cloud", "AI"]

bac_datathon:
  image: "src/assets/images/BACDatathon.jpg"
  section: "projects"
  category: "Hackathon"
  title: "Smartphone Price Intelligence — BAC Datathon"
  badge: "Top 5 Finalist"
  date: "2025"
  two_liner: |
    Placed Top 5 at the BAC Datathon as Team Nailong with a machine learning pricing and sentiment study.
    Compared actual vs. ML-predicted market prices across smartphone models to uncover overpriced and underpriced segments.
  links:
    primary: ""
    live: ""
    video: ""
    repo: ""
  tags: ["Datathon", "Machine Learning", "Data Science", "Top 5"]
```

---

## 2. School & Personal Tech Projects

```yaml
pyduolearn_leetcode:
  image: "src/assets/images/LeetCodeProject.jpg"
  section: "projects"
  category: "Personal"
  title: "PyDuoLearn (Codedance) — Self-Learning LeetCode"
  badge: "Live Web App"
  date: "2026"
  two_liner: |
    Built a Duolingo-inspired Python & LeetCode trainer featuring 2,913 problems, XP streaks, and Dance Mat Mode.
    Uses a strict keystroke engine with Guided/Blind modes and interview explanations to build coding muscle memory.
  links:
    primary: "https://pyduolearn-1002923438500.asia-southeast1.run.app/"
    live: "https://pyduolearn-1002923438500.asia-southeast1.run.app/"
    video: ""
    repo: "https://github.com/WhiteHatHud/Codedance"
  tags: ["Personal", "Python", "LeetCode", "EdTech"]

makankakis_sc3040:
  image: "src/assets/images/AdvancedSoftwareEng.jpg"
  section: "projects"
  category: "School"
  title: "MakanKakis — ASE SC3040 Food Donation Platform"
  badge: "NTU SC3040"
  date: "2025"
  two_liner: |
    Served as Release Engineer for MakanKakis, a full-stack surplus food donation platform connecting donors and beneficiaries.
    Features a Donor Dashboard, real-time donation tracking, and multi-stop volunteer route optimization across Singapore.
  links:
    primary: ""
    live: ""
    video: ""
    repo: ""
  tags: ["School", "Software Engineering", "Full-Stack", "Maps"]

mdp_robot_car:
  image: "src/assets/images/RobotCar.jpg"
  section: "projects"
  category: "School"
  title: "Demure Dash — Autonomous Robot Car (NTU MDP)"
  badge: "CV • Android • Hardware"
  date: "2025"
  two_liner: |
    Engineered an autonomous obstacle-navigating robot car integrating YOLOv11 computer vision, pathfinding algorithms, and hardware.
    Paired with our custom Android controller app (Demure Dash) for real-time grid mapping and Bluetooth communication.
  links:
    primary: "https://youtu.be/iosxGL6Rn2Q?si=7OpBIRs4TyKcMd5V"
    live: ""
    video: "https://youtu.be/iosxGL6Rn2Q?si=7OpBIRs4TyKcMd5V"
    repo: ""
  tags: ["School", "Computer Vision", "YOLOv11", "Android", "Robotics"]

shopblock_ecommerce:
  image: "src/assets/images/ShopBlock.jpg"
  section: "projects"
  category: "School"
  title: "ShopBlock — Peer-to-Peer E-Commerce & Rental App"
  badge: "School Project"
  date: "2025"
  two_liner: |
    Developed a full-stack peer-to-peer rental and e-commerce platform with customizable user profiles and listing management.
    Supports interactive calendar booking, offer negotiation workflows, and integrated PayPal checkout.
  links:
    primary: "https://youtu.be/3N9Mm8eZ2Po"
    live: ""
    video: "https://youtu.be/3N9Mm8eZ2Po"
    repo: "https://github.com/KuaLiMin/ShopBlock"
  tags: ["School", "E-Commerce", "Full-Stack", "PayPal"]

titanic_kaggle_ds:
  image: "src/assets/images/TitanicKaggle.jpg"
  section: "projects"
  category: "School"
  title: "Titanic Data Science & Graph Analysis"
  badge: "Kaggle"
  date: "2024"
  two_liner: |
    Conducted exploratory data analysis, feature importance evaluation, and predictive modeling on the Kaggle Titanic dataset.
    Visualized passenger relationships using network graph representations alongside statistical feature breakdowns.
  links:
    primary: "https://youtu.be/AwR4kDS8xww"
    live: "https://www.kaggle.com/competitions/titanic"
    video: "https://youtu.be/AwR4kDS8xww"
    repo: ""
  tags: ["School", "Data Science", "Kaggle", "Python"]
```

---

## 3. Internships, Education & Life Milestones

```yaml
htx_internship:
  image: "src/assets/images/HTXInternship.png"
  section: "about"
  category: "Experience"
  title: "HTX (Home Team Science & Technology Agency) Internship"
  badge: "Internship"
  date: "2025"
  two_liner: |
    [Replace with 1st line about your role and team at HTX.]
    [Replace with 2nd line about key impact, tech stack, or what you learned.]
  links:
    primary: ""
    live: ""
    video: ""
    repo: ""
  tags: ["Internship", "HTX", "Tech", "Singapore"]

cellcard_overseas_internship:
  image: "src/assets/images/Overseas_CellCard_Internship.png"
  section: "about"
  category: "Experience"
  title: "NTU PEAK ASEAN — Cellcard Cambodia"
  badge: "Overseas Programme"
  date: "2024"
  two_liner: |
    Completed the NTU PEAK ASEAN overseas industry programme partnered with Cellcard (4G LTE) in Cambodia.
    Collaborated in a cross-disciplinary team to deliver business and digital transformation solutions for telecom operations.
  links:
    primary: ""
    live: ""
    video: ""
    repo: ""
  tags: ["Overseas", "NTU PEAK ASEAN", "Cambodia", "Consulting"]

ntu_graduation:
  image: "src/assets/images/GraduationNTU.JPG"
  section: "about"
  category: "Education"
  title: "Nanyang Technological University (NTU) Graduation"
  badge: "B.Eng / B.Sc"
  date: "2026"
  two_liner: |
    [Replace with 1st line about graduating from NTU and your degree/major.]
    [Replace with 2nd line about favorite memories, friends, or what's next.]
  links:
    primary: ""
    live: ""
    video: ""
    repo: ""
  tags: ["Education", "NTU", "Graduation"]

diploma_quran_sunnah:
  image: "src/assets/images/Diploma_in_Quran_Sunnah.png"
  section: "hobbies"
  category: "Education"
  title: "Diploma in Quran & Sunnah — Institut Pengajian Tinggi Al-Zuhri"
  badge: "Islamic Studies"
  date: "2024"
  two_liner: |
    Graduated with a Diploma in Quran & Sunnah from Institut Pengajian Tinggi Al-Zuhri.
    [Replace with 2nd line reflecting on balancing religious studies alongside tech and university.]
  links:
    primary: ""
    live: ""
    video: ""
    repo: ""
  tags: ["Religious Education", "Al-Zuhri", "Quran & Sunnah"]

philippines_pangasinan_ymca:
  image: "src/assets/images/Phillipines_Pangasinan_YMCA.png"
  section: "hobbies"
  category: "Community"
  title: "Youth Expedition Project (YEP) — Pangasinan, Philippines"
  badge: "YMCA Volunteering"
  date: "2024"
  two_liner: |
    Joined a Youth Expedition Project (YEP) overseas community service trip to Pangasinan, Philippines with YMCA.
    [Replace with 2nd line about the community project, teaching/building activities, and takeaways.]
  links:
    primary: "https://youtu.be/IjssjDfWBa8"
    live: ""
    video: "https://youtu.be/IjssjDfWBa8"
    repo: ""
  tags: ["Volunteering", "YEP", "YMCA", "Philippines"]

singapore_marathon:
  image: "src/assets/images/Marathon.png"
  section: "hobbies"
  category: "Fitness"
  title: "Standard Chartered Singapore Marathon"
  badge: "Endurance"
  date: "2025"
  two_liner: |
    [Replace with 1st line about the race distance (e.g. Half/Full Marathon) and training journey.]
    [Replace with 2nd line about crossing the finish line and staying disciplined outside of coding.]
  links:
    primary: ""
    live: ""
    video: ""
    repo: ""
  tags: ["Fitness", "Running", "Marathon", "Singapore"]
```
