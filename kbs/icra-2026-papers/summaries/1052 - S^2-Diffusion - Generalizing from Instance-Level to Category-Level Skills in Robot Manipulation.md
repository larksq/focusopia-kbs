---
doc_type: short
full_text: sources/1052 - S^2-Diffusion - Generalizing from Instance-Level to Category-Level Skills in Robot Manipulation.md
---

# 1052. S^2-Diffusion: Generalizing from Instance-Level to Category-Level Skills in Robot Manipulation

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** S^2-Diffusion: Generalizing from Instance-Level to Category-Level Skills in Robot Manipulation
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2502.09389v3
- PDF: https://arxiv.org/pdf/2502.09389v3

## Abstract-backed summary

Recent advances in skill learning has propelled robot manipulation to new heights by enabling it to
learn complex manipulation tasks from a practical number of demonstrations. However, these skills
are often limited to the particular action, object, and environment \textit{instances} that are
shown in the training data, and have trouble transferring to other instances of the same category.
In this work we present an open-vocabulary Spatial-Semantic Diffusion policy (S$^2$-Diffusion) which
enables generalization from instance-level training data to category-level, enabling skills to be
transferable between instances of the same category. We show that functional aspects of skills can
be captured via a promptable semantic module combined with a spatial representation. We further
propose leveraging depth estimation networks to allow the use of only a single RGB camera. Our
approach is evaluated and compared on a diverse number of robot manipulation tasks, both in
simulation and in the real world. Our results show that S$^2$-Diffusion is invariant to changes in
category-irrelevant factors as well as enables satisfying performance on other instances within the
same category, even if it was not trained on that specific instance. Project website:
https://s2-diffusion.github.io.

## Key concepts

- [[concepts/diffusion-policy|Diffusion Policy]]
- [[concepts/manipulation-skills|Manipulation Skills]]
- [[concepts/manipulation-tasks|Manipulation Tasks]]
- [[concepts/robot-manipulation|Robot Manipulation]]

## Source note

- [[sources/1052 - S^2-Diffusion - Generalizing from Instance-Level to Category-Level Skills in Robot Manipulation]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Quantao Yang, Michael C. Welle, Danica Kragic, Olov Andersson

