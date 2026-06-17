---
doc_type: short
full_text: sources/3128 - Towards Streaming Referring Video Segmentation via Large Language Model.md
---

# 3128. Towards Streaming Referring Video Segmentation via Large Language Model

**Source type:** CVPR 2026 accepted paper
**Paper title:** Towards Streaming Referring Video Segmentation via Large Language Model
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Zhang_Towards_Streaming_Referring_Video_Segmentation_via_Large_Language_Model_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Zhang_Towards_Streaming_Referring_Video_Segmentation_via_Large_Language_Model_CVPR_2026_paper.pdf

## Abstract-backed summary

Current referring video segmentation methods typically operate in an offline manner, where sparse
frames are first selected for image-level referring segmentation, and the resulting masks are then
propagated across the video. Although video sampling captures global context, its isolated
processing steps not only complicate optimization but also restrict applicability to real-world
streaming scenarios. In this paper, we propose a simple but efficient MLLM-based framework
StreamingRVOS, which can extend image-level segmentation to video-level via a streaming pipeline
without introducing extra parameters. Specifically, we employ a Semantic Embedding Recycling (SER)
method to propagate temporal context across frames, enabling the model to perceive semantic
representation in the video. Then, we propose an Online Mask Consistency Perception (OMCP) strategy
to adaptively invoke the MLLM to re-perceive the current scene and regenerate the semantic
embedding. We conduct extensive experiments on multiple downstream datasets to prove the
effectiveness of StreamingRVOS. Compared to previous methods, our method achieves excellent
performance in referring video segmentation (1B variant improves upon Sa2VA by 19.2 on the MeViS
dataset), while operating at an average speed of 7 FPS under streaming inference on 1 xA800 GPU.

## Key concepts

- [[concepts/long-video-understanding|Long Video Understanding]]
- [[concepts/referring-segmentation|Referring Segmentation]]
- [[concepts/streaming-video-understanding|Streaming Video Understanding]]
- [[concepts/video-object-segmentation|Video Object Segmentation]]

## Source note

- [[sources/3128 - Towards Streaming Referring Video Segmentation via Large Language Model]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Zhang, Wenkang, Yang, Kaicheng, An, Xiang, Li, Qiang, Feng, Ziyong, Yang, Wankou, Deng, Jiankang

