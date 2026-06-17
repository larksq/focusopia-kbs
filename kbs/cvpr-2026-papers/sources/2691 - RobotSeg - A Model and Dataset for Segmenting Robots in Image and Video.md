---
doc_type: source
venue: CVPR 2026
paper_index: 2691
---

# 2691. RobotSeg: A Model and Dataset for Segmenting Robots in Image and Video

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Mei_RobotSeg_A_Model_and_Dataset_for_Segmenting_Robots_in_Image_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Mei_RobotSeg_A_Model_and_Dataset_for_Segmenting_Robots_in_Image_CVPR_2026_paper.pdf
- Authors: Mei, Haiyang, Huang, Qiming, Ci, Hai, Shou, Mike Zheng
- Local PDF: not downloaded

## Linked summary

- [[summaries/2691 - RobotSeg - A Model and Dataset for Segmenting Robots in Image and Video]]

## Concepts

- [[concepts/video-diffusion-models|Video Diffusion Models]]
- [[concepts/video-object-segmentation|Video Object Segmentation]]

## Abstract

Accurate robot segmentation is a fundamental capability for robotic perception. It enables precise
visual servoing for VLA systems, scalable robot-centric data augmentation, accurate real-to-sim
transfer, and reliable safety monitoring in dynamic human-robot environments. Despite the strong
capabilities of modern segmentation models, surprisingly it remains challenging to segment robots.
This is due to robot embodiment diversity, appearance ambiguity, structural complexity, and rapid
shape changes. Embracing these challenges, we introduce RobotSeg, a foundation model for robot
segmentation in image and video. RobotSeg is built upon the versatile SAM 2 foundation model but
addresses its three limitations for robot segmentation, namely the lack of adaptation to articulated
robots, reliance on manual prompts, and the need for per-frame training mask annotations, by
introducing a structure-enhanced memory associator, a robot prompt generator, and a label-efficient
training strategy. These innovations collectively enable a structure-aware, automatic, and
label-efficient solution. We further construct the video robot segmentation (VRS) dataset comprising
over 2.8k videos (138k frames) with diverse robot embodiments and environments. Extensive
experiments demonstrate that RobotSeg achieves state-of-the-art performance on both images and
videos, establishing a strong foundation for future advances in robot perception.

