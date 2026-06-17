---
doc_type: short
full_text: sources/0291 - CLUE - Crossmodal Disambiguation Via Language-Vision Understanding with AttEntion.md
---

# 0291. CLUE: Crossmodal Disambiguation Via Language-Vision Understanding with AttEntion

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** CLUE: Crossmodal Disambiguation Via Language-Vision Understanding with AttEntion
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2602.08999v1
- PDF: https://arxiv.org/pdf/2602.08999v1

## Abstract-backed summary

With the increasing integration of robots into daily life, human-robot interaction has become more
complex and multifaceted. A critical component of this interaction is Interactive Visual Grounding
(IVG), through which robots must interpret human intentions and resolve ambiguity. Existing IVG
models generally lack a mechanism to determine when to ask clarification questions, as they
implicitly rely on their learned representations. CLUE addresses this gap by converting the VLM's
cross-modal attention into an explicit, spatially grounded signal for deciding when to ask. We
extract text to image attention maps and pass them to a lightweight CNN to detect referential
ambiguity, while a LoRA fine-tuned decoder conducts the dialog and emits grounding location tokens.
We train on a real-world interactive dataset for IVG, and a mixed ambiguity set for the detector.
With InViG-only supervision, our model surpasses a state-of-the-art method while using
parameter-efficient fine-tuning. Similarly, the ambiguity detector outperforms prior baselines.
Overall, CLUE turns the internal cross-modal attention of a VLM into an explicit, spatially grounded
signal for deciding when to ask. The data and code are publicly available at:
mouadabrini.github.io/clue

## Key concepts

- [[concepts/fine-tuning|Fine Tuning]]
- [[concepts/language-action|Language Action]]
- [[concepts/robot-interaction|Robot Interaction]]
- [[concepts/robots-must|Robots Must]]

## Source note

- [[sources/0291 - CLUE - Crossmodal Disambiguation Via Language-Vision Understanding with AttEntion]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Mouad Abrini, Mohamed Chetouani

