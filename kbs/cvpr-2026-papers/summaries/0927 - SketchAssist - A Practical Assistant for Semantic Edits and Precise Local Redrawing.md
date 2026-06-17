---
doc_type: short
full_text: sources/0927 - SketchAssist - A Practical Assistant for Semantic Edits and Precise Local Redrawing.md
---

# 0927. SketchAssist: A Practical Assistant for Semantic Edits and Precise Local Redrawing

**Source type:** CVPR 2026 accepted paper
**Paper title:** SketchAssist: A Practical Assistant for Semantic Edits and Precise Local Redrawing
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Zou_SketchAssist_A_Practical_Assistant_for_Semantic_Edits_and_Precise_Local_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Zou_SketchAssist_A_Practical_Assistant_for_Semantic_Edits_and_Precise_Local_CVPR_2026_paper.pdf

## Abstract-backed summary

Sketch editing requires jointly handling high-level semantic changes and precise local redrawing, a
combination that is particularly challenging for sparse, style-sensitive line art. Unlike natural
images, sketches rely on minimal visual cues, making it difficult for existing methods to reconcile
global semantic modifications with fine-grained structural control while preserving overall
coherence. We present SketchAssist, an interactive sketch assistant that unifies instruction-guided
editing with line-guided region redrawing, enabling efficient and controllable sketch manipulation
while preserving overall composition. To support this task, we introduce a controllable data
generation pipeline that constructs structured edit sequences with precise attribute variations and
maintains structural alignment across multi-step modifications, while expanding stylistic diversity
via style-preserving transformations. Building on this data, SketchAssist adopts a unified framework
based on DiT, using a multi-channel input representation to encode sketches, masks, and guidance
signals within a single interface. To further handle different editing modes, we integrate a
Task-guided Mixture-of-Experts (T-MoE) into LoRA layers, enabling adaptive control over semantic and
structural guidance. Extensive experiments demonstrate state-of-the-art performance on both tasks,
achieving strong instruction adherence and improved structural and style consistency compared to
recent methods. Together, our method provide a practical and controllable solution for sketch
editing.

## Key concepts

- [[concepts/image-editing|Image Editing]]

## Source note

- [[sources/0927 - SketchAssist - A Practical Assistant for Semantic Edits and Precise Local Redrawing]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Zou, Han, Zhang, Yan, Yu, Ruiqi, Xie, Cong, Huang, Jie, Zhan, Zhenpeng

