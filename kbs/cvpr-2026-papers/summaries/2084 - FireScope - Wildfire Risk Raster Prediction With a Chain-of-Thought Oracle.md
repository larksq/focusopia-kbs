---
doc_type: short
full_text: sources/2084 - FireScope - Wildfire Risk Raster Prediction With a Chain-of-Thought Oracle.md
---

# 2084. FireScope: Wildfire Risk Raster Prediction With a Chain-of-Thought Oracle

**Source type:** CVPR 2026 accepted paper
**Paper title:** FireScope: Wildfire Risk Raster Prediction With a Chain-of-Thought Oracle
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Markov_FireScope_Wildfire_Risk_Raster_Prediction_With_a_Chain-of-Thought_Oracle_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Markov_FireScope_Wildfire_Risk_Raster_Prediction_With_a_Chain-of-Thought_Oracle_CVPR_2026_paper.pdf

## Abstract-backed summary

Predicting wildfire risk is a reasoning-intensive spatial problem that requires the integration of
visual, climatic, and geographic factors to infer continuous risk maps. Existing methods lack the
causal reasoning and multimodal understanding required for reliable generalization. We introduce
FireScope-Bench, a large-scale dataset and benchmark that couples Sentinel-2 imagery and climate
data with expert-defined risk rasters across the USA, and real wildfire events in Europe for
cross-continental evaluation. Building on this dataset, we propose FireScope, a VLM-based
reasoning-to-generation framework that learns from both reinforcement learning and visual
supervision to predict risk rasters with complementary reasoning traces. When trained in the USA and
tested in Europe, FireScope achieves substantial performance gains, while expert feedback and
automated analysis confirm that its reasoning traces are faithful and semantically meaningful. Our
findings demonstrate that reasoning can ground raster prediction models, improving both
generalization and interpretability. To our knowledge, this is the first framework to (1)
demonstrate that language-based reasoning can improve generalization in visual generation, (2)
propose a high-resolution wildfire risk model that can be applied across continents, and (3) enable
systematic studies of robust cross-continental generalization for multimodal fire risk models. We
believe that FireScope-Bench has the potential to serve as a foundation for advancing
reasoning-driven, interpretable and generalizable spatial modeling. Data and source code are
available at github.com/insait-institute/FireScope.

## Key concepts

- [[concepts/multimodal-large-language-models|Multimodal Large Language Models]]
- [[concepts/multimodal-reasoning|Multimodal Reasoning]]
- [[concepts/multimodal-safety|Multimodal Safety]]

## Source note

- [[sources/2084 - FireScope - Wildfire Risk Raster Prediction With a Chain-of-Thought Oracle]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Markov, Mario, Ailuro, Stefan, Van Gool, Luc, Schindler, Konrad, Paudel, Danda Pani

