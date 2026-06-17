---
doc_type: short
full_text: sources/2179 - LoFA - Learning to Predict Personalized Prior for Fast Adaptation of Visual Generative Models.md
---

# 2179. LoFA: Learning to Predict Personalized Prior for Fast Adaptation of Visual Generative Models

**Source type:** CVPR 2026 accepted paper
**Paper title:** LoFA: Learning to Predict Personalized Prior for Fast Adaptation of Visual Generative Models
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Hao_LoFA_Learning_to_Predict_Personalized_Prior_for_Fast_Adaptation_of_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Hao_LoFA_Learning_to_Predict_Personalized_Prior_for_Fast_Adaptation_of_CVPR_2026_paper.pdf

## Abstract-backed summary

Personalizing visual generative models to meet specific user needs has gained increasing attention,
yet current methods like Low-Rank Adaptation (LoRA) remain impractical due to their demand for
task-specific data and lengthy optimization. While a few hypernetwork-based approaches attempt to
predict adaptation weights directly, they struggle to map fine-grained user prompts to complex LoRA
distributions, limiting their practical applicability. To bridge this gap, we propose LoFA, a
general framework that efficiently predicts personalized priors for fast model adaptation. We first
identify a key property of LoRA: structured distribution patterns emerge in the relative changes
between LoRA and base model parameters. Building on this, we design a two-stage hypernetwork: first
predicting relative distribution patterns that capture key adaptation regions, then using these to
guide final LoRA weight prediction. Extensive experiments demonstrate that our method consistently
predicts high-quality personalized priors within seconds, across multiple tasks and user prompts,
even outperforming conventional LoRA that requires hours of processing.

## Key concepts

- [[concepts/continual-learning|Continual Learning]]
- [[concepts/unsupervised-domain-adaptation|Unsupervised Domain Adaptation]]
- [[concepts/vision-foundation-models|Vision Foundation Models]]

## Source note

- [[sources/2179 - LoFA - Learning to Predict Personalized Prior for Fast Adaptation of Visual Generative Models]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Hao, Yiming, Xu, Mutian, Ye, Chongjie, Qin, Jie, Lu, Shunlin, Qin, Yipeng, Han, Xiaoguang

