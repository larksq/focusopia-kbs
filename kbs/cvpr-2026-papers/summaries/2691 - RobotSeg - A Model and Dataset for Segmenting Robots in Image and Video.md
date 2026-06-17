---
doc_type: short
full_text: sources/2691 - RobotSeg - A Model and Dataset for Segmenting Robots in Image and Video.md
---

# 2691. RobotSeg: A Model and Dataset for Segmenting Robots in Image and Video

**Source type:** CVPR 2026 accepted paper
**Paper title:** RobotSeg: A Model and Dataset for Segmenting Robots in Image and Video
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Mei_RobotSeg_A_Model_and_Dataset_for_Segmenting_Robots_in_Image_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Mei_RobotSeg_A_Model_and_Dataset_for_Segmenting_Robots_in_Image_CVPR_2026_paper.pdf

## Abstract-backed summary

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

## Key concepts

- [[concepts/video-diffusion-models|Video Diffusion Models]]
- [[concepts/video-object-segmentation|Video Object Segmentation]]

## Source note

- [[sources/2691 - RobotSeg - A Model and Dataset for Segmenting Robots in Image and Video]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Mei, Haiyang, Huang, Qiming, Ci, Hai, Shou, Mike Zheng

