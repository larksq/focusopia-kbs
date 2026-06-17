---
doc_type: short
full_text: sources/0491 - Benchmarking PhD-Level Coding in 3D Geometric Computer Vision.md
---

# 0491. Benchmarking PhD-Level Coding in 3D Geometric Computer Vision

**Source type:** CVPR 2026 accepted paper
**Paper title:** Benchmarking PhD-Level Coding in 3D Geometric Computer Vision
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Li_Benchmarking_PhD-Level_Coding_in_3D_Geometric_Computer_Vision_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Li_Benchmarking_PhD-Level_Coding_in_3D_Geometric_Computer_Vision_CVPR_2026_paper.pdf

## Abstract-backed summary

AI-assisted coding has rapidly reshaped software practice and research workflows, yet today's models
still struggle to produce correct code for complex 3D geometric vision. If models could reliably
write such code, the research of our community would change substantially. To measure progress
toward that goal, we introduce GeoCodeBench, a PhD-level benchmark that evaluates coding for 3D
vision. Each problem is a fill-in-the-function implementation task curated from representative
papers at recent venues: we first let a tool propose candidate functions from official repositories,
then perform careful human screening to select core 3D geometric components. For every target, we
generate diverse, edge-case unit tests, enabling fully automatic, reproducible scoring. We evaluate
eight representative open- and closed-source models to reflect the current ecosystem. The best
model, GPT-5, attains only 36.6% pass rate, revealing a large gap between current capabilities and
dependable 3D scientific coding. GeoCodeBench organizes tasks into a two-level hierarchy: General 3D
capability (geometric transformations and mechanics/optics formulation) and Research capability
(novel algorithm implementation and geometric logic routing). Scores are positively correlated
across these axes, but research-oriented tasks are markedly harder. Context ablations further show
that "more paper text" is not always better: cutting off at the Method section statistically
outperforms full-paper inputs, highlighting unresolved challenges in long-context scientific
comprehension. Together, these findings position GeoCodeBench as a rigorous testbed for advancing
from generic coding to trustworthy 3D geometric vision coding.

## Key concepts

- [[concepts/3d-large-multimodal-models|3D Large Multimodal Models]]
- [[concepts/embodied-navigation|Embodied Navigation]]
- [[concepts/long-video-understanding|Long Video Understanding]]

## Source note

- [[sources/0491 - Benchmarking PhD-Level Coding in 3D Geometric Computer Vision]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Li, Wenyi, Luo, Renkai, Yu, Yue, Gao, Huan-ang, Gao, Mingju, Yuan, Li, Fu, Chaoyou, Zhao, Hao

