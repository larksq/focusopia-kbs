---
doc_type: short
full_text: sources/0158 - DetAny4D - Detect Anything 4D Temporally in a Streaming RGB Video.md
---

# 0158. DetAny4D: Detect Anything 4D Temporally in a Streaming RGB Video

**Source type:** CVPR 2026 accepted paper
**Paper title:** DetAny4D: Detect Anything 4D Temporally in a Streaming RGB Video
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Hou_DetAny4D_Detect_Anything_4D_Temporally_in_a_Streaming_RGB_Video_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Hou_DetAny4D_Detect_Anything_4D_Temporally_in_a_Streaming_RGB_Video_CVPR_2026_paper.pdf

## Abstract-backed summary

Reliable 4D object detection, which refers to 3D object detection in streaming video, is crucial for
perceiving and understanding the real world. Existing open-set 4D object detection methods typically
make predictions on a frame-by-frame basis without modeling temporal consistency, or rely on complex
multi-stage pipelines that are prone to error propagation across cascaded stages. Progress in this
area has been hindered by the lack of large-scale datasets that capture continuous reliable 3D
bounding box (b-box) annotations. To overcome these challenges, we first introduce DA4D, a
large-scale 4D detection dataset containing over 280k sequences with high-quality b-box annotations
collected under diverse conditions. Building on DA4D, we propose DetAny4D, an open-set end-to-end
framework that predicts 3D b-boxes directly from sequential inputs. DetAny4D fuses multi-modal
features from pre-trained foundational models and designs a geometry-aware spatiotemporal decoder to
effectively capture both spatial and temporal dynamics. Furthermore, it adopts a multi-task learning
architecture coupled with a dedicated training strategy to maintain global consistency across
sequences of varying lengths. Extensive experiments show that DetAny4D achieves competitive
detection accuracy and significantly improves temporal stability, effectively addressing
long-standing issues of jitter and inconsistency in 4D object detection. Data and code will be
released upon acceptance.

## Key concepts

- [[concepts/3d-object-detection|3D Object Detection]]
- [[concepts/long-video-understanding|Long Video Understanding]]
- [[concepts/object-detection|Object Detection]]
- [[concepts/streaming-video-understanding|Streaming Video Understanding]]

## Source note

- [[sources/0158 - DetAny4D - Detect Anything 4D Temporally in a Streaming RGB Video]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Hou, Jiawei, Zhang, Shenghao, Wang, Can, Gu, Zheng, Ling, Yonggen, Zeng, Taiping, Xue, Xiangyang, Zhang, Jingbo

