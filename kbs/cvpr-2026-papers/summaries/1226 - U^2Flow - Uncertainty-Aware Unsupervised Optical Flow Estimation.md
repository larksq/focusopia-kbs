---
doc_type: short
full_text: sources/1226 - U^2Flow - Uncertainty-Aware Unsupervised Optical Flow Estimation.md
---

# 1226. U^2Flow: Uncertainty-Aware Unsupervised Optical Flow Estimation

**Source type:** CVPR 2026 accepted paper
**Paper title:** U^2Flow: Uncertainty-Aware Unsupervised Optical Flow Estimation
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Sun_U2Flow_Uncertainty-Aware_Unsupervised_Optical_Flow_Estimation_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Sun_U2Flow_Uncertainty-Aware_Unsupervised_Optical_Flow_Estimation_CVPR_2026_paper.pdf

## Abstract-backed summary

Unsupervised optical flow methods typically lack reliable uncertainty estimation, limiting their
robustness and interpretability. We propose U^ 2 Flow, the first recurrent unsupervised framework
that jointly estimates optical flow and per-pixel uncertainty. The core innovation is a decoupled
learning strategy that derives uncertainty supervision from augmentation consistency via a
Laplace-based maximum likelihood objective, enabling stable training without ground truth. The
predicted uncertainty is further integrated into the network to guide adaptive flow refinement and
dynamically modulate the regional smoothness loss. Furthermore, we introduce an uncertainty-guided
bidirectional flow fusion mechanism that enhances robustness in challenging regions. Extensive
experiments on KITTI and Sintel demonstrate that U^ 2 Flow achieves state-of-the-art performance
among unsupervised methods while producing highly reliable uncertainty maps, validating the
effectiveness of our joint estimation paradigm. The code is available at
https://github.com/sunzunyi/U2FLOW.

## Key concepts

- [[concepts/conformal-risk-control|Conformal Risk Control]]
- [[concepts/hallucination-mitigation|Hallucination Mitigation]]
- [[concepts/scene-flow-estimation|Scene Flow Estimation]]
- [[concepts/uncertainty-estimation|Uncertainty Estimation]]

## Source note

- [[sources/1226 - U^2Flow - Uncertainty-Aware Unsupervised Optical Flow Estimation]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Sun, Xunpei, Lin, Wenwei, Chang, Yi, Chen, Gang

