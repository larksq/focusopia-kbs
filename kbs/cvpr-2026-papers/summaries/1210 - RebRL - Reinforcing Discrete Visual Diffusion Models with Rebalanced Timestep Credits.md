---
doc_type: short
full_text: sources/1210 - RebRL - Reinforcing Discrete Visual Diffusion Models with Rebalanced Timestep Credits.md
---

# 1210. RebRL: Reinforcing Discrete Visual Diffusion Models with Rebalanced Timestep Credits

**Source type:** CVPR 2026 accepted paper
**Paper title:** RebRL: Reinforcing Discrete Visual Diffusion Models with Rebalanced Timestep Credits
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Zhang_RebRL_Reinforcing_Discrete_Visual_Diffusion_Models_with_Rebalanced_Timestep_Credits_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Zhang_RebRL_Reinforcing_Discrete_Visual_Diffusion_Models_with_Rebalanced_Timestep_Credits_CVPR_2026_paper.pdf

## Abstract-backed summary

Discrete Diffusion Models (DDMs) have shown great potential in image generation, especially when
equipped with reinforcement learning (RL) techniques.However, a fundamental yet overlooked
limitation is revealed in our experiments: severe imbalance of credit assignment across timesteps
during training. As a result, early generation timesteps, which carry higher exploration potential
and determine the global structure, provide a smaller contribution to policy optimization.To conquer
this, we propose a simple-yet-effective approach, to Re-balance timestep credit of Reinforcement
Learning (RebRL) for better exploration-exploitation trade-off and more efficient training of
DDMs.RebRL is plug-and-play\textemdash simply replacing uniform temporal policy with strategic
rebalancing along masking stages. RebRL is analytically plausible\textemdashderivation and analysis
show that it enjoys a uniform token-level policy gradient, which benefits policy
optimization.Experiments on text-to-image generation benchmarks show that RebRL achieves
state-of-the-art performance on GenEval and improves human preference score by up to 3.40 while
effectively reducing training steps by ~40\%.

## Key concepts

- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/text-to-image-generation|Text-to-Image Generation]]

## Source note

- [[sources/1210 - RebRL - Reinforcing Discrete Visual Diffusion Models with Rebalanced Timestep Credits]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Zhang, Mu, Ma, Tianren, Liu, Yunfan, Hu, Kun, Ye, Qixiang

