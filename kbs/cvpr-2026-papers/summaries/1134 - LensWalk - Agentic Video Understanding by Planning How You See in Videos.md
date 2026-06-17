---
doc_type: short
full_text: sources/1134 - LensWalk - Agentic Video Understanding by Planning How You See in Videos.md
---

# 1134. LensWalk: Agentic Video Understanding by Planning How You See in Videos

**Source type:** CVPR 2026 accepted paper
**Paper title:** LensWalk: Agentic Video Understanding by Planning How You See in Videos
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Li_LensWalk_Agentic_Video_Understanding_by_Planning_How_You_See_in_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Li_LensWalk_Agentic_Video_Understanding_by_Planning_How_You_See_in_CVPR_2026_paper.pdf

## Abstract-backed summary

The dense, temporal nature of video presents a profound challenge for automated analysis. Despite
the use of powerful Vision-Language Models, prevailing methods for video understanding are limited
by the inherent disconnect between reasoning and perception: they rely on static, pre-processed
information and cannot actively seek raw evidence from video as their understanding evolves. To
address this, we introduce LensWalk, a flexible agentic framework that empowers a Large Language
Model reasoner to control its own visual observation actively. LensWalk establishes a tight
reason-plan-observe loop where the agent dynamically specifies, at each step, the temporal scope and
sampling density of the video it observes. Using a suite of versatile, Vision-Language Model based
tools parameterized by these specifications, the agent can perform broad scans for cues, focus on
specific segments for fact extraction, and stitch evidence from multiple moments for holistic
verification. This design allows for progressive, on-demand evidence gathering that directly serves
the agent's evolving chain of thought. Without requiring any model fine-tuning, LensWalk delivers
substantial, plug-and-play performance gains on multiple model recipes, boosting their accuracy by
over 5% on challenging long-video benchmarks like LVBench and Video-MME. Our analysis reveals that
enabling an agent to control how it sees is key to unlocking more accurate, robust, and
interpretable video reasoning.

## Key concepts

- [[concepts/long-video-understanding|Long Video Understanding]]
- [[concepts/video-reasoning|Video Reasoning]]
- [[concepts/video-understanding|Video Understanding]]
- [[concepts/vision-language-models|Vision-Language Models]]

## Source note

- [[sources/1134 - LensWalk - Agentic Video Understanding by Planning How You See in Videos]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Li, Keliang, Li, Yansong, Shen, Hongze, Liu, Mengdi, Chang, Hong, Shan, Shiguang

