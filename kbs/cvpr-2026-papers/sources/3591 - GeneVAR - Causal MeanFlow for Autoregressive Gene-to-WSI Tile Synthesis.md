---
doc_type: source
venue: CVPR 2026
paper_index: 3591
---

# 3591. GeneVAR: Causal MeanFlow for Autoregressive Gene-to-WSI Tile Synthesis

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Zhao_GeneVAR_Causal_MeanFlow_for_Autoregressive_Gene-to-WSI_Tile_Synthesis_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Zhao_GeneVAR_Causal_MeanFlow_for_Autoregressive_Gene-to-WSI_Tile_Synthesis_CVPR_2026_paper.pdf
- Authors: Zhao, Jianwei, Yang, Fan, Li, Xin, Zhai, Qiang, Luo, Ao, Ren, Ziqi, Jiao, Zhicheng, Cheng, Hong
- Local PDF: not downloaded

## Linked summary

- [[summaries/3591 - GeneVAR - Causal MeanFlow for Autoregressive Gene-to-WSI Tile Synthesis]]

## Concepts

- [[concepts/histopathology-image-analysis|Histopathology Image Analysis]]

## Abstract

Understanding how transcriptomic programs shape tissue morphology remains a central challenge in
computational pathology. Gene-to-WSI tile synthesis offers a principled generative framework to
translate molecular profiles into histological images. However, most existing methods compress
RNA-Seq into a single global embedding injected once at initialization, an oversimplified design
that weakens transcriptomic signals and induces spurious, non-biological associations. We present
GeneVAR, an Autoregressive Gene-to-WSI model that reformulates synthesis as an iterative,
coarse-to-fine generative process. At its core is a novel Causal MeanFlow module, which leverages
counterfactual interventions to suppress non-biological variations (e.g., staining or contrast
artifacts) and enforce an artifact-invariant generation process. Concurrently, it reinforces
transcriptome-informed guidance across multiple stages, preserving biological fidelity throughout
the generative trajectory. Combined with a b-VAE for compact gene embeddings and a multi-scale
vector quantizer for discrete morphology representation, GeneVAR generates H&E-stained WSI tiles
that are both visually realistic and transcriptomically faithful. Extensive experiments across five
TCGA cancer benchmarks demonstrate consistent state-of-the-art performance, surpassing prior methods
in both generative fidelity and downstream classification accuracy.

