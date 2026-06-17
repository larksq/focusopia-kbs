---
doc_type: short
full_text: sources/0008 - Deep Reinforcement Learning-Based Motion Planning and PDE Control for Flexible Manipulators.md
---

# 0008. Deep Reinforcement Learning-Based Motion Planning and PDE Control for Flexible Manipulators

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** Deep Reinforcement Learning-Based Motion Planning and PDE Control for Flexible Manipulators
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2506.08639v1
- PDF: https://arxiv.org/pdf/2506.08639v1

## Abstract-backed summary

This article presents a motion planning and control framework for flexible robotic manipulators,
integrating deep reinforcement learning (DRL) with a nonlinear partial differential equation (PDE)
controller. Unlike conventional approaches that focus solely on control, we demonstrate that the
desired trajectory significantly influences endpoint vibrations. To address this, a DRL motion
planner, trained using the soft actor-critic (SAC) algorithm, generates optimized trajectories that
inherently minimize vibrations. The PDE nonlinear controller then computes the required torques to
track the planned trajectory while ensuring closed-loop stability using Lyapunov analysis. The
proposed methodology is validated through both simulations and real-world experiments, demonstrating
superior vibration suppression and tracking accuracy compared to traditional methods. The results
underscore the potential of combining learning-based motion planning with model-based control for
enhancing the precision and stability of flexible robotic manipulators.

## Key concepts

- [[concepts/control-robotic|Control Robotic]]
- [[concepts/deep-reinforcement|Deep Reinforcement]]
- [[concepts/motion-planning|Motion Planning]]
- [[concepts/planning-control|Planning Control]]

## Source note

- [[sources/0008 - Deep Reinforcement Learning-Based Motion Planning and PDE Control for Flexible Manipulators]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Amir Hossein Barjini, Seyed Adel Alizadeh Kolagar, Sadeq Yaqubi, Jouni Mattila

