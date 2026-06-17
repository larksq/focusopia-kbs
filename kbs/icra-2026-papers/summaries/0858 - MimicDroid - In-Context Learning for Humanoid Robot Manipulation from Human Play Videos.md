---
doc_type: short
full_text: sources/0858 - MimicDroid - In-Context Learning for Humanoid Robot Manipulation from Human Play Videos.md
---

# 0858. MimicDroid: In-Context Learning for Humanoid Robot Manipulation from Human Play Videos

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** MimicDroid: In-Context Learning for Humanoid Robot Manipulation from Human Play Videos
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2509.09769v1
- PDF: https://arxiv.org/pdf/2509.09769v1

## Abstract-backed summary

We aim to enable humanoid robots to efficiently solve new manipulation tasks from a few video
examples. In-context learning (ICL) is a promising framework for achieving this goal due to its
test-time data efficiency and rapid adaptability. However, current ICL methods rely on
labor-intensive teleoperated data for training, which restricts scalability. We propose using human
play videos -- continuous, unlabeled videos of people interacting freely with their environment --
as a scalable and diverse training data source. We introduce MimicDroid, which enables humanoids to
perform ICL using human play videos as the only training data. MimicDroid extracts trajectory pairs
with similar manipulation behaviors and trains the policy to predict the actions of one trajectory
conditioned on the other. Through this process, the model acquired ICL capabilities for adapting to
novel objects and environments at test time. To bridge the embodiment gap, MimicDroid first
retargets human wrist poses estimated from RGB videos to the humanoid, leveraging kinematic
similarity. It also applies random patch masking during training to reduce overfitting to
human-specific cues and improve robustness to visual differences. To evaluate few-shot learning for
humanoids, we introduce an open-source simulation benchmark with increasing levels of generalization
difficulty. MimicDroid outperformed state-of-the-art methods and achieved nearly twofold higher
success rates in the real world. Additional materials can be found on:
ut-austin-rpl.github.io/MimicDroid

## Key concepts

- [[concepts/achieving-this-goal|Achieving This Goal]]
- [[concepts/humanoid-robots|Humanoid Robots]]
- [[concepts/manipulation-tasks|Manipulation Tasks]]
- [[concepts/robot-manipulation|Robot Manipulation]]

## Source note

- [[sources/0858 - MimicDroid - In-Context Learning for Humanoid Robot Manipulation from Human Play Videos]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Rutav Shah, Shuijing Liu, Qi Wang, Zhenyu Jiang, Sateesh Kumar, Mingyo Seo, Roberto Martín-Martín, Yuke Zhu

