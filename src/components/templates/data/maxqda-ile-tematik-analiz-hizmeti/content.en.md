# Thematic Analysis Consulting with MAXQDA

**Thematic analysis** is a systematic qualitative research method for identifying, coding, interpreting, and reporting patterns of meaning across interview transcripts, focus groups, open-ended responses, and documents ([Braun & Clarke, 2006](https://doi.org/10.1191/1478088706qp063oa)). **[MAXQDA](https://www.maxqda.com/)** is a dedicated qualitative and mixed-methods software platform for organizing, coding, and visualizing text, PDF, image, and audio-video data within one reproducible project ([Kuckartz & Rädiker, 2019](https://doi.org/10.1007/978-3-030-15671-8)).

**When is this method most appropriate?**

- When you need to uncover shared participant experiences, perspectives, and meanings across interviews or focus groups
- When your research question asks *"how do participants experience, interpret, or navigate this phenomenon?"*
- When you want a theoretically flexible yet rigorous coding framework with a clear audit trail
- When working with multiple transcripts that benefit from structured codebooks, matrices, and visual theme maps

To compare broader qualitative designs (content analysis, phenomenology, discourse analysis, COREQ/SRQR reporting), see our [qualitative data analysis consulting](/en/nitel-veri-analizi-yaptirma) page.

## 1. Coding and Data Preparation Workflow in MAXQDA

Peer-review-ready qualitative findings begin with disciplined project setup and transparent documentation before deep interpretation starts:

### 1.1 Preparing and Importing Your Dataset

- **Anonymization and clean formatting:** Strip identifying personal or institutional details, assign consistent participant IDs (`P1, P2...`), and verify clean `.docx` or `.pdf` transcript formatting.
- **Document groups and attributes:** Organize files inside the **Document System** by cohort, role, site, or collection mode, and attach timestamps to audio or video recordings where relevant.
- **Analytic memos:** Capture early observations, methodological decisions, and reflexive notes as *Document Memos* right from your first read-through to build an auditable trail.

### 1.2 Coding Approaches and Core MAXQDA Tools

Coding links meaningful segments of raw data to conceptual labels aligned with your research questions. MAXQDA supports three complementary coding practices:

- **Open and *in-vivo* coding:** Label passages inductively using descriptive phrases or participants' exact wording (*in-vivo*) without forcing premature categories.
- **Hierarchical code system (*Code System*):** Structure parent codes, subcodes, and color schemes while documenting exact inclusion/exclusion rules inside each *Code Memo*.
- **Lexical search and autocoding:** Rapidly locate key concepts across large corpora, followed by careful manual review to verify contextual fit.

### 1.3 MAXQDA Visualization and Analytical Displays

Visual displays allow readers and reviewers to inspect patterns across participants rather than relying solely on isolated quotes:

| MAXQDA Tool | Analytical Function | Practical Reporting Use |
| :--- | :--- | :--- |
| **Code Matrix Browser** | Displays code frequencies across documents or participant groups in a visual matrix | Comparing which subthemes dominate across demographic or institutional groups |
| **Code Relations Browser** | Shows how frequently two codes co-occur within the same or adjacent segments | Evidencing conceptual overlap and linkages between themes |
| **MAXMaps** | Builds customizable concept maps and hierarchical theme network diagrams | Publication-grade theme/subtheme figures for theses and journal articles |
| **Summary Grid & Tables** | Condenses coded segments per participant and topic into structured grids | Cross-case comparison matrices and concise theme summaries |
| **Intercoder Agreement** | Computes agreement metrics (e.g., Kappa) across multiple coders on shared segments | Documenting coding consistency in codebook-driven team projects |

## 2. Two Foundational Frameworks Applied in MAXQDA

Two methodological frameworks anchor most peer-reviewed qualitative manuscripts: **Braun and Clarke's (2006) six-phase process** and **Attride-Stirling's (2001) thematic networks approach**.

## 2.1 Braun and Clarke (2006) Six-Phase Thematic Analysis (With Worked Examples)

Widely cited across psychology, education, healthcare, and social sciences, this iterative reflexive thematic analysis framework moves systematically from raw transcripts to analytical narrative ([Braun & Clarke, 2006](https://doi.org/10.1191/1478088706qp063oa); [Braun & Clarke, 2021](https://doi.org/10.1080/14780887.2020.1769238)). Below, each phase is illustrated through a worked example of 15 interviews on *work-life balance among remote teachers* in MAXQDA:

### Phase 1: Familiarizing Yourself with Your Data

Instead of coding immediately, transcribe recordings accurately, read every transcript holistically at least twice, and log early analytical impressions to grasp context and recurring tensions.

* **Concrete Example:** After importing all 15 teacher transcripts into MAXQDA's **Document System**, the researcher notices repeated complaints about late-evening parent messages and logs a **Document Memo** (*"after-hours availability pressure recurs across multiple cases"*), summarizing dense passages with the **Paraphrase** tool.

### Phase 2: Generating Initial Codes

Identify the smallest meaningful text segments relevant to the research question and assign concise conceptual codes, documenting clear inclusion rules inside each **Code Memo**.

* **Concrete Example:** Participant P4's statement *"I feel guilty whenever I ignore a parent's WhatsApp message at 10 p.m."* is coded inside **Code System** as `after_hours_message_pressure` and `emotional_guilt`, while remarks about household noise are tagged as `lack_of_workspace`.

### Phase 3: Searching for Candidate Themes

Review all initial codes together and cluster related labels into broader candidate themes and subthemes without discarding uncertain codes prematurely (keep ambiguous codes in a temporary holding group).

* **Concrete Example:** Using **MAXMaps**, `after_hours_message_pressure`, `weekend_lesson_prep`, and `screen_fatigue` are grouped under a candidate theme called **"Blurring of Boundaries,"** while `lack_of_workspace` and `unstable_internet` cluster into **"Home Infrastructure Constraints."**

### Phase 4: Reviewing Themes

Check candidate themes at two levels: internal coherence across coded extracts within each theme, and overall accuracy across the entire dataset. Merge overlapping themes and refine weakly supported clusters.

* **Concrete Example:** Running MAXQDA's **Code Relations Browser** reveals that *"Screen Fatigue"* appears in only two transcripts and heavily overlaps with *"Blurring of Boundaries."* Rather than standing alone, it is integrated as a subtheme (*"Digital Exhaustion"*) under the main theme.

### Phase 5: Defining and Naming Themes

Write a crisp scope statement specifying each theme's central organizing concept, boundaries, and connection to the research question, then craft concise, evocative final titles.

* **Concrete Example:** *"Blurring of Boundaries"* is refined into **"Always-On Expectations: When Home Becomes the Classroom,"** and three compelling extracts (`P2`, `P4`, `P11`) are selected via the **Summary Grid**.

### Phase 6: Producing the Report

Weave thematic analysis claims, verbatim participant quotes, MAXQDA visual displays, and scholarly literature into one coherent argument directly answering the research questions.

* **Concrete Example:** In the Findings section, the researcher introduces **"Always-On Expectations,"** displays its distribution across public vs. private school teachers via a *Code Matrix Browser* table, and interprets P4's verbatim quote alongside boundary-management literature.

![Six-phase Braun and Clarke 2006 thematic analysis workflow diagram in MAXQDA](./image-1.webp)

## 2.2 Attride-Stirling (2001) Thematic Network Method (With Worked Examples)

[Attride-Stirling (2001)](https://doi.org/10.1177/146879410100100307) details a structured six-step thematic analysis procedure that translates textual data into a three-tier visual network (**Basic Themes → Organizing Themes → Global Theme**). Below is how each step works in a sample study of *master's students' thesis-writing challenges*:

### Step 1: Coding the Material

Design an explicit coding framework grounded in your research questions or theory, then dissect all transcripts into meaningful text segments and code them systematically in MAXQDA.

* **Concrete Example:** Across 18 graduate interviews, *"I can barely get 15 minutes with my advisor once a month"* is tagged `limited_advisor_access`, whereas *"I had no idea where to start reading SPSS output tables"* is coded `statistical_skill_gap`.

### Step 2: Identifying Themes

Re-read all coded extracts under each code to abstract salient, distinct statements that capture shared patterns while remaining faithful to participant accounts.

* **Concrete Example:** Reviewing 24 extracts under `limited_advisor_access` and `delayed_feedback` distills a clear premise: *"Slow supervisory feedback stalls thesis momentum."*

### Step 3: Constructing the Thematic Networks

Arrange the refined themes into three hierarchical tiers and draw the visual web inside **MAXMaps**:

- **Basic Themes:** Lowest-order concrete premises derived directly from coded segments (*Example:* *"Limited advisor access,"* *"Formatting guideline ambiguity,"* *"Statistical analysis anxiety"*).
- **Organizing Themes:** Middle-order clusters uniting related basic themes around shared principles (*Example:* The first two basic themes merge into **"Institutional & Supervisory Barriers,"** while the third anchors **"Methodological Support Needs"**).
- **Global Theme:** A macro claim encapsulating the core answer to the research question (*Example:* **"Structural Drivers of Graduate Thesis Burnout"**).

### Step 4: Describing and Exploring Thematic Networks

Return to the raw transcripts using the network as a map, walking readers through each organizing theme and its supporting basic themes with direct verbatim evidence.

* **Concrete Example:** While unpacking **"Institutional & Supervisory Barriers,"** the researcher pulls verbatim extracts from `P7` and `P14` using MAXQDA's **Retrieved Segments** window to substantiate every link shown in the diagram.

### Step 5: Summarizing the Thematic Network

Distill each completed network into a tight summary statement highlighting the principal patterns so readers never lose sight of the overarching takeaway.

* **Concrete Example:** The network is summarized in one clear statement: *"Thesis delays stem less from individual motivation than from the combined effect of irregular supervisory feedback, ambiguous formatting rules, and limited statistical mentoring."*

### Step 6: Interpreting Patterns

Bring the summarized thematic analysis networks back together with your original research questions and existing theory to formulate high-level scholarly interpretations and practical recommendations.

* **Concrete Example:** The global theme **"Structural Drivers of Graduate Thesis Burnout"** is compared against international doctoral supervision studies to propose concrete institutional mentoring workshops and transparent review timelines.

![Attride-Stirling 2001 thematic network hierarchy diagram in MAXQDA thematic analysis](./image-2.webp)

### 2.3 Comparing Braun & Clarke vs. Attride-Stirling

| Criterion | Braun & Clarke (2006 / 2021) | Attride-Stirling (2001) |
| :--- | :--- | :--- |
| **Analytical structure** | Six-phase flexible, iterative (reflexive) workflow | Three-tier hierarchical web (*Basic → Organizing → Global*) |
| **Primary emphasis** | Interpretive narrative and shared patterns of meaning | Visual mapping of structural links across thematic layers |
| **Key MAXQDA features** | *Code System*, *Memos*, *Summary Grid*, *Code Matrix* | *MAXMaps* hierarchical network layouts and *Code Relations* |
| **Best fit** | Deep experiential, perceptual, and process inquiries | Multi-layered studies benefiting from schematic network figures |

## 3. Scope of Consulting and Quality Standards

Methodological transparency matters just as much as software proficiency during thesis defense or peer review. Our applied MAXQDA consulting includes:

- Selecting and justifying the right framework (Braun & Clarke, Attride-Stirling, or qualitative content analysis) for your research question
- Setting up your MAXQDA project architecture, document groups, *Document Variables*, and structured codebook
- Documenting coding decisions with a clear audit trail and producing high-resolution *MAXMaps* and *Code Matrix* visuals
- Aligning your methods and findings write-up with COREQ/SRQR checklists and APA 7 standards (if your study also requires quantitative literature mapping, see [VOSviewer bibliometric analysis](/en/vosviewer-ile-bibliyometrik-analiz-yaptirma); for broader dissertation planning, explore [academic consulting](/en/akademik-danismanlik))

## 4. Frequently Asked Questions (FAQ)

### How do you perform thematic analysis in MAXQDA?

Cleaned and anonymized transcripts are imported into MAXQDA, coded systematically inside the *Code System* with documented codebook definitions, grouped into coherent themes, visualized via *Code Matrix Browser* and *MAXMaps*, and reported with supporting verbatim quotes.

### How many interviews or documents are needed for a MAXQDA project?

Qualitative research has no universal fixed sample size; adequacy depends on research scope, data richness, and thematic saturation. Many theses include 10–25 in-depth interviews, whereas focused phenomenological designs may use fewer and multi-group comparisons may require more.

### Is intercoder agreement (Kappa) mandatory in reflexive thematic analysis?

No. [Braun and Clarke (2021)](https://doi.org/10.1080/14780887.2020.1769238) note that researcher subjectivity is an analytic resource in reflexive work, so Kappa is not required. However, for structured codebook designs or journals explicitly requesting coder consistency, MAXQDA's *Intercoder Agreement* module provides transparent agreement metrics.

### Which other qualitative methods can be run in MAXQDA?

Beyond thematic coding, MAXQDA supports qualitative content analysis, grounded theory, phenomenological inquiry, discourse analysis, narrative analysis, and mixed-methods integration combining qualitative themes with quantitative document variables.

### How can MAXQDA results be defended effectively during peer review?

Listing raw codes or inserting a word cloud is insufficient. Reviewers expect explicit codebook definitions, transparent rationale linking codes to themes, reflexive memos forming an audit trail, compelling verbatim extracts, and honest discussion of deviant cases.

## 5. Expert MAXQDA Thematic Analysis Support

Ad-hoc coding without a codebook, thin theme summaries, or presenting word clouds as analytical findings are among the fastest triggers for major revisions in qualitative peer review. At Kutup Akademi, our all-doctoral team of qualitative research and data analysis specialists supports every stage—from MAXQDA project setup and codebook design to publication-ready *MAXMaps* / *Code Matrix* visuals and transparent COREQ/SRQR-aligned reporting—ensuring a fast, rigorous, and seamless workflow.

If your transcripts, scope, and timeline are ready, share your project details to receive a tailored quote within 24 hours via our [free price quote form](/en/fiyat-talebi). For quick guidance on transcript preparation, coding frameworks, or turnaround times, reach our specialists directly on [WhatsApp](https://wa.me/905078334417).

## References

- Attride-Stirling, J. (2001). Thematic networks: An analytic tool for qualitative research. *Qualitative Research*, 1(3), 385–405. https://doi.org/10.1177/146879410100100307
- Braun, V., & Clarke, V. (2006). Using thematic analysis in psychology. *Qualitative Research in Psychology*, 3(2), 77–101. https://doi.org/10.1191/1478088706qp063oa
- Braun, V., & Clarke, V. (2021). One size fits all? What counts as quality practice in (reflexive) thematic analysis? *Qualitative Research in Psychology*, 18(3), 328–352. https://doi.org/10.1080/14780887.2020.1769238
- Kuckartz, U., & Rädiker, S. (2019). *Analyzing qualitative data with MAXQDA: Text, audio, and video*. Springer. https://doi.org/10.1007/978-3-030-15671-8
