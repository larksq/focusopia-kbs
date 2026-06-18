---
doc_type: short
full_text: sources/0010 - Fracture-GS - Dynamic Fracture Simulation with Physics-Integrated Gaussian Splatting.md
---

# Fracture-GS: Dynamic Fracture Simulation with Physics-Integrated Gaussian Splatting

**Source type:** Accepted ICLR 2026 OpenReview paper

**Links:** [OpenReview](https://openreview.net/forum?id=zcAwK50ft0) · [PDF](https://openreview.net/pdf/003495cbe40e10ee60de0f0d692afbf16028a737.pdf)

## Overview

Fracture-GS presents a unified framework for simulating and visualizing **dynamic fracture** under extreme mechanical collisions from multi-view image inputs. The paper targets a difficult gap in existing methods: most prior approaches handle only elastic deformation near contact surfaces and struggle with fracture interfaces, often producing artifacts such as material adhesion or visually implausible separation.

The method combines **physics-based collision simulation** with a **fracture-aware 3D Gaussian representation**, allowing the system to produce physically plausible fracture dynamics and rendered results without needing post-processing.

## Core contributions

1. **Improved Collision-MPM formulation**
   - Introduces an enhanced Collision Material Point Method ([[concepts/mpm]]) designed for extreme collision scenarios.
   - Uses momentum-conserving interface forces derived from normalized mass distributions.
   - Reduces or removes unphysical adhesion at fracture interfaces.

2. **Fracture-aware Gaussian continuum representation**
   - Extends [[concepts/gaussian-splatting]] to represent fractured solids in 3D.
   - Supports rendering of evolving fracture states directly from the learned representation.
   - Enables visually plausible reconstruction and visualization without post-processing.

3. **End-to-end fracture tracking pipeline**
   - Reconstructs collision objects implicitly from multi-view images.
   - Samples both surface and internal particles to better capture material structure.
   - Learns Gaussian properties for surface particles during splatting.
   - Optimizes Gaussian attributes over time to render fracture surfaces dynamically.

## Pipeline summary

The framework operates in three stages:

- **Implicit reconstruction** from multi-view images, including both surface and internal particle sampling.
- **High-fidelity collision resolution** using the improved Collision-MPM model.
- **Dynamic fracture rendering** through optimization of Gaussian attributes for fracture-aware visualization.

## Findings and significance

The paper reports that Fracture-GS improves handling of:

- homogeneous materials
- heterogeneous composites
- complex multi-body collisions

Its main value is the integration of **physics accuracy** and **rendering quality** in a single framework. This makes it relevant to [[concepts/dynamic-fracture]], [[concepts/physics-based-simulation]], and vision-based simulation pipelines for robotics and autonomy.

## Why it matters

Fracture simulation is especially challenging when objects undergo severe impacts and break into multiple parts. Fracture-GS addresses this by:

- modeling collision forces more faithfully,
- avoiding adhesive artifacts at broken interfaces,
- and rendering fractures directly in a continuous Gaussian scene representation.

This makes the method useful for applications that need both realistic physical behavior and high-quality visual output.

## Metadata

- **Paper title:** Fracture-GS: Dynamic Fracture Simulation with Physics-Integrated Gaussian Splatting
- **Venue:** ICLR 2026 Poster
- **Primary area:** applications to robotics, autonomy, planning
- **Authors:** Xiaogang Wang, Hongyu Wu, Wenfeng Song, Kai Xu
- **Keywords:** 3D vision, Physics-based Simulation


## Related Concepts
- [[concepts/accuracy-cost-tradeoffs]]
- [[concepts/continuous-set-representations]]
- [[concepts/model-decomposition]]
