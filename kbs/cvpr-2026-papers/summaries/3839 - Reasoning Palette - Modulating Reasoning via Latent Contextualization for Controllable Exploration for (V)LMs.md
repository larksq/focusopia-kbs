---
doc_type: short
full_text: sources/3839 - Reasoning Palette - Modulating Reasoning via Latent Contextualization for Controllable Exploration for (V)LMs.md
---

# 3839. Reasoning Palette: Modulating Reasoning via Latent Contextualization for Controllable Exploration for (V)LMs

**Source type:** CVPR 2026 accepted paper
**Paper title:** Reasoning Palette: Modulating Reasoning via Latent Contextualization for Controllable Exploration for (V)LMs
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Long_Reasoning_Palette_Modulating_Reasoning_via_Latent_Contextualization_for_Controllable_Exploration_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Long_Reasoning_Palette_Modulating_Reasoning_via_Latent_Contextualization_for_Controllable_Exploration_CVPR_2026_paper.pdf

## Abstract-backed summary

Exploration capacity shapes both inference-time performance and reinforcement learning (RL) training
for large (vision-) language models, as stochastic sampling often yields redundant reasoning paths
with little high-level diversity. This paper proposes Reasoning Palette, a novel latent-modulation
framework that endows the model with a stochastic latent variable for strategic contextualization,
guiding its internal planning prior to token generation. This latent context is inferred from the
mean-pooled embedding of a question-answer pair via a variational autoencoder (VAE), where each
sampled latent potentially encodes a distinct reasoning context. During inference, a sampled latent
is decoded into learnable token prefixes and prepended to the input prompt, modulating the model's
internal reasoning trajectory. In this way, the model performs internal sampling over reasoning
strategies prior to output generation, which shapes the style and structure of the entire response
sequence. A brief supervised fine-tuning (SFT) warm-up phase allows the model to adapt to this
latent conditioning. Within RL optimization, Reasoning Palette facilitates structured exploration by
enabling on-demand injection for diverse reasoning modes, significantly enhancing exploration
efficiency and sustained learning capability. Experiments across multiple reasoning benchmarks
demonstrate that our method enables interpretable and controllable control over the (vision-)
language model's strategic behavior, thereby achieving consistent performance gains over standard RL
methods.

## Key concepts

- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/multimodal-large-language-models|Multimodal Large Language Models]]
- [[concepts/vision-language-models|Vision-Language Models]]
- [[concepts/vision-language-action-models|Vision-Language-Action Models]]

## Source note

- [[sources/3839 - Reasoning Palette - Modulating Reasoning via Latent Contextualization for Controllable Exploration for (V)LMs]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Long, Rujiao, Li, Yang, Zhang, Xingyao, Wang, Weixun, Lin, Tianqianjin, Zhao, Xi, Xu, Yuchi, Su, Wenbo, Yan, Junchi, Zheng, Bo

