---
doc_type: short
full_text: sources/3977 - Neural-Centric Video Processing Pipeline for Unified Multi-Task Inference.md
---

# 3977. Neural-Centric Video Processing Pipeline for Unified Multi-Task Inference

**Source type:** CVPR 2026 accepted paper
**Paper title:** Neural-Centric Video Processing Pipeline for Unified Multi-Task Inference
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Lee_Neural-Centric_Video_Processing_Pipeline_for_Unified_Multi-Task_Inference_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Lee_Neural-Centric_Video_Processing_Pipeline_for_Unified_Multi-Task_Inference_CVPR_2026_paper.pdf

## Abstract-backed summary

Videos are increasingly used as inputs to machine learning systems, where repeated decoding and
processing across diverse downstream tasks dominate computational cost. However, existing video
pipelines remain inefficient. Traditional codecs such as H.264 and H.265 are optimized for human
perception and require full pixel decoding for every query, compressed-domain methods are tied to
specific codec structures with limited flexibility, and machine-oriented video coding approaches
often rely on task-specific encoders and separate representations without supporting human
visualization. We propose Neural Video Pipeline (NVP), a framework that leverages implicit neural
representations to directly extract task-specific features from intermediate layers, eliminating
pixel reconstruction overhead. NVP introduces lightweight micro adapters that map these features
into the representation space of downstream models, bypassing both decoding and early-stage feature
extraction. Across four representative tasks--image classification, object detection, action
recognition, and segmentation--NVP reduces latency by up to 89.5% and inference FLOPs by up to
29.9%, while supporting multiple tasks using a single unified representation.

## Key concepts

- [[concepts/object-detection|Object Detection]]
- [[concepts/video-object-segmentation|Video Object Segmentation]]

## Source note

- [[sources/3977 - Neural-Centric Video Processing Pipeline for Unified Multi-Task Inference]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Lee, Seyeon, Ye, Juncheol, Kim, Jaehong, Han, Dongsu

