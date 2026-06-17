---
doc_type: short
full_text: sources/3356 - Residual Decoder Adapter - ID-Preserving Tokenizer Adaption for Autoregressive Text Rendering.md
---

# 3356. Residual Decoder Adapter: ID-Preserving Tokenizer Adaption for Autoregressive Text Rendering

**Source type:** CVPR 2026 accepted paper
**Paper title:** Residual Decoder Adapter: ID-Preserving Tokenizer Adaption for Autoregressive Text Rendering
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Mao_Residual_Decoder_Adapter_ID-Preserving_Tokenizer_Adaption_for_Autoregressive_Text_Rendering_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Mao_Residual_Decoder_Adapter_ID-Preserving_Tokenizer_Adaption_for_Autoregressive_Text_Rendering_CVPR_2026_paper.pdf

## Abstract-backed summary

Visual Autoregressive (AR) models generate images by predicting discrete tokens that are decoded by
a visual tokenizer.Despite demonstrating strong overall image generation ability, they still
underperform on text rendering with blur strokes and disrupt letter shapes. In this work, we trace
this limitation to the visual tokenizer, which struggles to reconstruct fine-grained
detail.Improving the tokenizer is straightforward but expensive, as it necessitates retraining both
the tokenizer and the AR model.Can we improve text rendering performance of AR models without
retraining the existing tokenizer and AR model? To achieve this, we propose the Residual Decoder
Adapter(\method) that upgrades an existing tokenizer post-hoc without changing its token space.
Specifically, it refines the decoder output of the visual tokenizer by introducing two novel
components: (i) a paired codebook that shares the token distribution with the original one; (ii) a
parallel branch to learn the tiny differences (residual) between the reconstructed image and the
ground-truth images in the pixel space. This residual design allows us to enhance the tokenizer
non-invasively while preserving compatibility with prior AR models. \method substantially improves
text rendering significantly by a large margin. For instance, we boost finetuned Janus-Pro OCR
accuracy rises from 24.52% to 58.26% (TextVisionBlend), from 12.75% to 36.81% (StyledTextSynth) on
competitive TextAtlas benchmark. Codes will be released.

## Key concepts

- [[concepts/novel-view-synthesis|Novel View Synthesis]]
- [[concepts/parameter-efficient-fine-tuning|Parameter-Efficient Fine-Tuning]]
- [[concepts/visual-autoregressive-models|Visual Autoregressive Models]]
- [[concepts/visual-tokenization|Visual Tokenization]]

## Source note

- [[sources/3356 - Residual Decoder Adapter - ID-Preserving Tokenizer Adaption for Autoregressive Text Rendering]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Mao, Dongxing, Wang, Alex Jinpeng, Tang, Jiahao, Lin, Kevin Qinghong, Li, Linjie, Yang, Zhengyuan, Wang, Lijuan, Li, Min, Tan, Jingru

