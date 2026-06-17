---
doc_type: short
full_text: sources/0668 - InSpire - Vision-Language-Action Models with Intrinsic Spatial Reasoning.md
---

# 0668. InSpire: Vision-Language-Action Models with Intrinsic Spatial Reasoning

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** InSpire: Vision-Language-Action Models with Intrinsic Spatial Reasoning
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2505.13888v3
- PDF: https://arxiv.org/pdf/2505.13888v3

## Abstract-backed summary

Leveraging pretrained Vision-Language Models (VLMs) to map language instruction and visual
observations to raw low-level actions, Vision-Language-Action models (VLAs) hold great promise for
achieving general-purpose robotic systems. Despite their advancements, existing VLAs tend to
spuriously correlate task-irrelevant visual features with actions, limiting their generalization
capacity beyond the training data. To tackle this challenge, we propose Intrinsic Spatial Reasoning
(InSpire), a simple yet effective approach that mitigates the adverse effects of spurious
correlations by boosting the spatial reasoning ability of VLAs. Specifically, InSpire redirects the
VLA's attention to task-relevant factors by prepending the question "In which direction is the
[object] relative to the robot?" to the language instruction and aligning the answer
"right/left/up/down/front/back/grasped" and predicted actions with ground-truth. Notably, InSpire
can be used as a plugin to enhance existing autoregressive VLAs, requiring no extra training data or
interaction with other large models. Extensive experimental results in both simulation and
real-world environments demonstrate the effectiveness and flexibility of our approach.

## Key concepts

- [[concepts/action-vla|Action VLA]]
- [[concepts/language-action|Language Action]]
- [[concepts/language-action-vla|Language Action VLA]]
- [[concepts/limiting-their|Limiting Their]]

## Source note

- [[sources/0668 - InSpire - Vision-Language-Action Models with Intrinsic Spatial Reasoning]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Ji Zhang, Shihan Wu, Xu Luo, Hao Wu, Lianli Gao, Heng Tao Shen, Jingkuan Song

