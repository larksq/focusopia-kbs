---
doc_type: source
venue: CVPR 2026
paper_index: 694
---

# 0694. F2Net: A Frequency-Fused Network for Ultra-High Resolution Remote Sensing Segmentation

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Chen_F2Net_A_Frequency-Fused_Network_for_Ultra-High_Resolution_Remote_Sensing_Segmentation_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Chen_F2Net_A_Frequency-Fused_Network_for_Ultra-High_Resolution_Remote_Sensing_Segmentation_CVPR_2026_paper.pdf
- Authors: Chen, Hengzhi, Feng, Liqian, Wu, Wenhua, Zhu, Xiaogang, Wu, Qiuxia, Shan, Lianlei, Hu, Kun
- Local PDF: not downloaded

## Linked summary

- [[summaries/0694 - F2Net - A Frequency-Fused Network for Ultra-High Resolution Remote Sensing Segmentation]]

## Concepts

- [[concepts/earth-observation|Earth Observation]]
- [[concepts/multimodal-remote-sensing|Multimodal Remote Sensing]]
- [[concepts/remote-sensing|Remote Sensing]]
- [[concepts/semantic-segmentation|Semantic Segmentation]]

## Abstract

Semantic segmentation of ultra-high-resolution (UHR) remote sensing imagery is critical for
applications like environmental monitoring and urban planning but faces com- putational and
optimization challenges. Conventional methods either lose fine details through downsampling or
fragment global context via patch processing. While multi-branch networks ad- dress this trade-off,
they suffer from computational inefficiency and conflicting gradient dynamics during training. We
propose F2Net, a frequency-aware framework that decomposes UHR images into high- and low-frequency
components for specialized processing. The high-frequency branch preserves full-resolution
structural details, while the low-frequency branch processes downsampled inputs through dual
sub-branches capturing short- and long-range dependencies. A Hybrid-Frequency Fusion mod- ule
integrates these observations, guided by two novel objectives: Cross-Frequency Alignment Loss
ensures semantic consistency between frequency components, and Cross-Frequency Balance Loss
regulates gradient magnitudes across branches to stabilize training. Evaluated on DeepGlobe and
Inria Aerial benchmarks, F2Net achieves state-of-the-art performance with mIoU of 80.22 and 83.39,
respectively.

