---
doc_type: short
full_text: sources/0200 - Language Models Can Explain Visual Features via Steering.md
---

# 0200. Language Models Can Explain Visual Features via Steering

**Source type:** CVPR 2026 accepted paper
**Paper title:** Language Models Can Explain Visual Features via Steering
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Ferrando_Language_Models_Can_Explain_Visual_Features_via_Steering_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Ferrando_Language_Models_Can_Explain_Visual_Features_via_Steering_CVPR_2026_paper.pdf

## Abstract-backed summary

Sparse Autoencoders uncover thousands of features in vision models, yet explaining these features
without requiring human intervention remains an open challenge. While previous work has proposed
generating correlation-based explanations based on top activating input examples, we present a
fundamentally different alternative based on causal interventions. We leverage the structure of
Vision-Language Models and steer individual SAE features in the vision encoder after providing an
empty image. Then, we prompt the language model to explain what it "sees", effectively eliciting the
visual concept represented by each feature. Results show that Steering offers an scalable
alternative that complements traditional approaches based on input examples, serving as a new axis
for automated interpretability in vision models. Moreover, the quality of explanations improves
consistently with the scale of the language model, highlighting our method as a promising direction
for future research. Finally, we propose Steering-informed Top-k, a hybrid approach that combines
the strengths of causal interventions and input-based approaches to achieve state-of-the-art
explanation quality without additional computational cost.

## Key concepts

- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/multimodal-large-language-models|Multimodal Large Language Models]]
- [[concepts/vision-language-models|Vision-Language Models]]

## Source note

- [[sources/0200 - Language Models Can Explain Visual Features via Steering]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Ferrando, Javier, Lopez-Cuena, Enrique, Martin-Torres, Pablo Agustin, Hinjos, Daniel, Arias-Duart, Anna, Garcia-Gasulla, Dario

