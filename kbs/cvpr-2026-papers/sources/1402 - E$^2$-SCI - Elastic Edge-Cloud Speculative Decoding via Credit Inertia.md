---
doc_type: source
venue: CVPR 2026
paper_index: 1402
---

# 1402. E$^2$-SCI: Elastic Edge-Cloud Speculative Decoding via Credit Inertia

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Li_E2-SCI_Elastic_Edge-Cloud_Speculative_Decoding_via_Credit_Inertia_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Li_E2-SCI_Elastic_Edge-Cloud_Speculative_Decoding_via_Credit_Inertia_CVPR_2026_paper.pdf
- Authors: Li, Senyao, Wang, Haozhao, Jiang, Zhaobai, Jin, Zhanbo, Fan, Hao, Li, Ruixuan
- Local PDF: not downloaded

## Linked summary

- [[summaries/1402 - E$^2$-SCI - Elastic Edge-Cloud Speculative Decoding via Credit Inertia]]

## Concepts

- [[concepts/autoregressive-image-generation|Autoregressive Image Generation]]

## Abstract

In edge-cloud environments, efficiency of speculative decoding is heavily constrained by uplink
transmission and cloud-side verification. In this work, we identify a phenomenon we term credit
inertia, where acceptance rates of adjacent token windows exhibit strong temporal consistency.
Tokens following recently well-performing windows are likely to pass verification, whereas tokens
following poorly performing windows are likely to fail. Motivated by this observation, we propose
E^2-SCI, an elastic edge-cloud speculative decoding framework that dynamically adjusts draft token
verification thresholds based on recent historical performance. This adaptive mechanism allows
system to be more permissive for windows with strong historical performance and stricter for windows
with weak performance, effectively leveraging temporal consistency to reduce overall latency. We
further introduce Progressive Lookahead Concurrency (PLC), which pipelines draft generation and
verification asynchronously to hide latency. Experiments across multiple benchmarks show that
E^2-SCI achieves over 9.4 tokens/s on DeepSeek-R1-Distill-Qwen (1.5B/32B), delivering an 88.5% speed
improvement over FSD baseline while maintaining accuracy. Notably, E^2-SCI integrates seamlessly
with existing frameworks, demonstrating broad applicability and superior efficiency-quality
trade-offs.

