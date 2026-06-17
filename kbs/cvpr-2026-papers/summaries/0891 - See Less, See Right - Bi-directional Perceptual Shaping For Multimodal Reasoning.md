---
doc_type: short
full_text: sources/0891 - See Less, See Right - Bi-directional Perceptual Shaping For Multimodal Reasoning.md
---

# 0891. See Less, See Right: Bi-directional Perceptual Shaping For Multimodal Reasoning

**Source type:** CVPR 2026 accepted paper
**Paper title:** See Less, See Right: Bi-directional Perceptual Shaping For Multimodal Reasoning
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Zhang_See_Less_See_Right_Bi-directional_Perceptual_Shaping_For_Multimodal_Reasoning_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Zhang_See_Less_See_Right_Bi-directional_Perceptual_Shaping_For_Multimodal_Reasoning_CVPR_2026_paper.pdf

## Abstract-backed summary

Large vision-language models (VLMs) often benefit from intermediate visual cues, either injected via
external tools or generated as latent visual tokens during reasoning, but these mechanisms still
overlook fine-grained visual evidence (e.g., polylines in charts), generalize poorly across domains,
and incur high inference-time cost. In this paper, we propose Bi-directional Perceptual Shaping
(BiPS), which transforms question-conditioned masked views into bidirectional where-to-look signals
that shape perception during training. BiPS first applies a KL-consistency constraint between the
original image and an evidence-preserving view that keeps only question-relevant regions,
encouraging coarse but complete coverage of supporting pixels. It then applies a KL-separation
constraint between the original and an evidence-ablated view where critical pixels are masked so the
image no longer supports the original answer, discouraging text-only shortcuts (i.e., answering from
text alone) and enforcing fine-grained visual reliance. Across eight benchmarks, BiPS boosts
Qwen2.5-VL-7B by 8.2% on average and shows strong out-of-domain generalization to unseen datasets
and image types.

## Key concepts

- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/multimodal-large-language-models|Multimodal Large Language Models]]
- [[concepts/multimodal-reasoning|Multimodal Reasoning]]
- [[concepts/vision-language-models|Vision-Language Models]]

## Source note

- [[sources/0891 - See Less, See Right - Bi-directional Perceptual Shaping For Multimodal Reasoning]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Zhang, Shuoshuo, Zhang, Yizhen, Fu, Jingjing, Song, Lei, Bian, Jiang, Yang, Yujiu, Wang, Rui

