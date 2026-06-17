---
doc_type: short
full_text: sources/2720 - PointCSP - Cross-Sample Semantic Propagation and Stability Preservation in Self-Supervised Point Cloud Learning.md
---

# 2720. PointCSP: Cross-Sample Semantic Propagation and Stability Preservation in Self-Supervised Point Cloud Learning

**Source type:** CVPR 2026 accepted paper
**Paper title:** PointCSP: Cross-Sample Semantic Propagation and Stability Preservation in Self-Supervised Point Cloud Learning
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Yu_PointCSP_Cross-Sample_Semantic_Propagation_and_Stability_Preservation_in_Self-Supervised_Point_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Yu_PointCSP_Cross-Sample_Semantic_Propagation_and_Stability_Preservation_in_Self-Supervised_Point_CVPR_2026_paper.pdf

## Abstract-backed summary

Scene-level point cloud self-supervised learning (PC-SSL) has demonstrated potential in enhancing
the generalization capability of 3D vision models. Despite the advances in the field through
existing methods, the sample-independent modeling paradigm still poses significant limitations in
terms of maintaining consistent semantic representations across scenes. This challenge hinders the
construction of a unified and transferable semantic space. To address this issue, we propose a
PC-SSL framework based on cross-sample semantic propagation (CSP), in which samples within a batch
are serialized into continuous input and processed by a state-space model to enable semantic state
propagation. This mechanism explicitly models the dynamic dependencies across samples in the state
space, allowing the network to establish cross-sample semantic consistency in the latent space and
achieve global semantic alignment. Since serialization-based pretraining requires batch-level input
organization, we further introduce an asymmetric semantic preservation distillation (SPD) during
finetuning to achieve structural alignment of semantic transfer and eliminate inconsistencies caused
by batch dependency. The proposed SPD ensures stable transfer of pretrained semantics through a
heterogeneous input mechanism and a semantic feature alignment constraint. This enables the model to
maintain structured semantic consistency and robustness under single-scene testing conditions.
Extensive experiments on multiple benchmark datasets demonstrate that our method consistently
outperforms state-of-the-art methods in both performance and semantic consistency.

## Key concepts

- [[concepts/point-cloud-understanding|Point Cloud Understanding]]
- [[concepts/self-supervised-learning|Self-Supervised Learning]]
- [[concepts/self-supervised-point-cloud-learning|Self-Supervised Point Cloud Learning]]
- [[concepts/self-supervised-video-learning|Self-Supervised Video Learning]]

## Source note

- [[sources/2720 - PointCSP - Cross-Sample Semantic Propagation and Stability Preservation in Self-Supervised Point Cloud Learning]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Yu, Xinxing, Liu, Ajian, Qiang, Sunyuan, Ma, Hui, Yang, Liying, Wang, Yuzhong, Rao, Zhi, Liang, Yanyan

