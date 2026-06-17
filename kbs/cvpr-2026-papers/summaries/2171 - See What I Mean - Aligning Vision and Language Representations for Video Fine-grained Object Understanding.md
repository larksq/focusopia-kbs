---
doc_type: short
full_text: sources/2171 - See What I Mean - Aligning Vision and Language Representations for Video Fine-grained Object Understanding.md
---

# 2171. See What I Mean: Aligning Vision and Language Representations for Video Fine-grained Object Understanding

**Source type:** CVPR 2026 accepted paper
**Paper title:** See What I Mean: Aligning Vision and Language Representations for Video Fine-grained Object Understanding
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Sun_See_What_I_Mean_Aligning_Vision_and_Language_Representations_for_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Sun_See_What_I_Mean_Aligning_Vision_and_Language_Representations_for_CVPR_2026_paper.pdf

## Abstract-backed summary

We present SWIM (See What I Mean), a novel training strategy that aligns vision and language
representations to enable fine-grained object understanding solely from textual prompts. Unlike
existing approaches that require explicit visual prompts, such as masks or points, SWIM leverages
mask supervision only during training to guide cross-modal attention, allowing the model to
automatically attend to the user-specified object at inference.Our cross-attention analysis of
pretrained multimodal large language models (MLLMs) reveals a systematic discrepancy: Attribute
words produce sharp, localized activations in the visual modality, whereas object nouns yield
diffuse and scattered patterns due to semantic reference bias and distributed high-level
representations. To address this misalignment, we construct NL-Refer, an enriched dataset, in which
each object mask is paired with a precise natural language referring expression. SWIM extracts
multi-layer cross-attention maps from object nouns and enforces spatial consistency with
ground-truth masks. Experimental results demonstrate that SWIM substantially improves text-visual
alignment and achieves superior performance over visual-prompt-based methods on fine-grained object
understanding benchmarks. The code and data are available at https://github.com/HumanMLLM/SWIM.

## Key concepts

- [[concepts/fine-grained-recognition|Fine-Grained Recognition]]
- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/multimodal-large-language-models|Multimodal Large Language Models]]
- [[concepts/vision-language-models|Vision-Language Models]]

## Source note

- [[sources/2171 - See What I Mean - Aligning Vision and Language Representations for Video Fine-grained Object Understanding]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Sun, Boyuan, Yin, Bo-Wen, Li, Yuan-Ming, Wei, Xihan, Hou, Qibin

