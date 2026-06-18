---
doc_type: short
full_text: sources/0019 - Masked Skill Token Training for Hierarchical Off-Dynamics Transfer.md
---

# Masked Skill Token Training for Hierarchical Off-Dynamics Transfer

**Source:** Accepted ICLR 2026 Poster paper  
**Paper title:** Masked Skill Token Training for Hierarchical Off-Dynamics Transfer  
**OpenReview:** https://openreview.net/forum?id=K4ngUOra9m  
**PDF:** https://openreview.net/pdf/b71d9ffa3e6fe943193b07c51bd50dec614d185e.pdf  
**Primary area:** reinforcement learning  
**Authors:** Zeyu Feng, Haiyan Yin, Yew-Soon Ong, Harold Soh

## Summary

This paper proposes **Masked Skill Token Training (MSTT)**, a fully offline hierarchical reinforcement learning framework for transferring policies across environments with altered dynamics using only observation-based demonstrations. The central idea is to build a discrete skill representation from trajectories, then learn to plan and value those skills under simulated dynamics shifts induced by masking. The method is designed for **[[concepts/offline-reinforcement-learning]]**, **[[concepts/hierarchical-reinforcement-learning]]**, and **[[concepts/transfer-learning]]** settings where action labels and direct interaction with the target environment are unavailable.

## Core idea

MSTT combines three main components:

1. **Unsupervised trajectory tokenization** to construct a discrete skill space from demonstrations.
2. **Masked Bellman updates** to train a skill-conditioned value function while selectively disabling skills, which acts as a proxy for off-dynamics variation.
3. **Diffusion-based trajectory generation** with feasibility filtering so the agent can execute temporally extended behaviors without needing action annotations.

Together, these pieces let the system perform planning over skills rather than primitive actions, making it better suited to long-horizon transfer in **[[concepts/embodied-ai]]** and other structured control problems.

## What the paper contributes

- Introduces **masking as a mechanism for modeling dynamics shift** in offline hierarchical RL.
- Learns a transferable skill space from **observation-only demonstrations**.
- Uses **skill-conditioned value learning** to support planning under shifted dynamics.
- Produces executable trajectories through a **diffusion-based generator** plus validity filtering.
- Demonstrates effectiveness in both **discrete** and **continuous** domains.

## Key findings

The paper reports that MSTT can generalize across altered dynamics without online fine-tuning or access to target-environment actions. Its results suggest that **mask-guided planning** is a promising strategy for robust policy transfer in offline settings. The authors position MSTT as, to their knowledge, the first work to use masking specifically to simulate and generalize across off-dynamics environments.

## Why it matters

MSTT addresses a difficult setting where standard reinforcement learning methods often struggle: the agent must transfer behavior using only logged demonstrations while the environment dynamics differ from the training environment. The paper’s approach is notable because it:

- avoids dependence on action labels,
- avoids target-environment interaction,
- explicitly models structure through skills,
- and connects offline learning with robustness to dynamics change.

This makes the work relevant to scalable transfer in robotics and **[[concepts/embodied-ai]]**, especially where collecting fresh interaction data is expensive or unsafe.

## Notable concepts

- **Observation-only demonstrations**
- **Discrete skill space**
- **Masked Bellman updates**
- **Dynamics shift simulation**
- **Skill-conditioned value functions**
- **Diffusion-based trajectory generation**
- **Feasibility-based filtering**
- **Temporally extended actions**

## Related wiki concepts

Potential cross-document connections:

- **[[concepts/offline-reinforcement-learning]]** for learning from fixed datasets without environment access.
- **[[concepts/hierarchical-reinforcement-learning]]** for skill-level control and long-horizon planning.
- **[[concepts/transfer-learning]]** for policy reuse across environments.
- **[[concepts/embodied-ai]]** for agent transfer in physical or simulated settings.
- **[[concepts/diffusion-models]]** for generative trajectory synthesis.
- **[[concepts/skill-discovery]]** for unsupervised construction of latent skill spaces.
- **[[concepts/dynamics-shift]]** for robustness under environment changes.

## Takeaway

MSTT shows that masking learned skills can act as a practical surrogate for dynamics variation, enabling offline hierarchical policies to transfer more robustly across environments.

## Related Concepts
- [[concepts/task-conditioned-control]]
- [[concepts/physics-based-simulation]]
- [[concepts/stochastic-optimization]]
