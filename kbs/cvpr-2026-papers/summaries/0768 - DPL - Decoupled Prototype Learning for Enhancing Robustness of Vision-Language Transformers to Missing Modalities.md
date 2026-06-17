---
doc_type: short
full_text: sources/0768 - DPL - Decoupled Prototype Learning for Enhancing Robustness of Vision-Language Transformers to Missing Modalities.md
---

# 0768. DPL: Decoupled Prototype Learning for Enhancing Robustness of Vision-Language Transformers to Missing Modalities

**Source type:** CVPR 2026 accepted paper
**Paper title:** DPL: Decoupled Prototype Learning for Enhancing Robustness of Vision-Language Transformers to Missing Modalities
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Lu_DPL_Decoupled_Prototype_Learning_for_Enhancing_Robustness_of_Vision-Language_Transformers_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Lu_DPL_Decoupled_Prototype_Learning_for_Enhancing_Robustness_of_Vision-Language_Transformers_CVPR_2026_paper.pdf

## Abstract-backed summary

The performance of Vision-Language Transformers drops sharply when an input modality (e.g., image)
is missing, because the model is forced to make predictions using incomplete information. Existing
missing-aware prompt methods help reduce this degradation, but they still rely on conventional
prediction heads (e.g., a Fully-Connected layer) that compute class scores in the same way
regardless of which modality is present or absent. We introduce Decoupled Prototype Learning (DPL),
a new prediction head architecture that explicitly adjusts its decision process to the observed
input modalities. For each class, DPL selects a set of prototypes specific to the current
missing-modality cases (image-missing, text-missing, or mixed-missing). Each prototype is then
decomposed into image-specific and text-specific components, enabling the head to make decisions
that depend on the information actually present. This adaptive design allows DPL to handle inputs
with missing modalities more effectively while remaining fully compatible with existing prompt-based
frameworks. Extensive experiments on MM-IMDb, UPMC Food-101, and Hateful Memes demonstrate that DPL
outperforms state-of-the-art approaches across all widely used multimodal image-text datasets and
various missing cases.

## Key concepts

- [[concepts/adversarial-robustness|Adversarial Robustness]]
- [[concepts/few-shot-learning|Few-Shot Learning]]
- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/vision-language-models|Vision-Language Models]]

## Source note

- [[sources/0768 - DPL - Decoupled Prototype Learning for Enhancing Robustness of Vision-Language Transformers to Missing Modalities]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Lu, Jueqing, Qi, Yuanyuan, Yang, Xiaohao, Niu, Shuaicheng, Ke, Fucai, Zhou, Shujie, Tan, Wei, Lin, Jionghao, Buntine, Wray, Rezatofighi, Hamid, Du, Lan

