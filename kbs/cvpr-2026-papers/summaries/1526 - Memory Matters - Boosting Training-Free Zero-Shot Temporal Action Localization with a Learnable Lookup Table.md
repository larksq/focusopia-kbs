---
doc_type: short
full_text: sources/1526 - Memory Matters - Boosting Training-Free Zero-Shot Temporal Action Localization with a Learnable Lookup Table.md
---

# 1526. Memory Matters: Boosting Training-Free Zero-Shot Temporal Action Localization with a Learnable Lookup Table

**Source type:** CVPR 2026 accepted paper
**Paper title:** Memory Matters: Boosting Training-Free Zero-Shot Temporal Action Localization with a Learnable Lookup Table
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Jiang_Memory_Matters_Boosting_Training-Free_Zero-Shot_Temporal_Action_Localization_with_a_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Jiang_Memory_Matters_Boosting_Training-Free_Zero-Shot_Temporal_Action_Localization_with_a_CVPR_2026_paper.pdf

## Abstract-backed summary

Zero-Shot Temporal Action Localization (ZS-TAL) aims to classify and localize actions in untrimmed
videos that are unseen during training. Existing training-based ZS-TAL methods typically rely on
fine-tuning models on large-scale annotated training data. This can be impractical in real-world
applications and damage its generalization. As a result, Training-Free ZS-TAL has gained attention,
which directly leveraging Vision-Language Models (VLM) enables action localization without any
additional training. However, current techniques perform test-time adaptation independently on each
video, neglecting the potential benefit of accumulating knowledge from historical test videos. To
address this, we propose a learnable lookup table (LLT) framework. During testing, we continuously
update lookup table by incorporating high-confidence, diverse lookup candidates to construct
action-positive lookup item. Additionally, we introduce a learnable residual module to adapt the
corresponding lookup item to the current video context features. Finally, we employ refined
activation scores to select accurate video frames and further adjust the text prototypes. This
simple yet effective text-visual collaboration enables training-free ZS-TAL to harness historical
videos. Extensive experiments show our method significantly outperforms state-of-the-art zero-shot
VLM baselines, validating the effectiveness of our framework.

## Key concepts

- [[concepts/compositional-zero-shot-learning|Compositional Zero-Shot Learning]]
- [[concepts/temporal-action-detection|Temporal Action Detection]]
- [[concepts/temporal-action-localization|Temporal Action Localization]]
- [[concepts/vision-language-action-models|Vision-Language-Action Models]]

## Source note

- [[sources/1526 - Memory Matters - Boosting Training-Free Zero-Shot Temporal Action Localization with a Learnable Lookup Table]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Jiang, Han, Tang, Haoyu, Mu, Xiaoxuan, Li, Chen, Zhu, Jihua

