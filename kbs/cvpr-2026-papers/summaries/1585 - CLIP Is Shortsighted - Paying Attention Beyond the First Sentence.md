---
doc_type: short
full_text: sources/1585 - CLIP Is Shortsighted - Paying Attention Beyond the First Sentence.md
---

# 1585. CLIP Is Shortsighted: Paying Attention Beyond the First Sentence

**Source type:** CVPR 2026 accepted paper
**Paper title:** CLIP Is Shortsighted: Paying Attention Beyond the First Sentence
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Lavoie_CLIP_Is_Shortsighted_Paying_Attention_Beyond_the_First_Sentence_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Lavoie_CLIP_Is_Shortsighted_Paying_Attention_Beyond_the_First_Sentence_CVPR_2026_paper.pdf

## Abstract-backed summary

CLIP models learn transferable multi-modal features via image-text contrastive learning on
internet-scale data. They are widely used in zero-shot classification, multi-modal retrieval,
text-to-image diffusion, and as image encoders in large vision-language models. However, CLIP's
pretraining is dominated by images paired with short captions, biasing the model toward encoding
simple descriptions of salient objects and leading to coarse alignment on complex scenes and dense
descriptions. While recent work mitigates this by fine-tuning on small-scale long-caption datasets,
we identify an important common bias: both human- and LLM-generated long captions typically begin
with a one-sentence summary followed by a detailed description. We show that this acts as a shortcut
during training, concentrating attention on the opening sentence and early tokens and weakening
alignment over the rest of the caption. To resolve this, we introduce DeBias-CLIP, which removes the
summary sentence during training and applies sentence sub-sampling and text token padding to
distribute supervision across all token positions. DeBias-CLIP achieves state-of-the-art long-text
retrieval, improves short-text retrieval, and is less sensitive to sentence order permutations. It
is a drop-in replacement for Long-CLIP with no additional trainable parameters.

## Key concepts

- [[concepts/compositional-zero-shot-learning|Compositional Zero-Shot Learning]]
- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/multimodal-large-language-models|Multimodal Large Language Models]]
- [[concepts/vision-language-models|Vision-Language Models]]

## Source note

- [[sources/1585 - CLIP Is Shortsighted - Paying Attention Beyond the First Sentence]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Lavoie, Marc-Antoine, Mahmoud, Anas, Zaimi, Aldo, Tchango, Arsene Fansi, Waslander, Steven L.

