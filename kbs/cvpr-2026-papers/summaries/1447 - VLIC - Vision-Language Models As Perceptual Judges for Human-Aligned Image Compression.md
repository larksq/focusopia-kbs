---
doc_type: short
full_text: sources/1447 - VLIC - Vision-Language Models As Perceptual Judges for Human-Aligned Image Compression.md
---

# 1447. VLIC: Vision-Language Models As Perceptual Judges for Human-Aligned Image Compression

**Source type:** CVPR 2026 accepted paper
**Paper title:** VLIC: Vision-Language Models As Perceptual Judges for Human-Aligned Image Compression
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Sargent_VLIC_Vision-Language_Models_As_Perceptual_Judges_for_Human-Aligned_Image_Compression_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Sargent_VLIC_Vision-Language_Models_As_Perceptual_Judges_for_Human-Aligned_Image_Compression_CVPR_2026_paper.pdf

## Abstract-backed summary

Evaluations of image compression performance which include human preferences have generally found
that naive distortion functions such as MSE are insufficiently aligned to human perception.In order
to align compression models to human perception, prior work has employed differentiable perceptual
losses consisting of neural networks calibrated on large-scale datasets of human psycho-visual
judgments. We show that, surprisingly, state-of-the-art vision-language models (VLMs) can replicate
binary human two-alternative forced choice (2AFC) judgments zero-shot when asked to reason about the
differences between pairs of images. Motivated to exploit the powerful zero-shot visual reasoning
capabilities of VLMs, we propose Vision Language Models for Image Compression (VLIC), a
diffusion-based image compression system designed to be post-trained with binary VLM judgments. VLIC
leverages existing techniques for diffusion model post-training with preferences, rather than
distilling the VLM judgments into a separate perceptual loss network. We show that calibrating this
system on VLM judgments produces competitive or state-of-the-art performance on human-aligned visual
compression depending on the dataset, according to perceptual metrics and large-scale user studies.
We additionally conduct an extensive analysis of the VLM-based reward design and training procedure
and share important insights.

## Key concepts

- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/image-compression|Image Compression]]
- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/vision-language-models|Vision-Language Models]]

## Source note

- [[sources/1447 - VLIC - Vision-Language Models As Perceptual Judges for Human-Aligned Image Compression]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Sargent, Kyle, Gao, Ruiqi, Henzler, Philipp, Herrmann, Charles, Holynski, Aleksander, Fei-Fei, Li, Wu, Jiajun, Zhang, Jason Y.

