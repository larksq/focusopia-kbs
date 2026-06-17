---
doc_type: short
full_text: sources/1144 - KiRAS - Keyframe Guided Self-Imitation for Robust and Adaptive Skill Learning in Quadruped Robots.md
---

# 1144. KiRAS: Keyframe Guided Self-Imitation for Robust and Adaptive Skill Learning in Quadruped Robots

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** KiRAS: Keyframe Guided Self-Imitation for Robust and Adaptive Skill Learning in Quadruped Robots
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2603.15179v1
- PDF: https://arxiv.org/pdf/2603.15179v1

## Abstract-backed summary

With advances in reinforcement learning and imitation learning, quadruped robots can acquire diverse
skills within a single policy by imitating multiple skill-specific datasets. However, the lack of
datasets on complex terrains limits the ability of such multi-skill policies to generalize
effectively in unstructured environments. Inspired by animation, we adopt keyframes as minimal and
universal skill representations, relaxing dataset constraints and enabling the integration of
terrain adaptability with skill diversity. We propose Keyframe Guided Self-Imitation for Robust and
Adaptive Skill Learning (KiRAS), an end-to-end framework for acquiring and transitioning between
diverse skill primitives on complex terrains. KiRAS first learns diverse skills on flat terrain
through keyframe-guided self-imitation, eliminating the need for expert datasets; then continues
training the same policy network on rough terrains to enhance robustness. To eliminate catastrophic
forgetting, a proficiency-based Skill Initialization Technique is introduced. Experiments on Solo-8
and Unitree Go1 robots show that KiRAS enables robust skill acquisition and smooth transitions
across challenging terrains. This framework demonstrates its potential as a lightweight platform for
multi-skill generation and dataset collection. It further enables flexible skill transitions that
enhance locomotion on challenging terrains.

## Key concepts

- [[concepts/enables-robots|Enables Robots]]
- [[concepts/enabling-robots|Enabling Robots]]
- [[concepts/quadruped-robots|Quadruped Robots]]
- [[concepts/robots-this|Robots This]]

## Source note

- [[sources/1144 - KiRAS - Keyframe Guided Self-Imitation for Robust and Adaptive Skill Learning in Quadruped Robots]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Xiaoyi Wei, Peng Zhai, Jiaxin Tu, Yueqi Zhang, Yuqi Li, Zonghao Zhang, Hu Zhou, Lihua Zhang

