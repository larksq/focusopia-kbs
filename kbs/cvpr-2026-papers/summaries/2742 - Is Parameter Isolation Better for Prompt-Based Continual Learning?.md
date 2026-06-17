---
doc_type: short
full_text: sources/2742 - Is Parameter Isolation Better for Prompt-Based Continual Learning?.md
---

# 2742. Is Parameter Isolation Better for Prompt-Based Continual Learning?

**Source type:** CVPR 2026 accepted paper
**Paper title:** Is Parameter Isolation Better for Prompt-Based Continual Learning?
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Li_Is_Parameter_Isolation_Better_for_Prompt-Based_Continual_Learning_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Li_Is_Parameter_Isolation_Better_for_Prompt-Based_Continual_Learning_CVPR_2026_paper.pdf

## Abstract-backed summary

Prompt-based continual learning methods effectively mitigate catastrophic forgetting. However, most
existing methods assign a fixed set of prompts to each task, completely isolating knowledge across
tasks and resulting in suboptimal parameter utilization. To address this, we consider the practical
needs of continual learning and propose a prompt-sharing framework. This framework constructs a
global prompt pool and introduces a task-aware gated routing mechanism that sparsely activates a
subset of prompts to achieve dynamic decoupling and collaborative optimization of task-specific
feature representations. Furthermore, we introduce a history-aware modulator that leverages
cumulative prompt activation statistics to protect frequently used prompts from excessive updates,
thereby mitigating inefficient parameter usage and knowledge forgetting. Extensive analysis and
empirical results demonstrate that our approach consistently outperforms existing static allocation
strategies in effectiveness and efficiency. Code and models will be released.

## Key concepts

- [[concepts/continual-learning|Continual Learning]]

## Source note

- [[sources/2742 - Is Parameter Isolation Better for Prompt-Based Continual Learning?]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Li, Jiangyang, Ding, Chenhao, Dong, SongLin, Wang, Qiang, Zhao, Jianchao, He, Yuhang, Gong, Yihong

