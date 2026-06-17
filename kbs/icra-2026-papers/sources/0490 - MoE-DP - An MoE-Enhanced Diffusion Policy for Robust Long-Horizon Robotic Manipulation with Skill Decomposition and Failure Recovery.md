---
doc_type: source
venue: ICRA 2026
paper_index: 490
---

# 0490. MoE-DP: An MoE-Enhanced Diffusion Policy for Robust Long-Horizon Robotic Manipulation with Skill Decomposition and Failure Recovery

## Provenance

- arXiv: http://arxiv.org/abs/2511.05007v1
- PDF: https://arxiv.org/pdf/2511.05007v1
- Authors: Baiye Cheng, Tianhai Liang, Suning Huang, Maanping Shao, Feihong Zhang, Botian Xu, Zhengrong Xue, Huazhe Xu
- Local PDF: not downloaded

## Linked summary

- [[summaries/0490 - MoE-DP - An MoE-Enhanced Diffusion Policy for Robust Long-Horizon Robotic Manipulation with Skill Decomposition and Failure Recovery]]

## Concepts

- [[concepts/diffusion-policy|Diffusion Policy]]
- [[concepts/long-horizon|Long Horizon]]
- [[concepts/long-horizon-tasks|Long Horizon Tasks]]
- [[concepts/robotic-manipulation|Robotic Manipulation]]

## Abstract

Diffusion policies have emerged as a powerful framework for robotic visuomotor control, yet they
often lack the robustness to recover from subtask failures in long-horizon, multi-stage tasks and
their learned representations of observations are often difficult to interpret. In this work, we
propose the Mixture of Experts-Enhanced Diffusion Policy (MoE-DP), where the core idea is to insert
a Mixture of Experts (MoE) layer between the visual encoder and the diffusion model. This layer
decomposes the policy's knowledge into a set of specialized experts, which are dynamically activated
to handle different phases of a task. We demonstrate through extensive experiments that MoE-DP
exhibits a strong capability to recover from disturbances, significantly outperforming standard
baselines in robustness. On a suite of 6 long-horizon simulation tasks, this leads to a 36% average
relative improvement in success rate under disturbed conditions. This enhanced robustness is further
validated in the real world, where MoE-DP also shows significant performance gains. We further show
that MoE-DP learns an interpretable skill decomposition, where distinct experts correspond to
semantic task primitives (e.g., approaching, grasping). This learned structure can be leveraged for
inference-time control, allowing for the rearrangement of subtasks without any re-training.Our video
and code are available at the https://moe-dp-website.github.io/MoE-DP-Website/.

