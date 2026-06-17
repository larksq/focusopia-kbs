---
doc_type: short
full_text: sources/c3ache-chunk-cache.md
# focusopia graphify managed start
focusopia_clusters:
  - kgc-2026-06-10-2167
focusopia_cluster_tags:
  - focusopia/cluster/c3ache-chunk-cache-2167
focusopia_graph_run: manual-scholar-digest-2026-06-15
# focusopia graphify managed end
tags:
  - focusopia/cluster/c3ache-chunk-cache-2167
---

# C3ache Chunk Cache

## Overview

This summary covers **C$^3$ache: Accelerating World Action Models with Cross Inference Chunk Cache** by Weisen Zhao, Lam Nguyen, Zhicong Lu, and Yuzhang Shang.

The paper addresses a key bottleneck in [[concepts/world-action-models]]: although World Action Models (WAMs) generalize better than standard [[concepts/vision-language-action-policies]] because they learn from abundant unlabeled video, they are expensive to run at inference time. C$^3$ache is a **training-free acceleration method** that reuses computation **across inference chunks**, not just within a single chunk.

## Main idea

WAM inference is organized into multiple chunks, and each chunk requires iterative denoising. Prior acceleration methods cache intermediate computation only inside one chunk’s denoising trajectory. This paper shows that there is another major source of redundancy: **residuals at the same denoising step are often highly correlated across adjacent chunks** when the robot behavior is smooth.

C$^3$ache exploits this by caching residuals from one chunk and reusing them in later chunks at the same denoising step. This makes it a form of [[concepts/inference-caching]] tailored to sequential robot control.

## Findings

- Cross-chunk redundancy is substantial and was overlooked by earlier methods.
- Residuals across chunks can be reused effectively when the robot executes smooth behaviors.
- The method is **training-free**, so it can be applied without retraining the model.
- On benchmarks using a Fast-WAM backbone, C$^3$ache achieves up to **2.5× faster wall-clock inference**.
- The reported speedup comes with **negligible degradation in task success rate**.

## Why it matters

This work suggests that efficient robot policy execution can benefit not only from better model architectures, but also from smarter inference-time reuse strategies. For systems built around long-horizon action generation, cross-chunk caching may be an important design pattern for scalable deployment.

## Key concepts

- [[concepts/world-action-models]]
- [[concepts/inference-caching]]
- [[concepts/robot-policy-inference]]
- [[concepts/fast-wam]]
- [[concepts/smooth-behavior-reuse]]

## Takeaway

C$^3$ache shows that WAM inference can be accelerated by reusing denoising residuals across chunks, delivering large speedups with little to no loss in performance.

## Related Concepts
- [[concepts/cross-chunk-caching]]
- [[concepts/temporal-block-action-generation]]
- [[concepts/hardware-efficient-robot-inference]]
- [[concepts/portable-robot-inference-runtimes]]
- [[concepts/inference-as-infrastructure]]
- [[concepts/masked-discrete-diffusion]]
- [[concepts/physical-orchestration]]
- [[concepts/motion-grounding]]
