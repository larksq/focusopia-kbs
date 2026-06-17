---
doc_type: short
full_text: sources/0368 - Otil - Accelerating Diffusion Model Inference via Communication-Efficient Multi-GPU Parallelism.md
---

# 0368. Otil: Accelerating Diffusion Model Inference via Communication-Efficient Multi-GPU Parallelism

**Source type:** CVPR 2026 accepted paper
**Paper title:** Otil: Accelerating Diffusion Model Inference via Communication-Efficient Multi-GPU Parallelism
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Li_Otil_Accelerating_Diffusion_Model_Inference_via_Communication-Efficient_Multi-GPU_Parallelism_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Li_Otil_Accelerating_Diffusion_Model_Inference_via_Communication-Efficient_Multi-GPU_Parallelism_CVPR_2026_paper.pdf

## Abstract-backed summary

Diffusion models (DMs) have recently achieved remarkable success across diverse modalities,
including high-fidelity image and video synthesis.However, their inherent step sequential denoising
process introduces substantial cumulative latency, which significantly degrades user experience.
While existing multi-GPU parallelization motheds can alleviate latency, they often incur prohibitive
GPU-GPU communication overhead, offsetting much of the performance gain.We present Otil (Only
Transmit Informative Latents), a communication-efficient parallel framework for accelerating
diffusion inference.% Otil can minimizes redundant data exchange across GPUs while preserving
generation quality.Our key insight is that latent activations change only marginally between
consecutive denoising process. Leveraging this property, Otil identifies and synchronizes only the
most informative latent sub-blocks and introduces a dynamic polling mechanism that periodically
revisits all spatial regions, ensuring complete coverage without unnecessary communication. The
framework is fully plug-and-play and remains compatible with fast sample and architectural
acceleration algorithms, without requiring any retraining or architectural modification.Otil reduces
GPU-GPU communication up to 87.5% compared with SOTA parallelism methods, achieving 1.8xspeedup on
two GPUs with Stable Diffusion v1.5 and 2.6xon four GPUs with Stable Diffusion XL. When combined
with few-step samplers (30 steps) and LoRA models, the acceleration further increases to
2.46x-2.84xon 2 GPUs. These demonstrate the strong potential of Otil for scalable and efficient
multi-GPU diffusion inference while preserving generation fidelity.

## Key concepts

- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/efficient-diffusion-sampling|Efficient Diffusion Sampling]]
- [[concepts/multi-agent-reasoning|Multi-Agent Reasoning]]
- [[concepts/video-generation|Video Generation]]

## Source note

- [[sources/0368 - Otil - Accelerating Diffusion Model Inference via Communication-Efficient Multi-GPU Parallelism]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Li, Xin, Tian, Shujun, Lu, Tao, Bao, Han, Wang, Zonghui, Chen, Wenzhi

