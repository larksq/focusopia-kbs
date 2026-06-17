---
doc_type: short
full_text: sources/1600 - Residual Connections Harm Generative Representation Learning.md
---

# 1600. Residual Connections Harm Generative Representation Learning

**Source type:** CVPR 2026 accepted paper
**Paper title:** Residual Connections Harm Generative Representation Learning
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Zhang_Residual_Connections_Harm_Generative_Representation_Learning_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Zhang_Residual_Connections_Harm_Generative_Representation_Learning_CVPR_2026_paper.pdf

## Abstract-backed summary

We show that introducing a weighting factor to reduce the influence of identity shortcuts in
residual networks significantly enhances semantic feature learning in generative representation
learning frameworks, such as masked autoencoders (MAEs) and diffusion models. Our modification
improves linear probing accuracy for both, notably increasing ImageNet accuracy from 67.8% to 72.7%
for MAEs with a VIT-B/16 backbone, while also boosting generation quality for diffusion models. This
significant gap suggests that, while residual connection structure serves an essential role in
facilitating gradient propagation, it may have a harmful side effect of reducing capacity for
abstract learning by virtue of injecting an echo of shallower representations into deeper layers. We
ameliorate this downside via a fixed formula for monotonically decreasing the contribution of
identity connections as layer depth increases. Our design promotes the gradual development of
feature abstractions, without impacting network trainability. Analyzing the representations learned
by our modified residual networks, we find correlation between low effective feature rank and
downstream task performance.

## Key concepts

- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/self-supervised-learning|Self-Supervised Learning]]

## Source note

- [[sources/1600 - Residual Connections Harm Generative Representation Learning]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Zhang, Xiao, Jiang, Ruoxi, Gao, William, Willet, Rebecca, Maire, Michael

