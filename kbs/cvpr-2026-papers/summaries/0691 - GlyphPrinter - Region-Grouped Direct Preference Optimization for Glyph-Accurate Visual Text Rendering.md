---
doc_type: short
full_text: sources/0691 - GlyphPrinter - Region-Grouped Direct Preference Optimization for Glyph-Accurate Visual Text Rendering.md
---

# 0691. GlyphPrinter: Region-Grouped Direct Preference Optimization for Glyph-Accurate Visual Text Rendering

**Source type:** CVPR 2026 accepted paper
**Paper title:** GlyphPrinter: Region-Grouped Direct Preference Optimization for Glyph-Accurate Visual Text Rendering
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Shuai_GlyphPrinter_Region-Grouped_Direct_Preference_Optimization_for_Glyph-Accurate_Visual_Text_Rendering_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Shuai_GlyphPrinter_Region-Grouped_Direct_Preference_Optimization_for_Glyph-Accurate_Visual_Text_Rendering_CVPR_2026_paper.pdf

## Abstract-backed summary

Generating accurate glyphs for visual text rendering is essential yet challenging. Existing methods
typically enhance text rendering by training on a large amount of high-quality scene text images,
but the limited coverage of glyph variations and excessive stylization often compromise glyph
accuracy, especially for complex or out-of-domain characters. Some methods leverage reinforcement
learning to alleviate this issue, yet their reward models usually depend on text recognition systems
that are insensitive to fine-grained glyph errors, so images with incorrect glyphs may still receive
high rewards. Inspired by Direct Preference Optimization (DPO), we propose ***GlyphPrinter***, a
preference-based text rendering method that eliminates reliance on explicit reward models. However,
the standard DPO objective only models overall preference between two samples, which is insufficient
for visual text rendering where glyph errors typically occur in localized regions. To address this
issue, we construct the ***GlyphCorrector*** dataset with region-level glyph preference annotations
and propose ***Region-Grouped DPO*** (***R-GDPO***), a region-based objective that optimizes inter-
and intra-sample preferences over annotated regions, substantially enhancing glyph accuracy.
Furthermore, we introduce ***Regional Reward Guidance***, an inference strategy that samples from an
optimal distribution with controllable glyph accuracy. Extensive experiments demonstrate that the
proposed GlyphPrinter outperforms existing methods in glyph accuracy while maintaining a favorable
balance between stylization and precision.

## Key concepts

- [[concepts/fine-grained-recognition|Fine-Grained Recognition]]
- [[concepts/preference-learning|Preference Learning]]
- [[concepts/preference-optimization|Preference Optimization]]
- [[concepts/vision-language-models|Vision-Language Models]]

## Source note

- [[sources/0691 - GlyphPrinter - Region-Grouped Direct Preference Optimization for Glyph-Accurate Visual Text Rendering]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Shuai, Xincheng, Li, Ziye, Ding, Henghui, Tao, Dacheng

