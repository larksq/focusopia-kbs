---
doc_type: source
venue: CVPR 2026
paper_index: 1686
---

# 1686. Anti-I2V: Safeguarding your Photos from Malicious Image-to-video Generation

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Vu_Anti-I2V_Safeguarding_your_Photos_from_Malicious_Image-to-video_Generation_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Vu_Anti-I2V_Safeguarding_your_Photos_from_Malicious_Image-to-video_Generation_CVPR_2026_paper.pdf
- Authors: Vu, Duc, Nguyen, Anh, Tran, Chi, Tran, Anh
- Local PDF: not downloaded

## Linked summary

- [[summaries/1686 - Anti-I2V - Safeguarding your Photos from Malicious Image-to-video Generation]]

## Concepts

- [[concepts/adversarial-attacks|Adversarial Attacks]]
- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/video-diffusion-models|Video Diffusion Models]]
- [[concepts/video-generation|Video Generation]]

## Abstract

Advances in diffusion-based video generation models, while significantly improving human animation,
poses threats of misuse through the creation of fake videos from a specific person's photo and text
prompts. Recent efforts have focused on adversarial attacks that introduce crafted perturbations to
protect images from diffusion-based models. However, most existing approaches target image
generation, while relatively few explicitly address image-to-video diffusion models (VDMs), and most
primarily focus on UNet-based architectures. Hence, their effectiveness against Diffusion
Transformer (DiT) models remains largely under-explored, as these models demonstrate improved
feature retention, and stronger temporal consistency due to larger capacity and advanced attention
mechanisms. In this work, we introduce Anti-I2V, a novel defense against malicious human
image-to-video generation, applicable across diverse diffusion backbones. Instead of restricting
noise updates to the RGB space, Anti-I2V operates in both the L*a*b* and frequency domains,
improving robustness and concentrating on salient pixels. We then identify the network layers that
capture the most distinct semantic features during the denoising process to design appropriate
training objectives that maximize degradation of temporal coherence and generation fidelity. Through
extensive validation, Anti-I2V demonstrates state-of-the-art defense performance against diverse
video diffusion models, offering an effective solution to the problem.

