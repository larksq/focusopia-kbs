---
doc_type: short
full_text: sources/2194 - QuietPrune - Query-Guided Early Token Pruning for Vision-Language Models.md
---

# 2194. QuietPrune: Query-Guided Early Token Pruning for Vision-Language Models

**Source type:** CVPR 2026 accepted paper
**Paper title:** QuietPrune: Query-Guided Early Token Pruning for Vision-Language Models
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Gao_QuietPrune_Query-Guided_Early_Token_Pruning_for_Vision-Language_Models_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Gao_QuietPrune_Query-Guided_Early_Token_Pruning_for_Vision-Language_Models_CVPR_2026_paper.pdf

## Abstract-backed summary

Vision-language models (VLMs) demonstrate powerful capabilities in multimodal tasks. However, the
large number of visual tokens imposes a significant computational cost. In this paper, we propose
QuietPrune, a QUery-guIded Early Token Pruning method to remove redundant visual tokens within VLMs,
thereby enhancing computational efficiency. Unlike previous late pruning methods, we recognize that
implementing early pruning within the vision transformer (ViT) can achieve benefits in both latency
reduction and accuracy maintenance. To address the semantic loss problem in early pruning, we design
a lightweight adapter by performing an inverse transformation of the projector in VLMs. The proposed
adapter converts the contextual query into a visual domain [Q-CLS] (Query [CLS]) token, providing
textual guidance for ViT pruning. During pruning, we further introduce a semi-structured pruning
scheme based on visual-textual relevance. Specifically, we group spatially adjacent 2 x2 tokens to
accommodate the visual token merging operation prevalent in mainstream VLMs. We use the mean
attention scores between the [Q-CLS] token and the visual tokens as the relevance metric for each
group, avoiding additional computation. Pruning is then applied at the group level based on the
relevance score, preserving positional continuity. After pruning, we aggregate the redundant tokens
into a single token to maintain context cues. Our method achieves up to 19.0% reduction in prefill
latency while outperforming 4.2% in accuracy on the recent Qwen3-VL and InternVL3 series compared to
existing late pruning methods.

## Key concepts

- [[concepts/efficient-vision-language-models|Efficient Vision-Language Models]]
- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/vision-language-models|Vision-Language Models]]
- [[concepts/visual-token-pruning|Visual Token Pruning]]

## Source note

- [[sources/2194 - QuietPrune - Query-Guided Early Token Pruning for Vision-Language Models]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Gao, Tianxiao, Zhao, Shanwei, Fang, Shuo, Zhu, Shiai, Ma, Chenguang

