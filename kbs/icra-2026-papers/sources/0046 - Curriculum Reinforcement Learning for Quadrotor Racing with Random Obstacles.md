---
doc_type: source
venue: ICRA 2026
paper_index: 46
---

# 0046. Curriculum Reinforcement Learning for Quadrotor Racing with Random Obstacles

## Provenance

- arXiv: http://arxiv.org/abs/2602.24030v1
- PDF: https://arxiv.org/pdf/2602.24030v1
- Authors: Fangyu Sun, Fanxing Li, Yu Hu, Linzuo Zhang, Yueqian Liu, Wenxian Yu, Danping Zou
- Local PDF: not downloaded

## Linked summary

- [[summaries/0046 - Curriculum Reinforcement Learning for Quadrotor Racing with Random Obstacles]]

## Concepts

- [[concepts/advances-reinforcement|Advances Reinforcement]]
- [[concepts/deep-reinforcement|Deep Reinforcement]]

## Abstract

Autonomous drone racing has attracted increasing interest as a research topic for exploring the
limits of agile flight. However, existing studies primarily focus on obstacle-free racetracks, while
the perception and dynamic challenges introduced by obstacles remain underexplored, often resulting
in low success rates and limited robustness in real-world flight. To this end, we propose a novel
vision-based curriculum reinforcement learning framework for training a robust controller capable of
addressing unseen obstacles in drone racing. We combine multi-stage cu rriculum learning, domain
randomization, and a multi-scene updating strategy to address the conflicting challenges of obstacle
avoidance and gate traversal. Our end-to-end control policy is implemented as a single network,
allowing high-speed flight of quadrotors in environments with variable obstacles. Both
hardware-in-the-loop and real-world experiments demonstrate that our method achieves faster lap
times and higher success rates than existing approaches, effectively advancing drone racing in
obstacle-rich environments. The video and code are available at:
https://github.com/SJTU-ViSYS-team/CRL-Drone-Racing.

