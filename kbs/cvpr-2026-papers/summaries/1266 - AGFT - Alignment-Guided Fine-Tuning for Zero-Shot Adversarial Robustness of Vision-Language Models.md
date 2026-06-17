---
doc_type: short
full_text: sources/1266 - AGFT - Alignment-Guided Fine-Tuning for Zero-Shot Adversarial Robustness of Vision-Language Models.md
---

# 1266. AGFT: Alignment-Guided Fine-Tuning for Zero-Shot Adversarial Robustness of Vision-Language Models

**Source type:** CVPR 2026 accepted paper
**Paper title:** AGFT: Alignment-Guided Fine-Tuning for Zero-Shot Adversarial Robustness of Vision-Language Models
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Cui_AGFT_Alignment-Guided_Fine-Tuning_for_Zero-Shot_Adversarial_Robustness_of_Vision-Language_Models_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Cui_AGFT_Alignment-Guided_Fine-Tuning_for_Zero-Shot_Adversarial_Robustness_of_Vision-Language_Models_CVPR_2026_paper.pdf

## Abstract-backed summary

Pre-trained vision-language models (VLMs) exhibit strong zero-shot generalization but remain
vulnerable to adversarial perturbations. Existing classification-guided adversarial fine-tuning
methods often disrupt pre-trained cross-modal alignment, weakening visual-textual correspondence and
degrading zero-shot performance. In this paper, we propose an Alignment-Guided Fine-Tuning (AGFT)
framework that enhances zero-shot adversarial robustness while preserving the cross-modal semantic
structure. Unlike label-based methods that rely on hard labels and fail to maintain the relative
relationships between image and text, AGFT leverages the probabilistic predictions of the original
model for text-guided adversarial training, which aligns adversarial visual features with textual
embeddings via soft alignment distributions, improving zero-shot adversarial robustness. To address
structural discrepancies introduced by fine-tuning, we introduce a distribution consistency
calibration mechanism that adjusts the robust model's output to match a temperature-scaled version
of the pre-trained model's predictions. Extensive experiments across multiple zero-shot benchmarks
demonstrate that AGFT outperforms state-of-the-art methods while significantly improving zero-shot
adversarial robustness. Code is available at https://github.com/YuboCui/AGFT.

## Key concepts

- [[concepts/adversarial-robustness|Adversarial Robustness]]
- [[concepts/compositional-zero-shot-learning|Compositional Zero-Shot Learning]]
- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/vision-language-models|Vision-Language Models]]

## Source note

- [[sources/1266 - AGFT - Alignment-Guided Fine-Tuning for Zero-Shot Adversarial Robustness of Vision-Language Models]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Cui, Yubo, Guan, Xianchao, Xiong, Zijun, Zhang, Zheng

