---
doc_type: short
full_text: sources/0519 - Verifying Neural Network Robustness with Dual Perturbations.md
---

# 0519. Verifying Neural Network Robustness with Dual Perturbations

**Source type:** CVPR 2026 accepted paper
**Paper title:** Verifying Neural Network Robustness with Dual Perturbations
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Duong_Verifying_Neural_Network_Robustness_with_Dual_Perturbations_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Duong_Verifying_Neural_Network_Robustness_with_Dual_Perturbations_CVPR_2026_paper.pdf

## Abstract-backed summary

Safety-critical deep learning systems must be robust against real-world corruptions combining
spatially correlated distortions and independent noise.Current deep neural network verification
methods handle these perturbations separately, either checking independent pixel-wise perturbations
or restricted convolutional transformations using predefined patterns.This gap prevents assessing
robustness under realistic conditions where both perturbation types occur simultaneously.To address
these limitations, we propose VeriDou, a framework that introduces:(i) universal convolutional
perturbations that enable verification across continuous spatial distortion spaces, and(ii) dual
perturbations that capture both convolutional distortions and independent pixel-level variations.Our
evaluation on a set of diverse benchmarks with 14340 instances shows VeriDou's dual perturbations
approach found substantially more adversarial examples on networks that existing methods claimed to
be highly robust.This shows that VeriDou is able to explore a broader range of unsafe regions and
thus enhances formal assessment of robustness. VeriDou is available at
https://github.com/dynaroars/VeriDou.

## Key concepts

- [[concepts/adversarial-attacks|Adversarial Attacks]]
- [[concepts/adversarial-robustness|Adversarial Robustness]]

## Source note

- [[sources/0519 - Verifying Neural Network Robustness with Dual Perturbations]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Duong, Hai, Nguyen, Lam, Le, Thanh, Nguyen, ThanhVu

