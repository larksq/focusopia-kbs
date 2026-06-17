---
doc_type: source
venue: CVPR 2026
paper_index: 3726
---

# 3726. Towards Sparse Video Understanding and Reasoning

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Xu_Towards_Sparse_Video_Understanding_and_Reasoning_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Xu_Towards_Sparse_Video_Understanding_and_Reasoning_CVPR_2026_paper.pdf
- Authors: Xu, Chenwei, Ye, Zhen, Wu, Shang, Li, Weijian, Wang, Zihan, Xia, Zhuofan, Lu, Lie, Maneriker, Pranav, Du, Fan, Li, Manling, Liu, Han
- Local PDF: not downloaded

## Linked summary

- [[summaries/3726 - Towards Sparse Video Understanding and Reasoning]]

## Concepts

- [[concepts/long-video-understanding|Long Video Understanding]]
- [[concepts/video-reasoning|Video Reasoning]]
- [[concepts/video-understanding|Video Understanding]]
- [[concepts/vision-language-models|Vision-Language Models]]

## Abstract

We present **ReViSe** (_**Re**asoning with **Vi**deo **S**parsity_), a framework that combines
multi-round reasoning with adaptive frame selection for video question answering (VQA). Existing
vision-language models (VLMs) uniformly sample video frames, which introduces redundancy or
irrelevancy. In contrast, ReViSe*interactively selects informative frames through multi-round
reasoning. To achieve this, ReViSe includes three modules: a multi-round conversation module that
retains frame selection history as memory; a reasoning tracer that maintains a chain-of-thought
across rounds; and a self-correction mechanism that enforces structural and behavioral validity.
ReViSe integrates seamlessly with both proprietary and open-source VLMs. It supports proprietary
models in a "plug-and-play" manner and enables reinforcement fine-tuning for open-source models.
Experiments on multiple VQA benchmarks show that **ReViSe** improves the video understanding ability
of VLMs by improving accuracy while reducing the number of frames used.

