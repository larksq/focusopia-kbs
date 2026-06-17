---
doc_type: short
full_text: sources/2284 - QuadSync - Quadrifocal Tensor Synchronization via Tucker Decomposition.md
---

# 2284. QuadSync: Quadrifocal Tensor Synchronization via Tucker Decomposition

**Source type:** CVPR 2026 accepted paper
**Paper title:** QuadSync: Quadrifocal Tensor Synchronization via Tucker Decomposition
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Miao_QuadSync_Quadrifocal_Tensor_Synchronization_via_Tucker_Decomposition_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Miao_QuadSync_Quadrifocal_Tensor_Synchronization_via_Tucker_Decomposition_CVPR_2026_paper.pdf

## Abstract-backed summary

In structure from motion, quadrifocal tensors capture more information than their pairwise
counterparts (essential matrices), yet they have often been thought of as impractical and only of
theoretical interest. In this work, we challenge such beliefs by providing a new framework to
recover n cameras from the corresponding collection of quadrifocal tensors. We form the block
quadrifocal tensor and show that it admits a Tucker decomposition whose factor matrices are the
stacked camera matrices, and which thus has a multilinear rank of (4,4,4,4) independent of n. We
develop the first synchronization algorithm for quadrifocal tensors, using Tucker decomposition,
alternating direction method of multipliers, and iteratively reweighted least squares. We further
establish relationships between the block quadrifocal, trifocal, and bifocal tensors, and introduce
an algorithm that jointly synchronizes these three entities. Numerical experiments demonstrate the
effectiveness of our methods on modern datasets, indicating the potential and importance of using
higher-order information in synchronization.

## Key concepts

- [[concepts/audio-visual-generation|Audio-Visual Generation]]
- [[concepts/structure-from-motion|Structure from Motion]]

## Source note

- [[sources/2284 - QuadSync - Quadrifocal Tensor Synchronization via Tucker Decomposition]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Miao, Daniel, Lerman, Gilad, Kileel, Joe

