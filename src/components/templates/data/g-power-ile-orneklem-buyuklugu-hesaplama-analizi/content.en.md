# G*Power Sample Size Calculation: Step-by-Step Power Analysis Guide

**G\*Power sample size calculation** is the standard method for determining defensible minimum participant counts before data collection using the free statistical power analysis software developed at Heinrich Heine University Düsseldorf ([Faul, Erdfelder, Lang, & Buchner, 2007](https://doi.org/10.3758/BF03193146)). For peer-reviewed journal articles, IRB/ethics submissions, and doctoral or master's proposals, it provides transparent justification across t-tests, ANOVA, regression, correlation, and chi-square designs.

**When is statistical power analysis used?**

- When ethics committees, thesis proposals, or grant reviewers require quantitative sample size justification (*a priori* power analysis)
- When evaluating the smallest effect size detectable with an already fixed sample (*sensitivity* analysis)
- When balancing Type I (false positive) and Type II (false negative) error risks to avoid wasted fieldwork resources
- When planning minimum group sizes in experimental, quasi-experimental, or correlational studies

For choosing the right statistical test before estimating sample size, explore our [SPSS consulting service](/en/spss-danismanlik-hizmeti); for latent-variable models, see our [structural equation modeling](/en/yapisal-esitlik-modellemesi-analizi) hub.

## 1. What Is G Power and Statistical Power Analysis?

Statistical power is the probability of detecting a true population difference or relationship with your sample data ([Cohen, 1992](https://doi.org/10.1037/0033-2909.112.1.155)). Underpowered studies miss real effects (Type II error), whereas oversized samples waste time and budget while flagging trivial effects as statistically significant.

Available free from the official [G\*Power documentation and download page](https://www.psychologie.hhu.de/arbeitsgruppen/allgemeine-psychologie-und-arbeitspsychologie/gpower), the software solves for any one of four linked parameters when the other three are specified:

| Parameter | Definition | Common Reference | Practical Note |
| :--- | :--- | :--- | :--- |
| **Effect Size** | Expected magnitude of group difference or association (d, f, f², r, w) | Small / Medium / Large (e.g., d = 0.20 / 0.50 / 0.80) | Best justified from prior published studies or pilot data |
| **Alpha Level (α)** | Probability of Type I error (false positive) | Typically 0.05 (or 0.01 under multiplicity) | Stricter alpha increases required sample size |
| **Statistical Power (1 − β)** | Probability of detecting a true effect | Typically ≥ 0.80 (0.90–0.95 in clinical trials) | 0.80 corresponds to a 20% Type II error risk |
| **Sample Size (N)** | Minimum required participants | Computed by the software | Add 10–15% buffer for attrition and missing responses |

![Why G Power sample size calculation and statistical power analysis matter diagram](./image-1.webp)

## 2. Step-by-Step G*Power Sample Size Calculation Workflow

Follow these five steps to produce a complete, reproducible protocol for your thesis proposal or IRB submission ([Faul, Erdfelder, Buchner, & Lang, 2009](https://doi.org/10.3758/BRM.41.4.1149)):

### 2.1 Selecting Test Family and Statistical Test

1. Under **Test family**, choose the family matching your primary hypothesis (`t tests`, `F tests`, `χ² tests`, `z tests`, or `Exact`).
2. Under **Statistical test**, select the exact analysis (e.g., *Means: Difference between two independent means [two groups]* for an independent t-test, or *Linear multiple regression: Fixed model, R² deviation from zero* for multiple regression).

### 2.2 Setting Analysis Type, Parameters, and Exporting Protocol

1. Under **Type of power analysis**, choose **A priori: Compute required sample size** for pre-study planning.
2. In **Input Parameters**, enter tail direction (*One* or *Two-tailed*), effect size (click **Determine** to compute directly from published means/SDs or R²), α (`0.05`), power (`0.80` or `0.95`), and allocation ratio (`N2/N1 = 1`).
3. Click **Calculate**; record **Total sample size** and **Actual power**, then copy the full reproducible record from the **Protocol of power analyses** tab.

![Step-by-step G Power statistical power analysis and sample size calculation interface](./image-2.webp)

## 3. Mapping Common Research Designs to Software Menus

| Research Design | Test Family | Statistical Test Menu Option | Effect Size Metric |
| :--- | :--- | :--- | :--- |
| Two independent groups | `t tests` | Means: Difference between two independent means | Cohen's **d** (0.20 / 0.50 / 0.80) |
| Pretest–posttest (paired samples) | `t tests` | Means: Difference between two dependent means | Cohen's **dz** |
| Three or more groups (One-way ANOVA) | `F tests` | ANOVA: Fixed effects, omnibus, one-way | Cohen's **f** (0.10 / 0.25 / 0.40) |
| Repeated measures ANOVA (Group × Time) | `F tests` | ANOVA: Repeated measures, within-between interaction | Cohen's **f** |
| Multiple linear regression | `F tests` | Linear multiple regression: Fixed model, R² deviation from zero | Cohen's **f²** (0.02 / 0.15 / 0.35) |
| Bivariate correlation | `Exact` | Correlation: Bivariate normal model | Correlation **r** (0.10 / 0.30 / 0.50) |
| Categorical variables (Chi-square) | `χ² tests` | Goodness-of-fit / Contingency tables | Cohen's **w** (0.10 / 0.30 / 0.50) |

## 4. Worked Examples for Four Common Research Designs

The table below lists verified minimum sample sizes (`α = 0.05`, `1 − β = 0.80`) from G\*Power 3.1.9.7 alongside target recruitment counts incorporating a 15% attrition buffer:

| Analytical Scenario | Input Parameters | Minimum N (G\*Power) | Target N (+15% Attrition Buffer) |
| :--- | :--- | :---: | :---: |
| **Independent-Samples t-Test** *(2 groups)* | Two-tailed, `d = 0.50`, `α = 0.05`, power `0.80`, ratio `1:1` | **128** *(64 + 64)* | **151** *(76 + 75)* |
| **One-Way ANOVA** *(3 independent groups)* | Fixed effects, `f = 0.25`, `α = 0.05`, power `0.80`, 3 groups | **159** *(53 × 3)* | **188** *(63 × 3)* |
| **Multiple Linear Regression** *(4 predictors)* | `f² = 0.15`, `α = 0.05`, power `0.80`, 4 predictors | **85** | **100** |
| **Chi-Square Test of Independence** *(df = 2)* | `w = 0.30`, `α = 0.05`, power `0.80`, `df = 2` | **108** | **128** |

## 5. How to Add a 10–20% Attrition Buffer

Incomplete questionnaires, participant dropouts, and multivariate outliers routinely shrink usable sample sizes during fieldwork. To preserve statistical power, adjust your minimum N with:

> **Target Sample Size = Minimum N / (1 − Expected Attrition Rate)**

For instance, if an independent t-test requires `N = 128` and you expect 15% attrition, compute `128 / (1 − 0.15) = 128 / 0.85 ≈ 151` participants. Cross-sectional surveys typically add 10–15%, whereas longitudinal pre–post or clinical follow-up designs often budget 15–25%.

## 6. Copy-and-Paste APA 7 Reporting Template for IRB & Thesis Proposals

Adapt the template below with your exact test family, effect-size citation, and attrition plan for your ethics board or methods section:

> *"The minimum required sample size was calculated via an a priori statistical power analysis in G\*Power 3.1.9.7 (Faul et al., 2007, 2009). Assuming a medium effect size (Cohen's d = 0.50) for a two-tailed independent-samples t-test with α = 0.05 and statistical power of 0.80 (1 − β), the minimum sample size was determined as 128 participants (64 per group). Accounting for an anticipated 15% attrition and incomplete-response rate, a target sample of at least 151 participants was planned."*

**Free Printable Reference Sheet:** Download our one-page [G\*Power A Priori Parameters & IRB / APA 7 Template Card (PDF)](/resources/gpower-etik-kurul-orneklem-sablonu.pdf) for quick menu paths, attrition formulas, and ready-to-adapt English and Turkish ethics board wording.

## 7. Best Practices for Ethics Committees and Thesis Proposals

- **Justify your effect size empirically:** Rather than writing *"a medium effect was assumed"* without citation, derive your effect size from prior literature means/SDs, meta-analyses, or pilot findings.
- **Default to two-tailed tests:** Unless theory strictly rules out an effect in the opposite direction, use two-tailed testing; one-tailed assumptions draw strong reviewer scrutiny.
- **Account for attrition:** Increase the computed minimum N by 10–20% to safeguard statistical power against incomplete surveys, dropouts, and multivariate outliers.
- **Know software boundaries:** Standard menus do not directly compute power for latent SEM, CFA, or complex mediation; for measurement models, see the SEM sample size approach in our [confirmatory factor analysis](/en/blog/confirmatory-factor-analysis) guide.

## 8. Frequently Asked Questions (FAQ)

### How should a G*Power sample size calculation be reported?

Report the software version (e.g., G\*Power 3.1.9.7), test family, exact statistical test, power analysis type (*a priori*), tail direction, effect size and its literature rationale, alpha (`α = 0.05`), target power (`1 − β = 0.80` or `0.95`), and the computed minimum N together in your methods section.

### Where do I obtain the effect size value?

The strongest approach is extracting means and standard deviations (or R²/correlations) from a closely related published study and entering them into the **Determine** drawer. When no prior study exists, state a smallest effect size of interest or cite [Cohen's (1992)](https://doi.org/10.1037/0033-2909.112.1.155) conventions transparently.

### Should statistical power be set to 0.80 or 0.95?

In social and educational sciences, **0.80 (80%)** is the conventional minimum benchmark. In clinical trials, healthcare, and high-stakes intervention studies, institutional review boards frequently expect **0.90 or 0.95** power.

### Can power analysis compute sample size for non-parametric tests?

Yes. Under `t tests`, *Means: Wilcoxon-Mann-Whitney test (two groups)* is built in directly. For other rank-based tests such as Kruskal-Wallis or Friedman, researchers typically calculate the parametric equivalent and add an asymptotic relative efficiency adjustment (~15%).

### Is post-hoc power analysis recommended after collecting data?

Modern statistical guidelines discourage observed post-hoc power because it is merely a monotonic transformation of the obtained p-value. When working with a completed sample, report a **sensitivity analysis** showing the minimum effect size your sample could reliably detect.

## 9. Expert G*Power Consulting and Support

Choosing the wrong test family, defaulting to one-tailed inputs without justification, or plugging in an unsupported effect size are among the most common reasons ethics boards and thesis committees return proposals for revision. At Kutup Akademi, our all-doctoral team of biostatistics and research methods specialists guides your **G\*Power sample size calculation**—from matching your design to the exact test and deriving literature-backed effect sizes to delivering reproducible protocols, power curves, and APA 7 methods paragraphs smoothly and on schedule.

If your study design, primary hypotheses, and deadline are ready, share your scope to receive a tailored quote within 24 hours via our [free price quote form](/en/fiyat-talebi). For quick guidance on test selection, IRB requirements, or effect size sources, reach our specialists directly on [WhatsApp](https://wa.me/905078334417).

## References

- Cohen, J. (1992). A power primer. *Psychological Bulletin*, 112(1), 155–159. https://doi.org/10.1037/0033-2909.112.1.155
- Faul, F., Erdfelder, E., Buchner, A., & Lang, A.-G. (2009). Statistical power analyses using G*Power 3.1: Tests for correlation and regression analyses. *Behavior Research Methods*, 41(4), 1149–1160. https://doi.org/10.3758/BRM.41.4.1149
- Faul, F., Erdfelder, E., Lang, A.-G., & Buchner, A. (2007). G*Power 3: A flexible statistical power analysis program for the social, behavioral, and biomedical sciences. *Behavior Research Methods*, 39(2), 175–191. https://doi.org/10.3758/BF03193146
