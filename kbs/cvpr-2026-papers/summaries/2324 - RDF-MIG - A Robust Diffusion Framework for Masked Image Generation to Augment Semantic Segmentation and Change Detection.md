---
doc_type: short
full_text: sources/2324 - RDF-MIG - A Robust Diffusion Framework for Masked Image Generation to Augment Semantic Segmentation and Change Detection.md
---

# 2324. RDF-MIG: A Robust Diffusion Framework for Masked Image Generation to Augment Semantic Segmentation and Change Detection

**Source type:** CVPR 2026 accepted paper
**Paper title:** RDF-MIG: A Robust Diffusion Framework for Masked Image Generation to Augment Semantic Segmentation and Change Detection
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Cao_RDF-MIG_A_Robust_Diffusion_Framework_for_Masked_Image_Generation_to_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Cao_RDF-MIG_A_Robust_Diffusion_Framework_for_Masked_Image_Generation_to_CVPR_2026_paper.pdf

## Abstract-backed summary

Change detection and semantic segmentation are key techniques for satellite image analysis in remote
sensing. However, acquiring high-quality labeled data is costly and time-consuming. Although recent
studies have explored generative models to ease data scarcity, a unified framework supporting both
tasks is still lacking, and most methods overlook noise accumulation and cannot generate
multispectral images. To address this, we propose the robust diffusion framework for masked image
generation (RDF-MIG). RDF-MIG generates bi-temporal change-labeled and single-temporal
segmentation-labeled images to enhance downstream change detection and semantic segmentation tasks.
Furthermore, to address noise accumulation and improve the quality of generated image-mask pairs, we
reformulate the diffusion model training objective by proposing the Maximum Correntropy Robust
Diffusion (MCRD) loss, and further design an MSE-consistency calibration that analytically aligns
small-error gradients with the MSE objective while preserving robustness to outliers. Experiments
indicate that the proposed RDF-MIG framework can generate multispectral image-mask pairs to improve
downstream performance, while MCRD loss further enhances the quality of the synthesized data.

## Key concepts

- [[concepts/ai-generated-image-detection|AI-Generated Image Detection]]
- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/semantic-segmentation|Semantic Segmentation]]
- [[concepts/text-to-image-generation|Text-to-Image Generation]]

## Source note

- [[sources/2324 - RDF-MIG - A Robust Diffusion Framework for Masked Image Generation to Augment Semantic Segmentation and Change Detection]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Cao, Zian, Wei, Wei, Gao, Qingshan, Fu, Yuanyuan

