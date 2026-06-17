---
doc_type: short
full_text: sources/3144 - ParTY - Part-Guidance for Expressive Text-to-Motion Synthesis.md
---

# 3144. ParTY: Part-Guidance for Expressive Text-to-Motion Synthesis

**Source type:** CVPR 2026 accepted paper
**Paper title:** ParTY: Part-Guidance for Expressive Text-to-Motion Synthesis
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Heo_ParTY_Part-Guidance_for_Expressive_Text-to-Motion_Synthesis_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Heo_ParTY_Part-Guidance_for_Expressive_Text-to-Motion_Synthesis_CVPR_2026_paper.pdf

## Abstract-backed summary

Text-to-motion synthesis aims to generate natural and expressive human motions from textual
descriptions. While existing approaches primarily focus on generating holistic motions from text
descriptions, they struggle to accurately reflect actions involving specific body parts. Recent
part-wise motion generation methods attempt to resolve this but face two critical limitations: (i)
they lack explicit mechanisms for aligning textual semantics with individual body parts, and (ii)
they often generate incoherent full-body motions due to integrating independently generated part
motions. To overcome these issues and resolve the fundamental trade-off in existing methods, we
propose ParTY, a novel framework that enhances part expressiveness while generating coherent
full-body motions. ParTY comprises: (1) Part-Guided Network, which first generates part motions to
obtain part guidance, then uses it to generate holistic motions; (2) Part-aware Text Grounding,
which diversely transforms text embeddings and appropriately aligns them with each body part; and
(3) Holistic-Part Fusion, which adaptively fuses holistic motions and part motions. Extensive
experiments, including part-level and coherence-level evaluations, demonstrate that ParTY achieves
substantial improvements over previous methods.

## Key concepts

- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/human-motion-generation|Human Motion Generation]]
- [[concepts/human-motion-synthesis|Human Motion Synthesis]]

## Source note

- [[sources/3144 - ParTY - Part-Guidance for Expressive Text-to-Motion Synthesis]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Heo, KunHo, Kim, SuYeon, Gwon, Yonghyun, Kim, Youngbin, Cho, MyeongAh

