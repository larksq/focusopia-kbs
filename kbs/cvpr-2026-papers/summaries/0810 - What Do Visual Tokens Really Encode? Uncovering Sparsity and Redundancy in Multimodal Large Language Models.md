---
doc_type: short
full_text: sources/0810 - What Do Visual Tokens Really Encode? Uncovering Sparsity and Redundancy in Multimodal Large Language Models.md
---

# 0810. What Do Visual Tokens Really Encode? Uncovering Sparsity and Redundancy in Multimodal Large Language Models

**Source type:** CVPR 2026 accepted paper
**Paper title:** What Do Visual Tokens Really Encode? Uncovering Sparsity and Redundancy in Multimodal Large Language Models
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Fan_What_Do_Visual_Tokens_Really_Encode_Uncovering_Sparsity_and_Redundancy_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Fan_What_Do_Visual_Tokens_Really_Encode_Uncovering_Sparsity_and_Redundancy_CVPR_2026_paper.pdf

## Abstract-backed summary

Multimodal large language models (MLLMs) project visual tokens into the embedding space of language
models, yet the internal structuring and processing of visual semantics remain poorly understood. In
this work, we introduce a two-fold analytical framework featuring a novel probing tool, EmbedLens,
to conduct a fine-grained analysis. We uncover a pronounced semantic sparsity at the input level:
visual tokens consistently partition into sink, dead, and alive categories. Remarkably, only the
alive tokens, comprising ~60% of the total input, carry image-specific meaning. Furthermore, using a
targeted patch-compression benchmark, we demonstrate that these alive tokens already encode rich,
fine-grained cues (e.g., objects, colors, and OCR) prior to entering the LLM. Internal visual
computations (such as visual attention and feed-forward networks) are redundant for most standard
tasks. For the small subset of highly vision-centric tasks that actually benefit from internal
processing, we reveal that alive tokens naturally align with intermediate LLM layers rather than the
initial embedding space, indicating that shallow-layer processing is unnecessary and that direct
mid-layer injection is both sufficient. Ultimately, our findings provide a unified mechanistic view
of visual token processing, paving the way for more efficient and interpretable MLLM architectures
through selective token pruning, minimized visual computation, and mid-layer injection.

## Key concepts

- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/multimodal-large-language-models|Multimodal Large Language Models]]
- [[concepts/vision-language-models|Vision-Language Models]]
- [[concepts/visual-token-pruning|Visual Token Pruning]]

## Source note

- [[sources/0810 - What Do Visual Tokens Really Encode? Uncovering Sparsity and Redundancy in Multimodal Large Language Models]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Fan, Yingqi, Tong, Junlong, Zhao, Anhao, Shen, Xiaoyu

