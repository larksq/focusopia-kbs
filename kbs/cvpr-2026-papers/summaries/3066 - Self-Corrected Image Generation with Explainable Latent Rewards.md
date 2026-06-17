---
doc_type: short
full_text: sources/3066 - Self-Corrected Image Generation with Explainable Latent Rewards.md
---

# 3066. Self-Corrected Image Generation with Explainable Latent Rewards

**Source type:** CVPR 2026 accepted paper
**Paper title:** Self-Corrected Image Generation with Explainable Latent Rewards
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Luo_Self-Corrected_Image_Generation_with_Explainable_Latent_Rewards_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Luo_Self-Corrected_Image_Generation_with_Explainable_Latent_Rewards_CVPR_2026_paper.pdf

## Abstract-backed summary

Despite significant progress in text-to-image generation, aligning outputs with complex prompts
remains challenging, particularly for fine-grained semantics and spatial relations. This difficulty
stems from the feed-forward nature of generation, which requires anticipating alignment without
fully understanding the output. In contrast, evaluating generated images is more tractable.
Motivated by this asymmetry, we propose xLARD, a self-correcting framework that uses multimodal
large language models to guide generation through Explainable Latent Rewards. xLARD introduces a
lightweight corrector that refines latent representations based on structured feedback from
model-generated references. A key component is a differentiable mapping from latent edits to
interpretable reward signals, enabling continuous latent-level guidance from non-differentiable
image-level evaluations. This mechanism allows the model to understand, assess, and correct itself
during generation. Experiments across diverse generation and editing tasks show that xLARD improves
semantic alignment and visual fidelity while maintaining generative priors, offering a
data-efficient and generalizable solution to bridging the gap between comprehension and synthesis.

## Key concepts

- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/multimodal-large-language-models|Multimodal Large Language Models]]
- [[concepts/text-to-image-generation|Text-to-Image Generation]]
- [[concepts/video-generation|Video Generation]]

## Source note

- [[sources/3066 - Self-Corrected Image Generation with Explainable Latent Rewards]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Luo, Yinyi, Gokhale, Hrishikesh, Savvides, Marios, Wang, Jindong, He, Shengfeng

