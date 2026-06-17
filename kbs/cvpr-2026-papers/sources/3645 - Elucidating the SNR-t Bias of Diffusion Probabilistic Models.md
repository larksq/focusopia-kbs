---
doc_type: source
venue: CVPR 2026
paper_index: 3645
---

# 3645. Elucidating the SNR-t Bias of Diffusion Probabilistic Models

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Yu_Elucidating_the_SNR-t_Bias_of_Diffusion_Probabilistic_Models_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Yu_Elucidating_the_SNR-t_Bias_of_Diffusion_Probabilistic_Models_CVPR_2026_paper.pdf
- Authors: Yu, Meng, Sun, Lei, Zeng, Jianhao, Chu, Xiangxiang, Zhan, Kun
- Local PDF: not downloaded

## Linked summary

- [[summaries/3645 - Elucidating the SNR-t Bias of Diffusion Probabilistic Models]]

## Concepts

- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/text-to-image-generation|Text-to-Image Generation]]

## Abstract

Diffusion Probabilistic Models have demonstrated remarkable performance across a wide range of
generative tasks. However, we have observed that these models often suffer from a Signal-to-Noise
Ratio-timestep (SNR-t) bias. This bias refers to the misalignment between the SNR of the denoising
sample and its corresponding timestep during the inference phase. Specifically, during training, the
SNR of a sample is strictly coupled with its timestep. However, this correspondence is disrupted
during inference, leading to error accumulation and impairing the generation quality. We provide
comprehensive empirical evidence and theoretical analysis to substantiate this phenomenon and
propose a simple yet effective differential correction method to mitigate the SNR-t bias.
Recognizing that diffusion models typically reconstruct low-frequency components before focusing on
high-frequency details during the reverse denoising process, we decompose samples into various
frequency components and apply differential correction to each component individually. Extensive
experiments show that our approach significantly improves the generation quality of various
diffusion models (IDDPM, ADM, DDIM, A-DPM, EA-DPM, EDM, PFGM++, and FLUX) on datasets of various
resolutions with negligible computational overhead.

