---
doc_type: short
full_text: sources/2395 - SCE-Depth - A Spherical Compound Eye Framework for Wide FOV Depth Estimation.md
---

# 2395. SCE-Depth: A Spherical Compound Eye Framework for Wide FOV Depth Estimation

**Source type:** CVPR 2026 accepted paper
**Paper title:** SCE-Depth: A Spherical Compound Eye Framework for Wide FOV Depth Estimation
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Zhu_SCE-Depth_A_Spherical_Compound_Eye_Framework_for_Wide_FOV_Depth_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Zhu_SCE-Depth_A_Spherical_Compound_Eye_Framework_for_Wide_FOV_Depth_CVPR_2026_paper.pdf

## Abstract-backed summary

Accurate depth estimation in wide field is highly desired in applications of autonomous driving,
robot vision and drone controls. Biological compound eyes inspire wide Field of View (FOV) depth
estimation, yet their artificial implementations face the challenge of modality misalignment.
Specifically, the spherical imaging data do not align well with planar neural networks, diminishing
the learning efficiency. Herein, we propose SCE-Depth, a bio-inspired framework for spherical
compound eye depth estimation, which processes spherical images natively on a HEALPix grid using a
spherical neural network. This approach achieves a unified 180deg FOV while avoiding the errors
typically introduced by modality conversion. Additionally, we identify a depth-sensitive gradient
feature from the overlapping FOVs of adjacent ommatidia. To exploit it, we introduce a spherical
Sobel operator called the Spherical Gradient Feature Extractor (SGFE) and a corresponding Spherical
Gradient Loss (SGL), which jointly extract gradient features on the HEALPix grid, enabling
gradient-aware depth prediction. Extensive benchmark experiments demonstrate that these strategies
enable SCE-Depth to substantially reduce depth estimation error compared to fisheye-based baselines,
with particularly large improvements in peripheral accuracy. We also demonstrate the generalization
capability of SCE-Depth to other wide FOV data modalities, such as fisheye and panoramic imagery.
Code is available at https://github.com/ZhuYi2000/SCE-Depth.

## Key concepts

- [[concepts/3d-foundation-models|3D Foundation Models]]
- [[concepts/autonomous-driving|Autonomous Driving]]
- [[concepts/depth-estimation|Depth Estimation]]
- [[concepts/monocular-depth-estimation|Monocular Depth Estimation]]

## Source note

- [[sources/2395 - SCE-Depth - A Spherical Compound Eye Framework for Wide FOV Depth Estimation]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Zhu, Yi, Xiong, Hao, Xiao, Lin, Shi, Ranfeng, Gu, Qinying, Gu, Leilei

