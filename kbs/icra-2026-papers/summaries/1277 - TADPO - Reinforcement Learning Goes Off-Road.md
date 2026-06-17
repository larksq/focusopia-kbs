---
doc_type: short
full_text: sources/1277 - TADPO - Reinforcement Learning Goes Off-Road.md
---

# 1277. TADPO: Reinforcement Learning Goes Off-Road

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** TADPO: Reinforcement Learning Goes Off-Road
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2603.05995v1
- PDF: https://arxiv.org/pdf/2603.05995v1

## Abstract-backed summary

Off-road autonomous driving poses significant challenges such as navigating unmapped, variable
terrain with uncertain and diverse dynamics. Addressing these challenges requires effective
long-horizon planning and adaptable control. Reinforcement Learning (RL) offers a promising solution
by learning control policies directly from interaction. However, because off-road driving is a
long-horizon task with low-signal rewards, standard RL methods are challenging to apply in this
setting. We introduce TADPO, a novel policy gradient formulation that extends Proximal Policy
Optimization (PPO), leveraging off-policy trajectories for teacher guidance and on-policy
trajectories for student exploration. Building on this, we develop a vision-based, end-to-end RL
system for high-speed off-road driving, capable of navigating extreme slopes and obstacle-rich
terrain. We demonstrate our performance in simulation and, importantly, zero-shot sim-to-real
transfer on a full-scale off-road vehicle. To our knowledge, this work represents the first
deployment of RL-based policies on a full-scale off-road platform.

## Key concepts

- [[concepts/autonomous-driving|Autonomous Driving]]
- [[concepts/challenges-such|Challenges Such]]
- [[concepts/long-horizon|Long Horizon]]
- [[concepts/poses-significant|Poses Significant]]

## Source note

- [[sources/1277 - TADPO - Reinforcement Learning Goes Off-Road]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Zhouchonghao Wu, Raymond Song, Vedant Mundheda, Luis E. Navarro-Serment, Christof Schoenborn, Jeff Schneider

