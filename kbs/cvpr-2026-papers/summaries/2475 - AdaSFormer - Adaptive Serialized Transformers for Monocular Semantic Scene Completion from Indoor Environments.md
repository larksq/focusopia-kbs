---
doc_type: short
full_text: sources/2475 - AdaSFormer - Adaptive Serialized Transformers for Monocular Semantic Scene Completion from Indoor Environments.md
---

# 2475. AdaSFormer: Adaptive Serialized Transformers for Monocular Semantic Scene Completion from Indoor Environments

**Source type:** CVPR 2026 accepted paper
**Paper title:** AdaSFormer: Adaptive Serialized Transformers for Monocular Semantic Scene Completion from Indoor Environments
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Wang_AdaSFormer_Adaptive_Serialized_Transformers_for_Monocular_Semantic_Scene_Completion_from_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Wang_AdaSFormer_Adaptive_Serialized_Transformers_for_Monocular_Semantic_Scene_Completion_from_CVPR_2026_paper.pdf

## Abstract-backed summary

Indoor monocular semantic scene completion (MSSC) is notably more challenging than its outdoor
counterpart due to complex spatial layouts and severe occlusions. While transformers are well suited
for modeling global dependencies, their high memory cost and difficulty in reconstructing
fine-grained details have limited their use in indoor MSSC. To address these limitations, we
introduce ASFormer, a serialized transformer framework tailored for indoor MSSC. Our model features
three key designs: (1) an Adaptive Serialized Transformer with learnable shifts that dynamically
adjust receptive fields; (2) a Center-Relative Positional Encoding that captures spatial information
richness; and (3) a Convolution-Modulated Layer Normalization that bridges heterogeneous
representations between convolutional and transformer features. Extensive experiments on NYUv2 and
Occ-ScanNet demonstrate that ASFormer achieves state-of-the-art performance. Code will be made
publicly available.

## Key concepts

- [[concepts/3d-semantic-segmentation|3D Semantic Segmentation]]
- [[concepts/monocular-3d-object-detection|Monocular 3D Object Detection]]
- [[concepts/monocular-depth-estimation|Monocular Depth Estimation]]
- [[concepts/semantic-occupancy-prediction|Semantic Occupancy Prediction]]

## Source note

- [[sources/2475 - AdaSFormer - Adaptive Serialized Transformers for Monocular Semantic Scene Completion from Indoor Environments]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Wang, Xuzhi, Wu, Xinran, Wang, Song, Kong, Lingdong, Zhao, Ziping

