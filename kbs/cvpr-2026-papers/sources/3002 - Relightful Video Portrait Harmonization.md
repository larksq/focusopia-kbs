---
doc_type: source
venue: CVPR 2026
paper_index: 3002
---

# 3002. Relightful Video Portrait Harmonization

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Choi_Relightful_Video_Portrait_Harmonization_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Choi_Relightful_Video_Portrait_Harmonization_CVPR_2026_paper.pdf
- Authors: Choi, Jun Myeong, Yoon, Jae Shin, Qi, Luchao, Sengupta, Roni, Lee, Joon-Young
- Local PDF: not downloaded

## Linked summary

- [[summaries/3002 - Relightful Video Portrait Harmonization]]

## Concepts

- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/video-diffusion-models|Video Diffusion Models]]

## Abstract

We present a method for harmonizing the lighting of a foreground video to match a target background
scene, adjusting shadows, color tone, and illumination intensity (relightful harmonization). Unlike
images, acquiring labeled data for videos, where identical motions are recorded under different
lighting conditions, is practically infeasible and non-scalable. While one way to create such paired
data is to apply existing image-based harmonization models frame by frame to a video, the resulting
outputs often suffer from significant temporal jitters. We overcome this problem by introducing a
novel lighting deflickering model that can stabilize the global and local lighting flickering
artifacts. Our video diffusion model learns from these upgraded deflickered data with a volume of
real and synthetic videos to generate high-quality video harmonization results. We further propose
an asymmetric alpha mask conditioning technique to learn the clean boundaries from real videos.
Experiments demonstrate that our model achieves strong temporal coherence, naturalness, cleaner
boundaries, and physically meaningful lighting behavior, while maintaining strong relighting
expressiveness compared to prior image-based and video-based harmonization methods.

