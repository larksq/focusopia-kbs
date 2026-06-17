---
doc_type: short
full_text: sources/3395 - MSPT - Efficient Large-Scale Physical Modeling via Parallelized Multi-Scale Attention.md
---

# 3395. MSPT: Efficient Large-Scale Physical Modeling via Parallelized Multi-Scale Attention

**Source type:** CVPR 2026 accepted paper
**Paper title:** MSPT: Efficient Large-Scale Physical Modeling via Parallelized Multi-Scale Attention
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Curvo_MSPT_Efficient_Large-Scale_Physical_Modeling_via_Parallelized_Multi-Scale_Attention_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Curvo_MSPT_Efficient_Large-Scale_Physical_Modeling_via_Parallelized_Multi-Scale_Attention_CVPR_2026_paper.pdf

## Abstract-backed summary

A key scalability challenge in neural solvers for industrial-scale physics simulations is
efficiently capturing both fine-grained local interactions and long-range global dependencies across
millions of spatial elements. We introduce the Multi-Scale Patch Transformer (MSPT), an architecture
that combines local point attention within patches with global attention to coarse patch-level
representations. To partition the input domain into spatially-coherent patches, we employ ball
trees, which handle irregular geometries efficiently. This dual-scale design enables MSPT to scale
to millions of points on a single GPU. We validate MSPT on standard PDE benchmarks (elasticity,
plasticity, fluid dynamics, porous flow) and large-scale aerodynamic datasets (ShapeNet-Car,
Ahmed-ML), achieving state-of-the-art accuracy with substantially lower memory footprint and
computational cost.

## Key concepts

- [[concepts/embodied-navigation|Embodied Navigation]]
- [[concepts/fine-grained-recognition|Fine-Grained Recognition]]
- [[concepts/physics-informed-learning|Physics-Informed Learning]]

## Source note

- [[sources/3395 - MSPT - Efficient Large-Scale Physical Modeling via Parallelized Multi-Scale Attention]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Curvo, Pedro M. P., van de Meent, Jan-Willem, Zhdanov, Maksim

