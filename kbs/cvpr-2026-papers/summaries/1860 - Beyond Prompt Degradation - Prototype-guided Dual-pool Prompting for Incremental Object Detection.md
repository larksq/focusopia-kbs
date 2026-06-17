---
doc_type: short
full_text: sources/1860 - Beyond Prompt Degradation - Prototype-guided Dual-pool Prompting for Incremental Object Detection.md
---

# 1860. Beyond Prompt Degradation: Prototype-guided Dual-pool Prompting for Incremental Object Detection

**Source type:** CVPR 2026 accepted paper
**Paper title:** Beyond Prompt Degradation: Prototype-guided Dual-pool Prompting for Incremental Object Detection
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Zhang_Beyond_Prompt_Degradation_Prototype-guided_Dual-pool_Prompting_for_Incremental_Object_Detection_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Zhang_Beyond_Prompt_Degradation_Prototype-guided_Dual-pool_Prompting_for_Incremental_Object_Detection_CVPR_2026_paper.pdf

## Abstract-backed summary

Incremental Object Detection (IOD) aims to continuously learn new object categories without
forgetting previously learned ones. Recently, prompt-based methods have gained popularity for their
replay-free design and parameter efficiency. However, due to prompt coupling and prompt drift, these
methods often suffer from prompt degradation during continual adaptation. To address these issues,
we propose a novel prompt-decoupled framework called PDP. PDP innovatively designs a dual-pool
prompt decoupling paradigm, which consists of a shared pool used to capture task-general knowledge
for forward transfer, and a private pool used to learn task-specific discriminative features. This
paradigm explicitly separates task-general and task-specific prompts, preventing interference
between prompts and mitigating prompt coupling. In addition, to counteract prompt drift resulting
from inconsistent supervision where old foreground objects are treated as background in subsequent
tasks, PDP introduces a Prototypical Pseudo-Label Generation (PPG) module. PPG can dynamically
update the class prototype space during training and use the class prototypes to further filter
valuable pseudo-labels, maintaining supervisory signal consistency throughout the incremental
process. PDP achieves state-of-the-art performance on MS-COCO (with a 9.2% AP improvement) and
PASCAL VOC (with a 3.3% AP improvement) benchmarks, highlighting its potential in balancing
stability and plasticity. The code and dataset are released at: https://github.com/zyt95579/PDP_IOD.

## Key concepts

- [[concepts/concept-erasure|Concept Erasure]]
- [[concepts/few-shot-semantic-segmentation|Few-Shot Semantic Segmentation]]
- [[concepts/incremental-object-detection|Incremental Object Detection]]
- [[concepts/object-detection|Object Detection]]

## Source note

- [[sources/1860 - Beyond Prompt Degradation - Prototype-guided Dual-pool Prompting for Incremental Object Detection]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Zhang, Yaoteng, Zhou, Qing, Gao, Junyu, Wang, Qi

