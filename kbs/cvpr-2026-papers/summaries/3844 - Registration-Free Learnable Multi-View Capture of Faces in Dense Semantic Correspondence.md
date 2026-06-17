---
doc_type: short
full_text: sources/3844 - Registration-Free Learnable Multi-View Capture of Faces in Dense Semantic Correspondence.md
---

# 3844. Registration-Free Learnable Multi-View Capture of Faces in Dense Semantic Correspondence

**Source type:** CVPR 2026 accepted paper
**Paper title:** Registration-Free Learnable Multi-View Capture of Faces in Dense Semantic Correspondence
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Filntisis_Registration-Free_Learnable_Multi-View_Capture_of_Faces_in_Dense_Semantic_Correspondence_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Filntisis_Registration-Free_Learnable_Multi-View_Capture_of_Faces_in_Dense_Semantic_Correspondence_CVPR_2026_paper.pdf

## Abstract-backed summary

Recent frameworks like ToFu and TEMPEH provide an automated alternative to classical registration
pipelines by predicting 3D meshes in dense semantic correspondence directly from calibrated
multi-view images. However, these learning-based methods rely on the slow, manual registration
pipelines they aim to replace for their training supervision. We overcome this limitation with MOCHI
(Multi-view Optimizable Correspondence of Heads from Images), a multi-view 3D face prediction
framework trained without requiring registered training data. MOCHI eliminates the registration data
dependency by enforcing topological consistency through a pseudo-linear inverse kinematic solver.
Semantic alignment is guided by dense keypoints from a 2D landmark predictor trained exclusively on
synthetic data. Our analysis further reveals that standard point-to-surface distances induce
training instabilities and visual artifacts in registration-free settings. We propose pointmap- and
normal-based losses instead, which provide smoother gradients and superior reconstruction fidelity.
Finally, we introduce a test-time optimization scheme that refines network weights over a few dozen
iterations. This approach bridges the gap between feed-forward efficiency and iterative optimization
precision, allowing MOCHI to outperform traditional labor-intensive pipelines in both reconstruction
accuracy and visual quality. Code and model are public at: https://filby89.github.io/mochi.

## Key concepts

- [[concepts/cross-view-correspondence|Cross-View Correspondence]]
- [[concepts/multi-view-clustering|Multi-View Clustering]]
- [[concepts/multi-view-reconstruction|Multi-View Reconstruction]]
- [[concepts/point-cloud-registration|Point Cloud Registration]]

## Source note

- [[sources/3844 - Registration-Free Learnable Multi-View Capture of Faces in Dense Semantic Correspondence]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Filntisis, Panagiotis P., Retsinas, George, Danecek, Radek, Sklyarova, Vanessa, Maragos, Petros, Bolkart, Timo

