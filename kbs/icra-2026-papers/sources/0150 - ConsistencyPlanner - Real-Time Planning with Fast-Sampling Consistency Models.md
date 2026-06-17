---
doc_type: source
venue: ICRA 2026
paper_index: 150
---

# 0150. ConsistencyPlanner: Real-Time Planning with Fast-Sampling Consistency Models

## Provenance

- arXiv: http://arxiv.org/abs/2606.11569v1
- PDF: https://arxiv.org/pdf/2606.11569v1
- Authors: Qichao Zhang, Xing Fang, Jiaqi Fang, Zhenwen Cai, Jie Ling, Qiankun Yu, Dongbin Zhao
- Local PDF: not downloaded

## Linked summary

- [[summaries/0150 - ConsistencyPlanner - Real-Time Planning with Fast-Sampling Consistency Models]]

## Concepts

- [[concepts/address-this|Address This]]
- [[concepts/autonomous-driving|Autonomous Driving]]
- [[concepts/autonomous-driving-systems|Autonomous Driving Systems]]
- [[concepts/planning-that|Planning That]]

## Abstract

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

