---
doc_type: source
venue: ICRA 2026
paper_index: 720
---

# 0720. Failure Identification in Imitation Learning Via Statistical and Semantic Filtering

## Provenance

- arXiv: http://arxiv.org/abs/2604.13788v1
- PDF: https://arxiv.org/pdf/2604.13788v1
- Authors: Quentin Rolland, Fabrice Mayran de Chamisso, Jean-Baptiste Mouret
- Local PDF: not downloaded

## Linked summary

- [[summaries/0720 - Failure Identification in Imitation Learning Via Statistical and Semantic Filtering]]

## Concepts

- [[concepts/but-remain|But Remain]]
- [[concepts/semantic-information|Semantic Information]]
- [[concepts/semantic-understanding|Semantic Understanding]]
- [[concepts/spatio-temporal|Spatio Temporal]]

## Abstract

Imitation learning (IL) policies in robotics deliver strong performance in controlled settings but
remain brittle in real-world deployments: rare events such as hardware faults, defective parts,
unexpected human actions, or any state that lies outside the training distribution can lead to
failed executions. Vision-based Anomaly Detection (AD) methods emerged as an appropriate solution to
detect these anomalous failure states but do not distinguish failures from benign deviations. We
introduce FIDeL (Failure Identification in Demonstration Learning), a policy-independent failure
detection module. Leveraging recent AD methods, FIDeL builds a compact representation of nominal
demonstrations and aligns incoming observations via optimal transport matching to produce anomaly
scores and heatmaps. Spatio-temporal thresholds are derived with an extension of conformal
prediction, and a Vision-Language Model (VLM) performs semantic filtering to discriminate benign
anomalies from genuine failures. We also introduce BotFails, a multimodal dataset of real-world
tasks for failure detection in robotics. FIDeL consistently outperforms state-of-the-art baselines,
yielding +5.30% percent AUROC in anomaly detection and +17.38% percent failure-detection accuracy on
BotFails compared to existing methods.

