---
doc_type: source
venue: CVPR 2026
paper_index: 2742
---

# 2742. Is Parameter Isolation Better for Prompt-Based Continual Learning?

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Li_Is_Parameter_Isolation_Better_for_Prompt-Based_Continual_Learning_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Li_Is_Parameter_Isolation_Better_for_Prompt-Based_Continual_Learning_CVPR_2026_paper.pdf
- Authors: Li, Jiangyang, Ding, Chenhao, Dong, SongLin, Wang, Qiang, Zhao, Jianchao, He, Yuhang, Gong, Yihong
- Local PDF: not downloaded

## Linked summary

- [[summaries/2742 - Is Parameter Isolation Better for Prompt-Based Continual Learning?]]

## Concepts

- [[concepts/continual-learning|Continual Learning]]

## Abstract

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

