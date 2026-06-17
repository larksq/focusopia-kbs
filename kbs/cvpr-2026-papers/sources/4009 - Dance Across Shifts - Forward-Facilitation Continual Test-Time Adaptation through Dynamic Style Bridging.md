---
doc_type: source
venue: CVPR 2026
paper_index: 4009
---

# 4009. Dance Across Shifts: Forward-Facilitation Continual Test-Time Adaptation through Dynamic Style Bridging

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Zhu_Dance_Across_Shifts_Forward-Facilitation_Continual_Test-Time_Adaptation_through_Dynamic_Style_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Zhu_Dance_Across_Shifts_Forward-Facilitation_Continual_Test-Time_Adaptation_through_Dynamic_Style_CVPR_2026_paper.pdf
- Authors: Zhu, Zhilin, Wang, Yabin, Ma, Zhiheng, Song, Yaguang, Wang, Yaowei, Hong, Xiaopeng
- Local PDF: not downloaded

## Linked summary

- [[summaries/4009 - Dance Across Shifts - Forward-Facilitation Continual Test-Time Adaptation through Dynamic Style Bridging]]

## Concepts

- [[concepts/domain-adaptation|Domain Adaptation]]
- [[concepts/test-time-adaptation|Test-Time Adaptation]]
- [[concepts/unsupervised-domain-adaptation|Unsupervised Domain Adaptation]]
- [[concepts/vision-foundation-models|Vision Foundation Models]]

## Abstract

Continual Test-Time Adaptation (CTTA) aims to empower perception systems to handle dynamic
distribution shifts encountered after deployment. Existing methods predominantly follow a
backward-alignment paradigm, which rigidly aligns incoming data with supervisory surrogates derived
from the source domain. Consequently, they struggle with unreliable supervision and evolving
distribution shifts. To overcome these limitations, we introduce a novel forward-facilitation
paradigm through a method termed Dynamic Style Bridging. Prior to deployment, we construct a compact
knowledge base of generated class exemplars. During test time, to mitigate inherent generative bias
and adapt these proxies to incoming data, we propose a multi-level bridging mechanism. This
mechanism dynamically injects the proxies with incoming data styles at the input, statistical, and
representation levels, while preserving the original semantics of the proxies. These high-fidelity
proxies are then used to provide reliable, on-demand supervisory signals, enabling stable adaptation
under continual shifts. Extensive experiments across standard CTTA benchmarks demonstrate that our
method achieves consistent and substantial improvements over recent state-of-the-art approaches.
Code is available at https://github.com/z1358/DAS.

