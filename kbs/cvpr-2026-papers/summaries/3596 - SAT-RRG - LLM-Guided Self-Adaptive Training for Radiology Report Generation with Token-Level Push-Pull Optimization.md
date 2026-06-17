---
doc_type: short
full_text: sources/3596 - SAT-RRG - LLM-Guided Self-Adaptive Training for Radiology Report Generation with Token-Level Push-Pull Optimization.md
---

# 3596. SAT-RRG: LLM-Guided Self-Adaptive Training for Radiology Report Generation with Token-Level Push-Pull Optimization

**Source type:** CVPR 2026 accepted paper
**Paper title:** SAT-RRG: LLM-Guided Self-Adaptive Training for Radiology Report Generation with Token-Level Push-Pull Optimization
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Liu_SAT-RRG_LLM-Guided_Self-Adaptive_Training_for_Radiology_Report_Generation_with_Token-Level_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Liu_SAT-RRG_LLM-Guided_Self-Adaptive_Training_for_Radiology_Report_Generation_with_Token-Level_CVPR_2026_paper.pdf

## Abstract-backed summary

Radiology report generators often produce fluent text yet miss crucial details, leading to local
semantic conflicts or flipped findings that require stronger penalties. **Cross-entropy (CE) merely
increases the probability of the ground-truth token y^* without directly suppressing the model's
current wrong choice \hat y **, and treats all positions uniformly, so corrections are not
prioritized. We introduce a **self-adaptive optimization framework** that dynamically adjusts
token-level gradients based on semantic discrepancy cues derived from a frozen LLM referee. The LLM
itself is not the contribution--it merely provides weak supervision to trigger the adaptive learning
process. Within this framework, (i) semantic conflicts between the predicted and reference reports
are **automatically localized** and tagged with "<e>...</e>" (used only during training), and (ii)
**adaptive, stronger penalties** are applied within these sparse but critical spans. Updates follow
a *push-pull* scheme: error spans are pushed down, while non-error tokens are reinforced. The update
strength is governed by two complementary signals--*normalized entropy* (for uncertainty
calibration) and *focal-style confidence* (for handling over- and under-confident predictions). On
MIMIC-CXR and IU-Xray, our framework consistently improves both language metrics (BLEU-4, ROUGE-L,
CIDEr) and clinical metrics (RadGraph F1, CheXbert), and remains robust to noisy or imperfect error
tags.

## Key concepts

- [[concepts/medical-vision-language-models|Medical Vision-Language Models]]
- [[concepts/radiology-report-generation|Radiology Report Generation]]
- [[concepts/video-generation|Video Generation]]

## Source note

- [[sources/3596 - SAT-RRG - LLM-Guided Self-Adaptive Training for Radiology Report Generation with Token-Level Push-Pull Optimization]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Liu, Yunyi, Li, Yingshu, Chen, Tong, Liu, Lingqiao, Wang, Lei, Zhou, Luping

