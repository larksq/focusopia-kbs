---
doc_type: short
full_text: sources/1490 - 4DEquine - Disentangling Motion and Appearance for 4D Equine Reconstruction from Monocular Video.md
---

# 1490. 4DEquine: Disentangling Motion and Appearance for 4D Equine Reconstruction from Monocular Video

**Source type:** CVPR 2026 accepted paper
**Paper title:** 4DEquine: Disentangling Motion and Appearance for 4D Equine Reconstruction from Monocular Video
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Lyu_4DEquine_Disentangling_Motion_and_Appearance_for_4D_Equine_Reconstruction_from_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Lyu_4DEquine_Disentangling_Motion_and_Appearance_for_4D_Equine_Reconstruction_from_CVPR_2026_paper.pdf

## Abstract-backed summary

4D reconstruction of equine family (e.g. horses) from monocular video is important for animal
welfare. Previous mainstream 4D animal reconstruction methods require joint optimization of motion
and appearance over a whole video, which is time-consuming and sensitive to incomplete observation.
In this work, we propose a novel framework called 4DEquine by disentangling the 4D reconstruction
problem into two sub-problems: dynamic motion reconstruction and static appearance reconstruction.
For motion, we introduce a simple yet effective spatio-temporal transformer with a post-optimization
stage to regress smooth and pixel-aligned pose and shape sequences from video. For appearance, we
design a novel feed-forward network that reconstructs a high-fidelity, animatable 3D Gaussian avatar
from as few as a single image. To assist training, we create a large-scale synthetic motion dataset,
VarenPoser, which features high-quality surface motions and diverse camera trajectories, as well as
a synthetic appearance dataset, VarenTex, comprising realistic multi-view images generated through
multi-view diffusion. While training only on synthetic datasets, 4DEquine achieves state-of-the-art
performance on real-world APT36K and AiM datasets, demonstrating the superiority of 4DEquine and our
new datasets for both geometry and appearance reconstruction. Comprehensive ablation studies
validate the effectiveness of both the motion and appearance reconstruction network. Code and data
will be released.

## Key concepts

- [[concepts/4d-reconstruction|4D Reconstruction]]
- [[concepts/4d-scene-reconstruction|4D Scene Reconstruction]]
- [[concepts/dynamic-4d-reconstruction|Dynamic 4D Reconstruction]]
- [[concepts/dynamic-scene-reconstruction|Dynamic Scene Reconstruction]]

## Source note

- [[sources/1490 - 4DEquine - Disentangling Motion and Appearance for 4D Equine Reconstruction from Monocular Video]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Lyu, Jin, An, Liang, Cheng, Pujin, Liu, Yebin, Tang, Xiaoying

