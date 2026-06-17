---
doc_type: short
full_text: sources/0305 - CloSE - A Geometric Shape-Agnostic Cloth State Representation.md
---

# 0305. CloSE: A Geometric Shape-Agnostic Cloth State Representation

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** CloSE: A Geometric Shape-Agnostic Cloth State Representation
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2504.05033v3
- PDF: https://arxiv.org/pdf/2504.05033v3

## Abstract-backed summary

Cloth manipulation is a difficult problem mainly because of the non-rigid nature of cloth, which
makes a good representation of deformation essential. We present a new representation for the
deformation-state of clothes. First, we propose the dGLI disk representation based on topological
indices computed for edge segments of the cloth border that are arranged on a circular grid. The
heat-map of the dGLI disk uncovers patterns that correspond to features of the cloth state that are
consistent for different shapes, sizes or orientation of the cloth. We then abstract these important
features from the dGLI disk into a circle, calling it the Cloth StatE representation (CloSE). This
representation is compact, continuous, and general for different shapes. We show that this
representation is able to accurately predict the fold locations for several simulation clothing
datasets. Finally, we also show the strengths of this representation in two relevant applications:
semantic labeling and high- and low-level planning. The code and the dataset can be accessed from:
https://close-representation.github.io/

## Key concepts

- [[concepts/agnostic-manipulation|Agnostic Manipulation]]
- [[concepts/agnostic-manipulation-policies|Agnostic Manipulation Policies]]
- [[concepts/low-level|Low Level]]
- [[concepts/state-estimation|State Estimation]]

## Source note

- [[sources/0305 - CloSE - A Geometric Shape-Agnostic Cloth State Representation]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Jay Kamat, Júlia Borràs, Carme Torras

