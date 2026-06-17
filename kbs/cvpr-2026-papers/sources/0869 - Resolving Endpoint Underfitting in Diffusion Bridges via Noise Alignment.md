---
doc_type: source
venue: CVPR 2026
paper_index: 869
---

# 0869. Resolving Endpoint Underfitting in Diffusion Bridges via Noise Alignment

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Gao_Resolving_Endpoint_Underfitting_in_Diffusion_Bridges_via_Noise_Alignment_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Gao_Resolving_Endpoint_Underfitting_in_Diffusion_Bridges_via_Noise_Alignment_CVPR_2026_paper.pdf
- Authors: Gao, Yurong, Zhang, Zicheng, Han, Congying, Guo, Tiande, Qiu, Xinmin
- Local PDF: not downloaded

## Linked summary

- [[summaries/0869 - Resolving Endpoint Underfitting in Diffusion Bridges via Noise Alignment]]

## Concepts

- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/image-restoration|Image Restoration]]
- [[concepts/preference-learning|Preference Learning]]
- [[concepts/text-to-image-generation|Text-to-Image Generation]]

## Abstract

Diffusion bridge models offer a powerful framework for connecting two data distributions, such as in
image restoration and translation. Many existing methods learn this bridge by mimicking the
score-matching formulation of standard diffusion models. In this work, we find that this way leads
to an anomalous underfitting phenomenon near the target endpoint, as the process approaches the
target distribution (t \to 0). This underfitting, characterized by significant drift in the
predicted variance and direction, results from an excessively large discrepancy in noise levels
between the network's input and its regression target. To resolve this issue, we propose the
Noise-Aligned Diffusion Bridge (NADB). Our approach reformulates the diffusion bridge by first
employing a mean network to provide a cleaner conditional target, and then introducing a novel,
noise-aligned mapping relationship. This new formulation resolves the noise mismatch and corrects
the underfitting near the target endpoint.Experimental validation across multiple image restoration
and image translation tasks demonstrates the effectiveness of our approach. Code is available at
https://github.com/gyr02/NADB.

