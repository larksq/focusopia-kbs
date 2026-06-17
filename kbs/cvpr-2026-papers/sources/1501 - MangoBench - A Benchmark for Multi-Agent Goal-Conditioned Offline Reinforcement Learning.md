---
doc_type: source
venue: CVPR 2026
paper_index: 1501
---

# 1501. MangoBench: A Benchmark for Multi-Agent Goal-Conditioned Offline Reinforcement Learning

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Wang_MangoBench_A_Benchmark_for_Multi-Agent_Goal-Conditioned_Offline_Reinforcement_Learning_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Wang_MangoBench_A_Benchmark_for_Multi-Agent_Goal-Conditioned_Offline_Reinforcement_Learning_CVPR_2026_paper.pdf
- Authors: Wang, Yi, Zhong, Ningze, Fu, Zhiheng, Wang, Longguang, Zhang, Ye, Guo, Yulan
- Local PDF: not downloaded

## Linked summary

- [[summaries/1501 - MangoBench - A Benchmark for Multi-Agent Goal-Conditioned Offline Reinforcement Learning]]

## Concepts

- [[concepts/embodied-navigation|Embodied Navigation]]
- [[concepts/offline-multi-agent-reinforcement-learning|Offline Multi-Agent Reinforcement Learning]]
- [[concepts/preference-optimization|Preference Optimization]]

## Abstract

Offline Multi-Agent Reinforcement Learning (MARL) is critical for coordinating multiple agents in
costly and unsafe environments, yet existing methods struggle with high sensitivity to reward
functions and weak generalization to new goals, limiting its practical impact. Inspired by
single-agent Offline Goal-Conditioned RL (OGCRL), we propose the first goal-conditioned offline MARL
framework, extending OGCRL to multi-agent settings under both fully decentralized and centralized
training with decentralized execution (CTDE) paradigms. To systematically evaluate this setting, we
introduce MangoBench, the first fully cooperative multi-goal benchmark for MARL, covering 3
environments, 4 agent types, and 47 tasks, designed to assess joint-control locomotion, synchronous
and asynchronous bimanual manipulation, and robustness to high-dimensional inputs. Extensive
experiments demonstrate that our baselines achieve strong multi-goal generalization under sparse
rewards, yet no method dominates all tasks, revealing both the intrinsic complexity and the
unexplored potential of goal-conditioned offline MARL.

