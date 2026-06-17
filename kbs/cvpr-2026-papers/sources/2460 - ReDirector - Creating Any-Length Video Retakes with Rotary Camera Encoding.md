---
doc_type: source
venue: CVPR 2026
paper_index: 2460
---

# 2460. ReDirector: Creating Any-Length Video Retakes with Rotary Camera Encoding

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Park_ReDirector_Creating_Any-Length_Video_Retakes_with_Rotary_Camera_Encoding_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Park_ReDirector_Creating_Any-Length_Video_Retakes_with_Rotary_Camera_Encoding_CVPR_2026_paper.pdf
- Authors: Park, Byeongjun, Kim, Byung-Hoon, Chung, Hyungjin, Ye, Jong Chul
- Local PDF: not downloaded

## Linked summary

- [[summaries/2460 - ReDirector - Creating Any-Length Video Retakes with Rotary Camera Encoding]]

## Concepts

- [[concepts/video-generation|Video Generation]]

## Abstract

We present ReDirector, a novel camera-controlled video retake generation method for dynamically
captured variable-length videos. In particular, we rectify a common misuse of RoPE in previous works
by aligning the spatiotemporal positions of the input video and the target retake. Moreover, we
introduce Rotary Camera Encoding (RoCE), a camera-conditioned RoPE phase shift that captures and
integrates multi-view relationships within and across the input and target videos. By integrating
camera conditions into RoPE, our method generalizes to out-of-distribution camera trajectories and
video lengths, yielding improved dynamic object localization and static background preservation.
Extensive experiments further demonstrate significant improvements in camera controllability,
geometric consistency, and video quality across various trajectories and lengths.

