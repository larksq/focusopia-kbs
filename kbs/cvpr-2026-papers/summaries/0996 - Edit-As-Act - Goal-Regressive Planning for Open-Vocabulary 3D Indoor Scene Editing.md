---
doc_type: short
full_text: sources/0996 - Edit-As-Act - Goal-Regressive Planning for Open-Vocabulary 3D Indoor Scene Editing.md
---

# 0996. Edit-As-Act: Goal-Regressive Planning for Open-Vocabulary 3D Indoor Scene Editing

**Source type:** CVPR 2026 accepted paper
**Paper title:** Edit-As-Act: Goal-Regressive Planning for Open-Vocabulary 3D Indoor Scene Editing
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Noh_Edit-As-Act_Goal-Regressive_Planning_for_Open-Vocabulary_3D_Indoor_Scene_Editing_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Noh_Edit-As-Act_Goal-Regressive_Planning_for_Open-Vocabulary_3D_Indoor_Scene_Editing_CVPR_2026_paper.pdf

## Abstract-backed summary

Editing a 3D indoor scene from natural language is conceptually straightforward but technically
challenging. Existing open-vocabulary systems often regenerate large portions of a scene or rely on
image-space edits that disrupt spatial structure, resulting in unintended global changes or
physically inconsistent layouts. These limitations stem from treating editing primarily as a
generative task.We take a different view. A user instruction defines a desired world state, and
editing should be the minimal sequence of actions that makes this state true while preserving
everything else. This perspective motivates Edit-As-Act, a framework that performs open-vocabulary
scene editing as goal-regressive planning in 3D space.Given a source scene and free-form
instruction, Edit-As-Act predicts symbolic goal predicates and plans in EditLang, a PDDL-inspired
action language that we design with explicit preconditions and effects encoding support, contact,
collision, and other geometric relations. A language-driven planner proposes actions, and a
validator enforces goal-directedness, monotonicity, and physical feasibility, producing
interpretable and physically coherent transformations.By separating reasoning from low-level
generation, Edit-As-Act achieves instruction fidelity, semantic consistency, and physical
plausibility--three criteria that existing paradigms cannot satisfy together. On E2A-Bench, our
benchmark of 63 editing tasks across 9 indoor environments, Edit-As-Act significantly outperforms
prior approaches across all edit types and scene categories.

## Key concepts

- [[concepts/3d-visual-grounding|3D Visual Grounding]]
- [[concepts/image-editing|Image Editing]]
- [[concepts/open-vocabulary-perception|Open-Vocabulary Perception]]
- [[concepts/open-vocabulary-segmentation|Open-Vocabulary Segmentation]]

## Source note

- [[sources/0996 - Edit-As-Act - Goal-Regressive Planning for Open-Vocabulary 3D Indoor Scene Editing]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Noh, Seongrae, Seo, SeungWon, Park, Gyeong-Moon, Kang, HyeongYeop

