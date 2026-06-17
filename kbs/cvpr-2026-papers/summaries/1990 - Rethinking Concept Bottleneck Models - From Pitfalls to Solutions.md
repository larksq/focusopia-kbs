---
doc_type: short
full_text: sources/1990 - Rethinking Concept Bottleneck Models - From Pitfalls to Solutions.md
---

# 1990. Rethinking Concept Bottleneck Models: From Pitfalls to Solutions

**Source type:** CVPR 2026 accepted paper
**Paper title:** Rethinking Concept Bottleneck Models: From Pitfalls to Solutions
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Tapli_Rethinking_Concept_Bottleneck_Models_From_Pitfalls_to_Solutions_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Tapli_Rethinking_Concept_Bottleneck_Models_From_Pitfalls_to_Solutions_CVPR_2026_paper.pdf

## Abstract-backed summary

Concept Bottleneck Models (CBMs) ground predictions in human-understandable concepts but face
fundamental limitations: the absence of a metric to pre-evaluate concept relevance, the "linearity
problem" causing recent CBMs to bypass the concept bottleneck entirely, an accuracy gap compared to
opaque models, and finally the lack of systematic study on the impact of different visual backbones
and VLMs. We introduce CBM-Suite, a methodological framework to systematically addresses these
challenges. First, we propose an entropy-based metric to quantify the intrinsic suitability of a
concept set for a given dataset. Second, we resolve the linearity problem by inserting a non-linear
layer between concept activations and the classifier, which ensures that model accuracy faithfully
reflects concept relevance. Third, we narrow the accuracy gap by leveraging a distillation loss
guided by a linear teacher probe. Finally, we provide comprehensive analyses on how different vision
encoders, vision-language models, and concept sets interact to influence accuracy and
interpretability in CBMs. Extensive evaluations show that CBM-Suite yields more accurate models and
provides insights for improving concept-based interpretability.

## Key concepts

- [[concepts/concept-bottleneck-models|Concept Bottleneck Models]]
- [[concepts/concept-based-interpretability|Concept-Based Interpretability]]
- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/vision-language-models|Vision-Language Models]]

## Source note

- [[sources/1990 - Rethinking Concept Bottleneck Models - From Pitfalls to Solutions]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Tapli, Merve, Bouniot, Quentin, Stammer, Wolfgang, Akata, Zeynep, Akbas, Emre

