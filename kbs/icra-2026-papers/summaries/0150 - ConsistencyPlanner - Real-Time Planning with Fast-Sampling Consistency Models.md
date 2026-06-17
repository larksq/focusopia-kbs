---
doc_type: short
full_text: sources/0150 - ConsistencyPlanner - Real-Time Planning with Fast-Sampling Consistency Models.md
---

# 0150. ConsistencyPlanner: Real-Time Planning with Fast-Sampling Consistency Models

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** ConsistencyPlanner: Real-Time Planning with Fast-Sampling Consistency Models
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2606.11569v1
- PDF: https://arxiv.org/pdf/2606.11569v1

## Abstract-backed summary

Closed-loop planning in complex, real-world driving scenarios presents a critical challenge for
autonomous driving systems. While traditional rule-based methods are interpretable, their predefined
heuristics lack the adaptability for dynamic traffic environments. Learning-based approaches have
shown considerable promise. Conversely, learning-based approaches, despite their promise, struggle
to balance the modeling diverse and multimodal driving behaviors and real-time planning, often
leading to indecisive or unsafe actions. To address this limitation, we propose Consistency Planner,
a real-time planning framework with fast-sampling consistency models. Our approach is built upon two
key technical contributions. Efficient Multimodal Sampling: We employ fast-sampling consistency
models to generate a diverse set of plausible future trajectories. This enables efficient, real-time
exploration of multimodal actions, overcoming the computational bottlenecks of previous iterative
generative methods. Heterogeneous Feature Fusion: We introduce an attention-enhanced decoder that
dynamically integrates heterogeneous input features (including scene feature and action token) into
a cohesive representation for robust planning. Extensive evaluation in the Waymax simulator
demonstrates superior performance in safety metrics compared to existing methods, with particularly
strong results in challenging dynamic scenarios.

## Key concepts

- [[concepts/address-this|Address This]]
- [[concepts/autonomous-driving|Autonomous Driving]]
- [[concepts/autonomous-driving-systems|Autonomous Driving Systems]]
- [[concepts/planning-that|Planning That]]

## Source note

- [[sources/0150 - ConsistencyPlanner - Real-Time Planning with Fast-Sampling Consistency Models]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Qichao Zhang, Xing Fang, Jiaqi Fang, Zhenwen Cai, Jie Ling, Qiankun Yu, Dongbin Zhao

