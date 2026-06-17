---
doc_type: short
full_text: sources/0143 - Coupling Tensor Trains with Graph of Convex Sets - Effective Compression, Exploration, and Planning in the C-Space.md
---

# 0143. Coupling Tensor Trains with Graph of Convex Sets: Effective Compression, Exploration, and Planning in the C-Space

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** Coupling Tensor Trains with Graph of Convex Sets: Effective Compression, Exploration, and Planning in the C-Space
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2603.11658v1
- PDF: https://arxiv.org/pdf/2603.11658v1

## Abstract-backed summary

We present TANGO (Tensor ANd Graph Optimization), a novel motion planning framework that integrates
tensor-based compression with structured graph optimization to enable efficient and scalable
trajectory generation. While optimization-based planners such as the Graph of Convex Sets (GCS)
offer powerful tools for generating smooth, optimal trajectories, they typically rely on a
predefined convex characterization of the high-dimensional configuration space-a requirement that is
often intractable for general robotic tasks. TANGO builds further by using Tensor Train
decomposition to approximate the feasible configuration space in a compressed form, enabling rapid
discovery and estimation of task-relevant regions. These regions are then embedded into a GCS-like
structure, allowing for geometry-aware motion planning that respects both system constraints and
environmental complexity. By coupling tensor-based compression with structured graph reasoning,
TANGO enables efficient, geometry-aware motion planning and lays the groundwork for more expressive
and scalable representations of configuration space in future robotic systems. Rigorous simulation
studies on planar and real robots reinforce our claims of effective compression and higher quality
trajectories.

## Key concepts

- [[concepts/motion-planning|Motion Planning]]
- [[concepts/planning-that|Planning That]]
- [[concepts/task-planning|Task Planning]]
- [[concepts/trajectory-planning|Trajectory Planning]]

## Source note

- [[sources/0143 - Coupling Tensor Trains with Graph of Convex Sets - Effective Compression, Exploration, and Planning in the C-Space]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Gerhard Reinerth, Riddhiman Laha, Marcello Romano

