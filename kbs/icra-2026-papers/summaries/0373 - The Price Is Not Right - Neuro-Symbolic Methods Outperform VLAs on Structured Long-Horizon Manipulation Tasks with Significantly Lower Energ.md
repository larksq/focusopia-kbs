---
doc_type: short
full_text: sources/0373 - The Price Is Not Right - Neuro-Symbolic Methods Outperform VLAs on Structured Long-Horizon Manipulation Tasks with Significantly Lower Energ.md
---

# 0373. The Price Is Not Right: Neuro-Symbolic Methods Outperform VLAs on Structured Long-Horizon Manipulation Tasks with Significantly Lower Energy Consumption

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** The Price Is Not Right: Neuro-Symbolic Methods Outperform VLAs on Structured Long-Horizon Manipulation Tasks with Significantly Lower Energy Consumption
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2602.19260v1
- PDF: https://arxiv.org/pdf/2602.19260v1

## Abstract-backed summary

Vision-Language-Action (VLA) models have recently been proposed as a pathway toward generalist
robotic policies capable of interpreting natural language and visual inputs to generate manipulation
actions. However, their effectiveness and efficiency on structured, long-horizon manipulation tasks
remain unclear. In this work, we present a head-to-head empirical comparison between a fine-tuned
open-weight VLA model π0 and a neuro-symbolic architecture that combines PDDL-based symbolic
planning with learned low-level control. We evaluate both approaches on structured variants of the
Towers of Hanoi manipulation task in simulation while measuring both task performance and energy
consumption during training and execution. On the 3-block task, the neuro-symbolic model achieves
95% success compared to 34% for the best-performing VLA. The neuro-symbolic model also generalizes
to an unseen 4-block variant (78% success), whereas both VLAs fail to complete the task. During
training, VLA fine-tuning consumes nearly two orders of magnitude more energy than the
neuro-symbolic approach. These results highlight important trade-offs between end-to-end
foundation-model approaches and structured reasoning architectures for long-horizon robotic
manipulation, emphasizing the role of explicit symbolic structure in improving reliability, data
efficiency, and energy efficiency. Code and models are available at
https://price-is-not-right.github.io

## Key concepts

- [[concepts/horizon-tasks|Horizon Tasks]]
- [[concepts/long-horizon|Long Horizon]]
- [[concepts/long-horizon-tasks|Long Horizon Tasks]]
- [[concepts/manipulation-tasks|Manipulation Tasks]]

## Source note

- [[sources/0373 - The Price Is Not Right - Neuro-Symbolic Methods Outperform VLAs on Structured Long-Horizon Manipulation Tasks with Significantly Lower Energ]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Timothy Duggan, Pierrick Lorang, Hong Lu, Matthias Scheutz

