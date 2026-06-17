---
doc_type: source
venue: CVPR 2026
paper_index: 2104
---

# 2104. ELVIS: Enhance Low-Light for Video Instance Segmentation in the Dark

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Lin_ELVIS_Enhance_Low-Light_for_Video_Instance_Segmentation_in_the_Dark_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Lin_ELVIS_Enhance_Low-Light_for_Video_Instance_Segmentation_in_the_Dark_CVPR_2026_paper.pdf
- Authors: Lin, Joanne, Lin, Ruirui, Li, Yini, Bull, David, Anantrasirichai, Nantheera
- Local PDF: not downloaded

## Linked summary

- [[summaries/2104 - ELVIS - Enhance Low-Light for Video Instance Segmentation in the Dark]]

## Concepts

- [[concepts/audio-visual-understanding|Audio-Visual Understanding]]
- [[concepts/domain-adaptation|Domain Adaptation]]
- [[concepts/event-based-vision|Event-Based Vision]]
- [[concepts/video-object-segmentation|Video Object Segmentation]]

## Abstract

Video instance segmentation (VIS) for low-light content remains highly challenging for both humans
and machines alike, due to noise, blur and other adverse conditions. The lack of large-scale
annotated datasets and the limitations of current synthetic pipelines, particularly in modeling
temporal degradations, further hinder progress. Moreover, existing VIS methods are not robust to the
degradations found in low-light videos and, consequently, perform poorly even after finetuning. In
this paper, we introduce ELVIS (Enhance Low-Light for Video Instance Segmentation), a framework that
enables domain adaptation of state-of-the-art VIS models to low-light scenarios. ELVIS is comprised
of an unsupervised synthetic low-light video pipeline that models both spatial and temporal
degradations, a calibration-free degradation profile estimation network (VDP-Net) and an enhancement
decoder head that disentangles degradations from content features. ELVIS improves performances by up
to +3.7AP on the synthetic low-light YouTube-VIS 2019 dataset and beats two-stage baselines by at
least +2.8AP on real low-light videos. Code and dataset available at:
https://joannelin168.github.io/research/ELVIS

