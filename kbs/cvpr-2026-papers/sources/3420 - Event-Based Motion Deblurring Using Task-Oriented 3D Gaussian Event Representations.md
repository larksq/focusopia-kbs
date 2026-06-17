---
doc_type: source
venue: CVPR 2026
paper_index: 3420
---

# 3420. Event-Based Motion Deblurring Using Task-Oriented 3D Gaussian Event Representations

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Xue_Event-Based_Motion_Deblurring_Using_Task-Oriented_3D_Gaussian_Event_Representations_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Xue_Event-Based_Motion_Deblurring_Using_Task-Oriented_3D_Gaussian_Event_Representations_CVPR_2026_paper.pdf
- Authors: Xue, Shengdong, Ma, Haoxiang, Chen, Hao, Yang, Zhen, Deng, Yongjian
- Local PDF: not downloaded

## Linked summary

- [[summaries/3420 - Event-Based Motion Deblurring Using Task-Oriented 3D Gaussian Event Representations]]

## Concepts

- [[concepts/event-cameras|Event Cameras]]
- [[concepts/event-based-vision|Event-Based Vision]]
- [[concepts/image-restoration|Image Restoration]]

## Abstract

Event-based motion deblurring has attracted increasing attention, as the high temporal resolution of
event cameras provides motion cues unavailable to conventional RGB sensors, thereby enabling more
effective deblurring. In real-world scenes, motion blur is often complex and nonlinear, with
different regions exhibiting diverse motion speeds and directions. However, most existing approaches
rely on handcrafted event representations that overlook such spatiotemporal motion heterogeneity,
resulting in suboptimal deblurring performance. To address this limitation, we propose a learnable
3D Gaussian event representation module that adaptively selects key spatiotemporal coordinates for
deblurring based on the blurred image content and the event density distribution. The event stream
is then aggregated with 3D Gaussian weighting kernels to extract local motion features that are
sensitive to motion direction and speed. Furthermore, to fully exploit the motion information
encoded in the event representation, we adopt a two-stage fusion strategy. In the first stage, local
motion features are used to enhance fine detail restoration. In the second stage, a bidirectional
attention fusion module leverages one-dimensional Gaussian-weighted event frames to correct global
spatial misalignment, leading to more accurate structural alignment. Extensive experiments on both
synthetic and real-world datasets demonstrate the effectiveness of our method and show that it
consistently outperforms state-of-the-art approaches.

