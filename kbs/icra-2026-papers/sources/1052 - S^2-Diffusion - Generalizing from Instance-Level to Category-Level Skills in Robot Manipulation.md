---
doc_type: source
venue: ICRA 2026
paper_index: 1052
---

# 1052. S^2-Diffusion: Generalizing from Instance-Level to Category-Level Skills in Robot Manipulation

## Provenance

- arXiv: http://arxiv.org/abs/2502.09389v3
- PDF: https://arxiv.org/pdf/2502.09389v3
- Authors: Quantao Yang, Michael C. Welle, Danica Kragic, Olov Andersson
- Local PDF: not downloaded

## Linked summary

- [[summaries/1052 - S^2-Diffusion - Generalizing from Instance-Level to Category-Level Skills in Robot Manipulation]]

## Concepts

- [[concepts/diffusion-policy|Diffusion Policy]]
- [[concepts/manipulation-skills|Manipulation Skills]]
- [[concepts/manipulation-tasks|Manipulation Tasks]]
- [[concepts/robot-manipulation|Robot Manipulation]]

## Abstract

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

