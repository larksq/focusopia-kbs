---
doc_type: source
venue: ICRA 2026
paper_index: 390
---

# 0390. SIGN: Safety-Aware Image-Goal Navigation for Autonomous Drones Via Reinforcement Learning

## Provenance

- arXiv: http://arxiv.org/abs/2508.12394v2
- PDF: https://arxiv.org/pdf/2508.12394v2
- Authors: Zichen Yan, Rui Huang, Lei He, Shao Guo, Lin Zhao
- Local PDF: not downloaded

## Linked summary

- [[summaries/0390 - SIGN - Safety-Aware Image-Goal Navigation for Autonomous Drones Via Reinforcement Learning]]

## Concepts

- [[concepts/achieving-this-goal|Achieving This Goal]]
- [[concepts/autonomous-navigation|Autonomous Navigation]]
- [[concepts/aware-control|Aware Control]]
- [[concepts/aware-policy|Aware Policy]]

## Abstract

Image-goal navigation (ImageNav) tasks a robot with autonomously exploring an unknown environment
and reaching a location that visually matches a given target image. While prior works primarily
study ImageNav for ground robots, enabling this capability for autonomous drones is substantially
more challenging due to their need for high-frequency feedback control and global localization for
stable flight. In this paper, we propose a novel sim-to-real framework that leverages reinforcement
learning (RL) to achieve ImageNav for drones. To enhance visual representation ability, our approach
trains the vision backbone with auxiliary tasks, including image perturbations and future transition
prediction, which results in more effective policy training. The proposed algorithm enables
end-to-end ImageNav with direct velocity control, eliminating the need for external localization.
Furthermore, we integrate a depth-based safety module for real-time obstacle avoidance, allowing the
drone to safely navigate in cluttered environments. Unlike most existing drone navigation methods
that focus solely on reference tracking or obstacle avoidance, our framework supports comprehensive
navigation behaviors, including autonomous exploration, obstacle avoidance, and image-goal seeking,
without requiring explicit global mapping. Code and model checkpoints are available at
https://github.com/Zichen-Yan/SIGN.

