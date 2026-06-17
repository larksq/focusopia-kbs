---
doc_type: short
full_text: sources/1159 - SeD-UD - An Influence-Driven and Hierarchically-Decoupled Information Bottleneck for Multimodal Intent Recognition.md
---

# 1159. SeD-UD: An Influence-Driven and Hierarchically-Decoupled Information Bottleneck for Multimodal Intent Recognition

**Source type:** CVPR 2026 accepted paper
**Paper title:** SeD-UD: An Influence-Driven and Hierarchically-Decoupled Information Bottleneck for Multimodal Intent Recognition
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Li_SeD-UD_An_Influence-Driven_and_Hierarchically-Decoupled_Information_Bottleneck_for_Multimodal_Intent_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Li_SeD-UD_An_Influence-Driven_and_Hierarchically-Decoupled_Information_Bottleneck_for_Multimodal_Intent_CVPR_2026_paper.pdf

## Abstract-backed summary

Multimodal intent recognition (MIR) is hindered by substantial redundancy and noise originating from
text, speech, and visual inputs, which weakens feature distinctiveness and ultimately harms
recognition performance. Although recent approaches based on the information bottleneck (IB)
principle mitigate this issue via feature compression and reconstruction to obtain compact and
noise-reduced representations, they still encounter two major drawbacks. First, conventional IB
employs a fixed bottleneck dimension, making it unable to accommodate sample-dependent variations in
redundancy and noise. Second, simultaneously handling redundancy and noise within a single
compression process leads to incomplete feature purification. In this paper, we propose a novel
framework named SeD-UD, which incorporates influence-driven input-adaptive bottleneck (IDAB) modules
following a hierarchically-decoupled IB structure. Given a redundancy/noise influence factor, IDAB
dynamically adjusts dimensions and selects the optimal parameters for compression and
reconstruction, thereby achieving the best trade-off between information preservation and
interference suppression. The IB structure performs hierarchically-decoupled processing of
redundancy and noise via separated de-redundancy and unified denoising based on IDAB modules.
Extensive experiments on benchmark datasets show SeD-UD outperforms current state-of-the-art models.

## Key concepts

- [[concepts/vision-language-models|Vision-Language Models]]

## Source note

- [[sources/1159 - SeD-UD - An Influence-Driven and Hierarchically-Decoupled Information Bottleneck for Multimodal Intent Recognition]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Li, Qin, Zhang, Wenbo, Liu, Limei, Peng, Han, Yang, Junfeng, Xu, Guanying

