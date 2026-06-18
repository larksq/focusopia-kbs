---
sources: [summaries/0018 - Unlocking the Potential of Weighting Methods in Federated Learning Through Communication Compression.md]
brief: Reducing communication cost in distributed learning by compressing updates.
---

# Communication Compression

**Communication compression** is a set of techniques that reduce the amount of data exchanged between clients and servers in distributed and federated learning systems, typically by sending smaller, quantized, sparsified, or otherwise encoded updates instead of full-precision model information.

## What it addresses

In [[concepts/federated_learning]], communication often becomes the main bottleneck even when local computation is cheap. Compression aims to improve scalability by lowering bandwidth usage, reducing latency, and making iterative optimization more practical across slow or constrained networks.

## Common forms

- **Quantization:** represent updates with fewer bits.
- **Sparsification:** transmit only selected coordinates or gradients.
- **Sketching / encoding:** use compact representations of updates.
- **Error compensation:** correct information lost from previous compressed rounds.

## Why it matters

Compression is especially important when training is distributed across many clients or devices. It can make optimization methods feasible in settings where frequent full-precision communication would be too expensive.

## Connection to weighting methods

The paper [[summaries/0018 - Unlocking the Potential of Weighting Methods in Federated Learning Through Communication Compression]] shows how compression can be integrated into **weighting methods** for federated optimization. The key idea is that weighting methods already provide strong iteration-efficiency in heterogeneous settings, but they do not directly solve the communication bottleneck. By adding compression, the method keeps its optimization benefits while improving communication efficiency.

## Theoretical role in the source paper

In the source paper, communication compression is analyzed in a **convex optimization** framework and supported for both **exact** and **stochastic oracles**. This demonstrates that compression can be incorporated into a rigorous convergence analysis rather than treated only as an engineering trick.

## Related concepts

- [[concepts/federated_learning]]
- [[concepts/weighting_methods]]
- [[concepts/convex_optimization]]
- [[concepts/stochastic_optimization]]
- [[summaries/0018 - Unlocking the Potential of Weighting Methods in Federated Learning Through Communication Compression]]