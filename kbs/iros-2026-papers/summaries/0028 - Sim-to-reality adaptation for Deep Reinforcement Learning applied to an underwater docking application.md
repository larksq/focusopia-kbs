---
doc_type: short
full_text: sources/0028 - Sim-to-reality adaptation for Deep Reinforcement Learning applied to an underwater docking application.md
---

# 0028. Sim-to-reality adaptation for Deep Reinforcement Learning applied to an underwater docking application

**Source type:** IROS 2026 accepted arXiv paper
**Paper title:** Sim-to-reality adaptation for Deep Reinforcement Learning applied to an underwater docking application
**Venue:** IROS 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2603.12020v1
- PDF: https://arxiv.org/pdf/2603.12020v1

## Abstract-backed summary

Deep Reinforcement Learning (DRL) offers a robust alternative to traditional control methods for
autonomous underwater docking, particularly in adapting to unpredictable environmental conditions.
However, bridging the "sim-to-real" gap and managing high training latencies remain significant
bottlenecks for practical deployment. This paper presents a systematic approach for autonomous
docking using the Girona Autonomous Underwater Vehicle (AUV) by leveraging a high-fidelity digital
twin environment. We adapted the Stonefish simulator into a multiprocessing RL framework to
significantly accelerate the learning process while incorporating realistic AUV dynamics, collision
models, and sensor noise. Using the Proximal Policy Optimization (PPO) algorithm, we developed a
6-DoF control policy trained in a headless environment with randomized starting positions to ensure
generalized performance. Our reward structure accounts for distance, orientation, action smoothness,
and adaptive collision penalties to facilitate soft docking. Experimental results demonstrate that
the agent achieved a success rate of over 90% in simulation. Furthermore, successful validation in a
physical test tank confirmed the efficacy of the sim-to-reality adaptation, with the DRL controller
exhibiting emergent behaviors such as pitch-based braking and yaw oscillations to assist in
mechanical alignment.

## Key concepts

- [[concepts/adaptation-deep-reinforcement|Adaptation Deep Reinforcement]]
- [[concepts/application-deep|Application Deep]]
- [[concepts/application-deep-reinforcement|Application Deep Reinforcement]]
- [[concepts/applied-underwater-docking|Applied Underwater Docking]]

## Source note

- [[sources/0028 - Sim-to-reality adaptation for Deep Reinforcement Learning applied to an underwater docking application]]

## Notes

- The paper is an accepted IROS 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB.
- Authors: Alaaeddine Chaarani, Narcis Palomeras, Pere Ridao

