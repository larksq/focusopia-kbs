---
doc_type: source
venue: CVPR 2026
paper_index: 1374
---

# 1374. EgoXtreme: A Dataset for Robust Object Pose Estimation in Egocentric Views under Extreme Conditions

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Yoon_EgoXtreme_A_Dataset_for_Robust_Object_Pose_Estimation_in_Egocentric_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Yoon_EgoXtreme_A_Dataset_for_Robust_Object_Pose_Estimation_in_Egocentric_CVPR_2026_paper.pdf
- Authors: Yoon, Taegyoon, Han, Yegyu, Ji, Seojin, Park, Jaewoo, Kim, Sojeong, Kwon, Taein, Kim, Hyung-Sin
- Local PDF: not downloaded

## Linked summary

- [[summaries/1374 - EgoXtreme - A Dataset for Robust Object Pose Estimation in Egocentric Views under Extreme Conditions]]

## Concepts

- [[concepts/6d-pose-estimation|6D Pose Estimation]]
- [[concepts/egocentric-vision|Egocentric Vision]]
- [[concepts/image-restoration|Image Restoration]]
- [[concepts/visual-slam|Visual SLAM]]

## Abstract

Smart glass is emerging as an useful device since it provides plenty of insights under hands-busy,
eyes-on-task situations. To understand the context of the wearer, 6D object pose estimation in
egocentric view is becoming essential. However, existing 6D object pose estimation benchmarks fail
to capture the challenges of real-world egocentric applications, which are often dominated by severe
motion blur, dynamic illumination, and visual obstructions. This discrepancy creates a significant
gap between controlled lab data and chaotic real-world application. To bridge this gap, we introduce
EgoXtreme, a new large-scale 6D pose estimation dataset captured entirely from an egocentric
perspective. EgoXtreme features three challenging scenarios--industrial maintenance, sports, and
emergency rescue--designed to introduce severe perceptual ambiguities through extreme lighting,
heavy motion blur, and smoke. Evaluations of state-of-the-art generalizable pose estimators on
EgoXtreme indicate that their generalization fails to hold in extreme conditions, especially under
low light. We further demonstrate that simply applying image restoration (e.g., deblurring) offers
no positive improvement for extreme conditions. While performance gain has appeared in
tracking-based approach, implying using temporal information in fast-motion scenarios is meaningful.
We conclude that EgoXtreme is an essential resource for developing and evaluating the next
generation of pose estimation models robust enough for real-world egocentric vision. The dataset and
code are available at https://taegyoun88.github.io/EgoXtreme/

