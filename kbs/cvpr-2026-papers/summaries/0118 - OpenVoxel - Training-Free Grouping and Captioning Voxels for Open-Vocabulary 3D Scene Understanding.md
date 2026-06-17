---
doc_type: short
full_text: sources/0118 - OpenVoxel - Training-Free Grouping and Captioning Voxels for Open-Vocabulary 3D Scene Understanding.md
---

# 0118. OpenVoxel: Training-Free Grouping and Captioning Voxels for Open-Vocabulary 3D Scene Understanding

**Source type:** CVPR 2026 accepted paper
**Paper title:** OpenVoxel: Training-Free Grouping and Captioning Voxels for Open-Vocabulary 3D Scene Understanding
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Huang_OpenVoxel_Training-Free_Grouping_and_Captioning_Voxels_for_Open-Vocabulary_3D_Scene_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Huang_OpenVoxel_Training-Free_Grouping_and_Captioning_Voxels_for_Open-Vocabulary_3D_Scene_CVPR_2026_paper.pdf

## Abstract-backed summary

We propose OpenVoxel, a training-free algorithm for grouping and captioning sparse voxels for the
open-vocabulary 3D scene understanding tasks. Given the sparse voxel rasterization (SVR) model
obtained from multi-view images of a 3D scene, our OpenVoxel is able to produce meaningful groups
that describe different objects in the scene. Also, by leveraging powerful Vision Language Models
(VLMs) and Multi-modal Large Language Models (MLLMs), our OpenVoxel successfully build an
informative scene map by captioning each group, enabling further 3D scene understanding tasks such
as open-vocabulary segmentation (OVS) or referring expression segmentation (RES). Unlike previous
methods, our method is training-free and does not introduce embeddings from a CLIP/BERT text
encoder. Instead, we directly proceed with text-to-text search using MLLMs. Through extensive
experiments, our method demonstrates superior performance compared to recent studies, particularly
in complex referring expression segmentation (RES) tasks.

## Key concepts

- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/open-vocabulary-3d-scene-understanding|Open-Vocabulary 3D Scene Understanding]]
- [[concepts/open-vocabulary-perception|Open-Vocabulary Perception]]
- [[concepts/open-vocabulary-segmentation|Open-Vocabulary Segmentation]]

## Source note

- [[sources/0118 - OpenVoxel - Training-Free Grouping and Captioning Voxels for Open-Vocabulary 3D Scene Understanding]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Huang, Sheng-Yu, Choe, Jaesung, Wang, Yu-Chiang Frank, Sun, Cheng

