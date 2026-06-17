---
doc_type: short
full_text: sources/1402 - E$^2$-SCI - Elastic Edge-Cloud Speculative Decoding via Credit Inertia.md
---

# 1402. E$^2$-SCI: Elastic Edge-Cloud Speculative Decoding via Credit Inertia

**Source type:** CVPR 2026 accepted paper
**Paper title:** E$^2$-SCI: Elastic Edge-Cloud Speculative Decoding via Credit Inertia
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Li_E2-SCI_Elastic_Edge-Cloud_Speculative_Decoding_via_Credit_Inertia_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Li_E2-SCI_Elastic_Edge-Cloud_Speculative_Decoding_via_Credit_Inertia_CVPR_2026_paper.pdf

## Abstract-backed summary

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

## Key concepts

- [[concepts/autoregressive-image-generation|Autoregressive Image Generation]]

## Source note

- [[sources/1402 - E$^2$-SCI - Elastic Edge-Cloud Speculative Decoding via Credit Inertia]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Li, Senyao, Wang, Haozhao, Jiang, Zhaobai, Jin, Zhanbo, Fan, Hao, Li, Ruixuan

