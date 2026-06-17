---
doc_type: short
full_text: sources/3614 - ZoomEarth - Active Perception for Ultra-High-Resolution Geospatial Vision-Language Tasks.md
---

# 3614. ZoomEarth: Active Perception for Ultra-High-Resolution Geospatial Vision-Language Tasks

**Source type:** CVPR 2026 accepted paper
**Paper title:** ZoomEarth: Active Perception for Ultra-High-Resolution Geospatial Vision-Language Tasks
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Liu_ZoomEarth_Active_Perception_for_Ultra-High-Resolution_Geospatial_Vision-Language_Tasks_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Liu_ZoomEarth_Active_Perception_for_Ultra-High-Resolution_Geospatial_Vision-Language_Tasks_CVPR_2026_paper.pdf

## Abstract-backed summary

Ultra-high-resolution (UHR) remote sensing (RS) images offer rich fine-grained information but also
present challenges in effective processing. Existing dynamic resolution and token pruning methods
are constrained by a passive perception paradigm, suffering from increased redundancy when obtaining
finer visual inputs. In this work, we explore a new active perception paradigm that enables models
to revisit information-rich regions. First, we present LRS-GRO, a large-scale benchmark dataset
tailored for active perception in UHR RS processing, encompassing 17 question types across global,
region, and object levels, annotated via a semi-automatic pipeline. Building on LRS-GRO, we propose
ZoomEarth, an adaptive cropping-zooming framework with a novel Region-Guided reward that provides
fine-grained guidance. Trained via supervised fine-tuning (SFT) and Group Relative Policy
Optimization (GRPO), ZoomEarth achieves state-of-the-art performance on LRS-GRO and, in the
zero-shot setting, on three public UHR remote sensing benchmarks. Furthermore, ZoomEarth can be
seamlessly integrated with downstream models for tasks such as cloud removal, denoising,
segmentation, and image editing through simple tool interfaces, demonstrating strong versatility and
extensibility. All data and code will be released at https://earth-insights.github.io/ZoomEarth.

## Key concepts

- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/remote-sensing|Remote Sensing]]
- [[concepts/vision-language-models|Vision-Language Models]]
- [[concepts/visual-token-pruning|Visual Token Pruning]]

## Source note

- [[sources/3614 - ZoomEarth - Active Perception for Ultra-High-Resolution Geospatial Vision-Language Tasks]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Liu, Ruixun, Fu, Bowen, Song, Jiayi, Li, Kaiyu, Li, Wanchen, Xue, Lanxuan, Qiao, Hui, Zhang, Weizhan, Meng, Deyu, Cao, Xiangyong

