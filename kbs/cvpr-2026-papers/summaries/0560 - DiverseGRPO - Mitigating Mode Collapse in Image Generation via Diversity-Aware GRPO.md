---
doc_type: short
full_text: sources/0560 - DiverseGRPO - Mitigating Mode Collapse in Image Generation via Diversity-Aware GRPO.md
---

# 0560. DiverseGRPO: Mitigating Mode Collapse in Image Generation via Diversity-Aware GRPO

**Source type:** CVPR 2026 accepted paper
**Paper title:** DiverseGRPO: Mitigating Mode Collapse in Image Generation via Diversity-Aware GRPO
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Liu_DiverseGRPO_Mitigating_Mode_Collapse_in_Image_Generation_via_Diversity-Aware_GRPO_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Liu_DiverseGRPO_Mitigating_Mode_Collapse_in_Image_Generation_via_Diversity-Aware_GRPO_CVPR_2026_paper.pdf

## Abstract-backed summary

Reinforcement learning (RL), particularly GRPO, improves image generation quality significantly by
comparing the relative performance of images generated within the same group. However, in the later
stages of training, the model tends to produce homogenized outputs, lacking creativity and visual
diversity, restricting the application scenarios of the model. This issue can be analyzed from both
reward modeling and generation dynamics perspectives. First, traditional GRPO relies on single
sample quality as the reward signal, driving the model to converge toward a few high reward
generation modes while neglecting distribution-level diversity. Second, conventional GRPO
regularization neglects the dominant role of early stage denoising in preserving diversity, causing
a misaligned regularization budget that limits the achievable quality-diversity trade-off.Motivated
by these insights, we revisit the diversity degradation problem from both reward modeling and
generation dynamics. At the reward level, we propose a distributional creativity bonus based on
semantic grouping. Specifically, we construct a distribution-level representation via spectral
clustering over samples generated from the same caption, and adaptively allocate exploratory rewards
according to group sizes to encourage the discovery of novel visual modes. At the generation level,
we introduce a structure-aware regularization, which enforces stronger early-stage constraints to
preserve diversity without compromising reward optimization efficiency. Experiments demonstrate that
our method achieves an 13%~18% improvement in semantic diversity under matched quality scores,
establishing a new Pareto frontier between image quality and diversity for GRPO-based image
generation.

## Key concepts

- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/preference-learning|Preference Learning]]
- [[concepts/preference-optimization|Preference Optimization]]
- [[concepts/video-generation|Video Generation]]

## Source note

- [[sources/0560 - DiverseGRPO - Mitigating Mode Collapse in Image Generation via Diversity-Aware GRPO]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Liu, Henglin, Huang, Huijuan, Wang, Jing, Liu, Chang, Li, Xiu, Ji, Xiangyang

