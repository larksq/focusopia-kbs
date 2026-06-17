---
doc_type: source
venue: CVPR 2026
paper_index: 955
---

# 0955. AsymLoc: Towards Asymmetric Feature Matching for Efficient Visual Localization

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Omama_AsymLoc_Towards_Asymmetric_Feature_Matching_for_Efficient_Visual_Localization_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Omama_AsymLoc_Towards_Asymmetric_Feature_Matching_for_Efficient_Visual_Localization_CVPR_2026_paper.pdf
- Authors: Omama, Mohammad, Berton, Gabriele, Foxlin, Eric, Kim, Yelin
- Local PDF: not downloaded

## Linked summary

- [[summaries/0955 - AsymLoc - Towards Asymmetric Feature Matching for Efficient Visual Localization]]

## Concepts

- [[concepts/audio-visual-understanding|Audio-Visual Understanding]]
- [[concepts/feature-matching|Feature Matching]]
- [[concepts/partial-shape-matching|Partial Shape Matching]]
- [[concepts/visual-localization|Visual Localization]]

## Abstract

Precise and real-time visual localization is critical for applications like AR/VR and robotics,
especially on resource-constrained edge devices such as smart glasses, where battery life and heat
dissipation can be primary concerns. While many efficient models exist, further reducing compute
without sacrificing accuracy is essential for practical deployment. To address this, we propose
asymmetric visual localization: a large Teacher model processes pre-mapped database images offline,
while a lightweight Student model processes the query image online. This creates a challenge in
matching features from two different models without resorting to heavy, learned matchers.We
introduce AsymLoc, a novel distillation framework that aligns a Student to its Teacher through a
combination of a geometry-driven matching objective and a joint detector-descriptor distillation
objective, enabling fast, parameter-less nearest-neighbor matching.Extensive experiments on
HPatches, ScanNet, IMC2022, and Aachen show that AsymLoc achieves up to 95% of the teacher's
localization accuracy using an order of magnitude smaller models, significantly outperforming
existing baselines and establishing a new state-of-the-art efficiency-accuracy trade-off.

