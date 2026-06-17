---
doc_type: short
full_text: sources/0893 - DynaFlow - Dynamics-Embedded Flow Matching for Physically Consistent Motion Generation from State-Only Demonstrations.md
---

# 0893. DynaFlow: Dynamics-Embedded Flow Matching for Physically Consistent Motion Generation from State-Only Demonstrations

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** DynaFlow: Dynamics-Embedded Flow Matching for Physically Consistent Motion Generation from State-Only Demonstrations
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2509.19804v3
- PDF: https://arxiv.org/pdf/2509.19804v3

## Abstract-backed summary

This paper introduces DynaFlow, a novel framework that embeds a differentiable simulator directly
into a flow matching model. By generating trajectories in the action space and mapping them to
dynamically feasible state trajectories via the simulator, DynaFlow ensures all outputs are
physically consistent by construction. This end-to-end differentiable architecture enables training
on state-only demonstrations, allowing the model to simultaneously generate physically consistent
state trajectories while inferring the underlying action sequences required to produce them. We
demonstrate the effectiveness of our approach through quantitative evaluations and showcase its
real-world applicability by deploying the generated actions onto a physical Go1 quadruped robot. The
robot successfully reproduces diverse gait present in the dataset, executes long-horizon motions in
open-loop control and translates infeasible kinematic demonstrations into dynamically executable,
stylistic behaviors. These hardware experiments validate that DynaFlow produces deployable, highly
effective motions on real-world hardware from state-only demonstrations, effectively bridging the
gap between kinematic data and real-world execution.

## Key concepts

- [[concepts/action-space|Action Space]]
- [[concepts/aware-motion|Aware Motion]]
- [[concepts/flow-matching|Flow Matching]]
- [[concepts/long-horizon|Long Horizon]]

## Source note

- [[sources/0893 - DynaFlow - Dynamics-Embedded Flow Matching for Physically Consistent Motion Generation from State-Only Demonstrations]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Sowoo Lee, Dongyun Kang, Jaehyun Park, Hae-Won Park

