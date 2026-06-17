---
doc_type: short
full_text: sources/2035 - Talk2Move - Reinforcement Learning for Text-Instructed Object-Level Geometric Transformation in Scenes.md
---

# 2035. Talk2Move: Reinforcement Learning for Text-Instructed Object-Level Geometric Transformation in Scenes

**Source type:** CVPR 2026 accepted paper
**Paper title:** Talk2Move: Reinforcement Learning for Text-Instructed Object-Level Geometric Transformation in Scenes
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Tan_Talk2Move_Reinforcement_Learning_for_Text-Instructed_Object-Level_Geometric_Transformation_in_Scenes_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Tan_Talk2Move_Reinforcement_Learning_for_Text-Instructed_Object-Level_Geometric_Transformation_in_Scenes_CVPR_2026_paper.pdf

## Abstract-backed summary

We introduce Talk2Move, a reinforcement learning (RL) based diffusion framework for text-instructed
spatial transformation of objects within scenes. Spatially manipulating objects in a scene through
natural language poses a challenge for multimodal generation systems. While existing text-based
manipulation methods can adjust appearance or style, they struggle to perform object-level geometric
transformations--such as translating, rotating, or resizing objects--due to scarce paired
supervision and pixel-level optimization limits. Talk2Move employs Group Relative Policy
Optimization (GRPO) to explore geometric actions through diverse rollouts generated from input
images and lightweight textual variations, removing the need for costly paired data. A spatial
reward guided model aligns geometric transformations with linguistic description, while off-policy
step evaluation and active step sampling improve learning efficiency by focusing on informative
transformation stages. Furthermore, we design object-centric spatial rewards that evaluate
displacement, rotation, and scaling behaviors directly, enabling interpretable and coherent
transformations.Experiments on curated benchmarks demonstrate that Talk2Move achieves precise,
consistent, and semantically faithful object transformations, outperforming existing text-guided
editing approaches in both spatial accuracy and scene coherence.

## Key concepts

- [[concepts/preference-optimization|Preference Optimization]]
- [[concepts/text-to-image-generation|Text-to-Image Generation]]

## Source note

- [[sources/2035 - Talk2Move - Reinforcement Learning for Text-Instructed Object-Level Geometric Transformation in Scenes]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Tan, Jing, Zhang, Zhaoyang, Shen, Yantao, Cai, Jiarui, Yang, Shuo, Wu, Jiajun, Xia, Wei, Tu, Zhuowen, Soatto, Stefano

