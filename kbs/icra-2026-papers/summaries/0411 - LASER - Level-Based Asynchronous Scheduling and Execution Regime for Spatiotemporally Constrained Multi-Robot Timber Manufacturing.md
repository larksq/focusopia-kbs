---
doc_type: short
full_text: sources/0411 - LASER - Level-Based Asynchronous Scheduling and Execution Regime for Spatiotemporally Constrained Multi-Robot Timber Manufacturing.md
---

# 0411. LASER: Level-Based Asynchronous Scheduling and Execution Regime for Spatiotemporally Constrained Multi-Robot Timber Manufacturing

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** LASER: Level-Based Asynchronous Scheduling and Execution Regime for Spatiotemporally Constrained Multi-Robot Timber Manufacturing
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2603.20577v1
- PDF: https://arxiv.org/pdf/2603.20577v1

## Abstract-backed summary

Automating large-scale manufacturing in domains like timber construction requires multi-robot
systems to manage tightly coupled spatiotemporal constraints, such as collision avoidance and
process-driven deadlines. This paper introduces LASER (Level-based Asynchronous Scheduling and
Execution Regime), a complete framework for scheduling and executing complex assembly tasks,
demonstrated on a screw-press gluing application for timber slab manufacturing. Our central
contribution is to integrate a barrier-based mechanism into a constraint programming (CP) scheduling
formulation that partitions tasks into spatiotemporally disjoint sets, which we define as levels.
This structure enables robots to execute tasks in parallel and asynchronously within a level,
synchronizing only at level barriers, which guarantees collision-free operation by construction and
provides robustness to timing uncertainties. To solve this formulation for large problems, we
propose two specialized algorithms: an iterative temporal-relaxation approach for heterogeneous task
sequences and a bi-level decomposition for homogeneous tasks that balances workload. We validate the
LASER framework by fabricating a full-scale 2.4m x 6m timber slab with a two-robot system mounted on
parallel linear tracks, successfully coordinating 108 subroutines and 352 screws under tight
adhesive time windows. Computational studies show our method scales steadily with size compared to a
monolithic approach.

## Key concepts

- [[concepts/collision-free|Collision Free]]
- [[concepts/multi-robot|Multi Robot]]
- [[concepts/multi-robot-systems|Multi Robot Systems]]
- [[concepts/robot-systems|Robot Systems]]

## Source note

- [[sources/0411 - LASER - Level-Based Asynchronous Scheduling and Execution Regime for Spatiotemporally Constrained Multi-Robot Timber Manufacturing]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Zhenxiang Huang, Lior Skoury, Tim Stark, Aaron Wagner, Hans Jakob Wagner, Thomas Wortmann, Achim Menges

