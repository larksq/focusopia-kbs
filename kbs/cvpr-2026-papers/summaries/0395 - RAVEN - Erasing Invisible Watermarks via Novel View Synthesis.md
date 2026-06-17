---
doc_type: short
full_text: sources/0395 - RAVEN - Erasing Invisible Watermarks via Novel View Synthesis.md
---

# 0395. RAVEN: Erasing Invisible Watermarks via Novel View Synthesis

**Source type:** CVPR 2026 accepted paper
**Paper title:** RAVEN: Erasing Invisible Watermarks via Novel View Synthesis
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Shamshad_RAVEN_Erasing_Invisible_Watermarks_via_Novel_View_Synthesis_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Shamshad_RAVEN_Erasing_Invisible_Watermarks_via_Novel_View_Synthesis_CVPR_2026_paper.pdf

## Abstract-backed summary

Invisible watermarking has become a critical mechanism for authenticating AI-generated image
content, with major platforms deploying watermarking schemes at scale. However, evaluating the
vulnerability of these schemes against sophisticated removal attacks remains essential to assess
their reliability and guide robust design. In this work, we expose a fundamental vulnerability in
invisible watermarks by reformulating watermark removal as a view synthesis problem. Our key insight
is that generating a perceptually consistent alternative view of the same semantic content, akin to
re-observing a scene from a shifted perspective, naturally removes the embedded watermark while
preserving visual fidelity. This reveals a critical gap: watermarks robust to pixel-space and
frequency-domain attacks remain vulnerable to semantic-preserving viewpoint transformations. We
introduce a zero-shot diffusion-based framework that applies controlled geometric transformations in
latent space, augmented with view-guided correspondence attention to maintain structural consistency
during reconstruction. Operating on frozen pre-trained models without detector access or watermark
knowledge, our method achieves state-of-the-art watermark suppression across 15 watermarking
methods--outperforming 14 baseline attacks while maintaining superior perceptual quality across
multiple datasets.

## Key concepts

- [[concepts/digital-watermarking|Digital Watermarking]]
- [[concepts/multi-view-diffusion-models|Multi-View Diffusion Models]]
- [[concepts/novel-view-synthesis|Novel View Synthesis]]
- [[concepts/watermarking|Watermarking]]

## Source note

- [[sources/0395 - RAVEN - Erasing Invisible Watermarks via Novel View Synthesis]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Shamshad, Fahad, Lukas, Nils, Nandakumar, Karthik

