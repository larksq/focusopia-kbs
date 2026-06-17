---
doc_type: short
full_text: sources/1179 - CERNet - Class-Embedding Predictive-Coding RNN for Unified Robot Motion, Recognition, and Confidence Estimation.md
---

# 1179. CERNet: Class-Embedding Predictive-Coding RNN for Unified Robot Motion, Recognition, and Confidence Estimation

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** CERNet: Class-Embedding Predictive-Coding RNN for Unified Robot Motion, Recognition, and Confidence Estimation
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2512.07041v2
- PDF: https://arxiv.org/pdf/2512.07041v2

## Abstract-backed summary

Robots interacting with humans must not only generate learned movements in real-time, but also infer
the intent behind observed behaviors and estimate the confidence of their own inferences. This paper
proposes a unified model that achieves all three capabilities within a single hierarchical
predictive-coding recurrent neural network (PC-RNN) equipped with a class embedding vector, CERNet,
which leverages a dynamically updated class embedding vector to unify motor generation and
recognition. The model operates in two modes: generation and inference. In the generation mode, the
class embedding constrains the hidden state dynamics to a class-specific subspace; in the inference
mode, it is optimized online to minimize prediction error, enabling real-time recognition. Validated
on a humanoid robot across 26 kinesthetically taught alphabets, our hierarchical model achieves 76%
lower trajectory reproduction error than a parameter-matched single-layer baseline, maintains motion
fidelity under external perturbations, and infers the demonstrated trajectory class online with 68%
Top-1 and 81% Top-2 accuracy. Furthermore, internal prediction errors naturally reflect the model's
confidence in its recognition. This integration of robust generation, real-time recognition, and
intrinsic uncertainty estimation within a compact PC-RNN framework offers a compact and extensible
approach to motor memory in physical robots, with potential applications in intent-sensitive
human-robot collaboration.

## Key concepts

- [[concepts/aerial-robot|Aerial Robot]]
- [[concepts/neural-network|Neural Network]]
- [[concepts/robot-collaboration|Robot Collaboration]]
- [[concepts/state-estimation|State Estimation]]

## Source note

- [[sources/1179 - CERNet - Class-Embedding Predictive-Coding RNN for Unified Robot Motion, Recognition, and Confidence Estimation]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Hiroki Sawada, Alexandre Pitti, Mathias Quoy

