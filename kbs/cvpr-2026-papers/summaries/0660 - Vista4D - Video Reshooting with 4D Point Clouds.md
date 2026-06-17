---
doc_type: short
full_text: sources/0660 - Vista4D - Video Reshooting with 4D Point Clouds.md
---

# 0660. Vista4D: Video Reshooting with 4D Point Clouds

**Source type:** CVPR 2026 accepted paper
**Paper title:** Vista4D: Video Reshooting with 4D Point Clouds
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Lin_Vista4D_Video_Reshooting_with_4D_Point_Clouds_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Lin_Vista4D_Video_Reshooting_with_4D_Point_Clouds_CVPR_2026_paper.pdf

## Abstract-backed summary

We present **Vista4D**, a robust and flexible video reshooting framework that grounds the input
video and target cameras in a 4D point cloud. Specifically, given an input video, our method
re-synthesizes the scene with the same dynamics from a different camera trajectory and viewpoint.
Existing video reshooting methods often struggle with depth estimation artifacts of real-world
dynamic videos, while also failing to preserve content appearance and maintain precise camera
control for challenging new trajectories. We build a 4D-grounded point cloud representation with
static pixel segmentation and 4D reconstruction to explicitly preserve seen content and provide rich
camera signals, and we train with reconstructed multiview dynamic data for robustness against point
cloud artifacts during real-world inference. Our results demonstrate improved 4D consistency, camera
control, and visual quality compared to state-of-the-art baselines under a variety of videos and
camera paths. Moreover, our method generalizes to real-world applications such as dynamic scene
expansion and 4D scene recomposition. Results are best viewed as videos in the Supplement.

## Key concepts

- [[concepts/3d-point-cloud-segmentation|3D Point Cloud Segmentation]]
- [[concepts/4d-reconstruction|4D Reconstruction]]
- [[concepts/4d-scene-reconstruction|4D Scene Reconstruction]]
- [[concepts/dynamic-4d-reconstruction|Dynamic 4D Reconstruction]]

## Source note

- [[sources/0660 - Vista4D - Video Reshooting with 4D Point Clouds]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Lin, Kuan Heng, Liu, Zhizheng, Salamanca, Pablo, Kant, Yash, Burgert, Ryan, Xu, Yuancheng, Namekata, Koichi, Zhao, Yiwei, Zhou, Bolei, Goldblum, Micah, Debevec, Paul, Yu, Ning

