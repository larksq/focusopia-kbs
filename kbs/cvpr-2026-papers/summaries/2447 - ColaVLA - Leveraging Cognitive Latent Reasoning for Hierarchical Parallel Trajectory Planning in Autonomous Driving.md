---
doc_type: short
full_text: sources/2447 - ColaVLA - Leveraging Cognitive Latent Reasoning for Hierarchical Parallel Trajectory Planning in Autonomous Driving.md
---

# 2447. ColaVLA: Leveraging Cognitive Latent Reasoning for Hierarchical Parallel Trajectory Planning in Autonomous Driving

**Source type:** CVPR 2026 accepted paper
**Paper title:** ColaVLA: Leveraging Cognitive Latent Reasoning for Hierarchical Parallel Trajectory Planning in Autonomous Driving
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Peng_ColaVLA_Leveraging_Cognitive_Latent_Reasoning_for_Hierarchical_Parallel_Trajectory_Planning_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Peng_ColaVLA_Leveraging_Cognitive_Latent_Reasoning_for_Hierarchical_Parallel_Trajectory_Planning_CVPR_2026_paper.pdf

## Abstract-backed summary

Autonomous driving requires generating safe and reliable trajectories from complex multimodal
inputs. Traditional modular pipelines separate perception, prediction, and planning, while recent
end-to-end (E2E) systems learn them jointly. Vision-language models (VLMs) further enrich this
paradigm by introducing cross-modal priors and commonsense reasoning, yet current VLM-based planners
face three key challenges: (i) a mismatch between discrete text reasoning and continuous control,
(ii) high latency from autoregressive chain-of-thought decoding, and (iii) inefficient or non-causal
planners that limit real-time deployment. We propose ColaVLA, a unified vision-language-action
framework that transfers reasoning from text to a unified latent space and couples it with a
hierarchical, parallel trajectory decoder. The Cognitive Latent Reasoner compresses scene
understanding into compact, decision-oriented meta-action embeddings through ego-adaptive selection
and only two VLM forward passes. The Hierarchical Parallel Planner then generates multi-scale,
causality-consistent trajectories in a single forward pass. Together, these components preserve the
generalization and interpretability of VLMs while enabling efficient, accurate and safe trajectory
generation. Experiments on the nuScenes benchmark show that ColaVLA achieves state-of-the-art
performance in both open-loop and closed-loop settings with favorable efficiency and robustness.

## Key concepts

- [[concepts/autonomous-driving|Autonomous Driving]]
- [[concepts/motion-planning|Motion Planning]]
- [[concepts/vision-language-models|Vision-Language Models]]
- [[concepts/vision-language-action-models|Vision-Language-Action Models]]

## Source note

- [[sources/2447 - ColaVLA - Leveraging Cognitive Latent Reasoning for Hierarchical Parallel Trajectory Planning in Autonomous Driving]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Peng, Qihang, Chen, Xuesong, Yang, Chenye, Shi, Shaoshuai, Li, Hongsheng

