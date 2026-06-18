---
sources: [summaries/0040 - HiDrop - Hierarchical Vision Token Reduction in MLLMs via Late Injection, Concave Pyramid Pruning, and Early Exit.md]
brief: Reducing vision tokens to cut MLLM compute while preserving accuracy.
---

# Vision Token Pruning

Vision token pruning is a family of methods for reducing the number of visual tokens processed by a [[concepts/multimodal-large-language-models|multimodal large language model (MLLM)]], with the goal of lowering compute, memory use, and latency while keeping task performance as close as possible to the original model.

## What it is

In MLLMs, images are often converted into many patch-level or region-level tokens before being fused with text. This creates a large computational burden, especially because attention cost grows quickly with sequence length. Vision token pruning addresses this by selecting only the most useful visual tokens and discarding the rest.

## Why it matters

The main motivation is efficiency:

- fewer tokens means lower attention cost
- lower cost can improve training and inference speed
- reduced memory use can make larger multimodal models more practical
- selective retention can preserve the information that matters most for reasoning and generation

This is especially important for [[concepts/model-efficiency]] in vision-language systems, where visual sequences can be much longer than textual ones.

## Common strategies

Vision token pruning methods typically vary along a few axes:

### Static pruning
A fixed number or fraction of tokens is removed at predefined points. This is simple, but it may ignore the changing importance of tokens across layers.

### Dynamic pruning
The model decides which tokens to keep based on the input or internal activations. This is more adaptive, but can introduce control overhead.

### Progressive pruning
Tokens are gradually reduced across layers instead of removed all at once. This tries to preserve information while steadily lowering compute.

### Early exit or stopping rules
Some methods stop pruning once the token set is sufficiently compressed or the remaining tokens are deemed adequate for downstream processing.

## Key challenge

A central challenge is choosing *which* tokens to remove without hurting accuracy. Visual tokens are not uniformly useful: some encode salient objects, while others carry redundant background or intermediate information. Good pruning methods therefore need a notion of token importance, layer hierarchy, and fusion dynamics.

## HiDrop as an example

The paper [[summaries/0040 - HiDrop - Hierarchical Vision Token Reduction in MLLMs via Late Injection, Concave Pyramid Pruning, and Early Exit]] provides a strong example of modern vision token pruning. Its main idea is that pruning should follow the true hierarchy of multimodal fusion rather than apply the same schedule everywhere.

HiDrop contributes several concepts that are useful for understanding the field:

- **Late Injection**: visual tokens are introduced where active fusion begins, instead of passing through passive shallow layers
- **Concave Pyramid Pruning**: pruning becomes more aggressive in a layer-dependent way rather than following a rigid rule
- **Early Exit**: token reduction can stop dynamically when enough compression has been achieved
- **Practical efficiency**: the system is engineered to avoid hidden overhead from token selection

The paper reports that this approach can remove about 90% of visual tokens while maintaining performance and speeding up training.

## Design principles

Effective vision token pruning often follows these principles:

- preserve semantically important tokens
- align pruning with model depth and fusion behavior
- avoid introducing overhead that cancels out the savings
- keep the method compatible with efficient attention implementations
- make token selection stable and trainable

## Related concepts

- [[concepts/multimodal-large-language-models]]
- [[concepts/model-efficiency]]
- [[concepts/early-exit]]
- [[concepts/attention-computation]]
- [[summaries/0040 - HiDrop - Hierarchical Vision Token Reduction in MLLMs via Late Injection, Concave Pyramid Pruning, and Early Exit]]

## Further reading

See the HiDrop summary for a concrete hierarchical pruning design and empirical evidence that large visual-token reductions can be achieved without sacrificing performance.