---
doc_type: short
full_text: sources/0817 - Can We Build Scene Graphs, Not Classify Them? FlowSG - Progressive Image-Conditioned Scene Graph Generation with Flow Matching.md
---

# 0817. Can We Build Scene Graphs, Not Classify Them? FlowSG: Progressive Image-Conditioned Scene Graph Generation with Flow Matching

**Source type:** CVPR 2026 accepted paper
**Paper title:** Can We Build Scene Graphs, Not Classify Them? FlowSG: Progressive Image-Conditioned Scene Graph Generation with Flow Matching
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Hu_Can_We_Build_Scene_Graphs_Not_Classify_Them_FlowSG_Progressive_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Hu_Can_We_Build_Scene_Graphs_Not_Classify_Them_FlowSG_Progressive_CVPR_2026_paper.pdf

## Abstract-backed summary

Scene Graph Generation (SGG) unifies object localization and visual relationship reasoning by
predicting boxes and subject-predicate-object triples. Yet most pipelines treat SGG as a one-shot,
deterministic classification instead of a genuine progressive, generative task. We propose FlowSG,
which recasts SGG as continuous-time transport on a hybrid discrete-continuous state: starting from
a noised graph , the model progressively grows an image-conditioned scene graph through
constraint-aware refinements that jointly synthesize nodes (objects) and edges (predicates).
Specifically, we first leverage a VQ-VAE to quantize a scene graph (e.g., the continuous visual
features) into compact, predictable tokens; a graph Transformer then (i) predicts a conditional
velocity field to transport continuous geometry (boxes) and (ii) updates discrete posteriors for
categorical tokens (object features and predicate labels), coupling semantics and geometry via
flow-conditioned message aggregation. Training combines flow-matching losses for geometry with a
discrete-flow objective for tokens, yielding few-step inference and plug-and-play compatibility with
standard detectors/segmenters. Extensive experiments on VG and PSG under closed- and open-vocabulary
protocols show consistent gains in predicate R/mR and graph-level metrics, validating the mixed
discrete-continuous generative formulation over one-shot classification baselines, e.g., an average
improvement of about 3 points over the SOTA USG-Par.

## Key concepts

- [[concepts/flow-matching|Flow Matching]]
- [[concepts/partial-shape-matching|Partial Shape Matching]]
- [[concepts/video-generation|Video Generation]]
- [[concepts/visual-correspondence|Visual Correspondence]]

## Source note

- [[sources/0817 - Can We Build Scene Graphs, Not Classify Them? FlowSG - Progressive Image-Conditioned Scene Graph Generation with Flow Matching]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Hu, Xin, Qin, Ke, Yin, Wen, Li, Yuan-Fang, Li, Ming, He, Tao

