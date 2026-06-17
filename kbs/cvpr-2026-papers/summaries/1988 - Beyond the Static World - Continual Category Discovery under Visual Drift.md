---
doc_type: short
full_text: sources/1988 - Beyond the Static World - Continual Category Discovery under Visual Drift.md
---

# 1988. Beyond the Static World: Continual Category Discovery under Visual Drift

**Source type:** CVPR 2026 accepted paper
**Paper title:** Beyond the Static World: Continual Category Discovery under Visual Drift
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Feng_Beyond_the_Static_World_Continual_Category_Discovery_under_Visual_Drift_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Feng_Beyond_the_Static_World_Continual_Category_Discovery_under_Visual_Drift_CVPR_2026_paper.pdf

## Abstract-backed summary

Generalized Category Discovery (GCD) aims to identify both known and novel classes from unlabeled
data with the aid of labeled examples. While promising, most existing GCD methods rely on
simultaneous access to labeled and unlabeled datasets--an assumption often impractical in real-world
deployments. Continual Category Discovery (CCD) relaxes this requirement by adapting a pre-trained
model to streaming unlabeled data, yet it typically assumes domain-consistent data distributions.
This places a strong limitation on its applicability. In this work, we study Open Continual Category
Discovery (OCCD), where the model must robustly discover previously unseen concepts from real-world
data streams that may originate from heterogeneous and shifting domains. To address this, we propose
an adaptive framework built on three key ideas. First, we propose a weight-aware separation module,
which leverages partial unbalanced optimal transport for instance probability modeling and employs
binary response spectrum quantization to generate cues for distinguishing known and unknown
categories, enabling automatic sample separation. Second, for known categories, we introduce a
cross-domain semantic alignment module that incorporates adversarial learning to perform adaptive
prototype matching, thereby enhancing robustness against domain shifts. Finally, for unknown
categories, we design a category topology consistency constraint that preserves semantic
relationships between known and novel classes during distribution shifts. Experiments show our
approach excels at discovering new categories while maintaining strong performance on known ones in
evolving domains.

## Key concepts

- [[concepts/generalized-category-discovery|Generalized Category Discovery]]
- [[concepts/open-world-learning|Open-World Learning]]
- [[concepts/open-world-recognition|Open-World Recognition]]
- [[concepts/visual-tracking|Visual Tracking]]

## Source note

- [[sources/1988 - Beyond the Static World - Continual Category Discovery under Visual Drift]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Feng, Wei, Jiang, Yiwen, Zhou, Sijin, Ge, Zongyuan

