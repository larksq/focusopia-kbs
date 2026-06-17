---
doc_type: short
full_text: sources/0461 - MotionTrans - Human VR Data Enable Motion-Level Learning for Robotic Manipulation Policies.md
---

# 0461. MotionTrans: Human VR Data Enable Motion-Level Learning for Robotic Manipulation Policies

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** MotionTrans: Human VR Data Enable Motion-Level Learning for Robotic Manipulation Policies
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2509.17759v1
- PDF: https://arxiv.org/pdf/2509.17759v1

## Abstract-backed summary

Scaling real robot data is a key bottleneck in imitation learning, leading to the use of auxiliary
data for policy training. While other aspects of robotic manipulation such as image or language
understanding may be learned from internet-based datasets, acquiring motion knowledge remains
challenging. Human data, with its rich diversity of manipulation behaviors, offers a valuable
resource for this purpose. While previous works show that using human data can bring benefits, such
as improving robustness and training efficiency, it remains unclear whether it can realize its
greatest advantage: enabling robot policies to directly learn new motions for task completion. In
this paper, we systematically explore this potential through multi-task human-robot cotraining. We
introduce MotionTrans, a framework that includes a data collection system, a human data
transformation pipeline, and a weighted cotraining strategy. By cotraining 30 human-robot tasks
simultaneously, we direcly transfer motions of 13 tasks from human data to deployable end-to-end
robot policies. Notably, 9 tasks achieve non-trivial success rates in zero-shot manner. MotionTrans
also significantly enhances pretraining-finetuning performance (+40% success rate). Through ablation
study, we also identify key factors for successful motion learning: cotraining with robot data and
broad task-related motion coverage. These findings unlock the potential of motion-level learning
from human data, offering insights into its effective use for training robotic manipulation
policies. All data, code, and model weights are open-sourced https://motiontrans.github.io/.

## Key concepts

- [[concepts/agnostic-manipulation-policies|Agnostic Manipulation Policies]]
- [[concepts/contact-rich-manipulation-tasks|Contact Rich Manipulation Tasks]]
- [[concepts/manipulation-policies|Manipulation Policies]]
- [[concepts/robotic-manipulation|Robotic Manipulation]]

## Source note

- [[sources/0461 - MotionTrans - Human VR Data Enable Motion-Level Learning for Robotic Manipulation Policies]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Chengbo Yuan, Rui Zhou, Mengzhen Liu, Yingdong Hu, Shengjie Wang, Li Yi, Chuan Wen, Shanghang Zhang, Yang Gao

