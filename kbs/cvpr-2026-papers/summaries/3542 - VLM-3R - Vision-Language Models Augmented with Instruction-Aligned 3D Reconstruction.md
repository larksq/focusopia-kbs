---
doc_type: short
full_text: sources/3542 - VLM-3R - Vision-Language Models Augmented with Instruction-Aligned 3D Reconstruction.md
---

# 3542. VLM-3R: Vision-Language Models Augmented with Instruction-Aligned 3D Reconstruction

**Source type:** CVPR 2026 accepted paper
**Paper title:** VLM-3R: Vision-Language Models Augmented with Instruction-Aligned 3D Reconstruction
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Fan_VLM-3R_Vision-Language_Models_Augmented_with_Instruction-Aligned_3D_Reconstruction_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Fan_VLM-3R_Vision-Language_Models_Augmented_with_Instruction-Aligned_3D_Reconstruction_CVPR_2026_paper.pdf

## Abstract-backed summary

The rapid advancement of Large Multimodal Models (LMMs) for 2D images and videos has sparked
interest in extending these models to 3D scenes, with the goal of human-like visual-spatial
intelligence. However, achieving deep spatial understanding comparable to human capabilities remains
challenging for both model design and data acquisition. Existing methods often rely on external
depth sensors for geometry capture or off-the-shelf algorithms for pre-constructing 3D maps, which
limits their scalability.In this work, we introduce VLM-3R, a framework for Vision-Language Models
that couples 3D reconstructive instruction tuning with scalable training data curation and a new
benchmark for temporal reasoning. Specifically, VLM-3R processes monocular video frames with a
geometry encoder that derives implicit 3D tokens representing scene context (spatial tokens) and
camera motion (view tokens). In parallel, we build a scalable data creation pipeline with over 200K
3D reconstructive instruction-tuning question-answer pairs. To evaluate temporal reasoning, we
further introduce the Vision-Spatial-Temporal Intelligence benchmark (VSTI-Bench), which contains
over 138.6K question-answer pairs across five distinct tasks focused on evolving spatial
relationships. Extensive experiments show that VLM-3R supports robust visual-spatial reasoning and
improves the understanding of temporal 3D context changes, enabling monocular 3D spatial assistance
and embodied reasoning.

## Key concepts

- [[concepts/3d-reconstruction|3D Reconstruction]]
- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/multimodal-large-language-models|Multimodal Large Language Models]]
- [[concepts/vision-language-models|Vision-Language Models]]

## Source note

- [[sources/3542 - VLM-3R - Vision-Language Models Augmented with Instruction-Aligned 3D Reconstruction]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Fan, Zhiwen, Zhang, Jian, Li, Renjie, Zhang, Junge, Chen, Runjin, Hu, Hezhen, Wang, Kevin, Wang, Peihao, Qu, Huaizhi, Zhou, Shijie, Wang, Dilin, Yan, Zhicheng, Xu, Hongyu, Theiss, Justin, Chen, Tianlong, Li, Jiachen, Tu, Zhengzhong, Wang, Zhangyang, Ranjan, Rakesh

