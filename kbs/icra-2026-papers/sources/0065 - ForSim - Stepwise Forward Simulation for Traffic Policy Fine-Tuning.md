---
doc_type: source
venue: ICRA 2026
paper_index: 65
---

# 0065. ForSim: Stepwise Forward Simulation for Traffic Policy Fine-Tuning

## Provenance

- arXiv: http://arxiv.org/abs/2602.01916v1
- PDF: https://arxiv.org/pdf/2602.01916v1
- Authors: Keyu Chen, Wenchao Sun, Hao Cheng, Zheng Fu, Sifa Zheng
- Local PDF: not downloaded

## Linked summary

- [[summaries/0065 - ForSim - Stepwise Forward Simulation for Traffic Policy Fine-Tuning]]

## Concepts

- [[concepts/address-these|Address These]]
- [[concepts/aware-policy|Aware Policy]]
- [[concepts/fine-tuning|Fine Tuning]]
- [[concepts/policy-that|Policy That]]

## Abstract

As the foundation of closed-loop training and evaluation in autonomous driving, traffic simulation
still faces two fundamental challenges: covariate shift introduced by open-loop imitation learning
and limited capacity to reflect the multimodal behaviors observed in real-world traffic. Although
recent frameworks such as RIFT have partially addressed these issues through group-relative
optimization, their forward simulation procedures remain largely non-reactive, leading to
unrealistic agent interactions within the virtual domain and ultimately limiting simulation
fidelity. To address these issues, we propose ForSim, a stepwise closed-loop forward simulation
paradigm. At each virtual timestep, the traffic agent propagates the virtual candidate trajectory
that best spatiotemporally matches the reference trajectory through physically grounded motion
dynamics, thereby preserving multimodal behavioral diversity while ensuring intra-modality
consistency. Other agents are updated with stepwise predictions, yielding coherent and
interaction-aware evolution. When incorporated into the RIFT traffic simulation framework, ForSim
operates in conjunction with group-relative optimization to fine-tune traffic policy. Extensive
experiments confirm that this integration consistently improves safety while maintaining efficiency,
realism, and comfort. These results underscore the importance of modeling closed-loop multimodal
interactions within forward simulation and enhance the fidelity and reliability of traffic
simulation for autonomous driving. Project Page: https://currychen77.github.io/ForSim/

