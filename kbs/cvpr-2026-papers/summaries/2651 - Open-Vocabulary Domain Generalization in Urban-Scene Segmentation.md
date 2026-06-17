---
doc_type: short
full_text: sources/2651 - Open-Vocabulary Domain Generalization in Urban-Scene Segmentation.md
---

# 2651. Open-Vocabulary Domain Generalization in Urban-Scene Segmentation

**Source type:** CVPR 2026 accepted paper
**Paper title:** Open-Vocabulary Domain Generalization in Urban-Scene Segmentation
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Zhao_Open-Vocabulary_Domain_Generalization_in_Urban-Scene_Segmentation_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Zhao_Open-Vocabulary_Domain_Generalization_in_Urban-Scene_Segmentation_CVPR_2026_paper.pdf

## Abstract-backed summary

Domain Generalization in Semantic Segmentation (DG-SS) aims to enable segmentation models to perform
robustly in unseen environments. However, conventional DG-SS methods are restricted to a fixed set
of known categories, limiting their applicability in open-world scenarios. Recent progress in
Vision-Language Models (VLMs) has advanced Open-Vocabulary Semantic Segmentation (OV-SS) by enabling
models to recognize a broader range of concepts. Yet, these models remain sensitive to domain shifts
and struggle to maintain robustness when deployed in unseen environments, a challenge that is
particularly severe in urban-driving scenarios. To bridge this gap, we introduce Open-Vocabulary
Domain Generalization in Semantic Segmentation (OVDG-SS), a new setting that jointly addresses
unseen domains and unseen categories. We introduce the first benchmark for OVDG-SS in autonomous
driving, addressing a previously unexplored problem and covering both synthetic-to-real and
real-to-real generalization across diverse unseen domains and unseen categories. In OVDG-SS, we
observe that domain shifts often distort text-image correlations in pre-trained VLMs, which hinders
the performance of OV-SS models. To tackle this challenge, we propose S^2-Corr, a state-space-driven
text-image correlation refinement mechanism that can mitigate domain-induced distortions and produce
a more consistent text-image correlation under distribution changes. Extensive experiments on our
constructed benchmark demonstrate that the proposed method achieves superior cross-domain
performance and efficiency compared to existing OV-SS approaches.

## Key concepts

- [[concepts/open-vocabulary-perception|Open-Vocabulary Perception]]
- [[concepts/open-vocabulary-segmentation|Open-Vocabulary Segmentation]]
- [[concepts/semantic-segmentation|Semantic Segmentation]]
- [[concepts/vision-language-models|Vision-Language Models]]

## Source note

- [[sources/2651 - Open-Vocabulary Domain Generalization in Urban-Scene Segmentation]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Zhao, Dong, Zang, Qi, Pu, Nan, Li, Wenjing, Sebe, Nicu, Zhong, Zhun

