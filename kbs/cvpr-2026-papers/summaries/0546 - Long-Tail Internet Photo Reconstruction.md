---
doc_type: short
full_text: sources/0546 - Long-Tail Internet Photo Reconstruction.md
---

# 0546. Long-Tail Internet Photo Reconstruction

**Source type:** CVPR 2026 accepted paper
**Paper title:** Long-Tail Internet Photo Reconstruction
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Li_Long-Tail_Internet_Photo_Reconstruction_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Li_Long-Tail_Internet_Photo_Reconstruction_CVPR_2026_paper.pdf

## Abstract-backed summary

Internet photo collections exhibit an extremely long-tailed distribution: a few famous landmarks are
densely photographed and easily reconstructed in 3D, while most real-world sites are represented
with sparse, noisy, uneven imagery beyond the capabilities of both classical and learned 3D methods.
We believe that tackling this long-tail regime represents one of the next frontiers for 3D
foundation models. Although reliable ground-truth 3D supervision from sparse scenes is challenging
to acquire, we observe that it can be effectively simulated by sampling sparse subsets from
well-reconstructed Internet landmarks. To this end, we introduce MegaDepth-X, a large dataset of 3D
reconstructions with clean, dense depth, together with a strategy for sampling sets of training
images that mimic camera distributions in long-tail scenes. Finetuning 3D foundation models with
these components yields robust reconstructions under extreme sparsity, and also enables more
reliable reconstruction in symmetric and repetitive scenes, while preserving generalization to
standard, dense 3D benchmark datasets.

## Key concepts

- [[concepts/3d-foundation-models|3D Foundation Models]]
- [[concepts/continual-learning|Continual Learning]]
- [[concepts/dynamic-scene-reconstruction|Dynamic Scene Reconstruction]]
- [[concepts/structure-from-motion|Structure from Motion]]

## Source note

- [[sources/0546 - Long-Tail Internet Photo Reconstruction]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Li, Yuan, Xiangli, Yuanbo, Averbuch-Elor, Hadar, Snavely, Noah, Cai, Ruojin

