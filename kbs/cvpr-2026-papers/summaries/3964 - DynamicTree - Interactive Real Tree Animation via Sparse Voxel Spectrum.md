---
doc_type: short
full_text: sources/3964 - DynamicTree - Interactive Real Tree Animation via Sparse Voxel Spectrum.md
---

# 3964. DynamicTree: Interactive Real Tree Animation via Sparse Voxel Spectrum

**Source type:** CVPR 2026 accepted paper
**Paper title:** DynamicTree: Interactive Real Tree Animation via Sparse Voxel Spectrum
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Li_DynamicTree_Interactive_Real_Tree_Animation_via_Sparse_Voxel_Spectrum_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Li_DynamicTree_Interactive_Real_Tree_Animation_via_Sparse_Voxel_Spectrum_CVPR_2026_paper.pdf

## Abstract-backed summary

Generating dynamic and interactive 3D trees has wide applications in virtual reality, games, and
world simulation. However, existing methods still face various challenges in generating structurally
consistent and realistic 4D motion for complex real trees. In this paper, we propose DynamicTree,
the first framework that can generate long-term, interactive 3D motion for 3DGS reconstructions of
real trees. Unlike prior optimization-based methods, our approach generates dynamics in a fast
feed-forward manner. The key success of our approach is the use of a compact sparse voxel spectrum
to represent the tree movement. Given a 3D tree from Gaussian Splatting reconstruction, our pipeline
first generates mesh motion using the sparse voxel spectrum and then binds Gaussians to deform the
mesh. Additionally, the proposed sparse voxel spectrum can also serve as a basis for fast modal
analysis under external forces, allowing real-time interactive responses. To train our model, we
also introduce 4DTree, the first large-scale synthetic 4D tree dataset containing about 8.5k
animated tree meshes with semantic labels and 100-frame motion sequences. Extensive experiments
demonstrate that our method achieves realistic and responsive tree animations, significantly
outperforming existing approaches in both visual quality and computational efficiency.

## Key concepts

- [[concepts/3d-gaussian-splatting|3D Gaussian Splatting]]
- [[concepts/gaussian-splatting|Gaussian Splatting]]
- [[concepts/human-motion-generation|Human Motion Generation]]
- [[concepts/human-motion-synthesis|Human Motion Synthesis]]

## Source note

- [[sources/3964 - DynamicTree - Interactive Real Tree Animation via Sparse Voxel Spectrum]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Li, Yaokun, Ding, Lihe, Chen, Xiao, Tan, Guang, Xue, Tianfan

