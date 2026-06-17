---
doc_type: short
full_text: sources/0732 - REACH - Explicit Recovery Behavior for Diffusion Policies.md
---

# 0732. REACH: Explicit Recovery Behavior for Diffusion Policies

**Source type:** CVPR 2026 accepted paper
**Paper title:** REACH: Explicit Recovery Behavior for Diffusion Policies
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Ke_REACH_Explicit_Recovery_Behavior_for_Diffusion_Policies_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Ke_REACH_Explicit_Recovery_Behavior_for_Diffusion_Policies_CVPR_2026_paper.pdf

## Abstract-backed summary

Diffusion policies have emerged as a powerful paradigm for robot learning, but their inherent
multi-modality can lead to a diverse set of plausible--though not always optimal--actions from a
single observation. We posit that for a given task, an optimal action exists within this
distribution. Inspired by negative prompting in generative models, we introduce a novel method that
leverages an error detector to identify out-of-distribution (OOD) execution histories and uses them
to construct negative action prompts. This allows our policy to steer away from suboptimal behaviors
and converge towards higher-performance actions. We present a comprehensive ablation study
demonstrating the effectiveness of positive, and negative prompts, and validate our approach on a
suite of simulated benchmarks and real-world robotic tasks. Our results show that the proposed
Negative-Prompt-guided Diffusion Policy achieves significant improvement in task performance by
effectively filtering undesirable action modes.

## Key concepts

- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/text-to-image-generation|Text-to-Image Generation]]

## Source note

- [[sources/0732 - REACH - Explicit Recovery Behavior for Diffusion Policies]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Ke, Zundong, Chen, Junlin, Zhu, Jiayi, Xia, Kuanhao, Zhao, Boyi, Gu, Jiayuan

