---
doc_type: source
venue: ICRA 2026
paper_index: 891
---

# 0891. ASCENT: Transformer-Based Aircraft Trajectory Prediction in Non-Towered Terminal Airspace

## Provenance

- arXiv: http://arxiv.org/abs/2603.16550v1
- PDF: https://arxiv.org/pdf/2603.16550v1
- Authors: Alexander Prutsch, David Schinagl, Horst Possegger
- Local PDF: not downloaded

## Linked summary

- [[summaries/0891 - ASCENT - Transformer-Based Aircraft Trajectory Prediction in Non-Towered Terminal Airspace]]

## Concepts

- [[concepts/low-latency|Low Latency]]
- [[concepts/multi-modal|Multi Modal]]
- [[concepts/trajectory-planning|Trajectory Planning]]

## Abstract

Accurate trajectory prediction can improve General Aviation safety in non-towered terminal airspace,
where high traffic density increases accident risk. We present ASCENT, a lightweight
transformer-based model for multi-modal 3D aircraft trajectory forecasting, which integrates
domain-aware 3D coordinate normalization and parameterized predictions. ASCENT employs a
transformer-based motion encoder and a query-based decoder, enabling the generation of diverse
maneuver hypotheses with low latency. Experiments on the TrajAir and TartanAviation datasets
demonstrate that our model outperforms prior baselines, as the encoder effectively captures motion
dynamics and the decoder aligns with structured aircraft traffic patterns. Furthermore, ablation
studies confirm the contributions of the decoder design, coordinate-frame modeling, and
parameterized outputs. These results establish ASCENT as an effective approach for real-time
aircraft trajectory prediction in non-towered terminal airspace.

