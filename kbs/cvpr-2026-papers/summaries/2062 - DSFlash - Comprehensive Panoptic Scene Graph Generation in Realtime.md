---
doc_type: short
full_text: sources/2062 - DSFlash - Comprehensive Panoptic Scene Graph Generation in Realtime.md
---

# 2062. DSFlash: Comprehensive Panoptic Scene Graph Generation in Realtime

**Source type:** CVPR 2026 accepted paper
**Paper title:** DSFlash: Comprehensive Panoptic Scene Graph Generation in Realtime
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Lorenz_DSFlash_Comprehensive_Panoptic_Scene_Graph_Generation_in_Realtime_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Lorenz_DSFlash_Comprehensive_Panoptic_Scene_Graph_Generation_in_Realtime_CVPR_2026_paper.pdf

## Abstract-backed summary

Scene Graph Generation (SGG) aims to extract a detailed graph structure from an image, a
representation that holds significant promise as a robust intermediate step for complex downstream
tasks like reasoning for embodied agents. However, practical deployment in real-world applications -
especially on resource constrained edge devices - requires speed and resource efficiency, challenges
that have received limited attention in existing research. To bridge this gap, we introduce DSFlash,
a low-latency model for panoptic scene graph generation designed to overcome these limitations.
DSFlash can efficiently process video streams without compromising performance against existing
state-of-the-art methods, with smaller DSFlash variants achieving 56 frames per second on a standard
RTX 3090 GPU. Crucially, unlike prior approaches that often restrict themselves to salient
relationships, DSFlash computes comprehensive scene graphs, offering richer contextual information
while maintaining its superior latency. Furthermore, DSFlash is light on resources, requiring less
than 24 hours to train on a single, nine-year-old GTX 1080 GPU. This accessibility makes DSFlash
particularly well-suited for researchers and practitioners operating with limited computational
resources, empowering them to adapt and fine-tune SGG models for specialized applications.

## Key concepts

- [[concepts/video-generation|Video Generation]]

## Source note

- [[sources/2062 - DSFlash - Comprehensive Panoptic Scene Graph Generation in Realtime]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Lorenz, Julian, Kovganko, Vladyslav, Kohout, Elias, Phatak, Mrunmai, Kienzle, Daniel, Lienhart, Rainer

