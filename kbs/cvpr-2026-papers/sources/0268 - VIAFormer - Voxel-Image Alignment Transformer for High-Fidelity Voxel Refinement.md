---
doc_type: source
venue: CVPR 2026
paper_index: 268
---

# 0268. VIAFormer: Voxel-Image Alignment Transformer for High-Fidelity Voxel Refinement

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Fang_VIAFormer_Voxel-Image_Alignment_Transformer_for_High-Fidelity_Voxel_Refinement_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Fang_VIAFormer_Voxel-Image_Alignment_Transformer_for_High-Fidelity_Voxel_Refinement_CVPR_2026_paper.pdf
- Authors: Fang, Tiancheng, Pan, Bowen, Chen, Lingxi, Lyu, Jiangjing, Lv, Chengfei, Niu, Chaoyue, Wu, Fan
- Local PDF: not downloaded

## Linked summary

- [[summaries/0268 - VIAFormer - Voxel-Image Alignment Transformer for High-Fidelity Voxel Refinement]]

## Concepts

- [[concepts/image-fusion|Image Fusion]]
- [[concepts/preference-learning|Preference Learning]]
- [[concepts/preference-optimization|Preference Optimization]]
- [[concepts/vision-foundation-models|Vision Foundation Models]]

## Abstract

We propose VIAFormer, a Voxel-Image Alignment transFormer model designed for Multi-view Conditioned
Voxel Refinement--the task of repairing incomplete noisy voxels using calibrated multi-view images
as guidance. Its effectiveness stems from a synergistic design: an Image Index that provides
explicit 3D spatial grounding for 2D image tokens, a Correctional Flow objective that learns a
direct voxel-refinement trajectory, and a Hybrid Stream Transformer that enables robust cross-modal
fusion. Experiments show that VIAFormer establishes a new state of the art in correcting both severe
synthetic corruptions and realistic artifacts on the voxel shape obtained from powerful Vision
Foundation Models. Beyond benchmarking, we demonstrate VIAFormer as a practical and reliable bridge
in real-world 3D creation pipelines, paving the way for voxel-based methods to thrive in
large-model, big-data wave.

