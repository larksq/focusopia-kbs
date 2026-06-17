---
doc_type: short
full_text: sources/0501 - Cross-Scale Pansharpening via ScaleFormer and the PanScale Benchmark.md
---

# 0501. Cross-Scale Pansharpening via ScaleFormer and the PanScale Benchmark

**Source type:** CVPR 2026 accepted paper
**Paper title:** Cross-Scale Pansharpening via ScaleFormer and the PanScale Benchmark
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Cao_Cross-Scale_Pansharpening_via_ScaleFormer_and_the_PanScale_Benchmark_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Cao_Cross-Scale_Pansharpening_via_ScaleFormer_and_the_PanScale_Benchmark_CVPR_2026_paper.pdf

## Abstract-backed summary

Pansharpening aims to generate high-resolution multi-spectral images by fusing the spatial detail of
panchromatic images with the spectral richness of low-resolution MS data. However, most existing
methods are evaluated under limited, low-resolution settings, limiting their generalization to
real-world, high-resolution scenarios. To bridge this gap, we systematically investigate the data,
algorithmic, and computational challenges of cross-scale pansharpening. We first introduce PanScale,
the first large-scale, cross-scale pansharpening dataset, accompanied by PanScale-Bench, a
comprehensive benchmark for evaluating generalization across varying resolutions and scales. To
realize scale generalization, we propose ScaleFormer, a novel architecture designed for multi-scale
pansharpening. ScaleFormer reframes generalization across image resolutions as generalization across
sequence lengths: it tokenizes images into patch sequences of the same resolution but variable
length proportional to image scale. A Scale-Aware Patchify module enables training for such
variations from fixed-size crops. ScaleFormer then decouples intra-patch spatial feature learning
from inter-patch sequential dependency modeling, incorporating Rotary Positional Encoding to enhance
extrapolation to unseen scales. Extensive experiments show that our approach outperforms SOTA
methods in fusion quality and cross-scale generalization. The datasets and source code are available
at https://github.com/caoke-963/ScaleFormer.

## Key concepts

- [[concepts/remote-sensing|Remote Sensing]]

## Source note

- [[sources/0501 - Cross-Scale Pansharpening via ScaleFormer and the PanScale Benchmark]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Cao, Ke, He, Xuanhua, Li, Xueheng, Zhu, Lingting, Wang, Yingying, Ma, Ao, Zhang, Zhanjie, Zhou, Man, Xie, Chengjun, Zhang, Jie

