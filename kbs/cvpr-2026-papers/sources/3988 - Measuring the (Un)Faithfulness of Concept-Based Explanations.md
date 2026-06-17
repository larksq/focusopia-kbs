---
doc_type: source
venue: CVPR 2026
paper_index: 3988
---

# 3988. Measuring the (Un)Faithfulness of Concept-Based Explanations

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Kumar_Measuring_the_UnFaithfulness_of_Concept-Based_Explanations_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Kumar_Measuring_the_UnFaithfulness_of_Concept-Based_Explanations_CVPR_2026_paper.pdf
- Authors: Kumar, Shubham, Ahuja, Narendra
- Local PDF: not downloaded

## Linked summary

- [[summaries/3988 - Measuring the (Un)Faithfulness of Concept-Based Explanations]]

## Concepts

- [[concepts/multimodal-hallucination-mitigation|Multimodal Hallucination Mitigation]]
- [[concepts/multimodal-reasoning|Multimodal Reasoning]]

## Abstract

Deep vision models perform input-output computations that are hard to interpret. Concept-based
explanation methods (CBEMs) increase interpretability by re-expressing parts of the model with
human-understandable semantic units, or concepts. Checking if the derived explanations are
faithful--that is, they represent the model's internal computation--requires a surrogate that
combines concepts to compute the output. Simplifications made for interpretability inevitably reduce
faithfulness, resulting in a tradeoff between the two. State-of-the-art unsupervised CBEMs (U-CBEMs)
are seemingly more interpretable, while also being more faithful to the model. However, we observe
that the reported improvement in faithfulness artificially results from either (1) using overly
complex surrogates, which introduces an unmeasured cost to the explanation's interpretability, or
(2) relying on deletion-based approaches that, as we demonstrate, do not properly measure
faithfulness. We propose Surrogate Faithfulness (SURF), which (1) replaces prior complex surrogates
with a simple, linear surrogate that measures faithfulness without changing the explanation's
interpretability and (2) introduces well-motivated metrics that assess loss across all output
classes, not just the predicted class. We validate SURF with a measure-over-measure study by
proposing a simple sanity check--explanations with random concepts should be less faithful-which
prior surrogates fail. SURF enables the first reliable faithfulness benchmark of U-CBEMs, revealing
that many visually compelling U-CBEMs are not faithful. Code is released.

