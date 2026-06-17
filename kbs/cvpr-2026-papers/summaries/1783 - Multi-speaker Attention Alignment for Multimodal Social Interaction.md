---
doc_type: short
full_text: sources/1783 - Multi-speaker Attention Alignment for Multimodal Social Interaction.md
---

# 1783. Multi-speaker Attention Alignment for Multimodal Social Interaction

**Source type:** CVPR 2026 accepted paper
**Paper title:** Multi-speaker Attention Alignment for Multimodal Social Interaction
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Ouyang_Multi-speaker_Attention_Alignment_for_Multimodal_Social_Interaction_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Ouyang_Multi-speaker_Attention_Alignment_for_Multimodal_Social_Interaction_CVPR_2026_paper.pdf

## Abstract-backed summary

Understanding social interaction in video requires reasoning over a dynamic interplay of verbal and
non-verbal cues: who is speaking, to whom, and with what gaze or gestures.While Multimodal Large
Language Models (MLLMs) are natural candidates, simply adding visual inputs yields surprisingly
inconsistent gains on social tasks. Our quantitative analysis of cross-modal attention inside
state-of-the-art MLLMs reveals a core failure mode: in multi-speaker scenes, visual and textual
tokens lack speaker-consistent alignment, exhibiting substantially weaker cross-modal attention than
in object-centric images.To address this, we propose a multimodal multi-speaker attention alignment
method that can be integrated into existing MLLMs. First, we introduce dynamic cross-modal head
selection to identify attention heads most responsible for grounding. Then, an adaptive social-aware
attention bias, computed from existing attention patterns and speaker locations, is injected into
the attention mechanism. This bias reinforces alignment between a speaker's visual representation
and their utterances without introducing trainable parameters or architectural changes.We integrate
our method into three distinct MLLMs (LLaVA-NeXT-Video, Qwen2.5-VL, and InternVL3) and evaluate on
three benchmarks (TVQA+, MMSI, OnlineMMSI). Across four social tasks, results demonstrate that our
approach improves the ability of MLLMs and achieves state-of-the-art results.Attention
visualizations confirm our method successfully focuses the model on speaker-relevant regions,
enabling more robust multi-party social reasoning.

## Key concepts

- [[concepts/audio-visual-understanding|Audio-Visual Understanding]]
- [[concepts/human-object-interaction|Human-Object Interaction]]
- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/multimodal-large-language-models|Multimodal Large Language Models]]

## Source note

- [[sources/1783 - Multi-speaker Attention Alignment for Multimodal Social Interaction]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Ouyang, Liangyang, Huang, Yifei, Zhang, Mingfang, Kang, Caixin, Furuta, Ryosuke, Sato, Yoichi

