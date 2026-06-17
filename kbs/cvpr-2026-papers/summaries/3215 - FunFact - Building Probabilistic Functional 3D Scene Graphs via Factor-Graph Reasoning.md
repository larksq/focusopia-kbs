---
doc_type: short
full_text: sources/3215 - FunFact - Building Probabilistic Functional 3D Scene Graphs via Factor-Graph Reasoning.md
---

# 3215. FunFact: Building Probabilistic Functional 3D Scene Graphs via Factor-Graph Reasoning

**Source type:** CVPR 2026 accepted paper
**Paper title:** FunFact: Building Probabilistic Functional 3D Scene Graphs via Factor-Graph Reasoning
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Fu_FunFact_Building_Probabilistic_Functional_3D_Scene_Graphs_via_Factor-Graph_Reasoning_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Fu_FunFact_Building_Probabilistic_Functional_3D_Scene_Graphs_via_Factor-Graph_Reasoning_CVPR_2026_paper.pdf

## Abstract-backed summary

Recent work in 3D scene understanding is moving beyond purely spatial analysis toward functional
scene understanding. However, existing methods often consider functional relationships between
object pairs in isolation, failing to capture the scene-wide interdependence that humans use to
resolve ambiguity. We introduce FunFact, a framework for constructing probabilistic open-vocabulary
functional 3D scene graphs from posed RGB-D images. FunFact first builds an object- and part-centric
3D map and uses foundation models to propose semantically plausible functional relations. These
candidates are converted into factor graph variables and constrained by both LLM-derived
common-sense priors and geometric priors. This formulation enables joint probabilistic inference
over all functional edges and their marginals, yielding substantially better calibrated confidence
scores. To benchmark this setting, we introduce FunThor, a synthetic dataset based on AI2-THOR with
part-level geometry and rule-based functional annotations. Experiments on SceneFun3D, FunGraph3D,
and FunThor show that FunFact improves node and relation discovery recall and significantly reduces
calibration error for ambiguous relations, highlighting the benefits of holistic probabilistic
modeling for functional scene understanding. See our project page at
https://funfact-scenegraph.github.io/.

## Key concepts

- [[concepts/multimodal-large-language-models|Multimodal Large Language Models]]
- [[concepts/open-vocabulary-3d-scene-understanding|Open-Vocabulary 3D Scene Understanding]]
- [[concepts/spatial-reasoning|Spatial Reasoning]]
- [[concepts/vision-language-models|Vision-Language Models]]

## Source note

- [[sources/3215 - FunFact - Building Probabilistic Functional 3D Scene Graphs via Factor-Graph Reasoning]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Fu, Zhengyu, Zurbrügg, René, Qu, Kaixian, Pollefeys, Marc, Hutter, Marco, Blum, Hermann, Bauer, Zuria

