---
doc_type: short
full_text: sources/0703 - EReCu - Pseudo-label Evolution Fusion and Refinement with Multi-Cue Learning for Unsupervised Camouflage Detection.md
---

# 0703. EReCu: Pseudo-label Evolution Fusion and Refinement with Multi-Cue Learning for Unsupervised Camouflage Detection

**Source type:** CVPR 2026 accepted paper
**Paper title:** EReCu: Pseudo-label Evolution Fusion and Refinement with Multi-Cue Learning for Unsupervised Camouflage Detection
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Jiang_EReCu_Pseudo-label_Evolution_Fusion_and_Refinement_with_Multi-Cue_Learning_for_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Jiang_EReCu_Pseudo-label_Evolution_Fusion_and_Refinement_with_Multi-Cue_Learning_for_CVPR_2026_paper.pdf

## Abstract-backed summary

Unsupervised Camouflaged Object Detection (UCOD) remains a challenging task due to the high
intrinsic similarity between target objects and their surroundings, as well as the reliance on noisy
pseudo-labels that hinder fine-grained texture learning. While existing refinement strategies aim to
alleviate label noise, they often overlook intrinsic perceptual cues, leading to boundary overflow
and structural ambiguity. In contrast, learning without pseudo-label guidance yields coarse features
with significant detail loss. To address these issues, we propose a unified UCOD framework that
enhances both the reliability of pseudo-labels and the fidelity of features. Our approach introduces
the Multi-Cue Native Perception module, which extracts intrinsic visual priors by integrating
low-level texture cues with mid-level semantics, enabling precise alignment between masks and native
object information. Additionally, Pseudo-Label Evolution Fusion intelligently refines labels through
teacher-student interaction and utilizes depthwise separable convolution for efficient semantic
denoising. It also incorporates Spectral Tensor Attention Fusion to effectively balance semantic and
structural information through compact spectral aggregation across multi-layer attention maps.
Finally, Local Pseudo-Label Refinement plays a pivotal role in local detail optimization by
leveraging attention diversity to restore fine textures and enhance boundary fidelity. Extensive
experiments on multiple UCOD datasets demonstrate that our method achieves state-of-the-art
performance, characterized by superior detail perception, robust boundary alignment, and strong
generalization under complex camouflage scenarios.

## Key concepts

- [[concepts/object-detection|Object Detection]]

## Source note

- [[sources/0703 - EReCu - Pseudo-label Evolution Fusion and Refinement with Multi-Cue Learning for Unsupervised Camouflage Detection]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Jiang, Shuo, Zhang, Gaojia, Tan, Min, Yin, Yufei, Pan, Gang

