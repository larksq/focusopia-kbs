---
doc_type: short
full_text: sources/4045 - When Robots Obey the Patch - Universal Transferable Patch Attacks on Vision-Language-Action Models.md
---

# 4045. When Robots Obey the Patch: Universal Transferable Patch Attacks on Vision-Language-Action Models

**Source type:** CVPR 2026 accepted paper
**Paper title:** When Robots Obey the Patch: Universal Transferable Patch Attacks on Vision-Language-Action Models
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Lu_When_Robots_Obey_the_Patch_Universal_Transferable_Patch_Attacks_on_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Lu_When_Robots_Obey_the_Patch_Universal_Transferable_Patch_Attacks_on_CVPR_2026_paper.pdf

## Abstract-backed summary

Vision-Language-Action (VLA) models are vulnerable to adversarial attacks, yet universal and
transferable attacks remain underexplored, as most existing patches overfit to a single model and
fail in black-box settings. To address this gap, we present a systematic study of universal,
transferable adversarial patches against VLA-driven robots under unknown architectures, finetuned
variants, and sim-to-real shifts. We introduce UPA-RFAS (Universal Patch Attack via Robust Feature,
Attention, and Semantics), a unified framework that learns a single physical patch in a shared
feature space while promoting cross-model transfer. UPA-RFAS combines (i) a feature-space objective
with an l_1 deviation prior and repulsive InfoNCE loss to induce transferable representation shifts,
(ii) a robustness-augmented two-phase min-max procedure where an inner loop learns invisible
sample-wise perturbations and an outer loop optimizes the universal patch against this hardened
neighborhood, and (iii) two VLA-specific losses: Patch Attention Dominance to hijack text to vision
attention and Patch Semantic Misalignment to induce image-text mismatch without labels. Experiments
across diverse VLA models, manipulation suites, and physical executions show that UPA-RFAS
consistently transfers across models, tasks, and viewpoints, exposing a practical patch-based attack
surface and establishing a strong baseline for future defenses.

## Key concepts

- [[concepts/adversarial-attacks|Adversarial Attacks]]
- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/vision-language-models|Vision-Language Models]]
- [[concepts/vision-language-action-models|Vision-Language-Action Models]]

## Source note

- [[sources/4045 - When Robots Obey the Patch - Universal Transferable Patch Attacks on Vision-Language-Action Models]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Lu, Hui, Yu, Yi, Yang, Yiming, Yi, Chenyu, Zhang, Qixin, Shen, Bingquan, Kot, Alex C., Jiang, Xudong

