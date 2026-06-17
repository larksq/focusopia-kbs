---
doc_type: short
full_text: sources/3717 - STAGE - Storyboard-Anchored Generation for Cinematic Multi-shot Narrative.md
---

# 3717. STAGE: Storyboard-Anchored Generation for Cinematic Multi-shot Narrative

**Source type:** CVPR 2026 accepted paper
**Paper title:** STAGE: Storyboard-Anchored Generation for Cinematic Multi-shot Narrative
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Zhang_STAGE_Storyboard-Anchored_Generation_for_Cinematic_Multi-shot_Narrative_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Zhang_STAGE_Storyboard-Anchored_Generation_for_Cinematic_Multi-shot_Narrative_CVPR_2026_paper.pdf

## Abstract-backed summary

While recent advancements in generative models have achieved remarkable visual fidelity in video
synthesis, creating coherent multi-shot narratives remains a significant challenge. To address this,
keyframe-based approaches have emerged as a promising alternative to computationally intensive
end-to-end methods, offering the advantages of fine-grained control and greater efficiency. However,
these methods often fail to maintain cross-shot consistency and capture cinematic language. In this
paper, we introduce STAGE, a SToryboard-Anchored GEneration workflow to reformulate the
keyframe-based multi-shot video generation task. Instead of using sparse keyframes, we propose
STEP^2 to predict a structural storyboard composed of start-end frame pairs for each shot. We
introduce the multi-shot memory pack to ensure long-range entity consistency, the dual-encoding
strategy for intra-shot coherence, and the two-stage training scheme to learn cinematic inter-shot
transition. We also contribute the large-scale ConStoryBoard dataset, including high-quality movie
clips with fine-grained annotations for story progression, cinematic attributes, and human
preferences. Extensive experiments demonstrate that STAGE achieves superior performance in
structured narrative control and cross-shot coherence. Our code will be available at this url.

## Key concepts

- [[concepts/text-to-video-generation|Text-to-Video Generation]]
- [[concepts/video-generation|Video Generation]]

## Source note

- [[sources/3717 - STAGE - Storyboard-Anchored Generation for Cinematic Multi-shot Narrative]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Zhang, Peixuan, Jia, Zijian, Liu, Kaiqi, Weng, Shuchen, Li, Si, Shi, Boxin

