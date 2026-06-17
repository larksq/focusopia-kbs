---
doc_type: source
venue: ICRA 2026
paper_index: 238
---

# 0238. SEG-Parking: Towards Safe, Efficient, and Generalizable Autonomous Parking Via End-To-End Offline Reinforcement Learning

## Provenance

- arXiv: http://arxiv.org/abs/2509.13956v1
- PDF: https://arxiv.org/pdf/2509.13956v1
- Authors: Zewei Yang, Zengqi Peng, Jun Ma
- Local PDF: not downloaded

## Linked summary

- [[summaries/0238 - SEG-Parking - Towards Safe, Efficient, and Generalizable Autonomous Parking Via End-To-End Offline Reinforcement Learning]]

## Concepts

- [[concepts/address-this|Address This]]
- [[concepts/autonomous-driving|Autonomous Driving]]
- [[concepts/autonomous-driving-systems|Autonomous Driving Systems]]
- [[concepts/end-end|End End]]

## Abstract

Autonomous parking is a critical component for achieving safe and efficient urban autonomous
driving. However, unstructured environments and dynamic interactions pose significant challenges to
autonomous parking tasks. To address this problem, we propose SEG-Parking, a novel end-to-end
offline reinforcement learning (RL) framework to achieve interaction-aware autonomous parking.
Notably, a specialized parking dataset is constructed for parking scenarios, which include those
without interference from the opposite vehicle (OV) and complex ones involving interactions with the
OV. Based on this dataset, a goal-conditioned state encoder is pretrained to map the fused
perception information into the latent space. Then, an offline RL policy is optimized with a
conservative regularizer that penalizes out-of-distribution actions. Extensive closed-loop
experiments are conducted in the high-fidelity CARLA simulator. Comparative results demonstrate the
superior performance of our framework with the highest success rate and robust generalization to
out-of-distribution parking scenarios. The related dataset and source code will be made publicly
available after the paper is accepted.

