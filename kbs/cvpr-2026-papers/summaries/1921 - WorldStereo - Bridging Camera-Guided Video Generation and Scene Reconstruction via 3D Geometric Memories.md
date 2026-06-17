---
doc_type: short
full_text: sources/1921 - WorldStereo - Bridging Camera-Guided Video Generation and Scene Reconstruction via 3D Geometric Memories.md
---

# 1921. WorldStereo: Bridging Camera-Guided Video Generation and Scene Reconstruction via 3D Geometric Memories

**Source type:** CVPR 2026 accepted paper
**Paper title:** WorldStereo: Bridging Camera-Guided Video Generation and Scene Reconstruction via 3D Geometric Memories
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Zhang_WorldStereo_Bridging_Camera-Guided_Video_Generation_and_Scene_Reconstruction_via_3D_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Zhang_WorldStereo_Bridging_Camera-Guided_Video_Generation_and_Scene_Reconstruction_via_3D_CVPR_2026_paper.pdf

## Abstract-backed summary

Recent advances in foundational Video Diffusion Models (VDMs) have yielded significant progress.
Yet, despite the remarkable visual quality of generated videos, reconstructing consistent 3D scenes
from these outputs remains challenging, due to limited camera controllability and inconsistent
generated content when viewed from distinct camera trajectories.In this paper, we propose
WorldStereo, a novel framework that bridges camera-guided video generation and 3D reconstruction via
two dedicated geometric memory modules. Formally, the global-geometric memory enables precise camera
control while injecting coarse structural priors through incrementally updated point
clouds.Moreover, the spatial-stereo memory constrains the model's attention receptive fields with 3D
correspondence to focus on fine-grained details from the memory bank.These components enable
WorldStereo to generate multi-view-consistent videos under precise camera control, facilitating
high-quality 3D reconstruction.Furthermore, the flexible control branch-based WorldStereo shows
impressive efficiency, benefiting from the distribution matching distilled VDM backbone without
joint training.Extensive experiments across both camera-guided video generation and 3D
reconstruction benchmarks demonstrate the effectiveness of our approach. Notably, we show that
WorldStereo acts as a powerful world model, tackling diverse scene generation tasks (whether
starting from perspective or panoramic images) with high-fidelity 3D results. Models will be
released.

## Key concepts

- [[concepts/3d-reconstruction|3D Reconstruction]]
- [[concepts/dynamic-scene-reconstruction|Dynamic Scene Reconstruction]]
- [[concepts/video-diffusion-models|Video Diffusion Models]]
- [[concepts/video-generation|Video Generation]]

## Source note

- [[sources/1921 - WorldStereo - Bridging Camera-Guided Video Generation and Scene Reconstruction via 3D Geometric Memories]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Zhang, Yisu, Cao, Chenjie, Wang, Tengfei, Zuo, Xuhui, Wu, Junta, Zhu, Jianke, Guo, Chunchao

