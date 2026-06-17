---
doc_type: short
full_text: sources/1883 - ViKey - Enhancing Temporal Understanding in Videos via Visual Prompting.md
---

# 1883. ViKey: Enhancing Temporal Understanding in Videos via Visual Prompting

**Source type:** CVPR 2026 accepted paper
**Paper title:** ViKey: Enhancing Temporal Understanding in Videos via Visual Prompting
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Lee_ViKey_Enhancing_Temporal_Understanding_in_Videos_via_Visual_Prompting_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Lee_ViKey_Enhancing_Temporal_Understanding_in_Videos_via_Visual_Prompting_CVPR_2026_paper.pdf

## Abstract-backed summary

Recent advancements in Video Large Language Models (VideoLLMs) have enabled strong performance
across diverse multimodal video tasks. To reduce the high computational cost of processing dense
video frames, efficiency-oriented methods such as frame selection have been widely adopted. While
effective at minimizing redundancy, these methods often cause notable performance drops on tasks
requiring temporal reasoning. Unlike humans, who can infer event progression from sparse visual
cues, VideoLLMs frequently misinterpret temporal relations when intermediate frames are omitted. To
address this limitation, we explore visual prompting (VP) as a lightweight yet effective way to
enhance temporal understanding in VideoLLMs. Our analysis reveals that simply annotating each frame
with explicit ordinal information helps the model perceive temporal continuity. This visual cue also
supports frame-level referencing and mitigates positional ambiguity within a sparsely sampled
sequence. Building on these insights, we introduce ViKey, a training-free framework that combines VP
with a lightweight Keyword-Frame Mapping (KFM) module. KFM leverages frame indices as
dictionary-like keys to link textual cues to the most relevant frames, providing explicit temporal
anchors during inference. Despite its simplicity, our approach substantially improves temporal
reasoning and, on some datasets, preserves dense-frame baseline performance with as few as 20% of
frames.

## Key concepts

- [[concepts/long-video-understanding|Long Video Understanding]]
- [[concepts/multimodal-large-language-models|Multimodal Large Language Models]]
- [[concepts/video-understanding|Video Understanding]]
- [[concepts/video-language-understanding|Video-Language Understanding]]

## Source note

- [[sources/1883 - ViKey - Enhancing Temporal Understanding in Videos via Visual Prompting]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Lee, Yeonkyung, Ju, Dayun, Kim, Youngmin, Kang, Seil, Hwang, Seong Jae

