---
doc_type: short
full_text: sources/4033 - GA-VLN - Geometry-Aware BEV Representation for Efficient Vision-Language Navigation.md
---

# 4033. GA-VLN: Geometry-Aware BEV Representation for Efficient Vision-Language Navigation

**Source type:** CVPR 2026 accepted paper
**Paper title:** GA-VLN: Geometry-Aware BEV Representation for Efficient Vision-Language Navigation
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Yang_GA-VLN_Geometry-Aware_BEV_Representation_for_Efficient_Vision-Language_Navigation_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Yang_GA-VLN_Geometry-Aware_BEV_Representation_for_Efficient_Vision-Language_Navigation_CVPR_2026_paper.pdf

## Abstract-backed summary

Despite significant progress in Vision-Language Navigation (VLN), existing approaches still rely on
dense RGB videos that produce excessive patch tokens and lack explicit spatial structure, resulting
in substantial computational overhead and limited spatial reasoning. To address these issues, we
introduce the Geometry-Aware BEV (GA-BEV) --a compact, 3D-grounded feature representation that
integrates both explicit and implicit geometric cues into multimodal large language model
(MLLM)-based navigation systems. We construct BEV spatial maps from RGB-D inputs by projecting
visual features into 3D space and aggregating them into an agent-centric layout that preserves
geometric consistency while reducing token redundancy. To further enrich geometric understanding, we
incorporate features from a pretrained 3D foundation model into the BEV space, injecting structural
priors learned from large-scale 3D reconstruction tasks. Together, these complementary
cues--explicit depth-based projection and implicit learned priors--yield compact yet spatially
expressive representations that substantially improve navigation efficiency and performance.
Experiments show that our method achieves state-of-the-art results using only navigation data,
without DAgger augmentation or mixed VQA training, demonstrating the robustness and data efficiency
of the proposed GA-VLN framework.

## Key concepts

- [[concepts/3d-spatial-reasoning|3D Spatial Reasoning]]
- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/vision-language-models|Vision-Language Models]]
- [[concepts/vision-language-navigation|Vision-Language Navigation]]

## Source note

- [[sources/4033 - GA-VLN - Geometry-Aware BEV Representation for Efficient Vision-Language Navigation]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Yang, Jiahao, Wang, Zihan, Li, Xiangyang, Zhu, Xing, Shen, Yujun, Xu, Yinghao, Jiang, Shuqiang

