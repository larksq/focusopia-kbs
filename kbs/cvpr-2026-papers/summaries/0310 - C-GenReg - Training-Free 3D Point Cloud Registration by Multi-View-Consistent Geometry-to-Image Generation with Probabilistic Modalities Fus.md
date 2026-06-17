---
doc_type: short
full_text: sources/0310 - C-GenReg - Training-Free 3D Point Cloud Registration by Multi-View-Consistent Geometry-to-Image Generation with Probabilistic Modalities Fus.md
---

# 0310. C-GenReg: Training-Free 3D Point Cloud Registration by Multi-View-Consistent Geometry-to-Image Generation with Probabilistic Modalities Fusion

**Source type:** CVPR 2026 accepted paper
**Paper title:** C-GenReg: Training-Free 3D Point Cloud Registration by Multi-View-Consistent Geometry-to-Image Generation with Probabilistic Modalities Fusion
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Haitman_C-GenReg_Training-Free_3D_Point_Cloud_Registration_by_Multi-View-Consistent_Geometry-to-Image_Generation_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Haitman_C-GenReg_Training-Free_3D_Point_Cloud_Registration_by_Multi-View-Consistent_Geometry-to-Image_Generation_CVPR_2026_paper.pdf

## Abstract-backed summary

We introduce C-GenReg, a training-free framework for 3D point cloud registration that leverages the
complementary strengths of world-scale generative priors and registration-oriented Vision Foundation
Models (VFMs). Current learning-based 3D point cloud registration methods struggle to generalize
across sensing modalities, sampling differences, and environments. Hence, C-GenReg augments the
geometric point cloud registration branch by transferring the matching problem into an auxiliary
image domain, where VFMs excel, using a World Foundation Model to synthesize multi-view-consistent
RGB representations from the input geometry. This generative transfer preserves spatial coherence
across source and target views without any fine-tuning. From these generated views, a VFM pretrained
for finding dense correspondences extracts matches. The resulting pixel correspondences are lifted
back to 3D via the original depth maps. To further enhance robustness, we introduce a
"Match-then-Fuse" probabilistic cold-fusion scheme that combines two independent correspondence
posteriors, that of the generated-RGB branch with that of the raw geometric branch. This principled
fusion preserves each modality's inductive bias and provides calibrated confidence without any
additional learning. C-GenReg is zero-shot and plug-and-play: all modules are pretrained and operate
without fine-tuning. Extensive experiments on indoor (3DMatch, ScanNet) and outdoor (Waymo)
benchmarks demonstrate strong zero-shot performance and superior cross-domain generalization. For
the first time, we demonstrate a generative registration framework that operates successfully on
real outdoor LiDAR data, where imagery is unavailable.

## Key concepts

- [[concepts/multi-view-clustering|Multi-View Clustering]]
- [[concepts/multi-view-reconstruction|Multi-View Reconstruction]]
- [[concepts/point-cloud-registration|Point Cloud Registration]]
- [[concepts/point-cloud-understanding|Point Cloud Understanding]]

## Source note

- [[sources/0310 - C-GenReg - Training-Free 3D Point Cloud Registration by Multi-View-Consistent Geometry-to-Image Generation with Probabilistic Modalities Fus]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Haitman, Yuval, Efraim, Amit, Francos, Joseph M.

