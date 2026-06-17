---
doc_type: short
full_text: sources/0755 - Multi-modal Test-time Adaptation via Adaptive Probabilistic Gaussian Calibration.md
---

# 0755. Multi-modal Test-time Adaptation via Adaptive Probabilistic Gaussian Calibration

**Source type:** CVPR 2026 accepted paper
**Paper title:** Multi-modal Test-time Adaptation via Adaptive Probabilistic Gaussian Calibration
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Xu_Multi-modal_Test-time_Adaptation_via_Adaptive_Probabilistic_Gaussian_Calibration_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Xu_Multi-modal_Test-time_Adaptation_via_Adaptive_Probabilistic_Gaussian_Calibration_CVPR_2026_paper.pdf

## Abstract-backed summary

Multi-modal test-time adaptation (TTA) enhances the resilience of benchmark multi-modal models
against distribution shifts by leveraging the unlabeled target data during inference. Despite the
documented success, the advancement of multi-modal TTA methodologies has been impeded by a
persistent limitation, i.e., the lack of explicit modeling of category-conditional distributions,
which is crucial for yielding accurate predictions and reliable decision boundaries. Canonical
Gaussian discriminant analysis (GDA) provides a vanilla modeling of category-conditional
distributions and achieves moderate advancement in uni-modal contexts. However, in multi-modal TTA
scenario, the inherent modality distribution asymmetry undermines the effectiveness of modeling the
category-conditional distribution via the canonical GDA. To this end, we introduce a tailored
probabilistic Gaussian model for multi-modal TTA to explicitly model the category-conditional
distributions, and further propose an adaptive contrastive asymmetry rectification technique to
counteract the adverse effects arising from modality asymmetry, thereby deriving calibrated
predictions and reliable decision boundaries. Extensive experiments across diverse benchmarks
demonstrate that our method achieves state-of-the-art performance under a wide range of distribution
shifts.

## Key concepts

- [[concepts/domain-adaptation|Domain Adaptation]]
- [[concepts/test-time-adaptation|Test-Time Adaptation]]
- [[concepts/unsupervised-domain-adaptation|Unsupervised Domain Adaptation]]
- [[concepts/vision-foundation-models|Vision Foundation Models]]

## Source note

- [[sources/0755 - Multi-modal Test-time Adaptation via Adaptive Probabilistic Gaussian Calibration]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Xu, Jinglin, Li, Yi, Sun, Chuxiong, Xu, Xiao, Li, Jiangmeng, Xu, Fanjiang

