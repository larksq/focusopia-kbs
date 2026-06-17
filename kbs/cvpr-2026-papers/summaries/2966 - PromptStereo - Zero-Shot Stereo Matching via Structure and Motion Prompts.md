---
doc_type: short
full_text: sources/2966 - PromptStereo - Zero-Shot Stereo Matching via Structure and Motion Prompts.md
---

# 2966. PromptStereo: Zero-Shot Stereo Matching via Structure and Motion Prompts

**Source type:** CVPR 2026 accepted paper
**Paper title:** PromptStereo: Zero-Shot Stereo Matching via Structure and Motion Prompts
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Wang_PromptStereo_Zero-Shot_Stereo_Matching_via_Structure_and_Motion_Prompts_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Wang_PromptStereo_Zero-Shot_Stereo_Matching_via_Structure_and_Motion_Prompts_CVPR_2026_paper.pdf

## Abstract-backed summary

Modern stereo matching methods have leveraged monocular depth foundation models to achieve superior
zero-shot generalization performance. However, most existing methods primarily focus on extracting
robust features for cost volume construction or disparity initialization. At the same time, the
iterative refinement stage, which is also crucial for zero-shot generalization, remains
underexplored. Some methods treat monocular depth priors as guidance for iteration, but conventional
GRU-based architectures struggle to exploit them due to the limited representation capacity. In this
paper, we propose Prompt Recurrent Unit (PRU), a novel iterative refinement module based on the
decoder of monocular depth foundation models. By integrating monocular structure and stereo motion
cues as prompts into the decoder, PRU enriches the latent representations of monocular depth
foundation models with absolute stereo-scale information while preserving their inherent monocular
depth priors. Experiments demonstrate that our PromptStereo achieves state-of-the-art zero-shot
generalization performance across multiple datasets, while maintaining comparable or faster
inference speed. Our findings highlight prompt-guided iterative refinement as a promising direction
for zero-shot stereo matching.

## Key concepts

- [[concepts/compositional-zero-shot-learning|Compositional Zero-Shot Learning]]
- [[concepts/depth-estimation|Depth Estimation]]
- [[concepts/partial-shape-matching|Partial Shape Matching]]
- [[concepts/vision-language-models|Vision-Language Models]]

## Source note

- [[sources/2966 - PromptStereo - Zero-Shot Stereo Matching via Structure and Motion Prompts]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Wang, Xianqi, Yang, Hao, Wang, Hangtian, Cheng, Junda, Xu, Gangwei, Lin, Min, Yang, Xin

