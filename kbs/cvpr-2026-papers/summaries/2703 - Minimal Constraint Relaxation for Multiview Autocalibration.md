---
doc_type: short
full_text: sources/2703 - Minimal Constraint Relaxation for Multiview Autocalibration.md
---

# 2703. Minimal Constraint Relaxation for Multiview Autocalibration

**Source type:** CVPR 2026 accepted paper
**Paper title:** Minimal Constraint Relaxation for Multiview Autocalibration
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Kosaka_Minimal_Constraint_Relaxation_for_Multiview_Autocalibration_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Kosaka_Minimal_Constraint_Relaxation_for_Multiview_Autocalibration_CVPR_2026_paper.pdf

## Abstract-backed summary

Polynomial systems in multiview geometry are often over-constrained, and naively removing equations
can lead to unstable or inconsistent solutions. We revisit this issue through constraint
relaxation---selectively removing equations to obtain a finite set of isolated (and, ideally,
well-conditioned) solutions. Focusing on the three-view Kruppa equations for autocalibration, we
introduce a minimal relaxation framework for identifying subsets of constraints leading to
geometrically valid solutions. Using both symbolic computation and numerical homotopy continuation
methods, we enumerate and classify all possible relaxation patterns arising from our formulation of
Kruppa's equations, isolating all patterns that yield finitely-many solutions. In experiments with
synthetic and real images, we demonstrate empirically that specific relaxations are well-conditioned
and consistently outperform multiple baselines, including a more classical Kruppa formulation.
Overall, our findings establish the minimal relaxation framework as a practical tool in multiview
geometry computation.

## Key concepts

- [[concepts/multiview-geometry|Multiview Geometry]]
- [[concepts/novel-view-synthesis|Novel View Synthesis]]

## Source note

- [[sources/2703 - Minimal Constraint Relaxation for Multiview Autocalibration]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Kosaka, Norio, Duff, Timothy, Pajdla, Tomas

