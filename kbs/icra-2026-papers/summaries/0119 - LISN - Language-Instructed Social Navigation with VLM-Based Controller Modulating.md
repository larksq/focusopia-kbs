---
doc_type: short
full_text: sources/0119 - LISN - Language-Instructed Social Navigation with VLM-Based Controller Modulating.md
---

# 0119. LISN: Language-Instructed Social Navigation with VLM-Based Controller Modulating

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** LISN: Language-Instructed Social Navigation with VLM-Based Controller Modulating
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2512.09920v1
- PDF: https://arxiv.org/pdf/2512.09920v1

## Abstract-backed summary

Towards human-robot coexistence, socially aware navigation is significant for mobile robots. Yet
existing studies on this area focus mainly on path efficiency and pedestrian collision avoidance,
which are essential but represent only a fraction of social navigation. Beyond these basics, robots
must also comply with user instructions, aligning their actions to task goals and social norms
expressed by humans. In this work, we present LISN-Bench, the first simulation-based benchmark for
language-instructed social navigation. Built on Rosnav-Arena 3.0, it is the first standardized
social navigation benchmark to incorporate instruction following and scene understanding across
diverse contexts. To address this task, we further propose Social-Nav-Modulator, a fast-slow
hierarchical system where a VLM agent modulates costmaps and controller parameters. Decoupling
low-level action generation from the slower VLM loop reduces reliance on high-frequency VLM
inference while improving dynamic avoidance and perception adaptability. Our method achieves an
average success rate of 91.3%, which is greater than 63% than the most competitive baseline, with
most of the improvements observed in challenging tasks such as following a person in a crowd and
navigating while strictly avoiding instruction-forbidden regions. The project website is at:
https://social-nav.github.io/LISN-project/

## Key concepts

- [[concepts/language-action|Language Action]]
- [[concepts/language-action-vla|Language Action VLA]]
- [[concepts/language-instructions|Language Instructions]]
- [[concepts/natural-language-instructions|Natural Language Instructions]]

## Source note

- [[sources/0119 - LISN - Language-Instructed Social Navigation with VLM-Based Controller Modulating]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Junting Chen, Yunchuan Li, Panfeng Jiang, Jiacheng Du, Zixuan Chen, Chenrui Tie, Jiajun Deng, Lin Shao

