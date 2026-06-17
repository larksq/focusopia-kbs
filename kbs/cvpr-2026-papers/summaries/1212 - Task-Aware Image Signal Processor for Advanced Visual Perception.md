---
doc_type: short
full_text: sources/1212 - Task-Aware Image Signal Processor for Advanced Visual Perception.md
---

# 1212. Task-Aware Image Signal Processor for Advanced Visual Perception

**Source type:** CVPR 2026 accepted paper
**Paper title:** Task-Aware Image Signal Processor for Advanced Visual Perception
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Chen_Task-Aware_Image_Signal_Processor_for_Advanced_Visual_Perception_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Chen_Task-Aware_Image_Signal_Processor_for_Advanced_Visual_Perception_CVPR_2026_paper.pdf

## Abstract-backed summary

In recent years, there has been a growing trend in computer vision towards exploiting RAW sensor
data, which preserves richer information compared to conventional low-bit RGB images. Early studies
mainly focused on enhancing visual quality, while more recent efforts aim to leverage the abundant
information in RAW data to improve the performance of visual perception tasks such as object
detection and segmentation. However, existing approaches still face two key limitations: large-scale
ISP networks impose heavy computational overhead, while methods based on tuning traditional ISP
pipelines are restricted by limited representational capacity.To address these issues, we propose
Task-Aware Image Signal Processor (TA-ISP), a compact RAW-to-RGB framework that produces
task-oriented representations for pretrained vision models. Instead of heavy dense convolutional
pipelines, TA-ISP predicts a small set of lightweight, multi-scale modulation operators that act at
global, regional, and pixel scales to reshape image statistics across different spatial extents.
This factorized control significantly expands the range of spatially varying transforms that can be
represented while keeping memory usage, computation, and latency tightly constrained. Evaluated on
several RAW-domain detection and segmentation benchmarks under both daytime and nighttime
conditions, TA-ISP consistently improves downstream accuracy while markedly reducing parameter count
and inference time, making it well suited for deployment on resource-constrained devices.

## Key concepts

- [[concepts/autonomous-driving|Autonomous Driving]]
- [[concepts/object-detection|Object Detection]]

## Source note

- [[sources/1212 - Task-Aware Image Signal Processor for Advanced Visual Perception]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Chen, Kai, Xiao, Jin, Zhang, Leheng, Shi, Kexuan, Gu, Shuhang

