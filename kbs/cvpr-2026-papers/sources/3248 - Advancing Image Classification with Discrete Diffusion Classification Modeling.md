---
doc_type: source
venue: CVPR 2026
paper_index: 3248
---

# 3248. Advancing Image Classification with Discrete Diffusion Classification Modeling

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Belhasin_Advancing_Image_Classification_with_Discrete_Diffusion_Classification_Modeling_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Belhasin_Advancing_Image_Classification_with_Discrete_Diffusion_Classification_Modeling_CVPR_2026_paper.pdf
- Authors: Belhasin, Omer, Golan, Shelly, El-Yaniv, Ran, Elad, Michael
- Local PDF: not downloaded

## Linked summary

- [[summaries/3248 - Advancing Image Classification with Discrete Diffusion Classification Modeling]]

## Concepts

- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/text-to-image-generation|Text-to-Image Generation]]
- [[concepts/video-diffusion-models|Video Diffusion Models]]

## Abstract

Image classification is a well-studied task in computer vision, and yet it remains challenging under
high-uncertainty conditions, such as when input images are corrupted or training data are limited.
Conventional classification approaches typically train models to directly predict class labels from
input images, but this might lead to suboptimal performance in such scenarios. To address this
issue, we propose Discrete Diffusion Classification Modeling (DiDiCM), a novel framework that
leverages a diffusion-based procedure to model the posterior distribution of class labels
conditioned on the input image. DiDiCM supports diffusion-based predictions either on class
probabilities or on discrete class labels, providing flexibility in computation and memory
trade-offs. We conduct a comprehensive empirical study demonstrating the superior performance of
DiDiCM over standard classifiers, showing that a few diffusion iterations achieve higher
classification accuracy on the ImageNet dataset compared to baselines, with accuracy gains
increasing as the task becomes more challenging. We release our code at
https://github.com/omerb01/didicm.

