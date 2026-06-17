---
doc_type: short
full_text: sources/0915 - Embodiment‑Aware Generalist Specialist Distillation for Unified Humanoid Whole-Body Control.md
---

# 0915. Embodiment‑Aware Generalist Specialist Distillation for Unified Humanoid Whole-Body Control

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** Embodiment‑Aware Generalist Specialist Distillation for Unified Humanoid Whole-Body Control
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2602.02960v2
- PDF: https://arxiv.org/pdf/2602.02960v2

## Abstract-backed summary

Humanoid Whole-Body Controllers trained with reinforcement learning (RL) have recently achieved
remarkable performance, yet many target a single robot embodiment. Variations in dynamics, degrees
of freedom (DoFs), and kinematic topology still hinder a single policy from commanding diverse
humanoids. Moreover, obtaining a generalist policy that not only transfers across embodiments but
also supports richer behaviors-beyond simple walking to squatting, leaning-remains especially
challenging. In this work, we tackle these obstacles by introducing EAGLE, an iterative
generalist-specialist distillation framework that produces a single unified policy that controls
multiple heterogeneous humanoids without per-robot reward tuning. During each cycle,
embodiment-specific specialists are forked from the current generalist, refined on their respective
robots, and new skills are distilled back into the generalist by training on the pooled embodiment
set. Repeating this loop until performance convergence produces a robust Whole-Body Controller
validated on robots such as Unitree H1, G1, and Fourier N1. We conducted experiments on five
different robots in simulation and four in real-world settings. Through quantitative evaluations,
EAGLE achieves high tracking accuracy and robustness compared to other methods, marking a step
toward scalable, fleet-level humanoid control. See more details at https://eagle-wbc.github.io/

## Key concepts

- [[concepts/aware-control|Aware Control]]
- [[concepts/humanoid-whole|Humanoid Whole]]
- [[concepts/humanoid-whole-body|Humanoid Whole Body]]
- [[concepts/whole-body|Whole Body]]

## Source note

- [[sources/0915 - Embodiment‑Aware Generalist Specialist Distillation for Unified Humanoid Whole-Body Control]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Quanquan Peng, Yunfeng Lin, Yufei Xue, Jiangmiao Pang, Weinan Zhang

