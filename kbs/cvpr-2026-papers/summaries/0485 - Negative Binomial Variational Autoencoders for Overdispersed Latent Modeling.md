---
doc_type: short
full_text: sources/0485 - Negative Binomial Variational Autoencoders for Overdispersed Latent Modeling.md
---

# 0485. Negative Binomial Variational Autoencoders for Overdispersed Latent Modeling

**Source type:** CVPR 2026 accepted paper
**Paper title:** Negative Binomial Variational Autoencoders for Overdispersed Latent Modeling
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Zhang_Negative_Binomial_Variational_Autoencoders_for_Overdispersed_Latent_Modeling_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Zhang_Negative_Binomial_Variational_Autoencoders_for_Overdispersed_Latent_Modeling_CVPR_2026_paper.pdf

## Abstract-backed summary

Although artificial neural networks are often described as brain-inspired, their representations
typically rely on continuous activations, such as the continuous latent variables in variational
autoencoders (VAEs), which limits their biological plausibility compared to the discrete spike-based
signaling in real neurons. Extensions like the Poisson VAE introduce discrete count-based latents,
but their equal mean-variance assumption fails to capture overdispersion in neural spikes, leading
to less expressive and informative representations. To address this, we propose NegBio-VAE, a
negative-binomial latent-variable model with a dispersion parameter for flexible spike count
modeling. NegBio-VAE preserves interpretability while improving representation quality and training
feasibility via novel KL estimation and reparameterization. Experiments on four datasets demonstrate
that NegBio-VAE consistently achieves superior reconstruction and generation performance, and yields
robust, informative latent representations for downstream tasks. Extensive ablation studies are
performed to verify the model's robustness w.r.t. various components.

## Key concepts

- [[concepts/adversarial-robustness|Adversarial Robustness]]
- [[concepts/dynamic-scene-reconstruction|Dynamic Scene Reconstruction]]
- [[concepts/event-based-vision|Event-Based Vision]]

## Source note

- [[sources/0485 - Negative Binomial Variational Autoencoders for Overdispersed Latent Modeling]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Zhang, Yixuan, Sheng, Jinhao, Zhang, Wenxin, Kong, Quyu, Zhou, Feng

