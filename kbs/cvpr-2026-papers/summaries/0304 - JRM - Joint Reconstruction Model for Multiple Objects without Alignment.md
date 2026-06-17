---
doc_type: short
full_text: sources/0304 - JRM - Joint Reconstruction Model for Multiple Objects without Alignment.md
---

# 0304. JRM: Joint Reconstruction Model for Multiple Objects without Alignment

**Source type:** CVPR 2026 accepted paper
**Paper title:** JRM: Joint Reconstruction Model for Multiple Objects without Alignment
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Wu_JRM_Joint_Reconstruction_Model_for_Multiple_Objects_without_Alignment_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Wu_JRM_Joint_Reconstruction_Model_for_Multiple_Objects_without_Alignment_CVPR_2026_paper.pdf

## Abstract-backed summary

Object-centric reconstruction seeks to recover the 3D structure of a scene through composition of
independent objects. While this independence can simplify modeling, it discards strong signals that
could improve reconstruction, notably repetition where the same object model is seen multiple times
in a scene, or across scans. We propose the Joint Reconstruction Model (JRM) to leverage repetition
by framing object reconstruction as one of personalized generation: multiple observations share a
common subject that should be consistent for all observations, while still adhering to the specific
pose and state from each. Prior methods in this direction rely on explicit matching and rigid
alignment across observations, making them sensitive to errors and difficult to extend to non-rigid
transformations. In contrast, JRM is a 3D flow-matching generative model that implicitly aggregates
unaligned observations in its latent space, learning to produce consistent and faithful
reconstructions in a data-driven manner without explicit constraints. Evaluations on synthetic and
real-world data show that JRM's implicit aggregation removes the need for explicit alignment,
improves robustness to incorrect associations, and naturally handles non-rigid changes such as
articulation. Overall, JRM outperforms both independent and alignment-based baselines in
reconstruction quality.

## Key concepts

- [[concepts/dynamic-scene-reconstruction|Dynamic Scene Reconstruction]]
- [[concepts/flow-matching|Flow Matching]]
- [[concepts/personalized-image-generation|Personalized Image Generation]]
- [[concepts/preference-learning|Preference Learning]]

## Source note

- [[sources/0304 - JRM - Joint Reconstruction Model for Multiple Objects without Alignment]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Wu, Qirui, Siddiqui, Yawar, Frost, Duncan, Aroudj, Samir, Avetisyan, Armen, Newcombe, Richard, Chang, Angel X., Engel, Jakob, Howard-Jenkins, Henry

