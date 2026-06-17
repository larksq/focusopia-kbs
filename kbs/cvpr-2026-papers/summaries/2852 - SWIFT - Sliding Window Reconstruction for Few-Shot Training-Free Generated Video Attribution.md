---
doc_type: short
full_text: sources/2852 - SWIFT - Sliding Window Reconstruction for Few-Shot Training-Free Generated Video Attribution.md
---

# 2852. SWIFT: Sliding Window Reconstruction for Few-Shot Training-Free Generated Video Attribution

**Source type:** CVPR 2026 accepted paper
**Paper title:** SWIFT: Sliding Window Reconstruction for Few-Shot Training-Free Generated Video Attribution
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Wang_SWIFT_Sliding_Window_Reconstruction_for_Few-Shot_Training-Free_Generated_Video_Attribution_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Wang_SWIFT_Sliding_Window_Reconstruction_for_Few-Shot_Training-Free_Generated_Video_Attribution_CVPR_2026_paper.pdf

## Abstract-backed summary

Recent advancements in video generation technologies have been significant, resulting in their
widespread application across multiple domains. However, concerns have been mounting over the
potential misuse of generated content. Tracing the origin of generated videos has become crucial to
mitigate potential misuse and identify responsible parties. Existing video attribution methods
require additional operations or the training of source attribution models, which may degrade video
quality or necessitate large amounts of training samples. To address these challenges, we define for
the first time the "few-shot training-free generated video attribution" task and propose SWIFT,
which is tightly integrated with the temporal characteristics of the video. By leveraging the "Pixel
Frames(many) to Latent Frame(one)" temporal mapping within each video chunk, SWIFT applies a
fixed-length sliding window to perform two distinct reconstructions: normal and corrupted. The
variation in the losses between two reconstructions is then used as an attribution signal. We
conducted an extensive evaluation of five state-of-the-art (SOTA) video generation models.
Experimental results show that SWIFT achieves over 90% average attribution accuracy with merely 20
video samples across all models and even enables zero-shot attribution for HunyuanVideo,
EasyAnimate, and Wan2.2. Our source code is available at https://github.com/wangchao0708/SWIFT.

## Key concepts

- [[concepts/dynamic-scene-reconstruction|Dynamic Scene Reconstruction]]
- [[concepts/few-shot-learning|Few-Shot Learning]]
- [[concepts/few-shot-semantic-segmentation|Few-Shot Semantic Segmentation]]
- [[concepts/video-generation|Video Generation]]

## Source note

- [[sources/2852 - SWIFT - Sliding Window Reconstruction for Few-Shot Training-Free Generated Video Attribution]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Wang, Chao, Yang, Zijin, Wang, Yaofei, Qi, Yuang, Zhang, Weiming, Yu, Nenghai, Chen, Kejiang

