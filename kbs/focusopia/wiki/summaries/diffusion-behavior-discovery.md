---
doc_type: short
full_text: sources/diffusion-behavior-discovery.md
# focusopia graphify managed start
focusopia_clusters:
  - kgc-2026-06-10-2176
focusopia_cluster_tags:
  - focusopia/cluster/guided-discovery-of-new-behaviors-using-diffusion-policies-2176
focusopia_graph_run: manual-scholar-digest-2026-06-15
# focusopia graphify managed end
tags:
  - focusopia/cluster/guided-discovery-of-new-behaviors-using-diffusion-policies-2176
---

# Guided Discovery of New Behaviors using Diffusion Policies

## Overview
This paper studies a key limitation of [[concepts/diffusion-policies]] in robotics: when demonstrations are scarce, standard sampling tends to reproduce the most common behaviors and misses valid but rare modes. The authors propose a framework for systematically discovering new executable behaviors by steering samples toward underrepresented trajectories, refining them, and feeding the results back into training.

## Main Idea
The core contribution is a guided search-and-repair loop for diffusion policy rollouts:

1. **Generate candidate trajectories** from a trained diffusion policy.
2. **Guide sampling toward promising rare modes** using a novel potential combined with [[concepts/feynman-kac-methods]] correctors.
3. **Refine trajectories with sampling-based trajectory optimization** to keep them executable.
4. **Reincorporate improved trajectories into training** to retrain the policy.

This creates a feedback loop that not only samples diverse behaviors, but also turns them into training data for further improvement.

## Key Contributions
- Introduces a framework for discovering behaviors that are valid but underrepresented in the original demonstrations.
- Uses a novel guiding potential to bias exploration away from dominant modes.
- Combines diffusion sampling with trajectory optimization to repair infeasible or weak trajectories.
- Demonstrates that the method can consistently uncover new behaviors across multiple manipulation environments.

## Findings
The paper argues that common alternatives have important drawbacks:
- **Guidance-only methods** may push samples into infeasible regions.
- **Reinforcement learning plus diffusion** can struggle to escape local minima.

By contrast, the proposed method is designed to search more systematically for rare behaviors while preserving executability.

## Why It Matters
This work is relevant to [[concepts/robot-vla]] and broader efforts toward [[concepts/physical-general-intelligence]] because it addresses a practical bottleneck in learning robotic behavior from limited data: how to move beyond imitation of the most frequent demonstrations and uncover a richer set of skills.

## Takeaway
The paper presents a practical discovery pipeline for [[concepts/diffusion-policies]] that mines rare behaviors, repairs them into feasible trajectories, and uses them to broaden a robot policy's behavioral repertoire.

## Related Concepts
- [[concepts/guided-behavior-discovery]]
- [[concepts/diffusion-policy-search-repair]]
- [[concepts/synthetic-imitation-learning]]
- [[concepts/diversified-experience-training]]
- [[concepts/human-in-the-loop-learning]]
- [[concepts/feedback-conditioned-planning]]
- [[concepts/motion-grounding]]
- [[concepts/skill-composition]]
- [[concepts/recovery-aware-evaluation]]
