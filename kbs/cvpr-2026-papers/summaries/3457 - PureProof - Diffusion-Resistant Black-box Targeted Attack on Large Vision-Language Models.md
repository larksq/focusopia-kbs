---
doc_type: short
full_text: sources/3457 - PureProof - Diffusion-Resistant Black-box Targeted Attack on Large Vision-Language Models.md
---

# 3457. PureProof: Diffusion-Resistant Black-box Targeted Attack on Large Vision-Language Models

**Source type:** CVPR 2026 accepted paper
**Paper title:** PureProof: Diffusion-Resistant Black-box Targeted Attack on Large Vision-Language Models
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Cao_PureProof_Diffusion-Resistant_Black-box_Targeted_Attack_on_Large_Vision-Language_Models_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Cao_PureProof_Diffusion-Resistant_Black-box_Targeted_Attack_on_Large_Vision-Language_Models_CVPR_2026_paper.pdf

## Abstract-backed summary

Large Vision-Language Models (VLMs) are increasingly deployed across diverse applications, such as
AI agents, yet remain vulnerable to targeted adversarial attacks. However, the practical robustness
of such attacks often remains unclear with limited evaluation under defenses. Diffusion-based
purification (DBP), a widely adopted black-box defense, effectively blocks current attacks by
removing adversarial perturbations via generative diffusion. Prior DBP evasion attacks target
white-box image classifiers and are ill-suited to VLMs, incurring high computational costs and
gradient instability when adapted. In this paper, we present PureProof, a black-box targeted attack
on VLMs resilient to DBP. It consists of three core components. Stochastic Reverse Alignment (SRA)
guides adversarial optimization via single-step reverse prediction, avoiding costly full-trajectory
backpropagation. Adaptive Re-noising Augmentation (ARA) mitigates diffusion stochasticity through
timestep-adaptive re-noising. Self-Consistency Regularization (SCR) stabilizes optimization by
promoting local temporal coherence. Extensive experiments on open-source and commercial VLMs show
that PureProof consistently outperforms prior attacks against DBP and achieves strong noise
resilience, revealing critical vulnerabilities in VLMs and offering broader safety implications for
real-world VLM deployments, including emerging agentic settings.

## Key concepts

- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/multimodal-large-language-models|Multimodal Large Language Models]]
- [[concepts/vision-language-models|Vision-Language Models]]

## Source note

- [[sources/3457 - PureProof - Diffusion-Resistant Black-box Targeted Attack on Large Vision-Language Models]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Cao, Yiming, Wang, Dong, Lyu, Xinqi, Xiao, Bin

