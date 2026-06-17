---
doc_type: short
full_text: sources/0492 - Mitigating Error Amplification in Fast Adversarial Training.md
---

# 0492. Mitigating Error Amplification in Fast Adversarial Training

**Source type:** CVPR 2026 accepted paper
**Paper title:** Mitigating Error Amplification in Fast Adversarial Training
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Zhao_Mitigating_Error_Amplification_in_Fast_Adversarial_Training_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Zhao_Mitigating_Error_Amplification_in_Fast_Adversarial_Training_CVPR_2026_paper.pdf

## Abstract-backed summary

Fast Adversarial Training (FAT) has proven effective in enhancing model robustness by encouraging
networks to learn perturbation-invariant representations.However, FAT often suffers from
catastrophic overfitting (CO), where the model overfits to the training attack and fails to
generalize to unseen ones. Moreover, robustness-oriented optimization typically leads to notable
performance degradation on clean inputs, and such degradation becomes increasingly severe as the
perturbation budget grows.In this work, we conduct a comprehensive analysis of how guidance strength
affects model performance by modulating perturbation and supervision levels across distinct
confidence groups.The findings reveal that low-confidence samples are the primary contributors to CO
and the robustness-accuracy trade-off. Building on this insight, we propose a Distribution-aware
Dynamic Guidance (DDG) strategy that dynamically adjusts both the perturbation budget and
supervision signal. Specifically, DDG scales the perturbation magnitude according to the sample
confidence at the ground-truth class, thereby guiding samples toward consistent decision boundaries
while mitigating the influence of learning spurious correlations. Simultaneously, it dynamically
adjusts the supervision signal based on the prediction state of each sample, preventing overemphasis
on incorrect signals. To alleviate potential gradient instability arising from dynamic guidance, we
further design a weighted regularization constraint.Extensive experiments on standard benchmarks
demonstrate that DDG effectively alleviates both CO and the robustness-accuracy trade-off.

## Key concepts

- [[concepts/adversarial-robustness|Adversarial Robustness]]

## Source note

- [[sources/0492 - Mitigating Error Amplification in Fast Adversarial Training]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Zhao, Mengnan, Zhang, Lihe, Wang, Bo, Zheng, Tianhang, Zhong, Hong, Min, Geyong

