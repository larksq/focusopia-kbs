---
doc_type: short
full_text: sources/3270 - AudioStory - Generating Long-Form Narrative Audio with Large Language Models.md
---

# 3270. AudioStory: Generating Long-Form Narrative Audio with Large Language Models

**Source type:** CVPR 2026 accepted paper
**Paper title:** AudioStory: Generating Long-Form Narrative Audio with Large Language Models
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Guo_AudioStory_Generating_Long-Form_Narrative_Audio_with_Large_Language_Models_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Guo_AudioStory_Generating_Long-Form_Narrative_Audio_with_Large_Language_Models_CVPR_2026_paper.pdf

## Abstract-backed summary

Recent advances in text-to-audio (TTA) generation excel at synthesizing short audio clips but
struggle with long-form narrative audio, which requires temporal coherence and compositional
reasoning. To fill this gap, we propose AudioStory, a unified framework that integrates large
language models (LLMs) with TTA systems to generate structured, long-form audio narratives.
AudioStory possesses strong instruction-following reasoning generation capabilities. It employs LLMs
to decompose complex narrative queries into temporally ordered sub-tasks with contextual cues,
enabling coherent scene transitions and emotional tone consistency. AudioStory has two appealing
features: (1) Decoupled bridging mechanism: AudioStory disentangles LLM-diffuser collaboration into
two specialized components, i.e., a bridging query for intra-event semantic alignment and a residual
query for inter-event coherence preservation. (2) End-to-end training: By unifying instruction
comprehension and audio generation within a single end-to-end framework, AudioStory eliminates the
need for modular training pipelines while enhancing synergy between components. Furthermore, we
establish a benchmark AudioStory-10K, encompassing diverse domains such as animated soundscapes and
natural sound narratives. Extensive experiments show the superiority of AudioStory on both
single-audio generation and narrative audio generation, surpassing prior TTA baselines in both
instruction-following ability and audio fidelity. Our code and dataset will be publicly available.

## Key concepts

- [[concepts/multimodal-large-language-models|Multimodal Large Language Models]]
- [[concepts/vision-language-models|Vision-Language Models]]
- [[concepts/vision-language-action-models|Vision-Language-Action Models]]

## Source note

- [[sources/3270 - AudioStory - Generating Long-Form Narrative Audio with Large Language Models]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Guo, Yuxin, Wang, Teng, Ge, Yuying, Ma, Shijie, Ge, Yixiao, Zou, Wei

