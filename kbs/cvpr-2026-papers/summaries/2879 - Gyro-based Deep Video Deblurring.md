---
doc_type: short
full_text: sources/2879 - Gyro-based Deep Video Deblurring.md
---

# 2879. Gyro-based Deep Video Deblurring

**Source type:** CVPR 2026 accepted paper
**Paper title:** Gyro-based Deep Video Deblurring
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Rim_Gyro-based_Deep_Video_Deblurring_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Rim_Gyro-based_Deep_Video_Deblurring_CVPR_2026_paper.pdf

## Abstract-backed summary

Modern cameras, such as smartphone cameras and DSLRs, are equipped with gyro sensors that measure
motion of the camera. While the motion information is valuable for deblurring, gyro-based deblurring
has not been widely studied, particularly for video. A few gyro-based video deblurring methods have
been proposed, but they exhibit inherent limitations. First, gyro sensors capture only rotational
motion, leading these methods to ignore translational motion. Second, their dependence on simplified
blur models and deconvolution-based solutions restricts overall performance. To address these
limitations, we introduce GyroDVD, the first learning-based framework for gyro-based video
deblurring. We propose a novel blur kernel construction scheme that jointly accounts for rotational
and translational motion. A video deblurring network then restores sharp videos by exploiting the
constructed kernels together with the video frames. For training and evaluation, we introduce the
GyroVD dataset, a large-scale and realistic dataset specifically designed for gyro-based deblurring.
Extensive experiments demonstrate that our method significantly outperforms prior gyro-based image
and video deblurring methods.

## Key concepts

- [[concepts/image-restoration|Image Restoration]]

## Source note

- [[sources/2879 - Gyro-based Deep Video Deblurring]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Rim, Jaesung, Kim, Woohyeok, Lee, Haeyun, Yang, Heemin, Wang, Ke, Cho, Sunghyun

