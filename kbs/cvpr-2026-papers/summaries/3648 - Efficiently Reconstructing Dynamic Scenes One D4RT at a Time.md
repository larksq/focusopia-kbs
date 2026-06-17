---
doc_type: short
full_text: sources/3648 - Efficiently Reconstructing Dynamic Scenes One D4RT at a Time.md
---

# 3648. Efficiently Reconstructing Dynamic Scenes One D4RT at a Time

**Source type:** CVPR 2026 accepted paper
**Paper title:** Efficiently Reconstructing Dynamic Scenes One D4RT at a Time
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Zhang_Efficiently_Reconstructing_Dynamic_Scenes_One_D4RT_at_a_Time_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Zhang_Efficiently_Reconstructing_Dynamic_Scenes_One_D4RT_at_a_Time_CVPR_2026_paper.pdf

## Abstract-backed summary

Understanding and reconstructing the complex geometry and motion of dynamic 4D scenes from video
remains a formidable challenge in computer vision. This paper introduces D4RT, a simple yet powerful
feedforward network designed to efficiently solve this task. D4RT utilizes a unified transformer
architecture to jointly infer depth, spatio-temporal correspondence, and full camera parameters from
a single video. Its core innovation is a novel mechanism that sidesteps the heavy computation of
dense, per-frame decoding and the complexity of managing multiple, task-specific decoders. Our
unified decoding interface allows the model to independently and efficiently probe the 3D position
of any point in space and time. The result is a lightweight and highly scalable method that enables
remarkably efficient training and inference. We demonstrate that our approach sets a new
state-of-the-art, outperforming previous methods across a wide spectrum of 4D reconstruction tasks.

## Key concepts

- [[concepts/4d-reconstruction|4D Reconstruction]]
- [[concepts/4d-scene-reconstruction|4D Scene Reconstruction]]
- [[concepts/dynamic-4d-reconstruction|Dynamic 4D Reconstruction]]
- [[concepts/dynamic-scene-reconstruction|Dynamic Scene Reconstruction]]

## Source note

- [[sources/3648 - Efficiently Reconstructing Dynamic Scenes One D4RT at a Time]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Zhang, Chuhan, Le Moing, Guillaume, Koppula, Skanda, Rocco, Ignacio, Momeni, Liliane, Xie, Junyu, Sun, Shuyang, Sukthankar, Rahul, Barral, Joëlle K., Hadsell, Raia, Ghahramani, Zoubin, Zisserman, Andrew, Zhang, Junlin, Sajjadi, Mehdi S. M.

