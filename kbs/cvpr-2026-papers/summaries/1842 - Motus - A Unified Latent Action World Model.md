---
doc_type: short
full_text: sources/1842 - Motus - A Unified Latent Action World Model.md
---

# 1842. Motus: A Unified Latent Action World Model

**Source type:** CVPR 2026 accepted paper
**Paper title:** Motus: A Unified Latent Action World Model
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Bi_Motus_A_Unified_Latent_Action_World_Model_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Bi_Motus_A_Unified_Latent_Action_World_Model_CVPR_2026_paper.pdf

## Abstract-backed summary

While a general embodied agent must function as a unified system, current methods are built on
isolated models for understanding, world modeling, and control. This fragmentation prevents unifying
multimodal generative capabilities and hinders learning from large-scale, heterogeneous data. In
this paper, we propose Motus, a unified latent action world model that leverages existing general
pretrained models and rich, sharable motion information. Motus introduces a Mixture-of-Transformer
(MoT) architecture to integrate three experts (ie, understanding, video generation, and action) and
adopts a UniDiffuser-style scheduler to enable flexible switching between different modeling modes
(ie, world models, vision-language-action models, inverse dynamics models, video generation models,
and video-action joint prediction). Motus further leverages the optical flow to learn latent actions
and adopts a recipe with three-phase training pipeline and six-layer data pyramid, thereby
extracting pixel-level "delta action" and enabling large-scale action pretraining. Experiments show
that Motus achieves superior performance against state-of-the-art methods in both simulation (a +15%
improvement over X-VLA and a +45% improvement over Pi-0.5) and real-world scenarios(improved by +11
48%), demonstrating unified modeling of all functionalities and priors significantly benefits
downstream robotic tasks.

## Key concepts

- [[concepts/embodied-navigation|Embodied Navigation]]
- [[concepts/video-generation|Video Generation]]
- [[concepts/vision-language-action-models|Vision-Language-Action Models]]
- [[concepts/world-models|World Models]]

## Source note

- [[sources/1842 - Motus - A Unified Latent Action World Model]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Bi, Hongzhe, Tan, Hengkai, Xie, Shenghao, Wang, Zeyuan, Huang, Shuhe, Liu, Haitian, Zhao, Ruowen, Feng, Yao, Xiang, Chendong, Rong, Yinze, Zhao, Hongyan, Liu, Hanyu, Su, Zhizhong, Ma, Lei, Su, Hang, Zhu, Jun

