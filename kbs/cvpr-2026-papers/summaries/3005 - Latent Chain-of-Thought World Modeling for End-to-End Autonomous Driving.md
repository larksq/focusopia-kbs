---
doc_type: short
full_text: sources/3005 - Latent Chain-of-Thought World Modeling for End-to-End Autonomous Driving.md
---

# 3005. Latent Chain-of-Thought World Modeling for End-to-End Autonomous Driving

**Source type:** CVPR 2026 accepted paper
**Paper title:** Latent Chain-of-Thought World Modeling for End-to-End Autonomous Driving
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Tan_Latent_Chain-of-Thought_World_Modeling_for_End-to-End_Autonomous_Driving_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Tan_Latent_Chain-of-Thought_World_Modeling_for_End-to-End_Autonomous_Driving_CVPR_2026_paper.pdf

## Abstract-backed summary

Recent Vision-Language-Action (VLA) models for autonomous driving explore inference-time reasoning
as a way to improve driving performance and safety in challenging scenarios. Most prior work uses
natural language to express chain-of-thought (CoT) reasoning before producing driving actions.
However, text may not be the most efficient representation for reasoning. In this work, we present
Latent-CoT-Drive (LDrive): a model that expresses CoT in a latent language that captures possible
outcomes of the driving actions being considered. Our approach unifies CoT reasoning and decision
making by representing both in an action-aligned latent space. Instead of natural language, the
model reasons by interleaving (1) action-proposal tokens, which use the same vocabulary as the
model's output actions; and (2) world model tokens, which are grounded in a learned latent world
model and express future outcomes of these actions. We cold start latent CoT by supervising the
model's action proposals and world model tokens based on ground-truth future rollouts of the scene.
We then post-train with closed-loop reinforcement learning to strengthen reasoning capabilities. On
a large-scale end-to-end driving benchmark, LDrive achieves faster inference, better trajectory
quality, and larger improvements from interactive reinforcement learning compared to both
non-reasoning and text-reasoning baselines.

## Key concepts

- [[concepts/autonomous-driving|Autonomous Driving]]
- [[concepts/chain-of-thought-reasoning|Chain-of-Thought Reasoning]]
- [[concepts/vision-language-action-models|Vision-Language-Action Models]]
- [[concepts/world-models|World Models]]

## Source note

- [[sources/3005 - Latent Chain-of-Thought World Modeling for End-to-End Autonomous Driving]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Tan, Shuhan, Chitta, Kashyap, Chen, Yuxiao, Tian, Ran, You, Yurong, Wang, Yan, Luo, Wenjie, Cao, Yulong, Krähenbühl, Philipp, Pavone, Marco, Ivanovic, Boris

