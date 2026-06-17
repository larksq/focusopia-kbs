---
doc_type: short
full_text: sources/1051 - RLFTSim - Realistic and Controllable Multi-Agent Traffic Simulation via Reinforcement Learning Fine-Tuning.md
---

# 1051. RLFTSim: Realistic and Controllable Multi-Agent Traffic Simulation via Reinforcement Learning Fine-Tuning

**Source type:** CVPR 2026 accepted paper
**Paper title:** RLFTSim: Realistic and Controllable Multi-Agent Traffic Simulation via Reinforcement Learning Fine-Tuning
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Ahmadi_RLFTSim_Realistic_and_Controllable_Multi-Agent_Traffic_Simulation_via_Reinforcement_Learning_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Ahmadi_RLFTSim_Realistic_and_Controllable_Multi-Agent_Traffic_Simulation_via_Reinforcement_Learning_CVPR_2026_paper.pdf

## Abstract-backed summary

Supervised open-loop training has been widely adopted for training traffic simulation models;
however, it fails to capture the inherently dynamic, multi-agent interactions common in complex
driving scenarios. We introduce RLFTSim, a reinforcement-learning-based fine-tuning framework that
enhances scenario realism by aligning simulator rollouts with real-world data distributions and
provides a method for distilling goal-conditioned controllability in scenario generation. We
instantiate RLFTSim on top of a pre-trained simulation model, design a reward that balances fidelity
and controllability, and perform comprehensive experiments on the Waymo Open Motion Dataset. Our
results show improvements in realism, achieving state-of-the-art performance. Compared with other
heuristic search-based fine-tuning methods, RLFTSim requires significantly fewer samples due to a
proposed low-variance and dense reward signal, and it directly addresses the realism alignment issue
by design. We also demonstrate the effectiveness of our approach for distilling traffic simulation
controllability through goal conditioning. Project page is available at
https://ehsan-ami.github.io/rlftsim.

## Key concepts

- [[concepts/driving-world-models|Driving World Models]]
- [[concepts/offline-multi-agent-reinforcement-learning|Offline Multi-Agent Reinforcement Learning]]
- [[concepts/physics-informed-learning|Physics-Informed Learning]]
- [[concepts/world-models|World Models]]

## Source note

- [[sources/1051 - RLFTSim - Realistic and Controllable Multi-Agent Traffic Simulation via Reinforcement Learning Fine-Tuning]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Ahmadi, Ehsan, Schofield, Hunter, Khamidehi, Behzad, Arasteh, Fazel, Shan, Jinjun, Mou, Lili, Bai, Dongfeng, Rezaee, Kasra

