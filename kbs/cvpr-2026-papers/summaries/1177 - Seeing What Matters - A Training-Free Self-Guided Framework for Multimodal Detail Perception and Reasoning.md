---
doc_type: short
full_text: sources/1177 - Seeing What Matters - A Training-Free Self-Guided Framework for Multimodal Detail Perception and Reasoning.md
---

# 1177. Seeing What Matters: A Training-Free Self-Guided Framework for Multimodal Detail Perception and Reasoning

**Source type:** CVPR 2026 accepted paper
**Paper title:** Seeing What Matters: A Training-Free Self-Guided Framework for Multimodal Detail Perception and Reasoning
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Ma_Seeing_What_Matters_A_Training-Free_Self-Guided_Framework_for_Multimodal_Detail_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Ma_Seeing_What_Matters_A_Training-Free_Self-Guided_Framework_for_Multimodal_Detail_CVPR_2026_paper.pdf

## Abstract-backed summary

Multimodal large language models (MLLMs) have achieved remarkable success on diverse visual-language
tasks. However, fixed-resolution models face challenges in perceiving fine-grained visual details,
particularly due to *distracted attention* and *blurry vision*. To address these issues, we propose
**SLoFo**, a training-free and self-guided inference framework that mimics the human
"**S**can-**Lo**cate-**Fo**cus" process. SLoFo first adopts a dual-branch mechanism to identify
critical image regions: the Semantic branch constructs a gradient-based semantic relevance map, and
the Structure branch estimates visual token uniqueness offering complementary and robust evidence.
By combining both branches, SLoFo perceives and explicitly crop critical regions. During inference,
with additional cropped sub-image, SLoFo applies a progressive visual token pruning strategy to
improve attention focus on key areas while reducing computational overhead. Experiments on
detail-sensitive and general-purpose benchmarks show that SLoFo consistently improves accuracy
(+4.79% on TextVQA, +2.58% on GQA) and robustness (+4.60% on POPE-MSCOCO adversarial) without
training or external modules.

## Key concepts

- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/multimodal-large-language-models|Multimodal Large Language Models]]
- [[concepts/vision-language-models|Vision-Language Models]]
- [[concepts/visual-token-pruning|Visual Token Pruning]]

## Source note

- [[sources/1177 - Seeing What Matters - A Training-Free Self-Guided Framework for Multimodal Detail Perception and Reasoning]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Ma, Mingjie, ma, yichao, Yang, Zhong, Li, Guohui

