---
doc_type: source
venue: CVPR 2026
paper_index: 3909
---

# 3909. One Token, Two Fates: A Unified Framework via Vision Token Manipulation Against MLLMs Hallucination

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Fa_One_Token_Two_Fates_A_Unified_Framework_via_Vision_Token_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Fa_One_Token_Two_Fates_A_Unified_Framework_via_Vision_Token_CVPR_2026_paper.pdf
- Authors: Fa, Zhan, Duan, Yue, Zhang, Jian, Qi, Lei, Shi, Yinghuan
- Local PDF: not downloaded

## Linked summary

- [[summaries/3909 - One Token, Two Fates - A Unified Framework via Vision Token Manipulation Against MLLMs Hallucination]]

## Concepts

- [[concepts/hallucination-mitigation|Hallucination Mitigation]]
- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/multimodal-hallucination|Multimodal Hallucination]]
- [[concepts/multimodal-large-language-models|Multimodal Large Language Models]]

## Abstract

Current training-free methods tackle MLLM hallucination with separate strategies: either enhancing
visual signals or suppressing text inertia. However, these separate methods are insufficient due to
critical trade-offs: simply enhancing vision often fails against strong language prior, while
suppressing language can introduce extra image-irrelevant noise. Moreover, we find their naive
combination is also ineffective, necessitating a unified framework. We propose such a framework by
focusing on the core asset: the vision token. Our design leverages two key insights: (1) augmented
images offer complementary visual semantics, and (2) removing vision tokens (information-gap)
isolates hallucination tendencies more precisely than distorting images (modality-gap). Based on
these, our framework uses vision tokens in two distinct ways, both operating on latent
representations: our Synergistic Visual Calibration (SVC) module incorporates augmented tokens to
strengthen visual representations, while our Causal Representation Calibration (CRC) module uses
pruned tokens to create latent-space negative samples for correcting internal model biases. By
harmonizing these two roles, our framework effectively restores the vision-language balance,
significantly reducing object hallucinations, improving POPE accuracy by an average of 2% absolute
on LLaVA-1.5 across multiple benchmarks with only a 1.06x inference latency overhead.

