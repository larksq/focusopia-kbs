---
doc_type: short
full_text: sources/0274 - End-to-End Language-Action Model for Humanoid Whole Body Control.md
---

# 0274. End-to-End Language-Action Model for Humanoid Whole Body Control

**Source type:** CVPR 2026 accepted paper
**Paper title:** End-to-End Language-Action Model for Humanoid Whole Body Control
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Wang_End-to-End_Language-Action_Model_for_Humanoid_Whole_Body_Control_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Wang_End-to-End_Language-Action_Model_for_Humanoid_Whole_Body_Control_CVPR_2026_paper.pdf

## Abstract-backed summary

Existing humanoid control systems often rely on teleoperation or modular generation pipelines that
separate language understanding from physical execution. However, the former is entirely
human-driven, and the latter lacks tight alignment between language commands and physical behaviors.
In this paper, we present SENTINEL, a fully end-to-end language-action framework for humanoid
whole-body control. We construct a large-scale dataset by tracking human motions in simulation using
a pretrained whole body controller, combined with their text annotations. The model directly maps
language commands and proprioceptive inputs to low-level actions without any intermediate
representation. The model generates action chunks using flow matching, which can be subsequently
refined by a residual action head for real-world deployment. Our method exhibits strong semantic
understanding and stable execution on humanoid robots in both simulation and real-world deployment,
and also supports multi-modal extensions by converting inputs into texts.

## Key concepts

- [[concepts/flow-matching|Flow Matching]]
- [[concepts/vision-language-action-models|Vision-Language-Action Models]]

## Source note

- [[sources/0274 - End-to-End Language-Action Model for Humanoid Whole Body Control]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Wang, Yuxuan, Jiang, Haobin, Yao, Shiqing, Ding, Ziluo, Lu, Zongqing

