---
sources: [summaries/manual-source.md]
brief: Geometry cues injected over time to improve streaming 3D understanding.
# focusopia graphify managed start
focusopia_clusters:
  - kgc-2026-06-10-2230
focusopia_cluster_tags:
  - focusopia/cluster/incremental-geometry-priors-2230
focusopia_graph_run: manual-scholar-digest-2026-06-15
# focusopia graphify managed end
tags:
  - focusopia/cluster/incremental-geometry-priors-2230
---

# Incremental Geometry Priors

## Concept
**Incremental geometry priors** are geometry signals that are added to a model progressively as new observations arrive, rather than requiring a fully observed scene up front. The idea is to keep spatial understanding aligned with the evolving stream of visual input, so the model can reason about 3D structure in real time.

In the source document [[summaries/manual-source]], this concept appears in **Stream3D-VLM**, where geometry priors are incrementally injected into the visual stream through a lightweight **Visual-Spatial Feature Integration (VSFI)** module.

## Why it matters
Traditional 3D multimodal models often assume offline access to complete scenes or pre-cut video clips. That makes them less suitable for:

- live robot perception
- streaming video understanding
- long-horizon interactive reasoning

Incremental geometry priors help bridge this gap by letting the system update its spatial beliefs continuously as new frames arrive. This supports [[concepts/streaming-perception]], [[concepts/3d-spatial-understanding]], and eventually [[concepts/physical-general-intelligence]] in embodied settings.

## Key properties

### 1. Temporal alignment
Geometry priors are added in sync with incoming observations, so the model can preserve a consistent evolving view of the scene.

### 2. Lightweight integration
The source describes a VSFI module that injects spatial priors without requiring a heavy architectural overhaul.

### 3. Compatibility with streaming control
Incremental geometry priors work alongside autoregressive streaming control, where the model also learns when to respond during input processing.

### 4. Efficiency at long context
The same system pairs these priors with **Geometry-Adaptive Voxel Compression (GAVC)** to reduce decoding overhead for long streams.

## In the source document
Stream3D-VLM uses incremental geometry priors to improve online 3D spatial understanding from streaming video. The approach is part of a larger pipeline that also includes:

- autoregressive streaming control
- geometry-aware feature fusion
- efficient token compression
- large-scale synthetic training data for streaming 3D QA

The reported result is stronger performance on online and offline 3D reasoning, grounding, and understanding tasks.

## Related concepts
- [[concepts/streaming-perception]]
- [[concepts/3d-spatial-understanding]]
- [[concepts/streaming-vision-language-models]]
- [[concepts/voxel-compression]]
- [[concepts/robot-vla]]
- [[summaries/manual-source]]

## Summary
Incremental geometry priors are a way to continuously feed evolving spatial structure into a model so it can understand 3D scenes in real time rather than only after full observation.