---
doc_type: short
full_text: sources/0465 - FisherPoser - Human Motion Estimation from Sparse Observations with Hierarchical Region-Wise Fisher-Matrix Uncertainty Modeling.md
---

# 0465. FisherPoser: Human Motion Estimation from Sparse Observations with Hierarchical Region-Wise Fisher-Matrix Uncertainty Modeling

**Source type:** CVPR 2026 accepted paper
**Paper title:** FisherPoser: Human Motion Estimation from Sparse Observations with Hierarchical Region-Wise Fisher-Matrix Uncertainty Modeling
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Xia_FisherPoser_Human_Motion_Estimation_from_Sparse_Observations_with_Hierarchical_Region-Wise_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Xia_FisherPoser_Human_Motion_Estimation_from_Sparse_Observations_with_Hierarchical_Region-Wise_CVPR_2026_paper.pdf

## Abstract-backed summary

Full-body motion estimation from sparse VR observations is an inherently under-constrained problem,
with only three 6-DoF trackers (HMD and controllers) available to infer a full skeletal pose. To
address this ambiguity, we introduce a probabilistic framework that models joint orientations as
distributions on SO(3) using the Matrix Fisher distribution. Instead of predicting a single
deterministic pose, our network outputs a distribution for each joint, whose mode and concentration
directly quantify prediction uncertainty on the rotation manifold. This enables likelihood-based
training and principled uncertainty propagation. At the core of our model is a causal Transformer
encoder that fuses sparse observations with motion history. We further propose region-wise tokens
for the torso, arms, and legs, obtained via attention pooling over local joint features and semantic
VR anchors. These tokens guide compact, per-region Fisher regression. To ensure kinematic coherence
efficiently, we employ a limb refinement module, where each child joint's Fisher parameters are
conditioned on its parent's distribution and the regional context, propagating pose and uncertainty
hierarchically. Extensive experiments on standard sparse-VR benchmarks show that our approach
achieves state-of-the-art performance, while providing well-calibrated joint-wise uncertainty.

## Key concepts

- [[concepts/conformal-risk-control|Conformal Risk Control]]
- [[concepts/hallucination-mitigation|Hallucination Mitigation]]
- [[concepts/human-motion-generation|Human Motion Generation]]
- [[concepts/trajectory-prediction|Trajectory Prediction]]

## Source note

- [[sources/0465 - FisherPoser - Human Motion Estimation from Sparse Observations with Hierarchical Region-Wise Fisher-Matrix Uncertainty Modeling]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Xia, Songpengcheng, Zhang, Qingyu, Su, Zhuo, Yang, Jiarui, Lai, Zengyuan, Wu, Qi, Pei, Ling

