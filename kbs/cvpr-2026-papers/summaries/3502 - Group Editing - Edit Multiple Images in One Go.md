---
doc_type: short
full_text: sources/3502 - Group Editing - Edit Multiple Images in One Go.md
---

# 3502. Group Editing: Edit Multiple Images in One Go

**Source type:** CVPR 2026 accepted paper
**Paper title:** Group Editing: Edit Multiple Images in One Go
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Ma_Group_Editing_Edit_Multiple_Images_in_One_Go_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Ma_Group_Editing_Edit_Multiple_Images_in_One_Go_CVPR_2026_paper.pdf

## Abstract-backed summary

In this paper, we tackle the problem of performing consistent and unified modifications across a set
of related images. This task is particularly challenging because these images may vary significantly
in pose, viewpoint, and spatial layout. Achieving coherent edits requires establishing reliable
correspondences across the images, so that modifications can be applied accurately to semantically
aligned regions. To address this, we propose GroupEditing, a novel framework that builds both
explicit and implicit relationships among images within a group. On the explicit side, we extract
geometric correspondences using VGGT, which provides spatial alignment based on visual features. On
the implicit side, we reformulate the image group as a pseudo-video and leverage the temporal
coherence priors learned by pre-trained video models to capture latent relationships. To effectively
fuse these two types of correspondences, we inject the explicit geometric cues from VGGT into the
video model through a novel fusion mechanism. To support large-scale training, we construct
GroupEditData, a new dataset containing high-quality masks and detailed captions for numerous image
groups. Furthermore, to ensure identity preservation during editing, we introduce an
alignment-enhanced RoPE module, which improves the model's ability to maintain consistent appearance
across multiple images. Finally, we present GroupEditBench, a dedicated benchmark designed to
evaluate the effectiveness of group-level image editing. Extensive experiments demonstrate that
GroupEditing significantly outperforms existing methods in terms of visual quality, cross-view
consistency, and semantic alignment.

## Key concepts

- [[concepts/image-editing|Image Editing]]
- [[concepts/instruction-based-image-editing|Instruction-Based Image Editing]]
- [[concepts/video-diffusion-models|Video Diffusion Models]]

## Source note

- [[sources/3502 - Group Editing - Edit Multiple Images in One Go]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Ma, Yue, Wang, Xinyu, Ma, Qianli, Wang, Qinghe, Zheng, Mingzhe, Yang, Xiangpeng, Li, Hao, Zhao, Chongbo, Ying, Jixuan, Yang, Harry, Liu, Hongyu, Chen, Qifeng

