---
doc_type: source
venue: CVPR 2026
paper_index: 723
---

# 0723. SEBA: Sample-Efficient Black-Box Attacks on Visual Reinforcement Learning

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Huang_SEBA_Sample-Efficient_Black-Box_Attacks_on_Visual_Reinforcement_Learning_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Huang_SEBA_Sample-Efficient_Black-Box_Attacks_on_Visual_Reinforcement_Learning_CVPR_2026_paper.pdf
- Authors: Huang, Tairan, Jin, Yulin, Liu, Junxu, Ye, Qingqing, Hu, Haibo
- Local PDF: not downloaded

## Linked summary

- [[summaries/0723 - SEBA - Sample-Efficient Black-Box Attacks on Visual Reinforcement Learning]]

## Concepts

- [[concepts/adversarial-attacks|Adversarial Attacks]]
- [[concepts/adversarial-robustness|Adversarial Robustness]]
- [[concepts/preference-optimization|Preference Optimization]]

## Abstract

Visual reinforcement learning has achieved remarkable progress in visual control and robotics, but
its vulnerability to adversarial perturbations remains underexplored. Most existing black-box
attacks focus on vector-based or discrete-action RL, and their effectiveness on image-based
continuous control is limited by the large action space and excessive environment queries. We
propose SEBA, a sample-efficient framework for black-box adversarial attacks on visual RL agents.
SEBA integrates a shadow Q model that estimates cumulative rewards under adversarial conditions, a
generative adversarial network that produces visually imperceptible perturbations, and a world model
that simulates environment dynamics to reduce real-world queries. Through a two-stage iterative
training procedure that alternates between learning the shadow model and refining the generator,
SEBA achieves strong attack performance while maintaining efficiency. Experiments on MuJoCo and
Atari benchmarks show that SEBA significantly reduces cumulative rewards, preserves visual fidelity,
and greatly decreases environment interactions compared to prior black-box and white-box methods.
The code is available at https://github.com/tairanhuang/seba online.

