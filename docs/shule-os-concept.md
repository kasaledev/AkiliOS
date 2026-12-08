# Shule OS

**The learning operating system for Tanzanian secondary schools.**
Concept document · Form 1–4 (CSEE / NECTA aligned) · Kiswahili ⇄ English · offline-first

---

## 1. Executive summary

Tanzania does not lack learning content. It lacks **teacher attention at scale**, and it lacks a
system that remembers what every individual student does and does not understand.

Shule OS is an agent-based "operating system" for secondary education that runs the loops no
teacher can run individually: diagnose every student against the syllabus, plan every lesson,
mark every paper, and escalate exactly the right thing to a human teacher. It is designed
first for low-end Android devices with intermittent power and prepaid data — connectivity is a
bonus, never a requirement.

---

## 2. The problem, with evidence

| Evidence | Source |
|---|---|
| **74.65%** of 2024 CSEE candidates failed Basic Mathematics | [NECTA CIRA report, Basic Mathematics 2024](https://www.necta.go.tz/publications/Performance%20Analysis%20Books/Candidates'%20Item%20Response%20Analysis%20(CIRA)%20Reports%20/CSEE/2024/041_BASIC%20MATHEMATICS.pdf) |
| Maths pass rate has averaged **~19–21%** across an eight-year window | [Trends and Predictive Analysis of Mathematics Performance in CSEE](https://journals.iaa.ac.tz/index.php/acai/article/download/455/147/131) |
| Teacher shortage, low digital literacy, unreliable power and connectivity in rural schools | [Policy Forum TZ, 2025](https://www.policyforum-tz.org/blog/2025-05-19/use-digital-technologies-enhance-education-tanzania-challenges-and-strategic) |
| Public primary/secondary schools face a shortage of technological equipment | same |

Two structural facts make the failure *systemic*, not individual:

1. **Class sizes of 50–70+** mean one teacher cannot diagnose 62 students individually. Whole-class
   teaching proceeds even when half the room has a blocking misconception.
2. **NECTA already publishes item-level analysis (CIRA)** of exactly which questions candidates
   fail, and why. Almost nobody is turning that into a per-student intervention.

So the raw materials exist — syllabus, past papers, item analysis, teachers — but there is no
*system* connecting them per student, per topic, per week.

---

## 3. The insight

> The binding constraint in Tanzanian secondary education is **teacher attention**, not content.

Any product that only *delivers content* (notes, videos, past papers) competes with free PDFs
already circulating on WhatsApp. The defensible product is the one that **diagnoses, plans,
marks, and hands the teacher a decision**.

---

## 4. What Shule OS is

An "operating system" is not branding — it names a real architecture in which content, state and
agents are managed by a common kernel rather than by separate apps.

| OS layer | Shule OS equivalent | Why it matters |
|---|---|---|
| **Kernel** | The **mastery graph**: every syllabus objective × every student's evidence of mastery | One source of truth shared by all agents; survives offline |
| **Filesystem** | **Content packs** stored on device: syllabus, notes, NECTA past papers 2010–2024, CIRA item analysis (~100 MB/subject) | Downloaded once over Wi-Fi; the app is fully usable with no data |
| **Scheduler** | **Offline sync queue** — operations queued locally, flushed as kilobyte deltas when a bar of signal appears | Works on 2G; no action ever lost or blocked by connectivity |
| **Processes** | The **six agents** below, each with a trigger, scoped permissions, and a human handoff point | Agents are inspectable and bounded, not an unbounded chatbot |
| **I/O** | Kiswahili ⇄ English UI, voice for low-literacy users, **USSD/SMS** for feature phones | Reaches the actual device fleet in use |
| **Permissions** | Teachers own their class graph; students own their own record; generated exam papers are gated behind a teacher | Safety and privacy built into the model, not bolted on |

---

## 5. The agents

Each agent is a **bounded process**: a trigger, a scope, an output, and a human escalation point.
None of them is allowed to act as an unsupervised authority over grades.

### 5.1 Mwalimu — the Tutor agent
- **Trigger:** student starts a session (Leo) or opens chat.
- **Does:** Socratic tutoring grounded strictly in the on-device content pack. Code-switches
  between Kiswahili and English the way a real Tanzanian teacher does. Never answers outright
  when a hint will unlock the step; asks the next question instead.
- **Offline:** runs on a small on-device model (1–3B, quantised). Falls back to a deterministic
  syllabus explanation library when the device cannot run a model.
- **Escalates to:** Uchunguzi (diagnosis) on every submitted answer.

### 5.2 Uchunguzi — the Diagnosis agent
- **Trigger:** every answer, in chat or in a drill.
- **Does:** maps the response to a syllabus objective *and* a **named misconception** (e.g.
  "distributes the negative sign", "treats dependent events as independent"), cross-referenced
  against NECTA CIRA item-response patterns for that topic. Produces a mastery update, not just
  a score.
- **Why CIRA matters:** the same item errors repeat year after year nationally. The agent knows
  *which* wrong answer implies *which* gap — that is the difference between "6/10" and
  "Musa confuses compound with simple interest".

### 5.3 Mpango — the Planner agent
- **Trigger:** daily, on open; re-plans after every diagnosis.
- **Does:** produces a session sized for a real gap in a Tanzanian student's day — 15 minutes on
  the matatu, one study period, the week before mocks — weighted toward blocking misconceptions
  and the exam calendar. Always resume-able from where the student stopped.

### 5.4 Mwalimu Msaidizi — the Teacher copilot
- **Trigger:** teacher opens the class dashboard.
- **Does:** three jobs, each ending in a decision the teacher makes:
  1. **Cluster** — "12 of your 62 students are blocked by *sign errors when expanding
     brackets*; 9 by *Pythagoras on non-right triangles*."
  2. **Remediate** — a 20-minute group activity for Friday, syllabus-aligned, printable.
  3. **Plan** — a full lesson plan mapped to the syllabus objective and prior knowledge gaps.
- **Guardrail:** the teacher approves; the copilot never posts, publishes or grades.

### 5.5 Mtayarishaji — the Examiner agent
- **Trigger:** teacher requests a mock or a term test.
- **Does:** generates a NECTA-format paper + marking scheme, weighted to the topics this
  particular class keeps failing, drawing from the past-paper pack. Papers are **teacher-gated**:
  students never see the generator.

### 5.6 Mlezi — the Guardian agent
- **Trigger:** weekly.
- **Does:** a two-line summary sent by **SMS/USSD** to parents who have a feature phone and no
  data: attendance of study sessions, strongest/weakest topic, one action to support at home.
- **Why it matters:** in most Tanzanian households the person who decides whether study time
  happens is reachable only by SMS.

---

## 6. Architecture

### 6.1 Local-first
- **Client:** PWA (and later a thin Android shell) — React + TypeScript, SQLite/IndexedDB store.
- **Model tiers:**
  - *Tier A (budget device):* deterministic syllabus explanation library + retrieval over the
    content pack. No model required; the product is still useful.
  - *Tier B (≥3 GB RAM):* on-device 1–3B quantised model for tutoring and hint generation.
  - *Tier C (teacher devices, online):* cloud LLM for lesson plans and mock papers, always
    grounded (RAG) over the content pack with citations to the syllabus objective.
- **Grounding rule:** every generated explanation must cite a syllabus objective and a content-pack
  source. No citation, no answer — this is the primary defence against hallucinated curriculum.

### 6.2 Sync protocol
- All state changes become **operations** (small, idempotent, ordered) in a local queue.
- On connection: flush deltas, typically **< 5 KB** per day of study, tolerating 2G and flaky edge.
- Conflict policy: server merges on the mastery graph (evidence is append-only; recency wins for
  session state).

### 6.3 Degraded modes
| Available | Experience |
|---|---|
| None (no data at all) | Full tutoring, drills, mastery map, mock papers from local pack |
| 2G, occasional | Sync of study records; teacher dashboards refresh |
| Wi-Fi (school/lab) | Content pack updates, cloud LLM for lesson/mock generation |
| Feature phone only | USSD menu + SMS summaries (Mlezi), SMS quiz loop |

---

## 7. Data assets & moat

1. **Syllabus objective graph** for Form 1–4, decomposed to assessable objectives (TIE syllabus).
2. **NECTA past papers 2010–2024**, item-coded to objectives, with mark schemes.
3. **CIRA item-response analysis** — national error patterns per item, the backbone of the
   diagnosis agent.
4. **Mastery evidence store** — anonymised, per-class, per-topic, growing with use.

Generic LLMs have none of this alignment. Rebuilding it for Tanzania is real, slow work —
that is the moat.

---

## 8. Differentiation

| | Content | Per-student diagnosis | Teacher decision support | Works offline | Kiswahili-first |
|---|---|---|---|---|---|
| Past-paper apps / PDF collections | ✓ | ✗ | ✗ | ✓ | ✗ |
| Shule Direct | ✓ | partial | partial | partial | ✓ |
| Generic ChatGPT | ✓ | ✗ | ✗ | ✗ | partial |
| **Shule OS** | ✓ | **✓ (CIRA-grounded)** | **✓ (cluster → plan → mock)** | **✓ (core)** | **✓** |

---

## 9. Sustainability & go-to-market

- **B2B2G first:** Ministry/Regional education authorities and school licences — the CIRA/NECTA
  alignment speaks the Ministry's own language.
- **Teacher premium tier:** unlimited mock generation, class analytics, printable remediation packs.
- **Telco zero-rating** for the student tier (Vodacom/Tigo routes) to remove the data cost barrier.
- **Distribution:** teacher colleges and existing teacher networks; the copilot is the wedge
  because it saves hours in week one.

**Adoption principle: teacher-augmenting, never teacher-replacing.** That is both the ethics and
the go-to-market, since unions and the Ministry are the adoption gate.

---

## 10. Risks & mitigations

| Risk | Mitigation |
|---|---|
| Hallucinated curriculum content | Grounded generation over the content pack; mandatory citation of syllabus objective; Tier A fallback has no generation at all |
| Cheating on homework | Formative, low-stakes mode; Examiner agent is teacher-gated and excluded from self-study |
| Teacher resistance / job threat | Copilot framing; teacher approves every artefact; positioned as marking/planning labour, not judgement |
| Device too weak for a model | Tier A deterministic path keeps the full loop working |
| Data privacy (Tanzania PDPA 2022) | Student-owned records, minimal collection, school-level aggregation for dashboards, no adtech |
| Cheap device fleet churn | PWA first, thin shell later; no heavy APK |

---

## 11. Roadmap

| Phase | Scope | Outcome |
|---|---|---|
| **0 — Prototype** *(this build)* | Student Leo + tutor chat + mastery map; teacher clusters + remediation + mock generator; Kiswahili/English; offline sync simulation | Demonstrable product thesis, no backend |
| **1 — Pilot (1–2 schools)** | Real content packs for 4 core subjects; TIE syllabus v1; teacher accounts; SMS summaries | 2 classes, one term, pre/post diagnostic |
| **2 — Offline hardening** | On-device model integration (WebLLM/llama.cpp), Android shell, USSD gateway | Works with zero data |
| **3 — Scale** | NECTA item bank full coverage, ministry alignment, telco zero-rating | District-level rollout |

**North-star metric:** change in CSEE pass rate for pilot cohorts versus matched control, by subject.
**Leading indicators:** weekly active study minutes, misconception-blockage rate (share of students
carrying a blocking misconception for >2 weeks), teacher prep hours saved, plan→mock conversion.

---

## 12. The prototype

Run it:

```bash
cd shule-os
npm install
npm run dev
```

**In scope**
- **Student surface:** *Leo* (today's 15-minute session), *Mwalimu* (Socratic tutor chat with
  live diagnosis), *Mastery map* (topic strength vs syllabus).
- **Teacher surface:** *Darasa* (misconception clusters with NECTA CIRA-style item evidence),
  one-click **remediation plan** and **NECTA-format mock paper** for the weakest cluster,
  syllabus-aligned **lesson plan** generator.
- **System:** Kiswahili ⇄ English toggle, connectivity toggle with a visible **sync queue**
  (byte-sized deltas draining when back online), content-pack storage meter, SMS guardian
  summary preview.

**Simulated by design (documented honestly)**
- The agent "brain" is a deterministic rules engine over a seeded knowledge base so the demo
  runs offline with no API key. The `agents/` module is written behind an adapter interface so a
  real on-device or cloud model can be dropped in without touching the UI.
- The class roster, student names and CIRA-style figures are realistic seeded data, not real
  school records.

**Deliberately out of scope:** native APK, real on-device inference, voice I/O, live USSD
gateway, backend sync server.
