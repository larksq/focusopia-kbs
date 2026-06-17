---
doc_type: short
full_text: sources/1947 - Test-Time Alignment of Text-to-Image Diffusion Models via Null-Text Embedding Optimisation.md
---

# 1947. Test-Time Alignment of Text-to-Image Diffusion Models via Null-Text Embedding Optimisation

**Source type:** CVPR 2026 accepted paper
**Paper title:** Test-Time Alignment of Text-to-Image Diffusion Models via Null-Text Embedding Optimisation
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Kim_Test-Time_Alignment_of_Text-to-Image_Diffusion_Models_via_Null-Text_Embedding_Optimisation_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Kim_Test-Time_Alignment_of_Text-to-Image_Diffusion_Models_via_Null-Text_Embedding_Optimisation_CVPR_2026_paper.pdf

## Abstract-backed summary

Test-time alignment (TTA) aims to adapt models to specific rewards during inference. However,
existing methods tend to either under-optimise or over-optimise (reward hack) the target reward
function. We propose Null-Text Test-Time Alignment (Null-TTA), which aligns diffusion models by
optimising the unconditional embedding in classifier-free guidance, rather than manipulating latent
or noise variables. Due to the structured semantic nature of the text embedding space, this ensures
alignment occurs on a semantically coherent manifold and prevents reward hacking (exploiting
non-semantic noise patterns to improve the reward). Since the unconditional embedding in
classifier-free guidance serves as the anchor for the model's generative distribution, Null-TTA
directly steers model's generative distribution towards the target reward rather than just adjusting
the samples, even without updating model parameters. Thanks to these desirable properties, we show
that Null-TTA achieves state-of-the-art target test-time alignment while maintaining strong
cross-reward generalisation. This establishes semantic-space optimisation as an effective and
principled novel paradigm for TTA.

## Key concepts

- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/preference-learning|Preference Learning]]
- [[concepts/test-time-adaptation|Test-Time Adaptation]]
- [[concepts/text-to-image-generation|Text-to-Image Generation]]

## Source note

- [[sources/1947 - Test-Time Alignment of Text-to-Image Diffusion Models via Null-Text Embedding Optimisation]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Kim, Taehoon, Gouk, Henry, Hospedales, Timothy

