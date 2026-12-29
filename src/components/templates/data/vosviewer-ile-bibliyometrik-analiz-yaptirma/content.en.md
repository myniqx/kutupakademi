# Bibliometric Analysis Consulting with VOSviewer

**Bibliometric analysis** is a quantitative research method that maps academic literature using indicators such as publication volume, citations, co-citations, co-authorship, and keyword co-occurrence. **VOSviewer**, developed by CWTS at Leiden University, is a free software tool for constructing and visualizing high-resolution bibliometric networks, overlay timelines, and density maps.

**When is this method used?**

- When you need to quantify publication trends, emerging topics, and research gaps across hundreds or thousands of studies
- When identifying the most influential authors, journals, institutions, and countries in a scientific field
- When visualizing citation, co-citation, bibliographic coupling, or international co-authorship networks
- When strengthening a thesis literature review or systematic mapping paper with reproducible network visualizations

If your objective is to statistically pool quantitative effect sizes across primary studies rather than map publication networks, [meta-analysis](/en/meta-analiz-yaptirma) is the right approach. When your focus is in-depth thematic coding of textual data, see our [qualitative data analysis](/en/nitel-veri-analizi-yaptirma) service page.

## 1. What Is Bibliometric Analysis and What Does It Reveal?

Rather than summarizing large corpora manually, bibliometric analysis offers a structured, reproducible overview of scientific production ([Donthu, Kumar, Mukherjee, Pandey, & Lim, 2021](https://doi.org/10.1016/j.jbusres.2021.04.070)). The methodology rests on two complementary pillars:

- **Performance analysis:** Profiles a discipline's output through annual publication counts, citation impact, h-index distributions, and leading authors, journals, institutions, and countries.
- **Science mapping:** Visualizes structural relationships among publications, authors, and keywords as clusters and weighted links, uncovering the intellectual and conceptual structure of a field ([Zupic & Čater, 2015](https://doi.org/10.1177/1094428114562629)).

### Core Benefits for Researchers

- **Topic density and gap detection:** Clearly separates saturated themes from newly emerging research fronts.
- **Collaboration structure:** Maps national and international co-authorship communities and institutional hubs.
- **Evidence-based positioning:** Supports journal targeting, grant proposals, and dissertation framing with quantitative literature evidence.

## 2. Step-by-Step Workflow in VOSviewer

Producing peer-review-ready network maps depends on a transparent, documented workflow before launching visualization ([van Eck & Waltman, 2010](https://doi.org/10.1007/s11192-009-0146-3)):

### 2.1 Search Strategy and Database Export

Define precise Boolean search strings (`AND`, `OR`, exact phrases) aligned with your research question. Export records from Web of Science Core Collection (*Full Record and Cited References*, plain text `.txt`) or Scopus (`.csv` with citation, bibliographical, and keyword fields checked). Record the exact search date, document types, and language filters for transparent reporting.

### 2.2 Data Cleaning, Sample Search Strings, and Thesaurus Template (`thesaurus_terms.txt`)

Peer-reviewed mapping studies require sharing your exact Boolean query in the Methods section. Below is an illustrative query syntax for AI in higher education:

- **Web of Science (Topic):** `TS=(("artificial intelligence" OR "generative AI") AND ("higher education" OR "university students"))`
- **Scopus (Title-Abs-Key):** `TITLE-ABS-KEY(("artificial intelligence" OR "generative AI") AND ("higher education" OR "university students"))`

Raw database exports often split identical concepts across singular/plural forms, abbreviations (*"AI"* vs. *"artificial intelligence"*), or inconsistent author initials. A tab-delimited two-column `thesaurus_terms.txt` file merges synonyms cleanly before clustering:

| `label` (Raw Term) | `replace by` (Standardized Term) |
| :--- | :--- |
| `ai` | `artificial intelligence` |
| `artificial intelligences` | `artificial intelligence` |
| `e-learning` | `online learning` |
| `higher-education` | `higher education` |

### 2.3 Network Configuration, Counting Method, and Thresholds

Inside VOSviewer, select **Create a map based on bibliographic data** and load your cleaned export. After choosing the analysis type and unit, **Fractional counting** is typically preferred over **Full counting** so heavily co-authored papers do not distort network weights. Select minimum occurrence or citation thresholds that keep clusters legible and theoretically informative.

### 2.4 Visualization and Academic Reporting

VOSviewer generates three core map views: **Network Visualization** (colored thematic clusters), **Overlay Visualization** (temporal evolution by average publication year), and **Density Visualization** (concentration hotspots). Every map is reported alongside cluster counts, Total Link Strength metrics, threshold rationale, and substantive literature interpretation.

![Step-by-step VOSviewer bibliometric analysis workflow: data collection, thesaurus cleaning, network mapping, and reporting](./image-3.webp)

## 3. Core Bibliometric Mapping Methods

The matrix below summarizes the five primary mapping techniques supported in VOSviewer and when each is most appropriate:

| Method | Unit of Analysis | Core Question | Best Research Use Case |
| :--- | :--- | :--- | :--- |
| **Citation Analysis** | Documents, authors, journals | Which works or scholars receive the most direct citations? | Identifying seminal papers and core publication outlets |
| **Co-citation Analysis** | Cited references | Which two foundational works are frequently cited together? | Mapping the historical and intellectual foundations of a field |
| **Bibliographic Coupling** | Current publications | Which recent studies share overlapping reference lists? | Detecting active research fronts and emerging sub-fields |
| **Keyword Co-occurrence** | Author / index keywords | Which terms appear together across publications? | Mapping conceptual themes and tracking topic evolution |
| **Co-authorship** | Authors, institutions, countries | Who collaborates with whom across the literature? | Analyzing scholarly communities and international partnerships |

![VOSviewer bibliometric analysis methods overview: citation, co-citation, keyword co-occurrence, and co-authorship networks](./image-5.webp)

### Citation vs. Co-citation Analysis

Citation analysis counts direct references to a document, naturally favoring older publications that have had more time to accumulate citations. Co-citation analysis tracks how frequently two references appear together in later bibliographies, making it ideal for mapping foundational schools of thought.

### Keyword Co-occurrence vs. Bibliographic Coupling

Keyword co-occurrence directly visualizes conceptual clusters and shifts in terminology across time. Bibliographic coupling links recent papers through shared bibliographies, allowing researchers to identify nascent topics even before those papers accumulate large citation counts.

## 4. Comparing VOSviewer with Other Bibliometric Software

Depending on your journal requirements, [**VOSviewer**](https://www.vosviewer.com/) can be used standalone or paired with complementary quantitative packages ([Aria & Cuccurullo, 2017](https://doi.org/10.1016/j.joi.2017.08.007)):

| Software | Primary Strength | Key Limitation | When to Choose |
| :--- | :--- | :--- | :--- |
| **VOSviewer** | Free, intuitive UI, publication-grade network/overlay/density maps | Limited built-in descriptive performance tables | High-clarity cluster maps and dissertation/article visuals |
| **R (`bibliometrix` / Biblioshiny)** | Rich performance metrics, thematic evolution, Lotka/Bradford laws | Large network layouts are less flexible than VOSviewer | Comprehensive descriptive tables paired with VOSviewer maps |
| **CiteSpace** | Citation burst detection and timeline visualizations | Steeper learning curve and high parameter sensitivity | Identifying sudden citation surges and historical turning points |
| **Gephi** | Advanced graph metrics (centrality, modularity) and custom styling | Does not import raw WoS/Scopus files directly | Customized large-scale social network metrics and styling |

## 5. Who Benefits and Scope of Consulting

This service supports **master's and doctoral candidates** strengthening thesis literature chapters, **academics** preparing scoping or mapping manuscripts for international journals, and **research teams** building evidence-based grant proposals.

**What our consulting covers:**

- Designing reproducible search queries and inclusion/exclusion criteria for Web of Science, Scopus, Dimensions, or PubMed
- Cleaning bibliographic records and constructing custom `thesaurus` standardization files
- Justifying analysis types, counting methods (*full* vs. *fractional*), and threshold cutoffs
- Generating high-resolution network, overlay, and density maps alongside APA 7-ready methods and findings write-ups (for broader thesis planning, visit our [academic consulting](/en/akademik-danismanlik) page)

## 6. Frequently Asked Questions (FAQ)

### Is bibliometric analysis a qualitative or quantitative method?

It is fundamentally a **quantitative research method** built on publication counts, citation links, total link strength, and keyword frequencies. However, labeling clusters and synthesizing what thematic groupings mean for the discipline requires expert qualitative domain interpretation.

### Should I use Web of Science or Scopus data in VOSviewer?

VOSviewer reads both databases natively. Scopus often offers broader journal coverage across social sciences, business, and health, whereas Web of Science provides strict journal indexing criteria. If merging both databases, standardize fields and remove duplicates (e.g., via R `bibliometrix`) before mapping.

### Why is a thesaurus file essential in VOSviewer mapping?

Without thesaurus cleaning, variants such as *"machine learning"*, *"Machine Learning"*, and *"ML"* appear as separate nodes, fragmenting clusters and distorting link strength. A well-curated thesaurus file significantly improves both visual clarity and methodological rigor.

### How many publications are needed for a reliable map?

While there is no rigid minimum, a corpus of at least **150–200 publications** is generally recommended for stable clustering ([Donthu et al., 2021](https://doi.org/10.1016/j.jbusres.2021.04.070)). Narrow emerging niches with 50–100 papers can still be mapped if threshold limitations are stated transparently in the methods section.

### How should VOSviewer results be reported in a peer-reviewed paper?

Your methods section should document the database, exact Boolean query, search date, inclusion/exclusion flow, final cleaned record count, VOSviewer version, counting method, and thresholds. Your results section should interpret each cluster's theme, link strength, and scholarly implications rather than inserting figures without synthesis.

### Is VOSviewer free, and which operating systems does it support?

Yes, **VOSviewer** is completely free to download from Leiden University's official CWTS website. Built on Java, it runs smoothly on Windows, macOS, and Linux.

## 7. Expert VOSviewer Support and Next Steps

A flawed Boolean string, uncleaned synonym nodes, or unjustified threshold choices are among the most common reasons reviewers request major revisions on mapping manuscripts. At Kutup Akademi, our all-doctoral team of research methods and data analysis specialists guides every stage—from database export and thesaurus cleaning to publication-ready VOSviewer maps, R `bibliometrix` performance tables, and transparent academic reporting—delivering a fast, reliable, and seamless experience.

If your research topic, target database, and timeline are ready, share your scope to receive a tailored quote within 24 hours via our [free price quote form](/en/fiyat-talebi). For quick guidance on database choice, corpus size, or scheduling, message our team directly on [WhatsApp](https://wa.me/905078334417).

## References

- Aria, M., & Cuccurullo, C. (2017). bibliometrix: An R-tool for comprehensive science mapping analysis. *Journal of Informetrics*, 11(4), 959–975. https://doi.org/10.1016/j.joi.2017.08.007
- Donthu, N., Kumar, S., Mukherjee, D., Pandey, N., & Lim, W. M. (2021). How to conduct a bibliometric analysis: An overview and guidelines. *Journal of Business Research*, 133, 285–296. https://doi.org/10.1016/j.jbusres.2021.04.070
- van Eck, N. J., & Waltman, L. (2010). Software survey: VOSviewer, a computer program for bibliometric mapping. *Scientometrics*, 84(2), 523–538. https://doi.org/10.1007/s11192-009-0146-3
- Zupic, I., & Čater, T. (2015). Bibliometric methods in management and organization. *Organizational Research Methods*, 18(3), 429–472. https://doi.org/10.1177/1094428114562629
