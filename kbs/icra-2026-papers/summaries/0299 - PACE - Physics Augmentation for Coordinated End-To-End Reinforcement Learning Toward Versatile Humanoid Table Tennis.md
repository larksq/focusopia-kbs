---
doc_type: short
full_text: sources/0299 - PACE - Physics Augmentation for Coordinated End-To-End Reinforcement Learning Toward Versatile Humanoid Table Tennis.md
---

# 0299. PACE: Physics Augmentation for Coordinated End-To-End Reinforcement Learning Toward Versatile Humanoid Table Tennis

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** PACE: Physics Augmentation for Coordinated End-To-End Reinforcement Learning Toward Versatile Humanoid Table Tennis
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2509.21690v4
- PDF: https://arxiv.org/pdf/2509.21690v4

## Abstract-backed summary

Humanoid table tennis (TT) demands rapid perception, proactive whole-body motion, and agile footwork
under strict timing--capabilities that remain difficult for end-to-end control policies. We propose
a reinforcement learning (RL) framework that maps ball-position observations directly to whole-body
joint commands for both arm striking and leg locomotion, strengthened by predictive signals and
dense, physics-guided rewards. A lightweight learned predictor, fed with recent ball positions,
estimates future ball states and augments the policy's observations for proactive decision-making.
During training, a physics-based predictor supplies precise future states to construct dense,
informative rewards that lead to effective exploration. The resulting policy attains strong
performance across varied serve ranges (hit rate$\geq$96% and success rate$\geq$92%) in simulations.
Ablation studies confirm that both the learned predictor and the predictive reward design are
critical for end-to-end learning. Deployed zero-shot on a physical Booster T1 humanoid with 23
revolute joints, the policy produces coordinated lateral and forward-backward footwork with
accurate, fast returns, suggesting a practical path toward versatile, competitive humanoid TT. We
have open-sourced our RL training code at: https://github.com/purdue-tracelab/TTRL-ICRA2026

## Key concepts

- [[concepts/end-end|End End]]
- [[concepts/humanoid-whole|Humanoid Whole]]
- [[concepts/humanoid-whole-body|Humanoid Whole Body]]
- [[concepts/whole-body|Whole Body]]

## Source note

- [[sources/0299 - PACE - Physics Augmentation for Coordinated End-To-End Reinforcement Learning Toward Versatile Humanoid Table Tennis]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Muqun Hu, Wenxi Chen, Wenjing Li, Falak Mandali, Zijian He, Renhong Zhang, Praveen Krisna, Katherine Christian, Leo Benaharon, Dizhi Ma, Karthik Ramani, Yan Gu

