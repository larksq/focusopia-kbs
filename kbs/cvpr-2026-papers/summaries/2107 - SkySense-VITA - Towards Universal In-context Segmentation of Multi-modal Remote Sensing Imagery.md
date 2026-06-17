---
doc_type: short
full_text: sources/2107 - SkySense-VITA - Towards Universal In-context Segmentation of Multi-modal Remote Sensing Imagery.md
---

# 2107. SkySense-VITA: Towards Universal In-context Segmentation of Multi-modal Remote Sensing Imagery

**Source type:** CVPR 2026 accepted paper
**Paper title:** SkySense-VITA: Towards Universal In-context Segmentation of Multi-modal Remote Sensing Imagery
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Wu_SkySense-VITA_Towards_Universal_In-context_Segmentation_of_Multi-modal_Remote_Sensing_Imagery_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Wu_SkySense-VITA_Towards_Universal_In-context_Segmentation_of_Multi-modal_Remote_Sensing_Imagery_CVPR_2026_paper.pdf

## Abstract-backed summary

While recent foundation models for remote sensing segmentation have shown notable progress, they
still fall short in processing diverse multi-modal inputs, synergizing complementary prompt types,
and leveraging semantic hierarchies. To address these limitations, we introduce SkySense-VITA, a
unified in-context segmentation model, which synergistically processes both optical and Synthetic
Aperture Radar (SAR) imagery using VIsual, TextuAl, or fused prompts. Based on a novel
prompt-and-prediction decoupling strategy, we propose the VITA-Former and VITA-Decoder to decouple
multi-modal prompt fusion and prediction process, allowing the model to flexibly support
visual-only, textual-only, and fused prompt modes. We train SkySense-VITA with a progressive
two-stage strategy: a first stage of Image-Level Alignment Pretraining featuring optical-SAR
alignment, and a second stage of Pixel-Level In-context Pretraining using Semantic Granularity
Annealing (SGA), a coarse-to-fine curriculum that enables robust hierarchical learning. To support
this training, we introduce our new large-scale, multi-modal Sky-VT-300k dataset. Extensive
experiments show SkySense-VITA establishes a new state-of-the-art (SOTA) on 18 datasets, with an
average performance lead of over 10% mean Intersection over Union (mIoU).

## Key concepts

- [[concepts/earth-observation|Earth Observation]]
- [[concepts/multimodal-remote-sensing|Multimodal Remote Sensing]]
- [[concepts/open-vocabulary-segmentation|Open-Vocabulary Segmentation]]
- [[concepts/remote-sensing|Remote Sensing]]

## Source note

- [[sources/2107 - SkySense-VITA - Towards Universal In-context Segmentation of Multi-modal Remote Sensing Imagery]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Wu, Kang, Yu, Lei, Luo, Junwei, Dang, Bo, Zhang, Junjian, Cai, Xiangyuan, Hu, Hongwei, Chen, Jingdong, Li, Yansheng

