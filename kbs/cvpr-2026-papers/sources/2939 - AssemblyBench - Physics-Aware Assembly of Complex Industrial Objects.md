---
doc_type: source
venue: CVPR 2026
paper_index: 2939
---

# 2939. AssemblyBench: Physics-Aware Assembly of Complex Industrial Objects

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Li_AssemblyBench_Physics-Aware_Assembly_of_Complex_Industrial_Objects_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Li_AssemblyBench_Physics-Aware_Assembly_of_Complex_Industrial_Objects_CVPR_2026_paper.pdf
- Authors: Li, Danrui, Zhang, Jiahao, Egger, Bernhard, Chatterjee, Moitreya, Lohit, Suhas, Marks, Tim K., Cherian, Anoop
- Local PDF: not downloaded

## Linked summary

- [[summaries/2939 - AssemblyBench - Physics-Aware Assembly of Complex Industrial Objects]]

## Concepts

- [[concepts/physics-informed-learning|Physics-Informed Learning]]
- [[concepts/robotic-manipulation|Robotic Manipulation]]

## Abstract

Assembling objects from parts requires understanding multimodal instructions, linking them to 3D
components, and predicting physically plausible 6-DoF motions for each assembly step. Existing
datasets focus on simplified scenarios, overlooking shape complexities and assembly trajectories in
industrial assemblies. We introduce AssemblyBench, a synthetic dataset of 2,789 industrial objects
with multimodal instruction manuals, corresponding 3D part models, and part assembly trajectories.
We also propose a transformer-based model, AssemblyDyno, which uses the instructional manual and the
3D shape of each part to jointly predict assembly order and part assembly trajectories. AssemblyDyno
outperforms prior works in both assembly pose estimation and trajectory feasibility, where the
latter is evaluated by our physics-based simulations.

