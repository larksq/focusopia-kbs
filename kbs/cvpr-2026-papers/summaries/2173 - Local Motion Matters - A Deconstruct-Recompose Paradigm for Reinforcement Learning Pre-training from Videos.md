---
doc_type: short
full_text: sources/2173 - Local Motion Matters - A Deconstruct-Recompose Paradigm for Reinforcement Learning Pre-training from Videos.md
---

# 2173. Local Motion Matters: A Deconstruct-Recompose Paradigm for Reinforcement Learning Pre-training from Videos

**Source type:** CVPR 2026 accepted paper
**Paper title:** Local Motion Matters: A Deconstruct-Recompose Paradigm for Reinforcement Learning Pre-training from Videos
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Wang_Local_Motion_Matters_A_Deconstruct-Recompose_Paradigm_for_Reinforcement_Learning_Pre-training_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Wang_Local_Motion_Matters_A_Deconstruct-Recompose_Paradigm_for_Reinforcement_Learning_Pre-training_CVPR_2026_paper.pdf

## Abstract-backed summary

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

## Key concepts

- [[concepts/preference-optimization|Preference Optimization]]

## Source note

- [[sources/2173 - Local Motion Matters - A Deconstruct-Recompose Paradigm for Reinforcement Learning Pre-training from Videos]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Wang, Jinwen, Lin, Youfang, Hu, Xiaobo, Wang, Shuo, Lv, Kai

