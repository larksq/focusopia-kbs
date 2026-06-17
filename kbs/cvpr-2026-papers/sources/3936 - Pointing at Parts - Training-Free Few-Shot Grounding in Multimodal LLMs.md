---
doc_type: source
venue: CVPR 2026
paper_index: 3936
---

# 3936. Pointing at Parts: Training-Free Few-Shot Grounding in Multimodal LLMs

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Tsai_Pointing_at_Parts_Training-Free_Few-Shot_Grounding_in_Multimodal_LLMs_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Tsai_Pointing_at_Parts_Training-Free_Few-Shot_Grounding_in_Multimodal_LLMs_CVPR_2026_paper.pdf
- Authors: Tsai, Shiang-Feng, Liao, Yuan-Hong, Jhang, Jin-Cheng, Qiao, Nan, Sun, Min
- Local PDF: not downloaded

## Linked summary

- [[summaries/3936 - Pointing at Parts - Training-Free Few-Shot Grounding in Multimodal LLMs]]

## Concepts

- [[concepts/few-shot-learning|Few-Shot Learning]]
- [[concepts/few-shot-semantic-segmentation|Few-Shot Semantic Segmentation]]
- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/multimodal-large-language-models|Multimodal Large Language Models]]

## Abstract

Part-level pointing is important for fine-grained interaction and reasoning, yet existing Multimodal
Large Language Models (MLLMs) remain limited to instance-level pointing. Part-level pointing
presents unique challenges: annotation is costly, parts are long-tail distributed, and many are
difficult to specify precisely in language. We introduce POinting at Parts (POP), a training-free,
plug-and-play approach that addresses these challenges under a few-shot setup. POP fuses textual and
visual attention maps with self-supervised visual correspondences from query image and few-shot
examples. On average across the three evaluated datasets, POP achieves accuracy gains of up to 8.9
points in the one-shot setting and 16.4 points in the three-shot setting for the pointing-capable
MLLMs--Qwen2.5-VL, Ovis2.5, and Molmo. Notably, even MLLMs without pointing capability benefit
significantly from the proposed approach. These results establish a simple yet effective path toward
fine-grained spatial grounding in MLLMs.

