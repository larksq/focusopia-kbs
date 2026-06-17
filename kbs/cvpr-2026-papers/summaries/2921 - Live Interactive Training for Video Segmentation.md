---
doc_type: short
full_text: sources/2921 - Live Interactive Training for Video Segmentation.md
---

# 2921. Live Interactive Training for Video Segmentation

**Source type:** CVPR 2026 accepted paper
**Paper title:** Live Interactive Training for Video Segmentation
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Yang_Live_Interactive_Training_for_Video_Segmentation_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Yang_Live_Interactive_Training_for_Video_Segmentation_CVPR_2026_paper.pdf

## Abstract-backed summary

Interactive video segmentation often requires many user interventions for robust performance in
challenging scenarios (e.g., occlusions, object separations, camouflage, etc.).Yet, even
state-of-the-art models like SAM2 use corrections only for immediate fixes without learning from
this feedback, leading to inefficient, repetitive user effort. To address this, we introduce Live
Interactive Training (LIT), a novel framework for prompt-based visual systems where models also
learn online from human corrections at inference time. Our primary instantiation, LIT-LoRA,
implements this by continually updating a lightweight LoRA module on-the-fly. When a user provides a
correction, this module is rapidly trained on that feedback, allowing the vision system to improve
performance on subsequent frames of the same video. Leveraging the core principles of LIT, our
LIT-LoRA implementation achieves an average 18-34% reduction in total corrections on challenging
video segmentation benchmarks, with a negligible training overhead of 0.5s per correction. We
further demonstrate its generality by successfully adapting it to other segmentation models and
extending it to CLIP-based fine-grained image classification. Our work highlights the promise of
live adaptation to transform interactive tools and significantly reduce redundant human effort in
complex visual tasks.

## Key concepts

- [[concepts/audio-visual-understanding|Audio-Visual Understanding]]
- [[concepts/video-object-segmentation|Video Object Segmentation]]

## Source note

- [[sources/2921 - Live Interactive Training for Video Segmentation]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Yang, Xinyu, Yu, Haozheng, Sun, Yihong, Hariharan, Bharath, Sun, Jennifer J.

