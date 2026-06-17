---
doc_type: short
full_text: sources/2754 - Prompt Yourself - Awakening Textual Semantics in 1D Visual Tokenizers.md
---

# 2754. Prompt Yourself: Awakening Textual Semantics in 1D Visual Tokenizers

**Source type:** CVPR 2026 accepted paper
**Paper title:** Prompt Yourself: Awakening Textual Semantics in 1D Visual Tokenizers
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Wang_Prompt_Yourself_Awakening_Textual_Semantics_in_1D_Visual_Tokenizers_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Wang_Prompt_Yourself_Awakening_Textual_Semantics_in_1D_Visual_Tokenizers_CVPR_2026_paper.pdf

## Abstract-backed summary

One-dimensional (1D) visual tokenizers offer notable semantic compactness by discarding local
spatial priors, and have become increasingly popular for image reconstruction and generation tasks.
However, such global and sequential representations struggle to preserve fine-grained visual
content; simply increasing network size or token count offers only superficial mitigation. To
address this, we introduce VLTok, a novel 1D hybrid tokenizer that unifies visual and language
representations in a shared token space through a self-prompted training paradigm. During training,
VLTok simultaneously generates 1D visual and textual tokens from images, aligning the textual tokens
with embeddings from a pre-trained language model. This cross-modal alignment infuses implicit
linguistic cues into the tokenizer, enhancing fine-grained image encoding. At inference, the
self-prompted paradigm eliminates the need for external text, maintaining the simplicity of the
image-only framework while benefiting from multi-modal guidance. Extensive experiments on the
ImageNet benchmark demonstrate that VLTok achieves state-of-the-art performance in both image
reconstruction and image generation. For example, under the same model parameter budget, our method
yields relative reduction of 11.1% in rFID and 18.7% in gFID compared to GigaTok.

## Key concepts

- [[concepts/3d-semantic-occupancy-prediction|3D Semantic Occupancy Prediction]]

## Source note

- [[sources/2754 - Prompt Yourself - Awakening Textual Semantics in 1D Visual Tokenizers]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Wang, Hualiang, Fu, Siming, Jia, Weinan, Lu, Yuning, Liu, Mu, Jiang, Jidong, Li, Xiaomeng

