---
doc_type: short
full_text: sources/3645 - Elucidating the SNR-t Bias of Diffusion Probabilistic Models.md
---

# 3645. Elucidating the SNR-t Bias of Diffusion Probabilistic Models

**Source type:** CVPR 2026 accepted paper
**Paper title:** Elucidating the SNR-t Bias of Diffusion Probabilistic Models
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Yu_Elucidating_the_SNR-t_Bias_of_Diffusion_Probabilistic_Models_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Yu_Elucidating_the_SNR-t_Bias_of_Diffusion_Probabilistic_Models_CVPR_2026_paper.pdf

## Abstract-backed summary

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

## Key concepts

- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/text-to-image-generation|Text-to-Image Generation]]

## Source note

- [[sources/3645 - Elucidating the SNR-t Bias of Diffusion Probabilistic Models]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Yu, Meng, Sun, Lei, Zeng, Jianhao, Chu, Xiangxiang, Zhan, Kun

