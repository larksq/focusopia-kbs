---
doc_type: short
full_text: sources/0007 - Test-Time Accuracy-Cost Control in Neural Simulators via Recurrent-Depth.md
---

# Test-Time Accuracy-Cost Control in Neural Simulators via Recurrent-Depth

## Source
- **Paper title:** Test-Time Accuracy-Cost Control in Neural Simulators via Recurrent-Depth
- **OpenReview:** https://openreview.net/forum?id=U2j9ZNgHqw
- **PDF:** https://openreview.net/pdf/f1dce7f1039e3a9dab4ddb5f4b89f9beb04a43ad.pdf
- **Venue:** ICLR 2026 Poster
- **Area:** Applications to physical sciences
- **Authors:** Harris Abdul Majid, Pietro Sittoni, Francesco Tudisco
- **Keywords:** Neural Simulator, Recurrent Depth, AI4Simulation

## Summary
This paper introduces **Recurrent-Depth Simulator (RecurrSim)**, an architecture-agnostic framework that gives users explicit **test-time control over the accuracy-cost trade-off** in neural simulators. Instead of retraining or redesigning a model, RecurrSim exposes the number of recurrent iterations **K** as a knob: smaller K enables faster and cheaper approximate simulations, while larger K improves accuracy for more demanding use cases.

The core idea is to adapt a recurrent refinement process to simulator inference so that compute can be allocated dynamically at deployment time. This makes RecurrSim a practical fit for scientific computing workflows where the value of higher fidelity must be balanced against runtime and memory constraints. The paper positions this as a neural analogue of classical numerical methods, where better resolution or higher order generally comes at higher cost.

## Key ideas
- **Explicit test-time control:** Users choose the compute budget by setting the recurrent depth **K**.
- **No retraining required:** The method works without architectural redesign or task-specific retraining.
- **Architecture-agnostic:** The approach is presented as broadly compatible with different simulator backbones.
- **Scientific-computing framing:** The method mirrors the standard accuracy-versus-cost trade-offs found in numerical methods.
- **Adaptive-compute alternative:** RecurrSim is compared against other adaptive-compute approaches such as **Deep Equilibrium** models and diffusion-based methods.

## Main findings
- On fluid dynamics benchmarks including **Burgers**, **Korteweg-de Vries**, and **Kuramoto-Sivashinsky**, RecurrSim produces physically faithful long-horizon simulations even under low-compute settings.
- On large-scale **3D compressible Navier-Stokes** simulations with **262k points**, a **0.8B parameter RecurrFNO** outperforms **1.6B parameter** baselines while using **13.5% less training memory**.
- Across experiments, RecurrSim offers better accuracy-cost trade-offs than competing adaptive-compute approaches.
- The framework appears to generalize across model families:
  - **RecurrViT** reduces error accumulation by **90%** compared with standard Vision Transformers on **Active Matter**.
  - **RecurrUPT** matches UPT performance on **ShapeNet-Car** while using **44% fewer parameters**.

## Interpretation
RecurrSim reframes simulator quality as something that can be tuned **at inference time**, not only during training. That makes it especially useful for workflows with changing requirements, such as exploratory runs, real-time control, and offline high-accuracy studies. The paper suggests that recurrence depth can act as a general-purpose compute dial for neural simulators, similar in spirit to numerical refinement in classical solvers.

## Why it matters
- Supports **deployment-time flexibility** in scientific simulation.
- Helps make neural simulators more practical for **multi-budget workloads**.
- Suggests a simple mechanism for trading off speed and fidelity without retraining.
- Strengthens the case for neural simulators in **physics, chemistry, and biology** applications.

## Related concepts
- [[concepts/accuracy-cost-tradeoffs]]
- [[concepts/neural-simulators]]
- [[concepts/recurrent-depth]]
- [[concepts/adaptive-compute]]
- [[concepts/scientific-simulation]]

## Notes
- The paper emphasizes **test-time** control rather than training-time compression.
- The strongest claim is not a new simulator backbone, but a **general control mechanism** that can wrap existing ones.
- The results highlight both **efficiency gains** and **accuracy preservation** across several benchmark families.

## Related Concepts
- [[concepts/task-conditioned-control]]
- [[concepts/model-decomposition]]
- [[concepts/loss-design]]
- [[concepts/task-weighting]]
