---
doc_type: short
full_text: sources/2303 - FE2E - From Editor to Dense Geometry Estimator.md
---

# 2303. FE2E: From Editor to Dense Geometry Estimator

**Source type:** CVPR 2026 accepted paper
**Paper title:** FE2E: From Editor to Dense Geometry Estimator
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Wang_FE2E_From_Editor_to_Dense_Geometry_Estimator_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Wang_FE2E_From_Editor_to_Dense_Geometry_Estimator_CVPR_2026_paper.pdf

## Abstract-backed summary

Pre-trained text-to-image (T2I) generative priors have shown success in depth and normal prediction.
However, dense prediction is inherently an image-to-image task, suggesting that image editing
models, rather than T2I generative models, may be a more suitable foundation for fine-tuning.
Motivated by this, we conduct a systematic analysis of the fine-tuning behaviors of both editors and
generators for dense geometry estimation. Our findings show that editing models possess inherent
structural priors, which enable them to converge more stably by "refining" their innate features,
and ultimately achieve higher performance than their generative counterparts. Based on these
findings, we introduce FE2E, a framework that pioneeringly adapts an advanced editing model based on
Diffusion Transformer (DiT) architecture for dense geometry prediction. Specifically, to tailor the
editor for this deterministic task, we reformulate the editor's original flow matching loss into the
"consistent velocity" training objective. And we use logarithmic quantization to resolve the
precision conflict between the editor's native BFloat16 format and the high precision demand of our
tasks. Additionally, we repurpose the editor's discarded region for a cost-free joint estimation of
depth and normals, which improves the inference efficiency. Without scaling up the training data,
FE2E achieves impressive performance improvements in zero-shot monocular depth and normal estimation
across multiple datasets. Notably, it achieves over 35% performance gains on the ETH3D dataset and
outperforms the DepthAnything series, which is trained on 100xdata.

## Key concepts

- [[concepts/diffusion-transformers|Diffusion Transformers]]
- [[concepts/flow-matching|Flow Matching]]
- [[concepts/image-editing|Image Editing]]
- [[concepts/text-to-image-generation|Text-to-Image Generation]]

## Source note

- [[sources/2303 - FE2E - From Editor to Dense Geometry Estimator]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Wang, Jiyuan, Lin, Chunyu, Sun, Lei, Liu, Rongying, Nie, Lang, Li, Mingxing, Liao, Kang, Chu, Xiangxiang

