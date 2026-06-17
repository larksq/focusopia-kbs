---
doc_type: short
full_text: sources/3919 - FastLightGen - Fast and Light Video Generation with Fewer Steps and Parameters.md
---

# 3919. FastLightGen: Fast and Light Video Generation with Fewer Steps and Parameters

**Source type:** CVPR 2026 accepted paper
**Paper title:** FastLightGen: Fast and Light Video Generation with Fewer Steps and Parameters
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Shao_FastLightGen_Fast_and_Light_Video_Generation_with_Fewer_Steps_and_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Shao_FastLightGen_Fast_and_Light_Video_Generation_with_Fewer_Steps_and_CVPR_2026_paper.pdf

## Abstract-backed summary

The recent advent of powerful video generation models, such as Hunyuan, WanX, Veo3, and Kling, has
inaugurated a new era in the field. However, the practical deployment of these models is severely
impeded by their substantial computational overhead, which stems from enormous parameter counts and
the iterative, multi-step sampling process required during inference. Prior research on accelerating
generative models has predominantly followed two distinct trajectories: reducing the number of
sampling steps (e.g., LCM, DMD, and MagicDistillation) or compressing the model size for more
efficient inference (e.g., ICMD). The potential of simultaneously compressing both to create a fast
and lightweight model remains an unexplored avenue. In this paper, we propose _**FastLightGen**_, an
algorithm that transforms large, computationally expensive models into fast, lightweight
counterparts. The core idea is to construct an optimal teacher model, one engineered to maximize
student performance, within a synergistic framework for distilling both model size and inference
steps. Our extensive experiments on HunyuanVideo-ATI2V and WanX-TI2V reveal that a generator using
4-step sampling and 30% parameter pruning achieves optimal visual quality under a constrained
inference budget. Furthermore, FastLightGen consistently outperforms all competing methods,
establishing a new state-of-the-art in efficient video generation.

## Key concepts

- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/video-generation|Video Generation]]

## Source note

- [[sources/3919 - FastLightGen - Fast and Light Video Generation with Fewer Steps and Parameters]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Shao, Shitong, Gu, Yufei, Xie, Zeke

