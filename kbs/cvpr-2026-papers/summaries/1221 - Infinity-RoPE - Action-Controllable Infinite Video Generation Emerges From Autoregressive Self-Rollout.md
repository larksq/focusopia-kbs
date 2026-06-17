---
doc_type: short
full_text: sources/1221 - Infinity-RoPE - Action-Controllable Infinite Video Generation Emerges From Autoregressive Self-Rollout.md
---

# 1221. Infinity-RoPE: Action-Controllable Infinite Video Generation Emerges From Autoregressive Self-Rollout

**Source type:** CVPR 2026 accepted paper
**Paper title:** Infinity-RoPE: Action-Controllable Infinite Video Generation Emerges From Autoregressive Self-Rollout
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Yesiltepe_Infinity-RoPE_Action-Controllable_Infinite_Video_Generation_Emerges_From_Autoregressive_Self-Rollout_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Yesiltepe_Infinity-RoPE_Action-Controllable_Infinite_Video_Generation_Emerges_From_Autoregressive_Self-Rollout_CVPR_2026_paper.pdf

## Abstract-backed summary

Current autoregressive video diffusion models are constrained by three core bottlenecks: (i) the
finite temporal horizon imposed by the base model's 3D Rotary Positional Embedding (3D-RoPE), (ii)
slow prompt responsiveness in maintaining fine-grained action control during long-form rollouts, and
(iii) the inability to realize discontinuous cinematic transitions within a single generation
stream. We introduce Infinity-RoPE, a unified inference-time framework that addresses all three
limitations through three interconnected components: Block-Relativistic RoPE, KV Flush, and RoPE
Cut. Block-Relativistic RoPE reformulates temporal encoding as a moving local reference frame, where
each newly generated latent block is rotated relative to the base model's maximum frame horizon
while earlier blocks are rotated backward to preserve relative temporal geometry. This relativistic
formulation eliminates fixed temporal positions, enabling continuous video generation far beyond the
base positional limits. To obtain fine-grained action control without re-encoding, KV Flush renews
the KV cache by retaining only two anchor tokens, the global sink and the last generated latent
frame, thereby ensuring immediate prompt responsiveness. Finally, RoPE Cut introduces controlled
discontinuities in temporal RoPE coordinates, enabling multi-cut scene transitions within a single
continuous rollout. Together, these components establish Infinity-RoPE as a training-free foundation
for infinite-horizon, controllable, and cinematic video diffusion. Comprehensive experiments show
that Infinity-RoPE consistently surpasses previous autoregressive models in overall VBench scores
while requiring only a fraction of their KV cache budget.

## Key concepts

- [[concepts/autoregressive-generation|Autoregressive Generation]]
- [[concepts/video-diffusion-models|Video Diffusion Models]]
- [[concepts/video-generation|Video Generation]]
- [[concepts/vision-language-action-models|Vision-Language-Action Models]]

## Source note

- [[sources/1221 - Infinity-RoPE - Action-Controllable Infinite Video Generation Emerges From Autoregressive Self-Rollout]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Yesiltepe, Hidir, Meral, Tuna, Akan, Adil Kaan, Oktay, Kaan, Yanardag, Pinar

