---
doc_type: short
full_text: sources/2449 - UniPixie - Unified and Probabilistic 3D Physics Learning via Flow Matching.md
---

# 2449. UniPixie: Unified and Probabilistic 3D Physics Learning via Flow Matching

**Source type:** CVPR 2026 accepted paper
**Paper title:** UniPixie: Unified and Probabilistic 3D Physics Learning via Flow Matching
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Huang_UniPixie_Unified_and_Probabilistic_3D_Physics_Learning_via_Flow_Matching_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Huang_UniPixie_Unified_and_Probabilistic_3D_Physics_Learning_via_Flow_Matching_CVPR_2026_paper.pdf

## Abstract-backed summary

Existing feed-forward networks excel at predicting a single set of physical properties from visual
appearance, but this point-estimate paradigm fundamentally fails to capture the real world's
inherent physical ambiguity. We address this by reframing physics prediction as a task of learning a
controllable, continuous distribution of material properties. We introduce UNIPIXIE, a framework
trained to predict a continuous and parameterized path of physically plausible material properties
from a single visual input. By learning a direct mapping along an object's softest-to-stiffest
spectrum on our PIXIEMULTIVERSE dataset, UNIPIXIE allows for controllable generation of diverse,
physically-valid material fields via a single intuitive parameter. Crucially, UNIPIXIE introduces a
novel unified architecture to produce simulation-ready parameters for diverse physics solvers,
including continuum-based Material Point Method (MPM), reduced-order deformation based on Linear
Blend Skinning (LBS), and anchor-based Spring-Mass systems, addressing a key portability issue in
prior work. Experiments show our approach not only generates a rich variety of plausible dynamics
but also reduces Young's Modulus prediction error by over 50% against the strongest deterministic
baseline, bridging the gap between static point-estimates and the continuous nature of physical
reality.

## Key concepts

- [[concepts/flow-matching|Flow Matching]]
- [[concepts/partial-shape-matching|Partial Shape Matching]]
- [[concepts/physics-informed-learning|Physics-Informed Learning]]
- [[concepts/visual-correspondence|Visual Correspondence]]

## Source note

- [[sources/2449 - UniPixie - Unified and Probabilistic 3D Physics Learning via Flow Matching]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Huang, Qilin, Huynh, Quynh Anh, Le, Long, Wang, Chen, Chen, Chuhao, Lucas, Ryan, Eaton, Eric, Liu, Lingjie

