---
doc_type: source
venue: CVPR 2026
paper_index: 2311
---

# 2311. FVAR: Next-Focus Prediction for Visual Autoregressive Modeling

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Li_FVAR_Next-Focus_Prediction_for_Visual_Autoregressive_Modeling_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Li_FVAR_Next-Focus_Prediction_for_Visual_Autoregressive_Modeling_CVPR_2026_paper.pdf
- Authors: Li, Xiaofan, Wu, Chenming, Sun, Yanpeng, Zhou, Jiaming, Qu, Delin, Qu, Yansong, Bo, Weihao, Yu, Haibao, Liang, Dingkang
- Local PDF: not downloaded

## Linked summary

- [[summaries/2311 - FVAR - Next-Focus Prediction for Visual Autoregressive Modeling]]

## Concepts

- [[concepts/autoregressive-generation|Autoregressive Generation]]
- [[concepts/autoregressive-image-generation|Autoregressive Image Generation]]
- [[concepts/visual-autoregressive-models|Visual Autoregressive Models]]

## Abstract

Visual autoregressive models achieve remarkable generation quality through next-scale predictions
across multi-scale token pyramids. However, the conventional method uses uniform scale downsampling
to build these pyramids, leading to aliasing artifacts that compromise fine details and introduce
unwanted jaggies and moire patterns. To tackle this issue, we present FVAR, which reframes the
paradigm from next-scale prediction to next-focus prediction, mimicking the natural process of
camera focusing from blur to clarity. Our approach introduces three key innovations: 1) Next-Focus
Prediction Paradigm that transforms multi-scale autoregression by progressively reducing blur rather
than simply downsampling; 2) Progressive Refocusing Pyramid Construction that uses
physics-consistent defocus kernels to build clean, alias-free multi-scale representations; and 3)
High-Frequency Residual Learning that employs a specialized residual teacher network to effectively
incorporate alias information during training while maintaining deployment simplicity. Specifically,
we construct optical low-pass views using defocus point spread function (PSF) kernels with
decreasing radius, creating smooth blur-to-clarity transitions that eliminate aliasing at its
source. To further enhance detail generation, we introduce a High-Frequency Residual Teacher that
learns from both clean structure and alias residuals, distilling this knowledge to a vanilla VAR
deployment network for seamless inference. Extensive experiments on ImageNet demonstrate that FVAR
substantially reduces aliasing artifacts, improves fine detail preservation, and enhances text
readability, achieving superior performance with perfect compatibility to existing VAR frameworks.

