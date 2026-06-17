---
doc_type: short
full_text: sources/3248 - Advancing Image Classification with Discrete Diffusion Classification Modeling.md
---

# 3248. Advancing Image Classification with Discrete Diffusion Classification Modeling

**Source type:** CVPR 2026 accepted paper
**Paper title:** Advancing Image Classification with Discrete Diffusion Classification Modeling
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Belhasin_Advancing_Image_Classification_with_Discrete_Diffusion_Classification_Modeling_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Belhasin_Advancing_Image_Classification_with_Discrete_Diffusion_Classification_Modeling_CVPR_2026_paper.pdf

## Abstract-backed summary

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

## Key concepts

- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/text-to-image-generation|Text-to-Image Generation]]
- [[concepts/video-diffusion-models|Video Diffusion Models]]

## Source note

- [[sources/3248 - Advancing Image Classification with Discrete Diffusion Classification Modeling]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Belhasin, Omer, Golan, Shelly, El-Yaniv, Ran, Elad, Michael

