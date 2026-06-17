---
doc_type: short
full_text: sources/1515 - Stepwise Credit Assignment for GRPO on Flow-Matching Models.md
---

# 1515. Stepwise Credit Assignment for GRPO on Flow-Matching Models

**Source type:** CVPR 2026 accepted paper
**Paper title:** Stepwise Credit Assignment for GRPO on Flow-Matching Models
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Savani_Stepwise_Credit_Assignment_for_GRPO_on_Flow-Matching_Models_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Savani_Stepwise_Credit_Assignment_for_GRPO_on_Flow-Matching_Models_CVPR_2026_paper.pdf

## Abstract-backed summary

Flow-GRPO successfully applies reinforcement learning to flow models, but uses uniform credit
assignment across all steps. This ignores the temporal structure of diffusion generation: early
steps determine composition and content (low-frequency structure), while late steps resolve details
and textures (high-frequency details). Moreover, assigning uniform credit based solely on the final
image can inadvertently reward suboptimal intermediate steps, especially when errors are corrected
later in the diffusion trajectory. We propose Stepwise-Flow-GRPO, which assigns credit based on each
step's reward improvement. By leveraging Tweedie's formula to obtain intermediate reward estimates
and introducing gain-based advantages, our method achieves superior sample efficiency and faster
convergence. We also introduce a DDIM-inspired SDE that improves reward quality while preserving
stochasticity for policy gradients.

## Key concepts

- [[concepts/flow-matching|Flow Matching]]
- [[concepts/offline-multi-agent-reinforcement-learning|Offline Multi-Agent Reinforcement Learning]]
- [[concepts/partial-shape-matching|Partial Shape Matching]]
- [[concepts/preference-learning|Preference Learning]]

## Source note

- [[sources/1515 - Stepwise Credit Assignment for GRPO on Flow-Matching Models]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Savani, Yash, Kveton, Branislav, Liu, Yuchen, Wang, Yilin, Shi, Jing, Mukherjee, Subhojyoti, Vlassis, Nikos, Singh, Krishna Kumar

