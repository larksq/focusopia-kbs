---
doc_type: source
venue: CVPR 2026
paper_index: 1114
---

# 1114. RecEdit-Drive: 3D Reconstruction-Guided Spatiotemporal Video Editing for Autonomous Driving Scenes

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Wu_RecEdit-Drive_3D_Reconstruction-Guided_Spatiotemporal_Video_Editing_for_Autonomous_Driving_Scenes_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Wu_RecEdit-Drive_3D_Reconstruction-Guided_Spatiotemporal_Video_Editing_for_Autonomous_Driving_Scenes_CVPR_2026_paper.pdf
- Authors: Wu, Yipeng, Wang, Xin, Yang, Chenghan, Wang, Chong, Wu, Dongdong, Su, Wanchao, Zhao, Hengshuang, Feng, Wei, Yang, Kairui, Lin, Di
- Local PDF: not downloaded

## Linked summary

- [[summaries/1114 - RecEdit-Drive - 3D Reconstruction-Guided Spatiotemporal Video Editing for Autonomous Driving Scenes]]

## Concepts

- [[concepts/3d-reconstruction|3D Reconstruction]]
- [[concepts/autonomous-driving|Autonomous Driving]]
- [[concepts/instruction-based-video-editing|Instruction-Based Video Editing]]
- [[concepts/video-editing|Video Editing]]

## Abstract

High-quality video editing and processing are crucial in domains such as filmmaking and autonomous
driving, where accurate visual refinement and data preparation are essential. However, it is
challenging to achieve precise control over dynamic objects while maintaining spatiotemporal
consistency. Current approaches typically utilize text prompts or 2D structural priors for video
editing to ensure consistency, yet they struggle to effectively constrain the spatial variations of
dynamic 3D objects. In this paper, we introduce RecEdit-Drive, a framework that integrates Spatial
Feature Warping and Spatiotemporal Collaborative Modeling to effectively control 3D object
variations and enhance video consistency. The spatial feature warping enhances precise control over
the edited foreground 3D objects, enhancing spatial consistency in the generated videos; and the
spatiotemporal collaborative modeling seamlessly integrates edited foreground objects into the
background, yielding realistic and consistent edited videos. Besides, we design an inference
strategy to reconstruct an accurate background structure through noise manipulation, providing a
reliable reference for foreground instance editing at early denoising stages. We perform extensive
qualitative and quantitative comparisons regarding general video editing and downstream tasks on the
public datasets, demonstrating the state-of-the-art performance of our proposed method.

