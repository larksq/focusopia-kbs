---
doc_type: short
full_text: sources/1119 - Distribution Estimation for Global Data Association Via Approximate Bayesian Inference.md
---

# 1119. Distribution Estimation for Global Data Association Via Approximate Bayesian Inference

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** Distribution Estimation for Global Data Association Via Approximate Bayesian Inference
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2509.15565v1
- PDF: https://arxiv.org/pdf/2509.15565v1

## Abstract-backed summary

Global data association is an essential prerequisite for robot operation in environments seen at
different times or by different robots. Repetitive or symmetric data creates significant challenges
for existing methods, which typically rely on maximum likelihood estimation or maximum consensus to
produce a single set of associations. However, in ambiguous scenarios, the distribution of solutions
to global data association problems is often highly multimodal, and such single-solution approaches
frequently fail. In this work, we introduce a data association framework that leverages approximate
Bayesian inference to capture multiple solution modes to the data association problem, thereby
avoiding premature commitment to a single solution under ambiguity. Our approach represents
hypothetical solutions as particles that evolve according to a deterministic or randomized update
rule to cover the modes of the underlying solution distribution. Furthermore, we show that our
method can incorporate optimization constraints imposed by the data association formulation and
directly benefit from GPU-parallelized optimization. Extensive simulated and real-world experiments
with highly ambiguous data show that our method correctly estimates the distribution over
transformations when registering point clouds or object maps.

## Key concepts

- [[concepts/point-clouds|Point Clouds]]
- [[concepts/significant-challenges|Significant Challenges]]
- [[concepts/that-leverages|That Leverages]]
- [[concepts/typically-rely|Typically Rely]]

## Source note

- [[sources/1119 - Distribution Estimation for Global Data Association Via Approximate Bayesian Inference]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Yixuan Jia, Mason B. Peterson, Qingyuan Li, Yulun Tian, Jonathan P. How

