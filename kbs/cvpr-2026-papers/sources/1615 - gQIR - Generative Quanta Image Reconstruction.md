---
doc_type: source
venue: CVPR 2026
paper_index: 1615
---

# 1615. gQIR: Generative Quanta Image Reconstruction

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Garg_gQIR_Generative_Quanta_Image_Reconstruction_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Garg_gQIR_Generative_Quanta_Image_Reconstruction_CVPR_2026_paper.pdf
- Authors: Garg, Aryan, Ma, Sizhuo, Gupta, Mohit
- Local PDF: not downloaded

## Linked summary

- [[summaries/1615 - gQIR - Generative Quanta Image Reconstruction]]

## Concepts

- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/dynamic-scene-reconstruction|Dynamic Scene Reconstruction]]
- [[concepts/image-restoration|Image Restoration]]
- [[concepts/structure-from-motion|Structure from Motion]]

## Abstract

Capturing high-quality images from only a few detected photons is a fundamental challenge in
computational imaging. Single-photon avalanche diode (SPAD) sensors promise high-quality imaging in
regimes where conventional cameras fail, but raw quanta frames contain only sparse, noisy, binary
photon detections. Recovering a coherent image from a burst of such frames requires handling
alignment, denoising, and demosaicing (for color) under noise statistics far outside those assumed
by standard restoration pipelines or modern generative models. We present an approach that adapts
large text-to-image latent diffusion models to the photon-limited domain of quanta burst imaging.
Our method leverages the structural and semantic priors of internet-scale diffusion models while
introducing mechanisms to handle Bernoulli photon statistics. By integrating latent-space
restoration with burst-level spatio-temporal reasoning, our approach produces reconstructions that
are both photometrically faithful and perceptually pleasing, even under high-speed motion. We
evaluate the method on synthetic benchmarks and new real-world datasets, including the first color
SPAD burst dataset and a challenging Deforming (XD) video benchmark. Across all settings, the
approach substantially improves perceptual quality over classical and modern learning-based
baselines, demonstrating the promise of adapting large generative priors to extreme photon-limited
sensing. Code at https://github.com/Aryan-Garg/gQIR.

