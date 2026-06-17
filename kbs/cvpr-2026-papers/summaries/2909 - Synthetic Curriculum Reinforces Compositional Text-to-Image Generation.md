---
doc_type: short
full_text: sources/2909 - Synthetic Curriculum Reinforces Compositional Text-to-Image Generation.md
---

# 2909. Synthetic Curriculum Reinforces Compositional Text-to-Image Generation

**Source type:** CVPR 2026 accepted paper
**Paper title:** Synthetic Curriculum Reinforces Compositional Text-to-Image Generation
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Wang_Synthetic_Curriculum_Reinforces_Compositional_Text-to-Image_Generation_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Wang_Synthetic_Curriculum_Reinforces_Compositional_Text-to-Image_Generation_CVPR_2026_paper.pdf

## Abstract-backed summary

Text-to-Image (T2I) generation has long been an open problem, with compositional synthesis remaining
particularly challenging. This task requires accurate rendering of complex scenes containing
multiple objects that exhibit diverse attributes as well as intricate spatial and semantic
relationships, demanding both precise object placement and coherent inter-object interactions. In
this paper, we propose a novel compositional curriculum reinforcement learning framework named
CompGen that addresses compositional weakness in existing T2I models. Specifically, we leverage
scene graphs to establish a novel difficulty criterion for compositional ability and develop a
corresponding adaptive Markov Chain Monte Carlo graph sampling algorithm. This difficulty-aware
approach enables the synthesis of training curriculum data that progressively optimize T2I models
through reinforcement learning. We integrate our curriculum learning approach into Group Relative
Policy Optimization (GRPO) and investigate different curriculum scheduling strategies. Our
experiments reveal that CompGen exhibits distinct scaling curves under different curriculum
scheduling strategies, with easy-to-hard and Gaussian sampling strategies yielding superior scaling
performance compared to random sampling. Extensive experiments demonstrate that CompGen
significantly enhances compositional generation capabilities for both diffusion-based and
auto-regressive T2I models, highlighting its effectiveness in improving the compositional T2I
generation systems.

## Key concepts

- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/text-to-image-generation|Text-to-Image Generation]]
- [[concepts/video-generation|Video Generation]]

## Source note

- [[sources/2909 - Synthetic Curriculum Reinforces Compositional Text-to-Image Generation]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Wang, Shijian, Fu, Runhao, Zhao, Siyi, Zhan, Qingqin, Wang, Xingjian, Jin, Jiarui, Lu, Yuan, Wu, Hanqian, Chen, Cunjian

