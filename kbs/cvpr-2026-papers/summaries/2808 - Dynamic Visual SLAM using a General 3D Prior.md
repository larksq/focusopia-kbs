---
doc_type: short
full_text: sources/2808 - Dynamic Visual SLAM using a General 3D Prior.md
---

# 2808. Dynamic Visual SLAM using a General 3D Prior

**Source type:** CVPR 2026 accepted paper
**Paper title:** Dynamic Visual SLAM using a General 3D Prior
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Zhong_Dynamic_Visual_SLAM_using_a_General_3D_Prior_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Zhong_Dynamic_Visual_SLAM_using_a_General_3D_Prior_CVPR_2026_paper.pdf

## Abstract-backed summary

Reliable incremental estimation of camera poses and 3D reconstruction is key to enable various
applications including robotics, interactive visualization, and augmented reality. However, online
SLAM is particularly challenging in dynamic natural environments, where scene dynamics can severely
deteriorate camera pose estimation accuracy. In this work, we propose a novel monocular visual SLAM
system that can robustly estimate camera poses in dynamic scenes. We leverage the complementary
strengths of geometric patch-based online bundle adjustment and recent feed-forward reconstruction
models. Specifically, we propose a feed-forward reconstruction model to precisely filter out dynamic
regions, while also utilizing its depth prediction to enhance the robustness of the patch-based
visual SLAM. By aligning depth prediction with estimated patches from bundle adjustment, we handle
the inherent scale ambiguities of the batch-wise application of the feed-forward reconstruction
model. Extensive experiments on multiple tasks show the superior performance of our proposed method
compared to state-of-the-art approaches.

## Key concepts

- [[concepts/3d-reconstruction|3D Reconstruction]]
- [[concepts/camera-pose-estimation|Camera Pose Estimation]]
- [[concepts/slam|SLAM]]
- [[concepts/visual-slam|Visual SLAM]]

## Source note

- [[sources/2808 - Dynamic Visual SLAM using a General 3D Prior]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Zhong, Xingguang, Jin, Liren, Popovic, Marija, Behley, Jens, Stachniss, Cyrill

