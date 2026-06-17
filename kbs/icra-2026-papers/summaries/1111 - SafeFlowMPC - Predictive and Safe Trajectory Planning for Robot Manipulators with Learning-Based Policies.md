---
doc_type: short
full_text: sources/1111 - SafeFlowMPC - Predictive and Safe Trajectory Planning for Robot Manipulators with Learning-Based Policies.md
---

# 1111. SafeFlowMPC: Predictive and Safe Trajectory Planning for Robot Manipulators with Learning-Based Policies

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** SafeFlowMPC: Predictive and Safe Trajectory Planning for Robot Manipulators with Learning-Based Policies
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2602.12794v2
- PDF: https://arxiv.org/pdf/2602.12794v2

## Abstract-backed summary

The emerging integration of robots into everyday life brings several major challenges. Compared to
classical industrial applications, more flexibility is needed in combination with real-time
reactivity. Learning-based methods can train powerful policies based on demonstrated trajectories,
such that the robot generalizes a task to similar situations. However, these black-box models lack
interpretability and rigorous safety guarantees. Optimization-based methods provide these guarantees
but lack the required flexibility and generalization capabilities. This work proposes SafeFlowMPC, a
combination of flow matching and online optimization to combine the strengths of learning and
optimization. This method guarantees safety at all times and is designed to meet the demands of
real-time execution by using a suboptimal model-predictive control formulation. SafeFlowMPC achieves
strong performance in three real-world experiments on a KUKA 7-DoF manipulator, namely two grasping
experiment and a dynamic human-robot object handover experiment. A video of the experiments is
available at http://www.acin.tuwien.ac.at/42d6. The code is available at
https://github.com/TU-Wien-ACIN-CDS/SafeFlowMPC.

## Key concepts

- [[concepts/planning-control|Planning Control]]
- [[concepts/predictive-control|Predictive Control]]
- [[concepts/robot-policies|Robot Policies]]
- [[concepts/trajectory-planning|Trajectory Planning]]

## Source note

- [[sources/1111 - SafeFlowMPC - Predictive and Safe Trajectory Planning for Robot Manipulators with Learning-Based Policies]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Thies Oelerich, Gerald Ebmer, Christian Hartl-Nesic, Andreas Kugi

