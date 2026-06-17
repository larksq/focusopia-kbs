---
doc_type: short
full_text: sources/3873 - MaskFocus - Focusing Policy Optimization on Critical Steps for Masked Image Generation.md
---

# 3873. MaskFocus: Focusing Policy Optimization on Critical Steps for Masked Image Generation

**Source type:** CVPR 2026 accepted paper
**Paper title:** MaskFocus: Focusing Policy Optimization on Critical Steps for Masked Image Generation
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Zhang_MaskFocus_Focusing_Policy_Optimization_on_Critical_Steps_for_Masked_Image_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Zhang_MaskFocus_Focusing_Policy_Optimization_on_Critical_Steps_for_Masked_Image_CVPR_2026_paper.pdf

## Abstract-backed summary

Reinforcement learning (RL) has demonstrated significant potential for post-training language models
and autoregressive visual generative models, but adapting RL to masked generative models (MGMs)
remains challenging. The core factor is that policy optimization requires the probability likelihood
of each step due to its multi-step iteration process. This reliance on entire sampling trajectories
introduces high computational cost, whereas natively optimizing random steps often yields suboptimal
results. In this paper, we present MaskFocus, a novel RL framework that achieves effective policy
optimization for MGMs by focusing on critical steps. Specifically, we determine the step-level
information gain by measuring the similarity between the intermediate images at each sampling step
and the final generated image. Crucially, we leverage this to identify the most critical and
valuable steps and execute policy optimization on them. Furthermore, we design a dynamic routing
sampling based on entropy to encourage the model to explore more valuable masking strategies.
Extensive experiments on multiple Text-to-Image benchmarks validate the effectiveness of our method.

## Key concepts

- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/text-to-image-generation|Text-to-Image Generation]]
- [[concepts/video-generation|Video Generation]]
- [[concepts/vision-language-action-models|Vision-Language-Action Models]]

## Source note

- [[sources/3873 - MaskFocus - Focusing Policy Optimization on Critical Steps for Masked Image Generation]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Zhang, Guohui, Yu, Hu, Ma, Xiaoxiao, Pan, Yaning, Xu, Hang, Huang, Jie, Zhao, Feng

