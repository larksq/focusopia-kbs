---
doc_type: short
full_text: sources/0176 - PyraTok - Language-Aligned Pyramidal Tokenizer for Video Understanding and Generation.md
---

# 0176. PyraTok: Language-Aligned Pyramidal Tokenizer for Video Understanding and Generation

**Source type:** CVPR 2026 accepted paper
**Paper title:** PyraTok: Language-Aligned Pyramidal Tokenizer for Video Understanding and Generation
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Susladkar_PyraTok_Language-Aligned_Pyramidal_Tokenizer_for_Video_Understanding_and_Generation_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Susladkar_PyraTok_Language-Aligned_Pyramidal_Tokenizer_for_Video_Understanding_and_Generation_CVPR_2026_paper.pdf

## Abstract-backed summary

Discrete video VAEs underpin modern text-to-video generation and video understanding systems, yet
existing tokenizers typically learn visual codebooks at a single scale with limited vocabularies and
shallow language supervision, leading to poor cross-modal alignment and zero-shot transfer. We
introduce PyraTok, a language-aligned pyramidal tokenizer that learns semantically structured
discrete latents across multiple spatial-temporal resolutions. PyraTok builds on a pretrained video
VAE and a novel Language aligned Pyramidal Quantization (LaPQ) module that discretizes encoder
features at several depths using a shared large binary codebook, yielding compact yet expressive
video token sequences. To tightly couple visual tokens with language, PyraTok jointly optimizes
multi-scale text-guided quantization and a global autoregressive objective over the token hierarchy.
Across ten benchmarks, PyraTok delivers state-of-the-art (SOTA) video reconstruction, consistently
improves text-to-video quality, and sets new SOTA zero-shot performance on video instance
segmentation, temporal action localization, and video understanding, scaling robustly to up to 4K/8K
resolutions.

## Key concepts

- [[concepts/temporal-action-localization|Temporal Action Localization]]
- [[concepts/text-to-video-generation|Text-to-Video Generation]]
- [[concepts/video-generation|Video Generation]]
- [[concepts/video-understanding|Video Understanding]]

## Source note

- [[sources/0176 - PyraTok - Language-Aligned Pyramidal Tokenizer for Video Understanding and Generation]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Susladkar, Onkar, Prakash, Tushar, Juvekar, Adheesh, Nguyen, Kiet A., Jang, Dong-Hwan, Dhillon, Inderjit S, Lourentzou, Ismini

