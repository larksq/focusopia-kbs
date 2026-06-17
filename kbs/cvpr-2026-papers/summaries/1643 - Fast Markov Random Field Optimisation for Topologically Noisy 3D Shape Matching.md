---
doc_type: short
full_text: sources/1643 - Fast Markov Random Field Optimisation for Topologically Noisy 3D Shape Matching.md
---

# 1643. Fast Markov Random Field Optimisation for Topologically Noisy 3D Shape Matching

**Source type:** CVPR 2026 accepted paper
**Paper title:** Fast Markov Random Field Optimisation for Topologically Noisy 3D Shape Matching
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Roetzer_Fast_Markov_Random_Field_Optimisation_for_Topologically_Noisy_3D_Shape_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Roetzer_Fast_Markov_Random_Field_Optimisation_for_Topologically_Noisy_3D_Shape_CVPR_2026_paper.pdf

## Abstract-backed summary

In many real-world applications of non-rigid shape matching, the shapes are subject to topological
noise (i.e. varying genus). In this paper, we propose a novel formulation based on Markov Random
Fields (MRF) that can handle these cases with topological noise. The solutions to our optimisation
problem can be approximated efficiently using the alpha expansion algorithm, which comes with
theoretical approximation guarantees. In particular, we cast non-rigid 3D shape matching as a
multi-labelling problem in which each triangle of the source shape is assigned a label that
represents the matching to a specific surface element on the target shape. We propose a novel
pairwise term that imposes that our matching prefers solutions in which neighbouring triangles on
the source shape remain close on the target shape. Further, by exploiting the specific structure of
our label space, we show that the alpha expansion algorithm can be customised to achieve significant
speed-ups, while maintaining its approximation guarantees. We evaluate our method on various shape
matching datasets including settings in which shapes have topological artefacts.

## Key concepts

- [[concepts/cross-view-correspondence|Cross-View Correspondence]]
- [[concepts/partial-shape-matching|Partial Shape Matching]]
- [[concepts/visual-correspondence|Visual Correspondence]]

## Source note

- [[sources/1643 - Fast Markov Random Field Optimisation for Topologically Noisy 3D Shape Matching]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Roetzer, Paul, Thunberg, Johan, Lähner, Zorah, Bernard, Florian

