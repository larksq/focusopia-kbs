---
doc_type: short
full_text: sources/2559 - CaTok - Taming Mean Flows for One-Dimensional Causal Image Tokenization.md
---

# 2559. CaTok: Taming Mean Flows for One-Dimensional Causal Image Tokenization

**Source type:** CVPR 2026 accepted paper
**Paper title:** CaTok: Taming Mean Flows for One-Dimensional Causal Image Tokenization
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Chen_CaTok_Taming_Mean_Flows_for_One-Dimensional_Causal_Image_Tokenization_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Chen_CaTok_Taming_Mean_Flows_for_One-Dimensional_Causal_Image_Tokenization_CVPR_2026_paper.pdf

## Abstract-backed summary

Autoregressive (AR) language models rely on causal tokenization, but extending this paradigm to
vision remains non-trivial. Current visual tokenizers either flatten 2D patches into non-causal
sequences or enforce heuristic orderings that misalign with the "next-token prediction" pattern.
Recent diffusion autoencoders similarly fall short: conditioning the decoder on all tokens lacks
causality, while applying nested dropout mechanism introduces imbalance. To address these
challenges, we present CaTok, a 1D causal image tokenizer with a MeanFlow decoder. By selecting
tokens over time intervals and binding them to the MeanFlow objective, CaTok learns causal 1D
representations that support both fast one-step generation and high-fidelity multi-step sampling,
while naturally capturing diverse visual concepts across token intervals. To further stabilize and
accelerate training, we propose a straightforward regularization REPA-A, which aligns encoder
features with Vision Foundation Models (VFMs). Experiments demonstrate that CaTok achieves
state-of-the-art results on ImageNet reconstruction, reaching 0.75 FID, 22.53 PSNR and 0.674 SSIM
with fewer training epochs, and the AR model attains performance comparable to leading approaches.
Project website is available in https://sharelab-sii.github.io/catok-web.

## Key concepts

- [[concepts/autoregressive-image-generation|Autoregressive Image Generation]]
- [[concepts/text-to-image-generation|Text-to-Image Generation]]
- [[concepts/vision-foundation-models|Vision Foundation Models]]
- [[concepts/visual-tokenization|Visual Tokenization]]

## Source note

- [[sources/2559 - CaTok - Taming Mean Flows for One-Dimensional Causal Image Tokenization]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Chen, Yitong, Wu, Zuxuan, Qiu, Xipeng, Jiang, Yu-Gang

