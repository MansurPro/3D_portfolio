# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users
Two audiences, weighted equally (confirmed):
- **Research hiring:** AI-lab research recruiters, faculty, prospective collaborators and reviewers deciding whether Mansurbek is a serious trustworthy-AI researcher worth a conversation, an internship, or a collaboration.
- **Industry engineering hiring:** engineering managers and recruiters for ML, full-stack and DevOps roles checking that he ships real systems.
Both usually arrive from a résumé, LinkedIn, GitHub or a paper, skim for under a minute on desktop or phone, and leave with one of: email, LinkedIn, GitHub, résumé PDF.

## Product Purpose
Personal site of Mansurbek Satarov: a researcher-engineer's front door. Success = a visitor understands within one screen that he is a Ph.D. researcher in trustworthy AI who also builds and deploys production systems, and can reach him or his work in one click.

## Positioning
Researcher-engineer: doctoral research on LLM and agent security, privacy-preserving / federated learning, alignment and safety evaluation — and years of shipping ML-enabled software (team lead at an ML startup, GPU deployment, systems work in Rust). Few junior researchers can show both the research agenda and the production record.

## Capabilities and Constraints
- Stack (existing): Vite 8, React 19, React Three Fiber 9 / drei 10 / three 0.187, Tailwind 4, motion. JavaScript.
- 3D is part of the brief ("big AI lab website with 3D"), but must not block reading: lazy-loaded, reduced-motion aware, usable on phones.
- Contact form via EmailJS when env keys exist; otherwise mailto.
- Deploy: new Netlify site (confirmed). Existing mansurpro.netlify.app must not be touched.

## Evidence on Hand
Source of truth: `~/D/projects/personal_website/latex_resume/main_public.tex` (public résumé).
- Education: Ph.D. CS, University of Cincinnati (Aug 2025–present, fully funded, advisor Prof. Justin Zhan); B.S. CS (Software Engineering), North American University, GPA 3.96 (2022–2025).
- Experience: P&G Digital Accelerator at UC, Research Assistant (Jun 2026–present); UC Ph.D. Research Assistant (Aug 2025–present); UC Teaching Assistant (Jan–May 2026); NAU Research Center RA (Dec 2023–May 2025); AiKYNETIX LLC, Software Engineer / Team Lead (May 2023–Aug 2025, past role — may be named).
- Public projects with repos: Multi-Agent Deep Research, Rustainer, Retail Intelligence Platform, GCP College Inquiry Chatbot, Snowflake Financial Analytics, JARVIS study, RAG Assistant, DocuParse, Prompt2Clip, Recommender Systems Security, and others listed in the résumé.
- Recognition: ACM Club president; $100,000 merit scholarship (NAU); fully funded Ph.D.; hackathons (UTSA 2023, Rice Datathon 2023, HackRice 2024, TidalHack 2025).
- Public contact: sataromk@mail.uc.edu, linkedin.com/in/mansurbek, github.com/MansurPro.
- **Absences that must not be fabricated:** no testimonials, no publication list. Research is shown as **areas only** — no paper titles, venues, or private-repo names (confirmed).

## Product Principles
1. Research first, engineering right behind — never one without the other.
2. Every claim traces to the public résumé or a public repo.
3. Reachable in one click from anywhere: email, LinkedIn, GitHub, résumé.
4. 3D serves the idea (models, structure, security), never decoration that slows reading.

## Accessibility & Inclusion
WCAG AA contrast, keyboard navigable, prefers-reduced-motion respected, content fully readable without WebGL.
