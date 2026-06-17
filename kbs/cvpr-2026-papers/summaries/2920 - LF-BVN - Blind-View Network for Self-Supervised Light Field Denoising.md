---
doc_type: short
full_text: sources/2920 - LF-BVN - Blind-View Network for Self-Supervised Light Field Denoising.md
---

# 2920. LF-BVN: Blind-View Network for Self-Supervised Light Field Denoising

**Source type:** CVPR 2026 accepted paper
**Paper title:** LF-BVN: Blind-View Network for Self-Supervised Light Field Denoising
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Guo_LF-BVN_Blind-View_Network_for_Self-Supervised_Light_Field_Denoising_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Guo_LF-BVN_Blind-View_Network_for_Self-Supervised_Light_Field_Denoising_CVPR_2026_paper.pdf

## Abstract-backed summary

Recent advances in learning-based Light Field (LF) image denoising have achieved impressive results.
However, these methods rely heavily on large-scale noisy-clean image pairs and often fail to
generalize to unseen or complex noise.In this work, we observe that the inherent multi-view
consistency of LF images makes it highly unlikely for noise to be coherent across views, offering a
more reliable supervisory signal for self-supervised denoising.Building on this insight, we extend
the blind-spot principle to the LF domain and propose a novel LF Blind-View denoising Network
(LF-BVN). We first introduce a geometric invariance mask that leverages angular redundancy for
efficient full-view supervision. To enforce cross-view photometric consistency, we further introduce
latent representation volumes and enforce consistency between them.Additionally, we exploit focus
stacks to extract latent depth cues from noisy observations, providing further guidance.Extensive
experiments show that LF-BVN achieves competitive denoising performance while maintaining strong
cross-view consistency without requiring clean data or external supervision.

## Key concepts

- [[concepts/cross-view-correspondence|Cross-View Correspondence]]
- [[concepts/image-restoration|Image Restoration]]
- [[concepts/multi-view-clustering|Multi-View Clustering]]
- [[concepts/self-supervised-video-learning|Self-Supervised Video Learning]]

## Source note

- [[sources/2920 - LF-BVN - Blind-View Network for Self-Supervised Light Field Denoising]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Guo, Longzhao, Zhang, Shuo, Gao, Chen, Tian, Qian, Lin, Youfang

