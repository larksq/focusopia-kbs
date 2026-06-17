---
doc_type: source
venue: CVPR 2026
paper_index: 524
---

# 0524. HulluEdit: Single-Pass Evidence-Consistent Subspace Editing for Mitigating Hallucinations in Large Vision-Language Models

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Lin_HulluEdit_Single-Pass_Evidence-Consistent_Subspace_Editing_for_Mitigating_Hallucinations_in_Large_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Lin_HulluEdit_Single-Pass_Evidence-Consistent_Subspace_Editing_for_Mitigating_Hallucinations_in_Large_CVPR_2026_paper.pdf
- Authors: Lin, Yangguang, Fang, Quan, Li, Yufei, Sun, Jiachen, Gao, Junyu, Sang, Jitao
- Local PDF: not downloaded

## Linked summary

- [[summaries/0524 - HulluEdit - Single-Pass Evidence-Consistent Subspace Editing for Mitigating Hallucinations in Large Vision-Language Models]]

## Concepts

- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/multimodal-large-language-models|Multimodal Large Language Models]]
- [[concepts/vision-language-models|Vision-Language Models]]
- [[concepts/visual-grounding|Visual Grounding]]

## Abstract

Object hallucination in Large Vision-Language Models (LVLMs) significantly hinders their reliable
deployment. Existing methods struggle to balance efficiency and accuracy: they often require
expensive reference models and multiple forward passes, or apply static edits that risk suppressing
genuine visual evidence. To address this, we introduce HulluEdit, a single-pass, reference-free
intervention framework. Our core innovation is orthogonal subspace editing: we decompose the hidden
states of the model into orthogonal subspaces--visual evidence, conflicting priors, and residual
uncertainty--enabling selective suppression of hallucinatory patterns without interfering with
visual grounding. This approach mathematically guarantees that edits applied to the prior subspace
leave the visual component entirely unaffected. Extensive experiments show that HulluEdit achieves
state-of-the-art hallucination reduction on benchmarks including POPE and CHAIR across diverse
architectures, while preserving general capabilities on MME and maintaining efficient inference. Our
method consistently outperforms contrastive decoding and static subspace editing baselines, offering
a new pathway toward more trustworthy LVLMs. Code is released at
https://github.com/VioAgnes/HulluEdit.

