---
doc_type: short
full_text: sources/1912 - PoseAnything - General Pose-guided Video Generation with Part-aware Temporal Coherence.md
---

# 1912. PoseAnything: General Pose-guided Video Generation with Part-aware Temporal Coherence

**Source type:** CVPR 2026 accepted paper
**Paper title:** PoseAnything: General Pose-guided Video Generation with Part-aware Temporal Coherence
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Wang_PoseAnything_General_Pose-guided_Video_Generation_with_Part-aware_Temporal_Coherence_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Wang_PoseAnything_General_Pose-guided_Video_Generation_with_Part-aware_Temporal_Coherence_CVPR_2026_paper.pdf

## Abstract-backed summary

Pose-guided video generation refers to controlling the motion of subjects in generated video through
a sequence of poses. It enables precise control over subject motion and has important applications
in animation. However, current pose-guided video generation methods are limited to accepting only
human poses as input, thus generalizing poorly to pose of other subjects. To address this issue, we
propose PoseAnything, a general pose-guided video generation framework capable of handling both
human and non-human characters, supporting arbitrary skeletal inputs. To enhance consistency
preservation during motion, we introduce Part-aware Temporal Coherence Module, which divides the
subject into different parts, establishes part correspondences, and computes cross-attention between
corresponding parts across frames to achieve fine-grained part-level consistency. Additionally, we
propose Subject and Camera Motion Decoupled CFG, a novel guidance strategy that, for the first time,
enables independent camera movement control in pose-guided video generation, by separately injecting
subject and camera motion control information into the positive and negative anchors of CFG.
Furthermore, we present XPose, a high-quality public dataset containing 50,000 non-human pose-video
pairs, along with an automated pipeline for annotation and filtering. Extensive experiments
demonstrate that PoseAnything significantly outperforms state-of-the-art methods in both
effectiveness and generalization.

## Key concepts

- [[concepts/human-motion-generation|Human Motion Generation]]
- [[concepts/text-to-video-generation|Text-to-Video Generation]]
- [[concepts/video-diffusion-models|Video Diffusion Models]]
- [[concepts/video-generation|Video Generation]]

## Source note

- [[sources/1912 - PoseAnything - General Pose-guided Video Generation with Part-aware Temporal Coherence]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Wang, Ruiyan, Hu, Teng, Huang, Kaihui, Su, Zihan, Yi, Ran, Ma, Lizhuang

