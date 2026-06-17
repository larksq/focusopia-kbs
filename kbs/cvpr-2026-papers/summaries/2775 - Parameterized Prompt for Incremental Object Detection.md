---
doc_type: short
full_text: sources/2775 - Parameterized Prompt for Incremental Object Detection.md
---

# 2775. Parameterized Prompt for Incremental Object Detection

**Source type:** CVPR 2026 accepted paper
**Paper title:** Parameterized Prompt for Incremental Object Detection
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/An_Parameterized_Prompt_for_Incremental_Object_Detection_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/An_Parameterized_Prompt_for_Incremental_Object_Detection_CVPR_2026_paper.pdf

## Abstract-backed summary

Recent studies have demonstrated that incorporating trainable prompts into pretrained models enables
effective incremental learning. However, the application of prompts in incremental object detection
(IOD) remains underexplored. Our study reveals that existing prompts-pool-based approaches assume
disjoint class sets across incremental tasks, which are unsuitable for IOD as they overlook the
inherent co-occurrence phenomenon in detection. In co-occurring scenarios, unlabeled objects from
previous tasks may appear in current task images, leading to confusion in prompts pool. In this
paper, we hold that prompt structures should exhibit adaptive consolidation properties across tasks,
with constrained updates to prevent confusion and catastrophic forgetting. Motivated by this, we
introduce Parameterized Prompts for Incremental Object Detection (P^2IOD). Leveraging neural
networks global evolution properties, P^2IOD employs networks as the parameterized prompts to
adaptively consolidate knowledge across tasks. To constrain prompts structure updates, P^2IOD
further engages a parameterized prompts fusion strategy. Extensive experiments on PASCAL VOC2007 and
MS COCO datasets demonstrate that P^2IOD's effectiveness in IOD and achieves the state-of-the-art
performance among existing baselines.

## Key concepts

- [[concepts/continual-learning|Continual Learning]]
- [[concepts/incremental-object-detection|Incremental Object Detection]]
- [[concepts/object-detection|Object Detection]]

## Source note

- [[sources/2775 - Parameterized Prompt for Incremental Object Detection]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: An, Zijia, Diao, Boyu, Liu, Ruiqi, Huang, Libo, Yang, Chuanguang, Wang, Fei, An, Zhulin, Xu, Yongjun

