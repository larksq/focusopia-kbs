---
doc_type: short
full_text: sources/0236 - ArtLLM - Generating Articulated Assets via 3D LLM.md
---

# 0236. ArtLLM: Generating Articulated Assets via 3D LLM

**Source type:** CVPR 2026 accepted paper
**Paper title:** ArtLLM: Generating Articulated Assets via 3D LLM
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Wang_ArtLLM_Generating_Articulated_Assets_via_3D_LLM_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Wang_ArtLLM_Generating_Articulated_Assets_via_3D_LLM_CVPR_2026_paper.pdf

## Abstract-backed summary

Creating interactive digital environments for gaming, robotics, and simulation relies on articulated
3D objects whose functionality emerges from their part geometry and kinematic structure. However,
existing approaches remain fundamentally limited: optimization-based reconstruction methods require
slow, per-object joint fitting and typically handle only simple, single-joint objects, while
retrieval-based methods assemble parts from a fixed library, leading to repetitive geometry and poor
generalization. To address these challenges, we introduce ArtLLM, a novel framework for generating
high-quality articulated assets directly from complete 3D meshes. At its core is a 3D multimodal
large language model trained on a large-scale articulation dataset curated from both existing
articulation datasets and procedurally generated objects. Unlike prior work, ArtLLM autoregressively
predicts a variable number of parts and joints, inferring their kinematic structure in a unified
manner from the object's point cloud. This articulation-aware layout then conditions a 3D generative
model to synthesize high-fidelity part geometries. Experiments on the PartNet-Mobility dataset show
that ArtLLM significantly outperforms state-of-the-art methods in both part layout accuracy and
joint prediction, while generalizing robustly to real-world objects. Finally, we demonstrate its
utility in constructing digital twins, highlighting its potential for scalable robot learning.

## Key concepts

- [[concepts/3d-reconstruction|3D Reconstruction]]
- [[concepts/articulated-object-reconstruction|Articulated Object Reconstruction]]
- [[concepts/monocular-3d-object-detection|Monocular 3D Object Detection]]

## Source note

- [[sources/0236 - ArtLLM - Generating Articulated Assets via 3D LLM]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Wang, Penghao, Xie, Siyuan, Yan, Hongyu, Yang, Xianghui, Huang, Jingwei, Guo, Chunchao, Gu, Jiayuan

