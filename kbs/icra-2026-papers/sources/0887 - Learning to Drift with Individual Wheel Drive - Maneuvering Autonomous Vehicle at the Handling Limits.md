---
doc_type: source
venue: ICRA 2026
paper_index: 887
---

# 0887. Learning to Drift with Individual Wheel Drive: Maneuvering Autonomous Vehicle at the Handling Limits

## Provenance

- arXiv: http://arxiv.org/abs/2507.23339v2
- PDF: https://arxiv.org/pdf/2507.23339v2
- Authors: Yihan Zhou, Yiwen Lu, Bo Yang, Jiayun Li, Yilin Mo
- Local PDF: not downloaded

## Linked summary

- [[summaries/0887 - Learning to Drift with Individual Wheel Drive - Maneuvering Autonomous Vehicle at the Handling Limits]]

## Concepts

- [[concepts/autonomous-driving-systems|Autonomous Driving Systems]]
- [[concepts/autonomous-systems|Autonomous Systems]]
- [[concepts/crucial-autonomous|Crucial Autonomous]]
- [[concepts/often-fail|Often Fail]]

## Abstract

Drifting, characterized by controlled vehicle motion at high sideslip angles, is crucial for safely
handling emergency scenarios at the friction limits. While recent reinforcement learning approaches
show promise for drifting control, they struggle with the significant simulation-to-reality gap, as
policies that perform well in simulation often fail when transferred to physical systems. In this
paper, we present a reinforcement learning framework with GPU-accelerated parallel simulation and
systematic domain randomization that effectively bridges the gap. The proposed approach is validated
on both simulation and a custom-designed and open-sourced 1/10 scale Individual Wheel Drive (IWD) RC
car platform featuring independent wheel speed control. Experiments across various scenarios from
steady-state circular drifting to direction transitions and variable-curvature path following
demonstrate that our approach achieves precise trajectory tracking while maintaining controlled
sideslip angles throughout complex maneuvers in both simulated and real-world environments.

