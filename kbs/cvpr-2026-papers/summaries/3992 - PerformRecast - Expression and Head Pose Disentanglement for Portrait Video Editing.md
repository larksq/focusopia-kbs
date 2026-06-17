---
doc_type: short
full_text: sources/3992 - PerformRecast - Expression and Head Pose Disentanglement for Portrait Video Editing.md
---

# 3992. PerformRecast: Expression and Head Pose Disentanglement for Portrait Video Editing

**Source type:** CVPR 2026 accepted paper
**Paper title:** PerformRecast: Expression and Head Pose Disentanglement for Portrait Video Editing
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Liang_PerformRecast_Expression_and_Head_Pose_Disentanglement_for_Portrait_Video_Editing_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Liang_PerformRecast_Expression_and_Head_Pose_Disentanglement_for_Portrait_Video_Editing_CVPR_2026_paper.pdf

## Abstract-backed summary

This paper primarily investigates the task of expression-only portrait video performance editing
based on a driving video, which plays a crucial role in animation and film industries. Most existing
research mainly focuses on portrait animation, which aims to animate a static portrait image
according to the facial motion from the driving video. As a consequence, it remains challenging for
them to disentangle the facial expression from head pose rotation and thus lack the ability to edit
facial expression independently. In this paper, we propose PerformRecast, a versatile
expression-only video editing method which is dedicated to recast the performance in existing film
and animation. The key insight of our method comes from the characteristics of 3D Morphable Face
Model (3DMM), which models the face identity, facial expression and head pose of 3D face mesh with
separate parameters. Therefore, we improve the keypoints transformation formula in previous methods
to make it more consistent with 3DMM model, which achieves a better disentanglement and provides
users with much more fine-grained control. Furthermore, to avoid the misalignment around the
boundary of face in generated results, we decouple the facial and non-facial regions of input
portrait images and pre-train a teacher model to provide separate supervision for them. Extensive
experiments show that our method produces high-quality results which are more faithful to the
driving video, outperforming existing methods in both controllability and efficiency. Our code, data
and trained models are available at https://youku-aigc.github.io/PerformRecast.

## Key concepts

- [[concepts/image-editing|Image Editing]]
- [[concepts/instruction-based-video-editing|Instruction-Based Video Editing]]
- [[concepts/talking-head-generation|Talking Head Generation]]
- [[concepts/video-editing|Video Editing]]

## Source note

- [[sources/3992 - PerformRecast - Expression and Head Pose Disentanglement for Portrait Video Editing]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Liang, Jiadong, Xiong, Bojun, Tian, Jie, Li, Hua, Long, Xiao, Zheng, Yong, Fu, Huan

