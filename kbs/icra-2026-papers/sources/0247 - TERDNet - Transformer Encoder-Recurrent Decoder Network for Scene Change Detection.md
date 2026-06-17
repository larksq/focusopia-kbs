---
doc_type: source
venue: ICRA 2026
paper_index: 247
---

# 0247. TERDNet: Transformer Encoder-Recurrent Decoder Network for Scene Change Detection

## Provenance

- arXiv: http://arxiv.org/abs/2605.20822v1
- PDF: https://arxiv.org/pdf/2605.20822v1
- Authors: Jiae Yoon, Ue-Hwan Kim
- Local PDF: not downloaded

## Linked summary

- [[summaries/0247 - TERDNet - Transformer Encoder-Recurrent Decoder Network for Scene Change Detection]]

## Concepts

- [[concepts/neural-network|Neural Network]]
- [[concepts/robotic-systems|Robotic Systems]]
- [[concepts/that-integrates|That Integrates]]

## Abstract

In this work, we address the challenge of Scene Change Detection (SCD), where the goal is to
identify variations between two images of the same location captured at different times. Existing
SCD models often overlook the varying importance of features across layers, employ single-step
decoders that confine refinement, and provide limited insight into encoder pretraining strategies.
We propose TERDNet, a Transformer Encoder-Recurrent Decoder Network designed to overcome these
limitations. TERDNet consists of a transformer-based encoder that extracts multi-level
representations, a feature fusion module that integrates correlation volumes with these features, a
recurrent 3-gate-GRU decoder that performs iterative refinement, and a combined
convolution-interpolation upsampler that restores fine-grained resolution. Extensive experiments on
four public benchmarks show that TERDNet consistently outperforms prior approaches and produces more
accurate and detailed change masks. Ablation studies confirm the benefit of segmentation-based
pretraining and the effectiveness of our fusion design. In addition, robustness tests under
viewpoint misalignment confirm TERDNet's potential for deployment in real-world robotic systems,
where reliable perception is critical. Our code is available at
https://github.com/AutoCompSysLab/TERDNet.

