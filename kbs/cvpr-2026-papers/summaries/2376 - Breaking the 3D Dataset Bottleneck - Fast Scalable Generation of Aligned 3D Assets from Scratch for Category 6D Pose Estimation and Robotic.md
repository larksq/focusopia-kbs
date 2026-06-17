---
doc_type: short
full_text: sources/2376 - Breaking the 3D Dataset Bottleneck - Fast Scalable Generation of Aligned 3D Assets from Scratch for Category 6D Pose Estimation and Robotic.md
---

# 2376. Breaking the 3D Dataset Bottleneck: Fast Scalable Generation of Aligned 3D Assets from Scratch for Category 6D Pose Estimation and Robotic Grasping

**Source type:** CVPR 2026 accepted paper
**Paper title:** Breaking the 3D Dataset Bottleneck: Fast Scalable Generation of Aligned 3D Assets from Scratch for Category 6D Pose Estimation and Robotic Grasping
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Guillaume_Breaking_the_3D_Dataset_Bottleneck_Fast_Scalable_Generation_of_Aligned_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Guillaume_Breaking_the_3D_Dataset_Bottleneck_Fast_Scalable_Generation_of_Aligned_CVPR_2026_paper.pdf

## Abstract-backed summary

While 2D vision has been revolutionized by large-scale datasets like ImageNet, 3D vision remains
constrained by the scarcity of high-quality, canonically aligned data. We introduce the first
scalable, automated framework that generates complete category-level 6D pose datasets directly from
text prompts, bypassing the need for existing 3D assets. Our method overcomes key challenges by: (1)
ensuring reliable, scalable asset generation via a controlled text-to-image-to-3D pipeline; (2)
enforcing built-in canonical alignment through depth-conditioned generation, achieving a 96% pose
consistency rate; and (3) enabling large-scale 6D annotation via mixed reality rendering. The
pipeline produces high-quality, aligned 3D meshes in under 3 minutes per object--a 5-20x speedup
over traditional scanning. We generate over 1,000 instances for each of the 153 categories in the
Omni6Dpose benchmark, culminating in 153,000 aligned meshes--a >40x increase in instances per
category over previous aligned real-world datasets. Extensive evaluation demonstrates competitive
zero-shot sim2real transfer on the NOCS 6D pose benchmark and superior robotic grasping performance
in both simulation and real-world zero-shot transfer, where aligned meshes prove essential for
success. We release the largest publicly available aligned 3D mesh dataset, largest category-level
6D pose dataset, grasping simulation environments, and open-source pipeline, providing a critical
step toward foundation models for 3D understanding and enabling efficient, unlimited generation of
task-specific 3D data from scratch. The code and datasets can be found at
https://genomni3d.github.io/

## Key concepts

- [[concepts/3d-content-generation|3D Content Generation]]
- [[concepts/3d-generation|3D Generation]]
- [[concepts/6d-pose-estimation|6D Pose Estimation]]
- [[concepts/robotic-manipulation|Robotic Manipulation]]

## Source note

- [[sources/2376 - Breaking the 3D Dataset Bottleneck - Fast Scalable Generation of Aligned 3D Assets from Scratch for Category 6D Pose Estimation and Robotic]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Guillaume, Duret, Mazurak, Danylo, Zara, Florence, Peters, Jan, Chen, Liming

