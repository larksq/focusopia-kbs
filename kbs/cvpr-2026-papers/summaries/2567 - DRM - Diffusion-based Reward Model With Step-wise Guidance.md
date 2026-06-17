---
doc_type: short
full_text: sources/2567 - DRM - Diffusion-based Reward Model With Step-wise Guidance.md
---

# 2567. DRM: Diffusion-based Reward Model With Step-wise Guidance

**Source type:** CVPR 2026 accepted paper
**Paper title:** DRM: Diffusion-based Reward Model With Step-wise Guidance
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Zhang_DRM_Diffusion-based_Reward_Model_With_Step-wise_Guidance_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Zhang_DRM_Diffusion-based_Reward_Model_With_Step-wise_Guidance_CVPR_2026_paper.pdf

## Abstract-backed summary

Current mainstream methods of aligning diffusion models with human preferences typically employ
VLM-based reward models.However, these reward models, pre-trained for semantic alignment, struggle
to capture the essential perceptual qualities--such as aesthetics, composition, and visual
harmony.In this work, we argue that a model capable of high-fidelity generation must possess a
profound understanding of these visual attributes.Based on this insight, we introduce the
Diffusion-based Reward Model (DRM), a novel paradigm that use the pre-trained diffusion model as a
powerful evaluative backbone.A key advantage of the DRM is its unique ability to assess not only the
final image but also the noisy intermediate latents at any stage of the generative process. We
leverage this step-wise evaluative capacity in two ways.First, we propose Step-wise GRPO, a
reinforcement learning algorithm that provides dense, per-step rewards to resolve the imprecise
credit assignment problem in GRPO algorithm, leading to more stable and effective alignment.Second,
we introduce Step-wise Sampling, a novel inference strategy that employs the DRM as a dynamic guide
to evaluate multiple generation paths at each step, steering the process towards higher-quality
outcomes.Extensive experiments confirm that our approach significantly enhances the final quality of
generated images.

## Key concepts

- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/preference-learning|Preference Learning]]
- [[concepts/preference-optimization|Preference Optimization]]
- [[concepts/text-to-image-generation|Text-to-Image Generation]]

## Source note

- [[sources/2567 - DRM - Diffusion-based Reward Model With Step-wise Guidance]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Zhang, Jaxon, Yang, Binxin, Yin, Hubery, Li, Chen, LYU, Jing

