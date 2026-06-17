---
doc_type: short
full_text: sources/1732 - CUE - Concept-Aware Multi-Label Expansion to Mitigate Concept Confusion in Long-Tailed Learning.md
---

# 1732. CUE: Concept-Aware Multi-Label Expansion to Mitigate Concept Confusion in Long-Tailed Learning

**Source type:** CVPR 2026 accepted paper
**Paper title:** CUE: Concept-Aware Multi-Label Expansion to Mitigate Concept Confusion in Long-Tailed Learning
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Zhang_CUE_Concept-Aware_Multi-Label_Expansion_to_Mitigate_Concept_Confusion_in_Long-Tailed_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Zhang_CUE_Concept-Aware_Multi-Label_Expansion_to_Mitigate_Concept_Confusion_in_Long-Tailed_CVPR_2026_paper.pdf

## Abstract-backed summary

Long-tailed distributions are common in real-world recognition tasks, where a few head classes have
many samples while most tail classes have very few. Recently, fine-tuning foundation models for
long-tailed learning has gained attention due to their excellent performance. However, most existing
methods focus solely on mitigating long-tailed distribution bias while overlooking concept confusion
caused by the long-tailed distribution. In this paper, we study this problem and attribute it to the
mutual exclusivity of single-label supervision under long-tailed distributions, which suppresses
feature sharing among related classes and amplifies the dominance of head classes, leading to
disrupted inter-class discriminality. To address this, we propose CUE, Concept-aware Multi-label
Expansion, which introduces multi-label concept signals to preserve disrupted inter-class
relationships. Specifically, CUE constructs concept sets by (i) extracting instance-level visual
cues from zero-shot CLIP and (ii) generating class-level semantic cues with LLM; the two cues are
incorporated via separately weighted Binary Logit-Adjustmen (BLA) auxiliary losses and jointly
optimized with the baseline Logit-Adjustmen (LA) loss. Experiments on several long-tailed
benchmarks, CUE achieves balanced and strong performance, surpassing recent state-of-the-art
methods. Code is available at: https://github.com/zhangruichi/CUE.

## Key concepts

- [[concepts/compositional-zero-shot-learning|Compositional Zero-Shot Learning]]

## Source note

- [[sources/1732 - CUE - Concept-Aware Multi-Label Expansion to Mitigate Concept Confusion in Long-Tailed Learning]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Zhang, Ruichi, Shang, Chikai, Yang, Jiacheng, Li, Mengke, Zhou, Yang, Gao, Junlong, Lu, Yang

