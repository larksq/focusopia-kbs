---
doc_type: short
full_text: sources/0628 - Dexora - Open-Source VLA for High-DoF Bimanual Dexterity.md
---

# 0628. Dexora: Open-Source VLA for High-DoF Bimanual Dexterity

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** Dexora: Open-Source VLA for High-DoF Bimanual Dexterity
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2605.18722v1
- PDF: https://arxiv.org/pdf/2605.18722v1

## Abstract-backed summary

Vision-Language-Action (VLA) models have recently become a central direction in embodied AI, but
current systems are restricted to either dual-gripper control or single-arm dexterous hand
manipulation. While low-dimensional gripper control can often be handled with simpler methods,
high-dimensional dexterous hand control benefits greatly from full end-to-end VLA learning. In this
work, we introduce Dexora, the first open-source VLA system that natively targets dual-arm,
dual-hand high-DoF manipulation. We design a hybrid teleoperation pipeline that decouples gross arm
kinematics (captured with a custom exoskeleton backpack) from fine finger motion (markerless hand
tracking via Apple Vision Pro), and that drives both a physical dual-arm dual-hand platform and an
identical MuJoCo digital twin. Using that interface, we assemble a large training corpus: an
embodiment-matched synthetic corpus (100K simulated trajectories, 6.5M frames) and a real-world
dataset of 10K teleoperated episodes (2.92M frames). To mitigate noisy teleoperation demonstrations,
we propose a data-quality-aware training recipe: an offline discriminator provides clip-level
weights for diffusion-transformer policy training, down-weighting low-quality demonstrations.
Empirically, Dexora outperforms competitive VLA baselines on both basic and dexterous benchmarks
(e.g., average dexterous success 66.7% vs. 51.7%), attains 90% success on basic tasks, and shows
robust out-of-distribution and cross-embodiment generalization. Ablations confirm the importance of
real data and the discriminator for dexterity.

## Key concepts

- [[concepts/action-vla|Action VLA]]
- [[concepts/high-dimensional|High Dimensional]]
- [[concepts/high-level|High Level]]
- [[concepts/language-action-vla|Language Action VLA]]

## Source note

- [[sources/0628 - Dexora - Open-Source VLA for High-DoF Bimanual Dexterity]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Zongzheng Zhang, Jingrui Pang, Zhuo Yang, Kun Li, Minwen Liao, Saining Zhang, Guoxuan Chi, Jinbang Guo, Huan-ang Gao, Modi Shi, Dongyun Ge, Yao Mu, Jiayuan Gu, Rui Chen, Hao Dong, Huazhe Xu, Li Yi, Yixin Zhu, Hang Zhao, Pengwei Wang, Shanghang Zhang, Guocai Yao, Jianyu Chen, Hongyang Li, Hao Zhao

