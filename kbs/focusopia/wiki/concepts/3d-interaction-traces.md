---
sources: [summaries/mu0-trace-world-model.md]
brief: Compact 3D motion paths capturing salient physical interactions.
---

# 3D Interaction Traces

## Definition
3D interaction traces are **smooth 3D trajectories of salient points involved in physical interaction**—for example hands, tools, objects, and contact regions. Instead of modeling every pixel or every low-level robot action, a system predicts how these key interaction points move through space over time.

## Why They Matter
This representation is useful because it:
- focuses on **physically meaningful motion** rather than dense appearance reconstruction
- avoids dependence on **embodiment-specific action labels**
- provides a compact interface that can transfer across robot bodies and task setups
- supports scalable pretraining from large and diverse video data

In the context of robot learning, 3D interaction traces act as a middle layer between raw video and robot actions: they are richer than simple 2D keypoints, but more transferable than direct action commands.

## Core Properties
- **3D**: traces live in world space, not only image space
- **Interaction-centric**: they emphasize objects and regions that matter for manipulation
- **Temporal**: they model motion over time, not static pose
- **Embodiment-agnostic**: they can be reused across different robots
- **Compact**: they reduce the burden of reconstructing full visual scenes

## In [[summaries/mu0-trace-world-model]]
The paper on $μ_0$ uses 3D interaction traces as the central world-model target. Its pipeline, **TraceExtract**, automatically builds trace supervision from video by:
- selecting keypoints
- constructing globally aligned traces
- associating motion segments with hierarchical language captions

The model then predicts future traces using a modular trace expert with **B-spline control points**. The resulting frozen world model can be paired with action experts for downstream robot embodiments.

## Relationship to Other Ideas
3D interaction traces connect several themes in robot learning and world modeling:
- [[world-models]] — they are a predictive state representation for dynamics
- [[robot-vla]] — they can support vision-language-action systems
- [[embodiment-agnostic-representation]] — they transfer across robot morphologies
- [[action-free-pretraining]] — they enable learning without action labels
- [[physical-general-intelligence]] — they may be a scalable building block for general physical reasoning

## Practical Intuition
A good way to think about 3D interaction traces is as a **motion sketch of manipulation**. If a person picks up a mug, opens a drawer, or uses a tool, the trace summarizes the important paths of the interacting parts. A model that learns these sketches can generalize better than one trained only to reproduce pixels or imitate a fixed robot action space.

## Open Questions
- How reliably can traces be extracted from noisy real-world video?
- Which interaction points should be selected for different tasks?
- How much geometry is needed for robust cross-embodiment transfer?
- Can traces serve as planning targets as well as training supervision?

## See Also
- [[summaries/mu0-trace-world-model]]
- [[world-models]]
- [[robot-vla]]
- [[embodiment-agnostic-representation]]
- [[action-free-pretraining]]
- [[physical-general-intelligence]]