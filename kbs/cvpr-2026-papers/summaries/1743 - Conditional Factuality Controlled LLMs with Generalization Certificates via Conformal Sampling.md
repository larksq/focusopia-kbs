---
doc_type: short
full_text: sources/1743 - Conditional Factuality Controlled LLMs with Generalization Certificates via Conformal Sampling.md
---

# 1743. Conditional Factuality Controlled LLMs with Generalization Certificates via Conformal Sampling

**Source type:** CVPR 2026 accepted paper
**Paper title:** Conditional Factuality Controlled LLMs with Generalization Certificates via Conformal Sampling
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Ye_Conditional_Factuality_Controlled_LLMs_with_Generalization_Certificates_via_Conformal_Sampling_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Ye_Conditional_Factuality_Controlled_LLMs_with_Generalization_Certificates_via_Conformal_Sampling_CVPR_2026_paper.pdf

## Abstract-backed summary

Large language models (LLMs) need reliable test-time control of hallucinations. Existing conformal
methods for LLMs typically provide only marginal guarantees and rely on a single global threshold,
which can under-cover hard prompts, over-cover easy ones, and produce oversized prediction sets. We
propose Conditional Factuality Control (CFC), a post-hoc conformal framework that returns set-valued
outputs with conditional coverage guarantees. CFC defines a continuous, feature-conditional
acceptance threshold through augmented quantile regression on a latent "success" score, and deploys
it through a fixed-point threshold rule at inference time. Theoretically, we show that CFC satisfies
a conditional coverage guarantee under exchangeability and analyze its efficiency, proving that,
under mild assumptions on the score distributions, the conditional rule is strictly more
sample-efficient than marginal conformal prediction at the same target coverage. We further derive a
PAC-style variant, CFC-PAC, which shrinks the nominal risk level based on a stability bound,
yielding a finite-sample certificate that the conditional miscoverage deviates from the target by at
most a slack. Empirically, on synthetic data, real-world reasoning and QA benchmarks, and a Flickr8k
VLM setting, CFC and CFC-PAC consistently attain near-target coverage across difficulty groups while
using smaller prediction sets than CP and non-CP baselines.

## Key concepts

- [[concepts/ai-generated-image-detection|AI-Generated Image Detection]]
- [[concepts/diffusion-distillation|Diffusion Distillation]]
- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/hallucination-detection|Hallucination Detection]]

## Source note

- [[sources/1743 - Conditional Factuality Controlled LLMs with Generalization Certificates via Conformal Sampling]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Ye, Kai, Pan, Qingtao, Li, Shuo

