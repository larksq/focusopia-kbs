---
doc_type: source
venue: CVPR 2026
paper_index: 754
---

# 0754. Scaling View Synthesis Transformers

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Kim_Scaling_View_Synthesis_Transformers_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Kim_Scaling_View_Synthesis_Transformers_CVPR_2026_paper.pdf
- Authors: Kim, Evan, Ryu, Hyunwoo, Mitchel, Thomas W., Sitzmann, Vincent
- Local PDF: not downloaded

## Linked summary

- [[summaries/0754 - Scaling View Synthesis Transformers]]

## Concepts

- [[concepts/diffusion-transformers|Diffusion Transformers]]
- [[concepts/multi-view-diffusion-models|Multi-View Diffusion Models]]
- [[concepts/novel-view-synthesis|Novel View Synthesis]]

## Abstract

Geometry-free view synthesis transformers have recently achieved state-of-the-art performance in
Novel View Synthesis (NVS), outperforming traditional approaches that rely on explicit geometry
modeling. Yet the factors governing their scaling with compute remain unclear. We present a
systematic study of scaling laws for view synthesis transformers and derive design principles for
training compute-optimal NVS models. Contrary to prior findings, we show that encoder-decoder
architectures can be compute-optimal; we trace earlier negative results to suboptimal architectural
choices and comparisons across unequal training compute budgets. Across several compute levels, we
demonstrate that our encoder-decoder architecture, which we call the Scalable View Synthesis Model
(SVSM), scales as effectively as decoder-only models, achieves a superior performance-compute Pareto
frontier, and surpasses the previous state-of-the-art on real-world NVS benchmarks with
substantially reduced training compute.

