---
doc_type: short
full_text: sources/2268 - FSFSplatter - Geometrically Accurate Reconstruction with Free Sparse-view Images within 2 minutes.md
---

# 2268. FSFSplatter: Geometrically Accurate Reconstruction with Free Sparse-view Images within 2 minutes

**Source type:** CVPR 2026 accepted paper
**Paper title:** FSFSplatter: Geometrically Accurate Reconstruction with Free Sparse-view Images within 2 minutes
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Zhao_FSFSplatter_Geometrically_Accurate_Reconstruction_with_Free_Sparse-view_Images_within_2_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Zhao_FSFSplatter_Geometrically_Accurate_Reconstruction_with_Free_Sparse-view_Images_within_2_CVPR_2026_paper.pdf

## Abstract-backed summary

Gaussian Splatting has become a leading reconstruction technique, known for its high-quality novel
view synthesis and detailed reconstruction. However, most existing methods require dense, calibrated
views. Reconstruction from free sparse-view images often leads to poor surface due to limited
overlap and overfitting.We introduce FSFSplatter for fast geometrically accurate reconstruction from
free sparse-view images. Our method integrates end-to-end dense Gaussian scene initialization and
geometry-enhanced scene optimization.Specifically, FSFSplatter employs a large transformer to encode
multi-view images and generates a dense and geometrically consistent Gaussian scene initialization
via a batch based self-splitting Gaussian head. It eliminates local floaters through
contribution-based pruning and mitigates overfitting by leveraging depth and multi-view feature
supervision, along with differentiable camera parameters within 2 minutes.FSFSplatter outperforms
current state-of-the-art methods on widely used DTU, Replica, and BlendedMVS datasets.

## Key concepts

- [[concepts/3d-gaussian-splatting|3D Gaussian Splatting]]
- [[concepts/dynamic-scene-reconstruction|Dynamic Scene Reconstruction]]
- [[concepts/gaussian-splatting|Gaussian Splatting]]
- [[concepts/novel-view-synthesis|Novel View Synthesis]]

## Source note

- [[sources/2268 - FSFSplatter - Geometrically Accurate Reconstruction with Free Sparse-view Images within 2 minutes]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Zhao, Yibin, Pan, Yihan, Nan, Jun, Chen, Liwei, Yi, Jianjun

