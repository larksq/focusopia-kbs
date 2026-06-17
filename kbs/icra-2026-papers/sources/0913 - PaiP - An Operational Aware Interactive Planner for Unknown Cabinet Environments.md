---
doc_type: source
venue: ICRA 2026
paper_index: 913
---

# 0913. PaiP: An Operational Aware Interactive Planner for Unknown Cabinet Environments

## Provenance

- arXiv: http://arxiv.org/abs/2509.11516v1
- PDF: https://arxiv.org/pdf/2509.11516v1
- Authors: Chengjin Wang, Zheng Yan, Yanmin Zhou, Runjie Shen, Zhipeng Wang, Bin Cheng, Bin He
- Local PDF: not downloaded

## Linked summary

- [[summaries/0913 - PaiP - An Operational Aware Interactive Planner for Unknown Cabinet Environments]]

## Concepts

- [[concepts/aware-motion|Aware Motion]]
- [[concepts/closed-loop|Closed Loop]]
- [[concepts/constrained-environments|Constrained Environments]]
- [[concepts/unknown-environments|Unknown Environments]]

## Abstract

Box/cabinet scenarios with stacked objects pose significant challenges for robotic motion due to
visual occlusions and constrained free space. Traditional collision-free trajectory planning methods
often fail when no collision-free paths exist, and may even lead to catastrophic collisions caused
by invisible objects. To overcome these challenges, we propose an operational aware interactive
motion planner (PaiP) a real-time closed-loop planning framework utilizing multimodal tactile
perception. This framework autonomously infers object interaction features by perceiving motion
effects at interaction interfaces. These interaction features are incorporated into grid maps to
generate operational cost maps. Building upon this representation, we extend sampling-based planning
methods to interactive planning by optimizing both path cost and operational cost. Experimental
results demonstrate that PaiP achieves robust motion in narrow spaces.

