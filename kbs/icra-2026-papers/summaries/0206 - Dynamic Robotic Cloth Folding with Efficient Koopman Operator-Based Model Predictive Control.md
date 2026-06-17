---
doc_type: short
full_text: sources/0206 - Dynamic Robotic Cloth Folding with Efficient Koopman Operator-Based Model Predictive Control.md
---

# 0206. Dynamic Robotic Cloth Folding with Efficient Koopman Operator-Based Model Predictive Control

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** Dynamic Robotic Cloth Folding with Efficient Koopman Operator-Based Model Predictive Control
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2605.18373v1
- PDF: https://arxiv.org/pdf/2605.18373v1

## Abstract-backed summary

Robotic cloth folding is a challenging task, particularly when considering dynamic folding tasks,
which aim at folding cloth by fast motions that leverage its dynamics. When subject to such fast
motions, the complexity of cloth dynamics hinders both system identification and planning of folding
trajectories, resulting in a difficult simulation-to-reality transfer when using physical models of
cloth. Compared to the dexterity that humans exhibit when performing folding tasks, robotic
approaches usually employ small garments with quite rigid dynamics, and are either too slow, or fast
but imprecise, requiring several attempts to achieve a reasonably good fold. In this paper, we
tackle these challenges by generating fast folding trajectories with a novel model predictive
controller, integrating physics-based simulation of cloth dynamics and efficient, kernel-based
Koopman operator regression. Koopman operator regression, an increasingly popular machine learning
technique for nonlinear system identification, is used to obtain a linear model for the cloth being
folded. Such a surrogate model, trained with data from a high-fidelity, physics-based cloth
simulator, can then be employed within a suitable model predictive control algorithm, in place of
the costly, nonlinear one, to efficiently generate folding trajectories to be executed by a robotic
manipulator. Both in simulated and real-robot experiments, we show how the linearization supplied by
the Koopman operator-based model can be employed to efficiently generate fast folding trajectories
to unseen poses, without sacrificing folding accuracy.

## Key concepts

- [[concepts/control-robotic|Control Robotic]]
- [[concepts/planning-control|Planning Control]]
- [[concepts/predictive-control|Predictive Control]]
- [[concepts/predictive-control-mpc|Predictive Control Mpc]]

## Source note

- [[sources/0206 - Dynamic Robotic Cloth Folding with Efficient Koopman Operator-Based Model Predictive Control]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Edoardo Caldarelli, Franco Coltraro, Adrià Colomé, Lorenzo Rosasco, Carme Torras

