---
doc_type: short
full_text: sources/2550 - FlowHijack - A Dynamics-Aware Backdoor Attack on Flow-Matching Vision-Language-Action Models.md
---

# 2550. FlowHijack: A Dynamics-Aware Backdoor Attack on Flow-Matching Vision-Language-Action Models

**Source type:** CVPR 2026 accepted paper
**Paper title:** FlowHijack: A Dynamics-Aware Backdoor Attack on Flow-Matching Vision-Language-Action Models
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/An_FlowHijack_A_Dynamics-Aware_Backdoor_Attack_on_Flow-Matching_Vision-Language-Action_Models_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/An_FlowHijack_A_Dynamics-Aware_Backdoor_Attack_on_Flow-Matching_Vision-Language-Action_Models_CVPR_2026_paper.pdf

## Abstract-backed summary

Vision-Language-Action (VLA) models are emerging as a cornerstone for robotics, with flow-matching
policies like \pi_0 showing great promise in generating smooth, continuous actions. As these models
advance, their unique action generation mechanism--the vector field dynamics--presents a critical
yet unexplored security vulnerability, particularly backdoor vulnerabilities. Existing backdoor
attacks designed for autoregressive discretization VLAs cannot be directly applied to this new
continuous dynamics.We introduce FlowHijack, the first backdoor attack framework to systematically
target the underlying vector-field dynamics of flow-matching VLAs. Our method combines a novel
\tau-conditioned injection strategy, which manipulates the initial phase of the action generation,
with a dynamics mimicry regularizer. Experiments demonstrate that FlowHijack achieves high attack
success rates using stealthy, context-aware triggers where prior works failed. Crucially, it
preserves benign task performance and, by enforcing kinematic similarity, generates malicious
actions that are behaviorally indistinguishable from normal actions. Our findings reveal a
significant vulnerability in continuous embodied models, highlighting the urgent need for defenses
targeting the model's internal generative dynamics.

## Key concepts

- [[concepts/flow-matching|Flow Matching]]
- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/vision-language-models|Vision-Language Models]]
- [[concepts/vision-language-action-models|Vision-Language-Action Models]]

## Source note

- [[sources/2550 - FlowHijack - A Dynamics-Aware Backdoor Attack on Flow-Matching Vision-Language-Action Models]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: An, Xinyuan, Luo, Tao, Peng, Gengyun, Wang, Yaobing, Ren, Kui, Wang, Dongxia

