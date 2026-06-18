---
doc_type: short
full_text: sources/0040 - HiDrop - Hierarchical Vision Token Reduction in MLLMs via Late Injection, Concave Pyramid Pruning, and Early Exit.md
---

# HiDrop: Hierarchical Vision Token Reduction in MLLMs via Late Injection, Concave Pyramid Pruning, and Early Exit

**Source:** ICLR 2026 Poster paper by Hao Wu, Yingqi Fan, Dai Jinyang, Junlong Tong, Yunpu Ma, and Xiaoyu Shen.  
**Links:** [OpenReview](https://openreview.net/forum?id=2baJBgfr9S) · [PDF](https://openreview.net/pdf/e620a85a9600bcae25662255daeab9a1fe7a8a2f.pdf)

## Overview
HiDrop is a framework for reducing the cost of vision token processing in [[concepts/multimodal-large-language-models|MLLMs]] by aligning token reduction with the hierarchical behavior of multimodal fusion layers. Instead of applying a fixed pruning schedule throughout the model, it introduces **late injection**, **concave pyramid pruning**, and **early exit** to preserve performance while removing most visual tokens.

## Main idea
The paper argues that existing progressive vision token pruning methods often treat shallow layers as if they contribute equally to multimodal fusion. HiDrop instead observes that many shallow layers are mostly passive, while active fusion starts later. Based on this, it reorganizes when and where visual tokens enter the network and how aggressively they are pruned over depth.

## Key contributions

### 1) Late Injection
HiDrop bypasses passive early layers and injects visual tokens only at the point where active fusion begins. This avoids wasting compute on layers that do not meaningfully transform the vision stream.

### 2) Concave Pyramid Pruning
Rather than using a uniform pruning ratio, HiDrop applies a **concave** pruning schedule across middle and deep layers. The pruning pattern is designed to reflect the changing importance of tokens as fusion deepens.

### 3) Early Exit
The framework can stop pruning dynamically once the remaining vision tokens are sufficiently refined, reducing unnecessary computation in later stages.

### 4) Efficient implementation
To make pruning practical, HiDrop includes:
- **Persistent positional encoding** to preserve token identity across pruning steps
- **FlashAttention-compatible token selection** to remain hardware-friendly
- **Parallel decoupling of vision computation** to avoid hidden overhead from dynamic token handling

## Optimization strategy
The method is optimized using:
- an **inter-layer similarity measure** to guide pruning decisions
- a **differentiable top-k operator** for token selection during training

## Findings
The paper reports that HiDrop can:
- compress about **90% of visual tokens**
- **match original model performance**
- speed up training by **1.72×**

These results suggest that large efficiency gains are possible when token reduction is matched to the actual structure of multimodal fusion rather than applied uniformly.

## Why it matters
HiDrop is important for [[concepts/vision-token-pruning|vision token pruning]] and efficient [[concepts/multimodal-large-language-models|MLLM]] design because it reframes token reduction as a hierarchical problem. The paper’s central insight is that multimodal layers are not uniform, so efficiency methods should respect the model’s internal division of labor.

## Related concepts
- [[concepts/vision-token-pruning]]
- [[concepts/multimodal-large-language-models]]
- [[concepts/model-efficiency]]
- [[concepts/early-exit]]
- [[concepts/attention-computation]]

## Source note
This summary is based on an accepted ICLR 2026 OpenReview paper. The paper title and source links have been preserved for traceability.

## Related Concepts
- [[concepts/late-injection]]
- [[concepts/accuracy-cost-tradeoffs]]
- [[concepts/adaptive-compute]]
- [[concepts/multi-modal-learning]]
- [[concepts/modality-aware-attention]]
- [[concepts/model-decomposition]]
- [[concepts/transformer-theory]]
