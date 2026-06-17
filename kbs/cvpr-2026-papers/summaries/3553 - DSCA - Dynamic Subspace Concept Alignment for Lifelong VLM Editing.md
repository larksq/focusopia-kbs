---
doc_type: short
full_text: sources/3553 - DSCA - Dynamic Subspace Concept Alignment for Lifelong VLM Editing.md
---

# 3553. DSCA: Dynamic Subspace Concept Alignment for Lifelong VLM Editing

**Source type:** CVPR 2026 accepted paper
**Paper title:** DSCA: Dynamic Subspace Concept Alignment for Lifelong VLM Editing
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Das_DSCA_Dynamic_Subspace_Concept_Alignment_for_Lifelong_VLM_Editing_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Das_DSCA_Dynamic_Subspace_Concept_Alignment_for_Lifelong_VLM_Editing_CVPR_2026_paper.pdf

## Abstract-backed summary

Model editing aims to update knowledge to add new concepts and change relevant information without
retraining. Lifelong editing is a challenging task, prone to disrupting previously learned concepts,
especially for Vision Language Models (VLMs), because sequential edits can lead to degraded
reasoning and cross-modal misalignment. Existing VLM knowledge editing methods based on gated
adapters, activation edits, and parameter merging techniques address catastrophic forgetting seen in
full fine-tuning; however, they still operate in the shared representation space of the VLM, where
concepts are entangled, so edits interfere with other non-relevant concepts. We hypothesize that
this instability persists because current methods algorithmically control edits via optimization
rather than structurally separating knowledge. We introduce Dynamic Subspace Concept Alignment
(DSCA) which by design mitigates this limitation by decomposing the representation space into a set
of orthogonal semantic subspaces and proposing edits only in those transformed spaces. These
subspaces are obtained through incremental clustering and PCA on joint vision-language
representations. This process structurally isolates concepts, enabling precise, non-interfering
edits by turning isolation from a soft training objective into an architectural property. The
surgical edits are guided by a multi-term loss function for maintaining task fidelity, edit
locality, and cross-modal alignment. With the base model frozen, our method achieves 98% single-edit
success, remains over 95% after 1,000 sequential edits, lowers hallucination by 3-5%, and achieves
the best backward transfer (BWT) scores on continual instruction-tuning benchmarks. Extensive
experiments demonstrate DSCA's state-of-the-art stability and knowledge retention capability in
continual lifelong editing across various datasets and benchmarks.

## Key concepts

- [[concepts/continual-learning|Continual Learning]]
- [[concepts/image-editing|Image Editing]]
- [[concepts/preference-optimization|Preference Optimization]]
- [[concepts/vision-language-models|Vision-Language Models]]

## Source note

- [[sources/3553 - DSCA - Dynamic Subspace Concept Alignment for Lifelong VLM Editing]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Das, Gyanendra, Jena, Sai

