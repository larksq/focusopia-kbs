---
doc_type: short
full_text: sources/2904 - Unified Generation and Self-Verification for Vision-Language Models via Advantage Decoupled Preference Optimization.md
---

# 2904. Unified Generation and Self-Verification for Vision-Language Models via Advantage Decoupled Preference Optimization

**Source type:** CVPR 2026 accepted paper
**Paper title:** Unified Generation and Self-Verification for Vision-Language Models via Advantage Decoupled Preference Optimization
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Qiu_Unified_Generation_and_Self-Verification_for_Vision-Language_Models_via_Advantage_Decoupled_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Qiu_Unified_Generation_and_Self-Verification_for_Vision-Language_Models_via_Advantage_Decoupled_CVPR_2026_paper.pdf

## Abstract-backed summary

Parallel test-time scaling typically trains separate generation and verification models, incurring
high training and inference costs. We propose Advantage Decoupled Preference Optimization (ADPO), a
unified reinforcement learning framework that jointly learns answer generation and self-verification
within a single policy. ADPO introduces two innovations: a preference verification reward improving
verification capability and a decoupled optimization mechanism enabling synergistic optimization of
generation and verification. Specifically, the preference verification reward computes mean
verification scores from positive and negative samples as decision thresholds, providing positive
feedback when prediction correctness aligns with answer correctness. Meanwhile, the advantage
decoupled optimization computes separate advantages for generation and verification, applies token
masks to isolate gradients, and combines masked GRPO objectives, preserving generation quality while
calibrating verification scores. ADPO achieves up to +34.1% higher verification AUC and -53.5% lower
inference time, with significant gains of +2.8%/+1.4% accuracy on MathVista/MMMU, +1.9 cIoU on
ReasonSeg, and +1.7%/+1.0% step success rate on AndroidControl/GUI Odyssey. Code is available at
https://github.com/ZJUSCL/ADPO.

## Key concepts

- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/preference-optimization|Preference Optimization]]
- [[concepts/vision-language-models|Vision-Language Models]]
- [[concepts/vision-language-action-models|Vision-Language-Action Models]]

## Source note

- [[sources/2904 - Unified Generation and Self-Verification for Vision-Language Models via Advantage Decoupled Preference Optimization]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Qiu, Xinyu, Jia, Heng, Zeng, Zhengwen, Shen, Shuheng, Meng, Changhua, Yang, Yi, Zhu, Linchao

