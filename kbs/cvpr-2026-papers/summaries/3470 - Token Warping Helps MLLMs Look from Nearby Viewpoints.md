---
doc_type: short
full_text: sources/3470 - Token Warping Helps MLLMs Look from Nearby Viewpoints.md
---

# 3470. Token Warping Helps MLLMs Look from Nearby Viewpoints

**Source type:** CVPR 2026 accepted paper
**Paper title:** Token Warping Helps MLLMs Look from Nearby Viewpoints
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Lee_Token_Warping_Helps_MLLMs_Look_from_Nearby_Viewpoints_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Lee_Token_Warping_Helps_MLLMs_Look_from_Nearby_Viewpoints_CVPR_2026_paper.pdf

## Abstract-backed summary

Can warping tokens, rather than pixels, help multimodal large language models (MLLMs) understand how
a scene appears from a nearby viewpoint? While MLLMs perform well on visual reasoning, they remain
fragile to viewpoint changes, as pixel-wise warping is highly sensitive to small depth errors and
often introduces geometric distortions. Drawing on theories of mental imagery that posit part-level
structural representations as the basis for human perspective transformation, we examine whether
image tokens in ViT-based MLLMs serve as an effective substrate for viewpoint changes. We compare
forward and backward warping, finding that backward token warping, which defines a dense grid on the
target view and retrieves a corresponding source-view token for each grid point, achieves greater
stability and better preserves semantic coherence under viewpoint shifts. Experiments on our
proposed ViewBench benchmark demonstrate that token-level warping enables MLLMs to reason reliably
from nearby viewpoints, consistently outperforming all baselines including pixel-wise warping
approaches, spatially fine-tuned MLLMs, and a generative warping method.

## Key concepts

- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/multimodal-large-language-models|Multimodal Large Language Models]]
- [[concepts/visual-reasoning|Visual Reasoning]]

## Source note

- [[sources/3470 - Token Warping Helps MLLMs Look from Nearby Viewpoints]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Lee, Phillip Y., Park, Chanho, Park, Mingue, Yoo, Seungwoo, Koo, Juil, Sung, Minhyuk

