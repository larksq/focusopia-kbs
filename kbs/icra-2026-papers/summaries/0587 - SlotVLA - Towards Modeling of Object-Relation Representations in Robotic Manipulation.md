---
doc_type: short
full_text: sources/0587 - SlotVLA - Towards Modeling of Object-Relation Representations in Robotic Manipulation.md
---

# 0587. SlotVLA: Towards Modeling of Object-Relation Representations in Robotic Manipulation

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** SlotVLA: Towards Modeling of Object-Relation Representations in Robotic Manipulation
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2511.06754v3
- PDF: https://arxiv.org/pdf/2511.06754v3

## Abstract-backed summary

Inspired by how humans reason over discrete objects and their relationships, we explore whether
compact object-centric and object-relation representations can form a foundation for multitask
robotic manipulation. Most existing robotic multitask models rely on dense embeddings that entangle
both object and background cues, raising concerns about both efficiency and interpretability. In
contrast, we study object-relation-centric representations as a pathway to more structured,
efficient, and explainable visuomotor control. Our contributions are two-fold. First, we introduce
LIBERO+, a fine-grained benchmark dataset designed to enable and evaluate object-relation reasoning
in robotic manipulation. Unlike prior datasets, LIBERO+ provides object-centric annotations that
enrich demonstrations with box- and mask-level labels as well as instance-level temporal tracking,
supporting compact and interpretable visuomotor representations. Second, we propose SlotVLA, a
slot-attention-based framework that captures both objects and their relations for action decoding.
It uses a slot-based visual tokenizer to maintain consistent temporal object representations, a
relation-centric decoder to produce task-relevant embeddings, and an LLM-driven module that
translates these embeddings into executable actions. Experiments on LIBERO+ demonstrate that
object-centric slot and object-relation slot representations drastically reduce the number of
required visual tokens, while providing competitive generalization. Together, LIBERO+ and SlotVLA
provide a compact, interpretable, and effective foundation for advancing object-relation-centric
robotic manipulation.

## Key concepts

- [[concepts/agnostic-manipulation|Agnostic Manipulation]]
- [[concepts/control-robotic|Control Robotic]]
- [[concepts/most-existing|Most Existing]]
- [[concepts/robotic-manipulation|Robotic Manipulation]]

## Source note

- [[sources/0587 - SlotVLA - Towards Modeling of Object-Relation Representations in Robotic Manipulation]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Taisei Hanyu, Nhat Chung, Huy Le, Toan Nguyen, Yuki Ikebe, Anthony Gunderman, Duy Nguyen Ho Minh, Khoa Vo, Tung Kieu, Kashu Yamazaki, Chase Rainwater, Anh Nguyen, Ngan Le

