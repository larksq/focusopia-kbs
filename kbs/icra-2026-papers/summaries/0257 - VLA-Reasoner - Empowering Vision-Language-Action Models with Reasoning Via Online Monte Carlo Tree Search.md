---
doc_type: short
full_text: sources/0257 - VLA-Reasoner - Empowering Vision-Language-Action Models with Reasoning Via Online Monte Carlo Tree Search.md
---

# 0257. VLA-Reasoner: Empowering Vision-Language-Action Models with Reasoning Via Online Monte Carlo Tree Search

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** VLA-Reasoner: Empowering Vision-Language-Action Models with Reasoning Via Online Monte Carlo Tree Search
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2509.22643v2
- PDF: https://arxiv.org/pdf/2509.22643v2

## Abstract-backed summary

Vision-Language-Action models (VLAs) achieve strong performance in general robotic manipulation
tasks by scaling imitation learning. However, existing VLAs are limited to predicting short-sighted
next-action, which struggle with long-horizon trajectory tasks due to incremental deviations. To
address this problem, we propose a plug-in framework named \method that effectively empowers
off-the-shelf VLAs with the capability of foreseeing future states via test-time scaling.
Specifically, \method samples and rolls out possible action trajectories where involved actions are
rationales to generate future states via a world model, which enables \method to foresee and reason
potential outcomes and search for the optimal actions. We further leverage Monte Carlo Tree Search
(MCTS) to improve search efficiency in large action spaces, where step-wise VLA predictions seed the
root. Meanwhile, we introduce a confidence sampling mechanism based on Kernel Density Estimation
(KDE), to enable efficient exploration in MCTS without redundant VLA queries. We evaluate
intermediate states in MCTS via an offline value estimation strategy, to score predicted futures and
correct deviations with long-term feedback. We conducted extensive experiments in both simulators
and the real world, demonstrating that our proposed VLA-Reasoner achieves significant improvements
over the state-of-the-art VLAs. Our method highlights a potential pathway toward scalable test-time
computation of robotic manipulation. The project website is available at:
https://vla-reasoner.github.io/.

## Key concepts

- [[concepts/action-vla|Action VLA]]
- [[concepts/address-this|Address This]]
- [[concepts/language-action|Language Action]]
- [[concepts/language-action-vla|Language Action VLA]]

## Source note

- [[sources/0257 - VLA-Reasoner - Empowering Vision-Language-Action Models with Reasoning Via Online Monte Carlo Tree Search]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Wenkai Guo, Guanxing Lu, Haoyuan Deng, Zhenyu Wu, Yansong Tang, Ziwei Wang

