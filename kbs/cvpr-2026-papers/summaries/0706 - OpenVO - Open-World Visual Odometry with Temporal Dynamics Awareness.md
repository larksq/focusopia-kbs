---
doc_type: short
full_text: sources/0706 - OpenVO - Open-World Visual Odometry with Temporal Dynamics Awareness.md
---

# 0706. OpenVO: Open-World Visual Odometry with Temporal Dynamics Awareness

**Source type:** CVPR 2026 accepted paper
**Paper title:** OpenVO: Open-World Visual Odometry with Temporal Dynamics Awareness
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Nguyen_OpenVO_Open-World_Visual_Odometry_with_Temporal_Dynamics_Awareness_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Nguyen_OpenVO_Open-World_Visual_Odometry_with_Temporal_Dynamics_Awareness_CVPR_2026_paper.pdf

## Abstract-backed summary

We introduce OpenVO, a novel framework for Open-world Visual Odometry (VO) with temporal awareness
under limited input conditions. OpenVO effectively estimates real-world-scale ego-motion from
monocular dashcam footage with varying observation rates and uncalibrated cameras, enabling robust
trajectory dataset construction from rare driving events recorded in dashcam.Existing VO methods are
trained on fixed observation frequency (e.g., 10Hz or 12Hz), completely overlooking temporal
dynamics information. Many prior methods also require calibrated cameras with known intrinsic
parameters. Consequently, their performance degrades when (1) deployed under unseen observation
frequencies or (2) applied to uncalibrated cameras. These significantly limit their generalizability
to many downstream tasks, such as extracting trajectories from dashcam footage.To address these
challenges, OpenVO (1) explicitly encodes temporal dynamics information within a two-frame pose
regression framework and (2) leverages 3D geometric priors derived from foundation models. We
validate our method on three major autonomous-driving benchmarks - KITTI, nuScenes, and Argoverse 2
- achieving more than 20% performance improvement over state-of-the-art approaches. Under varying
observation rate settings, our method is significantly more robust, achieving 46%-92% lower errors
across all metrics.These results demonstrate the versatility of OpenVO for real-world 3D
reconstruction and diverse downstream applications.

## Key concepts

- [[concepts/3d-reconstruction|3D Reconstruction]]
- [[concepts/3d-semantic-segmentation|3D Semantic Segmentation]]
- [[concepts/autonomous-driving|Autonomous Driving]]
- [[concepts/open-vocabulary-recognition|Open-Vocabulary Recognition]]

## Source note

- [[sources/0706 - OpenVO - Open-World Visual Odometry with Temporal Dynamics Awareness]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Nguyen, Phuc, Nhu, Anh N., Lin, Ming C.

