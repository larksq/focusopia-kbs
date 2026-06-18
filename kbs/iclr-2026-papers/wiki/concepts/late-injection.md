---
sources: [summaries/0040 - HiDrop - Hierarchical Vision Token Reduction in MLLMs via Late Injection, Concave Pyramid Pruning, and Early Exit.md]
brief: Inject visual tokens only when active multimodal fusion begins.
---

# Late Injection

Late Injection is a multimodal efficiency strategy that delays the introduction of visual tokens until the point in an [[concepts/multimodal-large-language-models|MLLM]] where visual and textual features begin to actively fuse.

## Core idea

Instead of feeding image tokens through every early layer, Late Injection skips passive shallow layers and inserts visual tokens only when the model is expected to use them meaningfully. The goal is to avoid spending compute on layers that do not contribute much to multimodal reasoning.

## Why it matters

In the HiDrop paper, Late Injection is presented as the first step in a broader hierarchical token-reduction framework. The authors argue that many vision tokens are processed too early and too often in conventional MLLMs. By postponing injection, the model can preserve performance while reducing unnecessary computation.

This makes Late Injection especially relevant to:
- [[concepts/vision-token-pruning]]
- [[concepts/model-efficiency]]
- [[concepts/attention-computation]]
- [[concepts/early-exit]]

## How it works in HiDrop

In [[summaries/0040 - HiDrop - Hierarchical Vision Token Reduction in MLLMs via Late Injection, Concave Pyramid Pruning, and Early Exit]], Late Injection is paired with:
- **Concave Pyramid Pruning** to progressively reduce vision tokens across deeper layers
- **Early Exit** to stop further pruning when the remaining tokens are sufficiently refined

Together, these mechanisms reflect the paper’s broader claim that multimodal layers are hierarchical rather than uniform.

## Key intuition

Late Injection assumes that:
- early layers are often mostly passive for visual-token processing
- active multimodal fusion begins later in the network
- compute can be saved by aligning token entry with that active fusion region

This makes token reduction more adaptive and structurally informed than fixed pruning schedules.

## Related pages

- [[summaries/0040 - HiDrop - Hierarchical Vision Token Reduction in MLLMs via Late Injection, Concave Pyramid Pruning, and Early Exit]]
- [[concepts/multimodal-large-language-models]]
- [[concepts/vision-token-pruning]]
- [[concepts/early-exit]]
- [[concepts/model-efficiency]]