---
doc_type: short
full_text: sources/1300 - DynBridge - Bridging Imagination and Control through Interaction Dynamics for Robot Manipulation.md
---

# 1300. DynBridge: Bridging Imagination and Control through Interaction Dynamics for Robot Manipulation

**Source type:** CVPR 2026 accepted paper
**Paper title:** DynBridge: Bridging Imagination and Control through Interaction Dynamics for Robot Manipulation
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Wang_DynBridge_Bridging_Imagination_and_Control_through_Interaction_Dynamics_for_Robot_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Wang_DynBridge_Bridging_Imagination_and_Control_through_Interaction_Dynamics_for_Robot_CVPR_2026_paper.pdf

## Abstract-backed summary

Recent generative models allow robots to generate future visual outcomes for action guidance, yet
most still address imagination and control independently, resulting in visually coherent rollouts
but physically inconsistent behaviors. While structural priors enhance spatial grounding, these
methods remain visually correlation-driven rather than causally informed, overlooking the
bidirectional coupling between robot actions and the evolving environment. We formalize the coupling
as interaction dynamics, which specify where environmental changes occur and how actions cause them.
Based on this formulation, we introduce DynBridge, an end-to-end framework that unifies imagination
and control through the shared dynamics representation. Specifically, DynBridge realizes this via
three components: (1) an Interaction Dynamics Generator that forecasts interaction dynamics via
joint trajectory generation and action prediction; (2) an Action-Conditioned Dynamics Aggregator
that integrates dynamics under control signals; and (3) a Dynamics-Guided Action Predictor that
leverages the aggregated dynamics to produce executable, context-aware actions. Results demonstrate
that DynBridge consistently outperforms prior methods on simulated and real-world benchmarks without
external pretraining.

## Key concepts

- [[concepts/human-object-interaction|Human-Object Interaction]]
- [[concepts/robot-manipulation|Robot Manipulation]]
- [[concepts/robotic-manipulation|Robotic Manipulation]]
- [[concepts/vision-language-action-models|Vision-Language-Action Models]]

## Source note

- [[sources/1300 - DynBridge - Bridging Imagination and Control through Interaction Dynamics for Robot Manipulation]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Wang, Alex, Dong, Zhiwei, Bai, Qicheng, Zhang, Chenshi, Yi, Yujie, Dai, Guang, Liu, Yong, Wang, Mengmeng

