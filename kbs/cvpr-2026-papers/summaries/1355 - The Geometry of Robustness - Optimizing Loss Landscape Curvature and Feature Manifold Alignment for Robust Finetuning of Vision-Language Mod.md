---
doc_type: short
full_text: sources/1355 - The Geometry of Robustness - Optimizing Loss Landscape Curvature and Feature Manifold Alignment for Robust Finetuning of Vision-Language Mod.md
---

# 1355. The Geometry of Robustness: Optimizing Loss Landscape Curvature and Feature Manifold Alignment for Robust Finetuning of Vision-Language Models

**Source type:** CVPR 2026 accepted paper
**Paper title:** The Geometry of Robustness: Optimizing Loss Landscape Curvature and Feature Manifold Alignment for Robust Finetuning of Vision-Language Models
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Chopra_The_Geometry_of_Robustness_Optimizing_Loss_Landscape_Curvature_and_Feature_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Chopra_The_Geometry_of_Robustness_Optimizing_Loss_Landscape_Curvature_and_Feature_CVPR_2026_paper.pdf

## Abstract-backed summary

Fine-tuning approaches for Vision-Language Models (VLMs) face a critical three-way trade-off between
In-Distribution (ID) accuracy, Out-of-Distribution (OOD) generalization, and adversarial robustness.
Existing robust fine-tuning strategies resolve at most two axes of this trade-off.
Generalization-preserving methods retain ID/OOD performance but leave models vulnerable to
adversarial attacks, while adversarial training improves robustness to targeted attacks but degrades
ID/OOD accuracy. Our key insight is that the robustness trade-off stems from two geometric failures:
sharp, anisotropic minima in parameter space and unstable feature representations that deform under
perturbation. To address this, we propose GRACE (Gram-aligned Robustness via Adaptive Curvature
Estimation), a unified fine-tuning framework that jointly regularizes the parameter-space curvature
and feature-space invariance for VLMs. Grounded in Robust PAC-Bayes theory, GRACE employs adaptive
weight perturbations scaled by local curvature to promote flatter minima, combined with a feature
alignment loss that maintains representation consistency across clean, adversarial, and OOD inputs.
On ImageNet fine-tuning of CLIP models, GRACE simultaneously improves ID accuracy by 10.8%, and
adversarial accuracy by 13.5% while maintaining 57.0% OOD accuracy (vs. 57.4% zero-shot baseline).
Geometric analysis confirms that GRACE converges to flatter minima without feature distortion across
distribution shifts, providing a principled step toward generalized robustness in foundation VLMs.

## Key concepts

- [[concepts/adversarial-attacks|Adversarial Attacks]]
- [[concepts/adversarial-robustness|Adversarial Robustness]]
- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/vision-language-models|Vision-Language Models]]

## Source note

- [[sources/1355 - The Geometry of Robustness - Optimizing Loss Landscape Curvature and Feature Manifold Alignment for Robust Finetuning of Vision-Language Mod]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Chopra, Shivang, Halbe, Shaunak, Huang, Chengyue, Maneechotesuwan, Brisa, Kira, Zsolt

