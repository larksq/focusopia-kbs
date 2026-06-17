---
doc_type: short
full_text: sources/3053 - CIGPose - Causal Intervention Graph Neural Network for Whole-Body Pose Estimation.md
---

# 3053. CIGPose: Causal Intervention Graph Neural Network for Whole-Body Pose Estimation

**Source type:** CVPR 2026 accepted paper
**Paper title:** CIGPose: Causal Intervention Graph Neural Network for Whole-Body Pose Estimation
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Li_CIGPose_Causal_Intervention_Graph_Neural_Network_for_Whole-Body_Pose_Estimation_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Li_CIGPose_Causal_Intervention_Graph_Neural_Network_for_Whole-Body_Pose_Estimation_CVPR_2026_paper.pdf

## Abstract-backed summary

State-of-the-art whole-body pose estimators often lack robustness, producing anatomically
implausible predictions in challenging scenes. We posit this failure stems from spurious
correlations learned from visual context, a problem we formalize using a Structural Causal Model
(SCM). The SCM identifies visual context as a confounder that creates a non-causal backdoor path,
corrupting the model's reasoning. We introduce the Causal Intervention Graph Pose (CIGPose)
framework to address this by approximating the true causal effect between visual evidence and pose.
The core of CIGPose is a novel Causal Intervention Module: it first identifies confounded keypoint
representations via predictive uncertainty and then replaces them with learned, context-invariant
canonical embeddings. These deconfounded embeddings are processed by a hierarchical graph neural
network that reasons over the human skeleton at both local and global semantic levels to enforce
anatomical plausibility. Extensive experiments show CIGPose achieves a new state-of-the-art on
COCO-WholeBody. Notably, our CIGPose-x model achieves 67.0% AP, surpassing prior methods that rely
on extra training data. With the additional UBody dataset, CIGPose-x is further boosted to 67.5% AP,
demonstrating superior robustness and data efficiency.

## Key concepts

- [[concepts/3d-human-pose-estimation|3D Human Pose Estimation]]
- [[concepts/concept-based-interpretability|Concept-Based Interpretability]]
- [[concepts/point-cloud-registration|Point Cloud Registration]]
- [[concepts/visual-slam|Visual SLAM]]

## Source note

- [[sources/3053 - CIGPose - Causal Intervention Graph Neural Network for Whole-Body Pose Estimation]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Li, Bohao, Cao, Zhicheng, Li, Huixian, Guo, Yangming

