---
doc_type: short
full_text: sources/3194 - Bidirectional Normalizing Flow - From Data to Noise and Back.md
---

# 3194. Bidirectional Normalizing Flow: From Data to Noise and Back

**Source type:** CVPR 2026 accepted paper
**Paper title:** Bidirectional Normalizing Flow: From Data to Noise and Back
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Lu_Bidirectional_Normalizing_Flow_From_Data_to_Noise_and_Back_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Lu_Bidirectional_Normalizing_Flow_From_Data_to_Noise_and_Back_CVPR_2026_paper.pdf

## Abstract-backed summary

Normalizing Flows (NFs) have been established as a principled framework for generative modeling.
Standard NFs consist of a forward process and a reverse process: the forward process maps data to
noise, while the reverse process generates samples by inverting it. Typical NF forward
transformations are constrained by explicit invertibility, ensuring that the reverse process can
serve as their exact analytic inverse. Recent developments in TARFlow and its variants have
revitalized NF methods by combining Transformers and autoregressive flows, but have also exposed
causal decoding as a major bottleneck. In this work, we introduce Bidirectional Normalizing Flow
(BiFlow), a framework that removes the need for an exact analytic inverse. BiFlow learns a reverse
model that approximates the underlying noise-to-data inverse mapping, enabling more flexible loss
functions and architectures. Experiments on ImageNet demonstrate that BiFlow, compared to its causal
decoding counterpart, improves generation quality while accelerating sampling by up to two orders of
magnitude. BiFlow yields state-of-the-art results among NF-based methods and competitive performance
among single-evaluation ("1-NFE") methods. Following recent encouraging progress on NFs, we hope our
work will draw further attention to this classical paradigm.

## Key concepts

- [[concepts/diffusion-distillation|Diffusion Distillation]]
- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/video-generation|Video Generation]]

## Source note

- [[sources/3194 - Bidirectional Normalizing Flow - From Data to Noise and Back]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Lu, Yiyang, Sun, Qiao, Wang, Xianbang, Jiang, Zhicheng, Zhao, Hanhong, He, Kaiming

