---
doc_type: short
full_text: sources/2841 - Tracking-Guided 4D Generation - Foundation-Tracker Motion Priors for 3D Model Animation.md
---

# 2841. Tracking-Guided 4D Generation: Foundation-Tracker Motion Priors for 3D Model Animation

**Source type:** CVPR 2026 accepted paper
**Paper title:** Tracking-Guided 4D Generation: Foundation-Tracker Motion Priors for 3D Model Animation
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Sun_Tracking-Guided_4D_Generation_Foundation-Tracker_Motion_Priors_for_3D_Model_Animation_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Sun_Tracking-Guided_4D_Generation_Foundation-Tracker_Motion_Priors_for_3D_Model_Animation_CVPR_2026_paper.pdf

## Abstract-backed summary

Generating dynamic 4D objects from sparse inputs is difficult because it demands joint preservation
of appearance and motion coherence across views and time while suppressing artifacts and temporal
drift. We hypothesize that the view discrepancy arises from supervision limited to pixel- or
latent-space video-diffusion losses, which lack explicitly temporally aware, feature-level tracking
guidance.We present Track4DGen, a two-stage framework that couples a multi-view video diffusion
model with a foundation point tracker and a hybrid 4D Gaussian Splatting (4D-GS) reconstructor. The
central idea is to explicitly inject tracker-derived motion priors into intermediate feature
representations for both multi-view video generation and 4D-GS. In Stage One, we enforce dense,
feature-level point correspondences inside the diffusion generator, producing temporally consistent
features that curb appearance drift and enhance cross-view coherence. In Stage Two, we reconstruct a
dynamic 4D-GS using a hybrid motion encoding that concatenates co-located diffusion features
(carrying Stage-One tracking priors) with Hex-plane features, and augment them with 4D Spherical
Harmonics for higher-fidelity dynamics modeling.Track4DGen surpasses baselines on both multi-view
video generation and 4D generation benchmarks, yielding temporally stable, text-editable 4D assets.
Lastly, we curate Sketchfab28, a high-quality dataset for benchmarking object-centric 4D generation
and fostering future research.

## Key concepts

- [[concepts/3d-gaussian-splatting|3D Gaussian Splatting]]
- [[concepts/human-motion-generation|Human Motion Generation]]
- [[concepts/single-object-tracking|Single Object Tracking]]
- [[concepts/video-generation|Video Generation]]

## Source note

- [[sources/2841 - Tracking-Guided 4D Generation - Foundation-Tracker Motion Priors for 3D Model Animation]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Sun, Su, Zhao, Cheng, Mittal, Himangi, Mittal, Gaurav, Kukkala, Rohith, Chen, Yingjie Victor, Chen, Mei

