---
doc_type: short
full_text: sources/3909 - One Token, Two Fates - A Unified Framework via Vision Token Manipulation Against MLLMs Hallucination.md
---

# 3909. One Token, Two Fates: A Unified Framework via Vision Token Manipulation Against MLLMs Hallucination

**Source type:** CVPR 2026 accepted paper
**Paper title:** One Token, Two Fates: A Unified Framework via Vision Token Manipulation Against MLLMs Hallucination
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Fa_One_Token_Two_Fates_A_Unified_Framework_via_Vision_Token_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Fa_One_Token_Two_Fates_A_Unified_Framework_via_Vision_Token_CVPR_2026_paper.pdf

## Abstract-backed summary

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

## Key concepts

- [[concepts/hallucination-mitigation|Hallucination Mitigation]]
- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/multimodal-hallucination|Multimodal Hallucination]]
- [[concepts/multimodal-large-language-models|Multimodal Large Language Models]]

## Source note

- [[sources/3909 - One Token, Two Fates - A Unified Framework via Vision Token Manipulation Against MLLMs Hallucination]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Fa, Zhan, Duan, Yue, Zhang, Jian, Qi, Lei, Shi, Yinghuan

