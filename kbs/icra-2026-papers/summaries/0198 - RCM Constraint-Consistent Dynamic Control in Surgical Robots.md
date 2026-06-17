---
doc_type: short
full_text: sources/0198 - RCM Constraint-Consistent Dynamic Control in Surgical Robots.md
---

# 0198. RCM Constraint-Consistent Dynamic Control in Surgical Robots

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** RCM Constraint-Consistent Dynamic Control in Surgical Robots
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2509.14075v2
- PDF: https://arxiv.org/pdf/2509.14075v2

## Abstract-backed summary

Robotic-assisted minimally invasive surgery (RAMIS) requires accurate enforcement of the remote
center of motion (RCM) constraint to ensure safe tool motion through a trocar. Existing virtual RCM
controllers are commonly formulated either at the kinematic level or as task-space objectives, which
makes torque-level enforcement under trocar motion and physical interaction difficult to formulate
consistently. This paper models the RCM as a rheonomic holonomic constraint and incorporates it into
a projection-based inverse-dynamics controller with explicit constrained/free-motion torque
decomposition. The resulting formulation unifies kinematic RCM enforcement and task-space tracking
at the torque level, while preserving a constraint-consistent structure for residual regulation and
null-space compliance. The proposed controller is validated in simulation and on a RAMIS training
platform against representative projection-based and constrained-dynamics baselines. Across spiral
tracking, varying insertion depth, moving trocar conditions, and human interaction, the method
achieves lower RCM residuals and smoother torque profiles while maintaining accurate tool-tip
tracking. These results support the use of constraint-consistent torque control for reliable virtual
RCM enforcement in surgical robotics. The project page is available at https://rcmpc-cube.github.io

## Key concepts

- [[concepts/allowing-robots|Allowing Robots]]
- [[concepts/control-robotic|Control Robotic]]
- [[concepts/requires-accurate|Requires Accurate]]
- [[concepts/robots-this|Robots This]]

## Source note

- [[sources/0198 - RCM Constraint-Consistent Dynamic Control in Surgical Robots]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Yu Li, Hamid Sadeghian, Zewen Yang, Valentin Le Mesle, Sami Haddadin

