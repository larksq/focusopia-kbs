---
doc_type: short
full_text: sources/0167 - RetoVLA - Reusing Register Tokens for Spatial Reasoning in Vision-Language-Action Models.md
---

# 0167. RetoVLA: Reusing Register Tokens for Spatial Reasoning in Vision-Language-Action Models

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** RetoVLA: Reusing Register Tokens for Spatial Reasoning in Vision-Language-Action Models
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2509.21243v2
- PDF: https://arxiv.org/pdf/2509.21243v2

## Abstract-backed summary

Vision-Language-Action (VLA) models have demonstrated robust performance across diverse robotic
tasks. However, their high memory and computational demands often limit real-time deployment. While
existing model compression techniques reduce the parameter footprint, they often drop in 3D spatial
reasoning and scene layout understanding. This work introduces RetoVLA, an architecture designed to
maintain spatial awareness in lightweight models by repurposing Register Tokens-learnable parameters
originally introduced to mitigate attention artifacts in Vision Transformers. While these tokens are
generally discarded once used, we repurpose them for their dense representation of global spatial
context. RetoVLA integrates these recycled tokens directly into the action-planning module through a
dedicated spatial context injection path. Our proposed design enables the recovery of global context
without increasing the total parameter count. Real-world experiments using a 7-DOF manipulator show
a 17.1%p improvement in average success rates over the baseline. Our results demonstrate that
leveraging internal register tokens provides a highly effective mechanism for developing efficient,
spatially-aware robotic agents. A video demonstration is available at: https://youtu.be/2CseBR-snZg

## Key concepts

- [[concepts/action-vla|Action VLA]]
- [[concepts/have-demonstrated|Have Demonstrated]]
- [[concepts/language-action|Language Action]]
- [[concepts/language-action-vla|Language Action VLA]]

## Source note

- [[sources/0167 - RetoVLA - Reusing Register Tokens for Spatial Reasoning in Vision-Language-Action Models]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Jiyeon Koo, Taewan Cho, Hyunjoon Kang, Eunseom Pyo, Tae Gyun Oh, Taeryang Kim, Andrew Jaeyong Choi

