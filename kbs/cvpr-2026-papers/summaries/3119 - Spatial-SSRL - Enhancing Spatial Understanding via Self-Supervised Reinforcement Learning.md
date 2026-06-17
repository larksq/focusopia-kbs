---
doc_type: short
full_text: sources/3119 - Spatial-SSRL - Enhancing Spatial Understanding via Self-Supervised Reinforcement Learning.md
---

# 3119. Spatial-SSRL: Enhancing Spatial Understanding via Self-Supervised Reinforcement Learning

**Source type:** CVPR 2026 accepted paper
**Paper title:** Spatial-SSRL: Enhancing Spatial Understanding via Self-Supervised Reinforcement Learning
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Liu_Spatial-SSRL_Enhancing_Spatial_Understanding_via_Self-Supervised_Reinforcement_Learning_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Liu_Spatial-SSRL_Enhancing_Spatial_Understanding_via_Self-Supervised_Reinforcement_Learning_CVPR_2026_paper.pdf

## Abstract-backed summary

Spatial understanding remains a weakness of Large Vision-Language Models (LVLMs). Existing
supervised fine-tuning (SFT) and recent reinforcement learning with verifiable rewards (RLVR)
pipelines depend on costly supervision, specialized tools, or constrained environments that limit
scale. We introduce Spatial-SSRL, a self-supervised RL paradigm that derives verifiable signals
directly from ordinary RGB or RGB-D images. Spatial-SSRL automatically formulates five pretext tasks
that capture 2D and 3D spatial structure: shuffled patch reordering, flipped patch recognition,
cropped patch inpainting, regional depth ordering, and relative 3D position prediction. These tasks
provide ground-truth answers that are easy to verify and require no human or LVLM annotation.
Training on our tasks substantially improves spatial reasoning while preserving general visual
capabilities. On seven spatial understanding benchmarks in both image and video settings,
Spatial-SSRL delivers average accuracy gains of 4.63% (3B) and 3.89% (7B) over the Qwen2.5-VL
baselines. Our results show that simple, intrinsic supervision enables RLVR at scale and provides a
practical route to stronger spatial intelligence in LVLMs.

## Key concepts

- [[concepts/3d-spatial-reasoning|3D Spatial Reasoning]]
- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/self-supervised-video-learning|Self-Supervised Video Learning]]
- [[concepts/spatial-intelligence|Spatial Intelligence]]

## Source note

- [[sources/3119 - Spatial-SSRL - Enhancing Spatial Understanding via Self-Supervised Reinforcement Learning]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Liu, Yuhong, Zhang, Beichen, Zang, Yuhang, Cao, Yuhang, Xing, Long, Dong, Xiaoyi, Duan, Haodong, Lin, Dahua, Wang, Jiaqi

