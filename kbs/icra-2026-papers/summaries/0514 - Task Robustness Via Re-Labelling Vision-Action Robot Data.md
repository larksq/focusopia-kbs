---
doc_type: short
full_text: sources/0514 - Task Robustness Via Re-Labelling Vision-Action Robot Data.md
---

# 0514. Task Robustness Via Re-Labelling Vision-Action Robot Data

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** Task Robustness Via Re-Labelling Vision-Action Robot Data
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2606.10918v1
- PDF: https://arxiv.org/pdf/2606.10918v1

## Abstract-backed summary

The recent trend in scaling models for robot learning has resulted in impressive policies that can
perform various manipulation tasks and generalize to novel scenarios. However, these policies
continue to struggle with following instructions, likely due to the limited linguistic and action
sequence diversity in existing robotics datasets. This paper introduces Task Robustness via
Re-Labelling Vision-Action Robot Data (TREAD), a scalable framework that leverages large
Vision-Language Models (VLMs) to augment existing robotics datasets without additional data
collection, harnessing the transferable knowledge embedded in these models. Our approach leverages a
pretrained VLM through three stages: generating semantic sub-tasks from original instruction labels
and initial scenes, segmenting demonstration videos conditioned on these sub-tasks, and producing
diverse instructions that incorporate object properties, effectively decomposing longer
demonstrations into grounded language-action pairs. We further enhance robustness by augmenting the
data with linguistically diverse versions of the text goals. Evaluations on LIBERO demonstrate that
policies trained on our augmented datasets exhibit improved performance on novel, unseen tasks and
goals. Our results show that TREAD enhances both planning generalization through trajectory
decomposition and language-conditioned policy generalization through increased linguistic diversity.

## Key concepts

- [[concepts/language-action|Language Action]]
- [[concepts/language-action-vla|Language Action VLA]]
- [[concepts/robot-manipulation|Robot Manipulation]]
- [[concepts/robot-policies|Robot Policies]]

## Source note

- [[sources/0514 - Task Robustness Via Re-Labelling Vision-Action Robot Data]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Artur Kuramshin, Özgür Aslan, Cyrus Neary, Glen Berseth

