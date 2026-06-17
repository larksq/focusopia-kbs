---
doc_type: short
full_text: sources/3794 - 3DReflecNet - A Large-Scale Dataset for 3D Reconstruction of Reflective, Transparent, and Low-Texture Objects.md
---

# 3794. 3DReflecNet: A Large-Scale Dataset for 3D Reconstruction of Reflective, Transparent, and Low-Texture Objects

**Source type:** CVPR 2026 accepted paper
**Paper title:** 3DReflecNet: A Large-Scale Dataset for 3D Reconstruction of Reflective, Transparent, and Low-Texture Objects
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Liang_3DReflecNet_A_Large-Scale_Dataset_for_3D_Reconstruction_of_Reflective_Transparent_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Liang_3DReflecNet_A_Large-Scale_Dataset_for_3D_Reconstruction_of_Reflective_Transparent_CVPR_2026_paper.pdf

## Abstract-backed summary

Accurate 3D reconstruction of objects with reflective, transparent, or low-texture surfaces still
remains notoriously challenging. Such materials often violate key assumptions in multi-view
reconstruction pipelines, such as photometric consistency and the availability on distinct geometric
texture cues. Existing datasets primarily focus on diffuse, textured objects, and therefore provide
limited insight into performance under real-world material complexities. We introduce 3DReflecNet, a
large-scale hybrid dataset exceeding 22 TB that is specifically designed to benchmark and advance 3D
vision methods for these challenging materials. 3DReflecNet combines two types of data: over 120,000
synthetic instances generated via physically-based rendering of more than 12,000 shapes, and over
1,000 real-world objects captured using consumer devices. Together, these data consist of more than
7 million multi-view frames. The dataset spans diverse materials, complex lighting conditions, and a
wide range of geometric forms--including shapes generated from both real and LLM-synthesized 2D
images using diffusion-based pipelines. To support robust evaluation, we design benchmarks for five
core tasks: image matching, structure-from-motion, novel view synthesis, reflection removal, and
relighting. Extensive experiments demonstrate that state-of-the-art methods struggle to maintain
accuracy across these settings, highlighting the need for more resilient 3D vision models.

## Key concepts

- [[concepts/3d-reconstruction|3D Reconstruction]]
- [[concepts/multi-view-3d-reconstruction|Multi-View 3D Reconstruction]]
- [[concepts/multi-view-reconstruction|Multi-View Reconstruction]]
- [[concepts/novel-view-synthesis|Novel View Synthesis]]

## Source note

- [[sources/3794 - 3DReflecNet - A Large-Scale Dataset for 3D Reconstruction of Reflective, Transparent, and Low-Texture Objects]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Liang, Zhicheng, Yu, Haoyi, Li, Boyan, Zhang, Dayou, Cao, Zijian, Gong, Tianyi, Liu, Junhua, Cui, Shuguang, Wang, Fangxin

