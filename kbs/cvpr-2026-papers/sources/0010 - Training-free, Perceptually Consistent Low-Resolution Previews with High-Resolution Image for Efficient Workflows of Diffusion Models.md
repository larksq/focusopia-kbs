---
doc_type: source
venue: CVPR 2026
paper_index: 10
---

# 0010. Training-free, Perceptually Consistent Low-Resolution Previews with High-Resolution Image for Efficient Workflows of Diffusion Models

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Jeong_Training-free_Perceptually_Consistent_Low-Resolution_Previews_with_High-Resolution_Image_for_Efficient_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Jeong_Training-free_Perceptually_Consistent_Low-Resolution_Previews_with_High-Resolution_Image_for_Efficient_CVPR_2026_paper.pdf
- Authors: Jeong, Wongi, Seo, Hoigi, Chun, Se Young
- Local PDF: not downloaded

## Linked summary

- [[summaries/0010 - Training-free, Perceptually Consistent Low-Resolution Previews with High-Resolution Image for Efficient Workflows of Diffusion Models]]

## Concepts

- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/flow-matching|Flow Matching]]
- [[concepts/open-vocabulary-recognition|Open-Vocabulary Recognition]]
- [[concepts/text-to-image-generation|Text-to-Image Generation]]

## Abstract

Image generative models have become indispensable tools to yield exquisite high-resolution (HR)
images for everyone, ranging from general users to professional designers. However, a desired
outcome often requires generating a large number of HR images with different prompts and seeds,
resulting in high computational cost for both users and service providers. Generating low-resolution
(LR) images first could alleviate computational burden, but it is not straightforward how to
generate LR images that are perceptually consistent with their HR counterparts. Here, we consider
the task of generating high-fidelity LR images, called Previews, that preserve perceptual similarity
of their HR counterparts for an efficient workflow, allowing users to identify promising candidates
before generating the final HR image. We propose the commutator-zero condition to ensure the LR-HR
perceptual consistency for flow matching models, leading to the proposed training-free solution with
downsampling matrix selection and commutator-zero guidance. Extensive experiments show that our
method can generate LR images with up to 33% computation reduction while maintaining HR perceptual
consistency. When combined with existing acceleration techniques, our method achieves up to
3xspeedup. Moreover, our formulation can be extended to image manipulations, such as warping and
translation, demonstrating its generalizability.

