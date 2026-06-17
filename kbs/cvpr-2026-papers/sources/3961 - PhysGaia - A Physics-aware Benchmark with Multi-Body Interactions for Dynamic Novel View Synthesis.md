---
doc_type: source
venue: CVPR 2026
paper_index: 3961
---

# 3961. PhysGaia: A Physics-aware Benchmark with Multi-Body Interactions for Dynamic Novel View Synthesis

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Kim_PhysGaia_A_Physics-aware_Benchmark_with_Multi-Body_Interactions_for_Dynamic_Novel_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Kim_PhysGaia_A_Physics-aware_Benchmark_with_Multi-Body_Interactions_for_Dynamic_Novel_CVPR_2026_paper.pdf
- Authors: Kim, Mijeong, Kim, Gunhee, Choi, Jungyoon, Roh, Wonjae, Han, Bohyung
- Local PDF: not downloaded

## Linked summary

- [[summaries/3961 - PhysGaia - A Physics-aware Benchmark with Multi-Body Interactions for Dynamic Novel View Synthesis]]

## Concepts

- [[concepts/3d-gaussian-splatting|3D Gaussian Splatting]]
- [[concepts/multi-view-diffusion-models|Multi-View Diffusion Models]]
- [[concepts/novel-view-synthesis|Novel View Synthesis]]
- [[concepts/physics-informed-learning|Physics-Informed Learning]]

## Abstract

We introduce PhysGaia, a novel physics-aware benchmark for Dynamic Novel View Synthesis (DyNVS) that
encompasses both structured objects and unstructured physical phenomena. While existing datasets
primarily focus on photorealistic appearance, PhysGaia is specifically designed to support
physics-consistent dynamic reconstruction. Our benchmark features complex scenarios with rich
multi-body interactions, where objects realistically collide and exchange forces. Furthermore, it
incorporates a diverse range of materials, including liquid, gas, textile, and rheological
substance, moving beyond the rigid-body assumptions prevalent in prior work. To ensure physical
fidelity, all scenes in PhysGaia are generated using material-specific physics solvers that strictly
adhere to fundamental physical laws. We provide comprehensive ground-truth information, including 3D
particle trajectories and physical parameters (e.g., viscosity), enabling the quantitative
evaluation of physical modeling. To facilitate research adoption, we also provide integration
pipelines for recent 4D Gaussian Splatting models along with our dataset and their results. By
addressing the critical shortage of physics-aware benchmarks, PhysGaia can significantly advance
research in dynamic view synthesis, physics-based scene understanding, and the integration of deep
learning with physical simulation, ultimately enabling more faithful reconstruction and
interpretation of complex dynamic scenes.

