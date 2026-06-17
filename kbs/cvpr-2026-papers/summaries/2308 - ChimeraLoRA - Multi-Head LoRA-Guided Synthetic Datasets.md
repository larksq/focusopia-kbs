---
doc_type: short
full_text: sources/2308 - ChimeraLoRA - Multi-Head LoRA-Guided Synthetic Datasets.md
---

# 2308. ChimeraLoRA: Multi-Head LoRA-Guided Synthetic Datasets

**Source type:** CVPR 2026 accepted paper
**Paper title:** ChimeraLoRA: Multi-Head LoRA-Guided Synthetic Datasets
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Kim_ChimeraLoRA_Multi-Head_LoRA-Guided_Synthetic_Datasets_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Kim_ChimeraLoRA_Multi-Head_LoRA-Guided_Synthetic_Datasets_CVPR_2026_paper.pdf

## Abstract-backed summary

Beyond general recognition tasks, specialized domains and fine-grained settings often encounter data
scarcity, especially for tail classes. To obtain less biased and more reliable models under such
scarcity, practitioners leverage diffusion models to supplement underrepresented regions of real
data. Specifically, recent studies fine-tune pretrained diffusion models with LoRA on few-shot real
sets to synthesize additional images. While an image-wise LoRA trained on a single image captures
fine-grained details yet offers limited diversity, a class-wise LoRA trained over all shots produces
diverse images as it encodes class priors yet tends to overlook fine details. To combine both
benefits, we separate the adapter into a class-shared LoRA A for class priors and per-image LoRAs
\mathcal B for image-specific characteristics. To expose coherent class semantics in the shared LoRA
A, we propose a semantic boosting by preserving class bounding boxes during training. For
generation, we compose A with a mixture of \mathcal B using coefficients drawn from a Dirichlet
distribution. Across diverse datasets, our synthesized images are both diverse and detail-rich while
closely aligning with the few-shot real distribution, yielding robust gains in downstream
classification accuracy.

## Key concepts

- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/few-shot-semantic-segmentation|Few-Shot Semantic Segmentation]]
- [[concepts/fine-grained-recognition|Fine-Grained Recognition]]
- [[concepts/parameter-efficient-fine-tuning|Parameter-Efficient Fine-Tuning]]

## Source note

- [[sources/2308 - ChimeraLoRA - Multi-Head LoRA-Guided Synthetic Datasets]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Kim, Hoyoung, Jang, Minwoo, Koo, Jabin, Yun, Sangdoo, Ok, Jungseul

