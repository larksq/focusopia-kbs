---
doc_type: short
full_text: sources/2903 - SIR - Structured Image Representations for Explainable Robot Learning.md
---

# 2903. SIR: Structured Image Representations for Explainable Robot Learning

**Source type:** CVPR 2026 accepted paper
**Paper title:** SIR: Structured Image Representations for Explainable Robot Learning
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Mattes_SIR_Structured_Image_Representations_for_Explainable_Robot_Learning_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Mattes_SIR_Structured_Image_Representations_for_Explainable_Robot_Learning_CVPR_2026_paper.pdf

## Abstract-backed summary

Existing robot policies based on learned visual embeddings lack explicit structure and are sensitive
to visual distractions.Thus, the representations that drive their behaviour are often opaque, making
their decision-making process difficult to interpret.To address this, we introduce Structured Image
Representation, a method that leverages Scene Graphs as an intermediate representation for robot
policy learning.Our approach first constructs a fully connected graph, using 2D or 3D image-derived
features as initial node representations. Then, a module learns to sparsify this graph end-to-end,
creating a minimal, task-relevant sub-graph that is passed to the action generation model.This
process makes our model intrinsically explainable.Evaluations on RoboCasa show that our sparse graph
policies outperform image-based baselines on average with 19.5% vs 14.81% success rate.We also
demonstrate that our graph-based representations are significantly more robust to distractor
objects, showing almost no performance degradation, as opposed to image representations.Most
importantly, we show that the learned sparse graphs are a powerful tool for introspection.By
analysing when the model's sub-graph deviates from human expectation, such as by including
distractor nodes or omitting key objects, we successfully uncover dataset biases, including spurious
correlations and positional biases.

## Key concepts

- [[concepts/world-models|World Models]]

## Source note

- [[sources/2903 - SIR - Structured Image Representations for Explainable Robot Learning]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Mattes, Paul, Schwab, Jan, Bosch, Jens, Li, Maximilian Xiling, Blank, Nils, Tang, Minh-Trung, Haberland, Moritz, Lioutikov, Rudolf

