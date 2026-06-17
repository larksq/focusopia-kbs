---
doc_type: short
full_text: sources/2945 - PyramidalWan - On Making Pretrained Video Model Pyramidal for Efficient Inference.md
---

# 2945. PyramidalWan: On Making Pretrained Video Model Pyramidal for Efficient Inference

**Source type:** CVPR 2026 accepted paper
**Paper title:** PyramidalWan: On Making Pretrained Video Model Pyramidal for Efficient Inference
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Korzhenkov_PyramidalWan_On_Making_Pretrained_Video_Model_Pyramidal_for_Efficient_Inference_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Korzhenkov_PyramidalWan_On_Making_Pretrained_Video_Model_Pyramidal_for_Efficient_Inference_CVPR_2026_paper.pdf

## Abstract-backed summary

Recently proposed pyramidal models decompose the conventional forward and backward diffusion
processes into multiple stages operating at varying resolutions. These models handle inputs with
higher noise levels at lower resolutions, while less noisy inputs are processed at higher
resolutions. This hierarchical approach significantly reduces the computational cost of inference in
multi-step denoising models. However, existing open-source pyramidal video models have been trained
from scratch and tend to underperform compared to state-of-the-art systems in terms of visual
plausibility.In this work, we present a pipeline that converts a pretrained diffusion model into a
pyramidal one through low-cost finetuning, achieving this transformation without degradation in
quality of output videos.Furthermore, we investigate and compare various strategies for step
distillation within pyramidal models, aiming to further enhance the inference efficiency.

## Key concepts

- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/efficient-diffusion-sampling|Efficient Diffusion Sampling]]
- [[concepts/post-training-quantization|Post-Training Quantization]]
- [[concepts/visual-token-pruning|Visual Token Pruning]]

## Source note

- [[sources/2945 - PyramidalWan - On Making Pretrained Video Model Pyramidal for Efficient Inference]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Korzhenkov, Denis, Karjauv, Adil, Karnewar, Animesh, Ghafoorian, Mohsen, Habibian, Amirhossein

