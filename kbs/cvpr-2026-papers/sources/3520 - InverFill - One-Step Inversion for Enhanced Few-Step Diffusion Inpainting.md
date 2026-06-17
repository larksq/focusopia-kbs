---
doc_type: source
venue: CVPR 2026
paper_index: 3520
---

# 3520. InverFill: One-Step Inversion for Enhanced Few-Step Diffusion Inpainting

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Vu_InverFill_One-Step_Inversion_for_Enhanced_Few-Step_Diffusion_Inpainting_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Vu_InverFill_One-Step_Inversion_for_Enhanced_Few-Step_Diffusion_Inpainting_CVPR_2026_paper.pdf
- Authors: Vu, Duc, Nguyen, Kien, Nguyen, Trong-Tung, Nguyen, Ngan, Nguyen, Phong, Nguyen, Khoi, Pham, Cuong, Tran, Anh
- Local PDF: not downloaded

## Linked summary

- [[summaries/3520 - InverFill - One-Step Inversion for Enhanced Few-Step Diffusion Inpainting]]

## Concepts

- [[concepts/diffusion-distillation|Diffusion Distillation]]
- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/efficient-diffusion-sampling|Efficient Diffusion Sampling]]
- [[concepts/text-to-image-generation|Text-to-Image Generation]]

## Abstract

Recent diffusion-based models achieve photorealism in image inpainting but require many sampling
steps, limiting practical use. Few-step text-to-image models offer faster generation, but naively
applying them to inpainting yields poor harmonization and artifacts between the background and
inpainted region. We trace this cause to random Gaussian noise initialization, which under low
function evaluations causes semantic misalignment and reduced fidelity. To overcome this, we propose
InverFill, a one-step inversion method tailored for inpainting that injects semantic information
from the input masked image into the initial noise, enabling high-fidelity few-step inpainting.
Instead of training inpainting models, InverFill leverages few-step text-to-image models in a
blended sampling pipeline with semantically aligned noise as input, significantly improving vanilla
blended sampling and even matching specialized inpainting models at low NFEs. Moreover, InverFill
does not require real-image supervision and only adds minimal inference overhead. Extensive
experiments show that InverFill consistently boosts baseline few-step models, improving image
quality and text coherence without costly retraining or heavy iterative optimization.

