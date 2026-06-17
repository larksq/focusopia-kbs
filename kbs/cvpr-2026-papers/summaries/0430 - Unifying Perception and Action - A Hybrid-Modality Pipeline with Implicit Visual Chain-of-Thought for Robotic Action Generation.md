---
doc_type: short
full_text: sources/0430 - Unifying Perception and Action - A Hybrid-Modality Pipeline with Implicit Visual Chain-of-Thought for Robotic Action Generation.md
---

# 0430. Unifying Perception and Action: A Hybrid-Modality Pipeline with Implicit Visual Chain-of-Thought for Robotic Action Generation

**Source type:** CVPR 2026 accepted paper
**Paper title:** Unifying Perception and Action: A Hybrid-Modality Pipeline with Implicit Visual Chain-of-Thought for Robotic Action Generation
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Ma_Unifying_Perception_and_Action_A_Hybrid-Modality_Pipeline_with_Implicit_Visual_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Ma_Unifying_Perception_and_Action_A_Hybrid-Modality_Pipeline_with_Implicit_Visual_CVPR_2026_paper.pdf

## Abstract-backed summary

Vision-Language-Action (VLA) models built upon Chain-of-Thought (CoT) have achieved remarkable
success in advancing general-purpose robotic agents, owing to its significant perceptual
comprehension. Recently, since text-only CoT struggles to adequately capture scene details in
complex spatial environments, a highly promising strategy involves leveraging visual priors to guide
robotic action generation. Nevertheless, these strategies face two inherent challenges: (i) a
modality gap between visual observations and low-level actions, and (ii) unstable training due to
competing objectives between visual prediction and action generation. To address these challenges,
we propose a Vision-Integrated Trajectory Alignment (VITA) framework that learns a shared discrete
latent space for vision and action, enabling joint modeling of perception and motor control. VITA
introduces a implicit visual CoT: autoregressively generated tokens is simultaneously decoded into
future frames predictions and robot actions, thereby internalizing visual dynamics as an inductive
bias for motion planning. Extensive experiments on simulated and real-world environments demonstrate
state-of-the-art performance. VITA improves 14.5%, 9.6% and 12.1% over existing baselines on CALVIN,
LIBERO and SimplerEnv. Furthermore, VITA attains an average success rate of 80.5% across six
real-world tasks, demonstrating its potential as a generalist robotic manipulation model.

## Key concepts

- [[concepts/motion-planning|Motion Planning]]
- [[concepts/robot-manipulation|Robot Manipulation]]
- [[concepts/robotic-manipulation|Robotic Manipulation]]
- [[concepts/vision-language-action-models|Vision-Language-Action Models]]

## Source note

- [[sources/0430 - Unifying Perception and Action - A Hybrid-Modality Pipeline with Implicit Visual Chain-of-Thought for Robotic Action Generation]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Ma, Xiangkai, Xing, Lekai, Zhang, Han, Li, Wenzhong, Lu, Sanglu

