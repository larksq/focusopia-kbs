---
doc_type: short
full_text: sources/0524 - HulluEdit - Single-Pass Evidence-Consistent Subspace Editing for Mitigating Hallucinations in Large Vision-Language Models.md
---

# 0524. HulluEdit: Single-Pass Evidence-Consistent Subspace Editing for Mitigating Hallucinations in Large Vision-Language Models

**Source type:** CVPR 2026 accepted paper
**Paper title:** HulluEdit: Single-Pass Evidence-Consistent Subspace Editing for Mitigating Hallucinations in Large Vision-Language Models
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Lin_HulluEdit_Single-Pass_Evidence-Consistent_Subspace_Editing_for_Mitigating_Hallucinations_in_Large_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Lin_HulluEdit_Single-Pass_Evidence-Consistent_Subspace_Editing_for_Mitigating_Hallucinations_in_Large_CVPR_2026_paper.pdf

## Abstract-backed summary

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

## Key concepts

- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/multimodal-large-language-models|Multimodal Large Language Models]]
- [[concepts/vision-language-models|Vision-Language Models]]
- [[concepts/visual-grounding|Visual Grounding]]

## Source note

- [[sources/0524 - HulluEdit - Single-Pass Evidence-Consistent Subspace Editing for Mitigating Hallucinations in Large Vision-Language Models]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Lin, Yangguang, Fang, Quan, Li, Yufei, Sun, Jiachen, Gao, Junyu, Sang, Jitao

