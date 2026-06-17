---
doc_type: source
venue: CVPR 2026
paper_index: 2173
---

# 2173. Local Motion Matters: A Deconstruct-Recompose Paradigm for Reinforcement Learning Pre-training from Videos

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Wang_Local_Motion_Matters_A_Deconstruct-Recompose_Paradigm_for_Reinforcement_Learning_Pre-training_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Wang_Local_Motion_Matters_A_Deconstruct-Recompose_Paradigm_for_Reinforcement_Learning_Pre-training_CVPR_2026_paper.pdf
- Authors: Wang, Jinwen, Lin, Youfang, Hu, Xiaobo, Wang, Shuo, Lv, Kai
- Local PDF: not downloaded

## Linked summary

- [[summaries/2173 - Local Motion Matters - A Deconstruct-Recompose Paradigm for Reinforcement Learning Pre-training from Videos]]

## Concepts

- [[concepts/preference-optimization|Preference Optimization]]

## Abstract

Pre-training on large-scale videos to improve reinforcement learning efficiency is promising yet
remains challenging. Existing methods typically treat the agent as an indivisible entity, modeling
motion patterns globally. Such global modeling is tightly coupled with the morphology, hindering
transfer across domains. In contrast, despite the vast disparity in global motions, the local
components exhibit similar motion patterns across different agents. Building on this insight, we
propose a novel Deconstruct-Recompose Paradigm (DRP) for learning transferable local motion
representations. Specifically, in the Deconstruct phase, we identify multiple local points and track
their frame-wise motions, defining each as an Atomic Action. We introduce a Dual-Attention Encoder
(DAE) to learn local motion representations from these Atomic Actions, capturing their
spatiotemporal relationships. In the Recompose phase, we compose local motion representations with a
learnable Motion Aggregation Token '[MAT]' via latent dynamics model learning. Additionally, an
adapter bridges local motion and downstream action-specific dynamics to accelerate policy learning.
Extensive experiments demonstrate that our method effectively transfers to diverse robotic control
and manipulation tasks, significantly improving sample efficiency and performance.

