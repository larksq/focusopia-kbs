---
doc_type: short
full_text: sources/1751 - Phrase-Grounding-Aware Supervised Fine-Tuning for Chart Recognition via Side-Masked Attention.md
---

# 1751. Phrase-Grounding-Aware Supervised Fine-Tuning for Chart Recognition via Side-Masked Attention

**Source type:** CVPR 2026 accepted paper
**Paper title:** Phrase-Grounding-Aware Supervised Fine-Tuning for Chart Recognition via Side-Masked Attention
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Ito_Phrase-Grounding-Aware_Supervised_Fine-Tuning_for_Chart_Recognition_via_Side-Masked_Attention_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Ito_Phrase-Grounding-Aware_Supervised_Fine-Tuning_for_Chart_Recognition_via_Side-Masked_Attention_CVPR_2026_paper.pdf

## Abstract-backed summary

Recent advances in chart recognition have been driven by supervised fine-tuning (SFT) of
vision-language models (VLMs), which unify multiple related tasks, and by diversifying training
corpora. In parallel, research on leveraging large language models (LLMs) for object detection has
shown that jointly training phrase grounding alongside SFT enhances a model's generative
capabilities. Inspired by this, we hypothesize that chart recognition can also benefit from phrase
grounding, which aligns textual phrases with chart regions. However, this setting remains
underexplored due to the lack of corresponding datasets. In this work, we introduce
phrase-grounding-aware SFT via a Side-Masked Attention Module (SMAM) inserted into each transformer
layer of the LLM. SMAM performs masked attention within the annotated region aligned with each
phrase to produce an additional logit. This logit is supervised and serves as a reference signal to
guide the LLM's output prediction during fine-tuning, alongside the standard SFT objective. To
enable this approach, we also develop an automated pipeline for generating phrase-to-region
alignments, which augments existing datasets. Experiments show that our method effectively
incorporates phrase grounding into VLM fine-tuning for chart recognition.

## Key concepts

- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/object-detection|Object Detection]]
- [[concepts/vision-language-models|Vision-Language Models]]
- [[concepts/visual-grounding|Visual Grounding]]

## Source note

- [[sources/1751 - Phrase-Grounding-Aware Supervised Fine-Tuning for Chart Recognition via Side-Masked Attention]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Ito, Koichiro

