---
doc_type: source
venue: CVPR 2026
paper_index: 3959
---

# 3959. S2D: Selective Spectral Decay for Quantization-Friendly Conditioning of Neural Activations

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Chavan_S2D_Selective_Spectral_Decay_for_Quantization-Friendly_Conditioning_of_Neural_Activations_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Chavan_S2D_Selective_Spectral_Decay_for_Quantization-Friendly_Conditioning_of_Neural_Activations_CVPR_2026_paper.pdf
- Authors: Chavan, Arnav, Lele, Nahush, Bamba, Udbhav, Dayal, Sankalp, Raghunathan, Aditi, Gupta, Deepak
- Local PDF: not downloaded

## Linked summary

- [[summaries/3959 - S2D - Selective Spectral Decay for Quantization-Friendly Conditioning of Neural Activations]]

## Concepts

- [[concepts/efficient-vision-language-models|Efficient Vision-Language Models]]
- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/model-quantization|Model Quantization]]
- [[concepts/vision-language-models|Vision-Language Models]]

## Abstract

Activation outliers in large-scale transformer models pose a fundamental challenge to model
quantization, creating excessively large ranges that cause severe accuracy drops during
quantization. We empirically observe that outlier severity intensifies with pre-training scale
(e.g., progressing from CLIP to the more extensively trained SigLIP and SigLIP2). Through
theoretical analysis as well as empirical correlation studies, we establish the direct link between
these activation outliers and dominant singular values of the weights. Building on this insight, we
propose Selective Spectral Decay (S2D), a geometrically-principled conditioning method that
surgically regularizes only the weight components corresponding to the largest singular values
during fine-tuning. Through extensive experiments, we demonstrate that S2D significantly reduces
activation outliers and produces well-conditioned representations that are inherently
quantization-friendly. Models trained with S2D achieve up to 7% improved PTQ accuracy on ImageNet
under W4A4 quantization and 4% gains when combined with QAT. These improvements also generalize
across downstream tasks and vision-language models, enabling the scaling of increasingly large and
rigorously trained models without sacrificing deployment efficiency.

