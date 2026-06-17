---
doc_type: short
full_text: sources/0237 - DDT - Decoupled Diffusion Transformer.md
---

# 0237. DDT: Decoupled Diffusion Transformer

**Source type:** CVPR 2026 accepted paper
**Paper title:** DDT: Decoupled Diffusion Transformer
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Wang_DDT_Decoupled_Diffusion_Transformer_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Wang_DDT_Decoupled_Diffusion_Transformer_CVPR_2026_paper.pdf

## Abstract-backed summary

Diffusion transformers have demonstrated remarkable generation quality, albeit requiring longer
training iterations and numerous inference steps. In each denoising step, diffusion transformers
encode the noisy inputs to extract the lower-frequency semantic component and then decode the higher
frequency with identical modules. This scheme creates an inherent optimization dilemma: encoding
low-frequency semantics necessitates reducing high-frequency components, creating tension between
semantic encoding and high-frequency decoding. To resolve this challenge, we propose a new \color
ddtD ecoupled \color ddtD iffusion \color ddtT ransformer(\color ddtDDT ), with a decoupled design
of a dedicated condition encoder for semantic extraction alongside a specialized velocity decoder.
Our experiments reveal that a more substantial encoder yields performance improvements as model size
increases. For ImageNet 256x256, Our DDT-XL/2 achieves a new state-of-the-art performance of 1.31
FID (nearly 4xfaster training convergence compared to previous diffusion transformers). For ImageNet
512x512, Our DDT-XL/2 achieves a new state-of-the-art FID of 1.28. Additionally, as a beneficial
by-product, our decoupled architecture enhances inference speed by enabling the sharing
self-condition between adjacent denoising steps. To minimize performance degradation, we propose a
novel statistical dynamic programming approach to identify optimal sharing strategies.

## Key concepts

- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/diffusion-transformers|Diffusion Transformers]]
- [[concepts/text-to-image-generation|Text-to-Image Generation]]

## Source note

- [[sources/0237 - DDT - Decoupled Diffusion Transformer]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Wang, Shuai, Tian, Zhi, Huang, Weilin, Wang, Limin

