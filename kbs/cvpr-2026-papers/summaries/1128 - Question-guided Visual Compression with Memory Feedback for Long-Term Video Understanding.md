---
doc_type: short
full_text: sources/1128 - Question-guided Visual Compression with Memory Feedback for Long-Term Video Understanding.md
---

# 1128. Question-guided Visual Compression with Memory Feedback for Long-Term Video Understanding

**Source type:** CVPR 2026 accepted paper
**Paper title:** Question-guided Visual Compression with Memory Feedback for Long-Term Video Understanding
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Yamao_Question-guided_Visual_Compression_with_Memory_Feedback_for_Long-Term_Video_Understanding_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Yamao_Question-guided_Visual_Compression_with_Memory_Feedback_for_Long-Term_Video_Understanding_CVPR_2026_paper.pdf

## Abstract-backed summary

In the context of long-term video understanding with large multimodal models, many frameworks have
been proposed. Although transformer-based visual compressors and memory-augmented approaches are
often used to process long videos, they usually compress each frame independently and therefore fail
to achieve strong performance on tasks that require understanding complete events, such as temporal
ordering tasks in MLVU and VNBench. This motivates us to rethink the conventional one-way scheme
from perception to memory, and instead establish a feedbackdriven process in which past visual
contexts stored in the context memory can benefit ongoing perception. To this end, we propose
Question-guided Visual Compression with Memory Feedback (QViC-MF), a framework for long-term video
understanding. At its core is a Question-guided Multimodal Selective Attention (QMSA), which learns
to preserve visual information related to the given question from both the current clip and the past
related frames from the memory. The compressor and memory feedback work iteratively for each clip of
the entire video. This simple yet effective design yields large performance gains on longterm video
understanding tasks. Extensive experiments show that our method achieves significant improvement
over current state-of-the-art methods by 6.1% on MLVU test, 8.3% on LVBench, 18.3% on VNBench Long,
and 3.7% on VideoMME Long. The code will be available at
https://github.com/FujitsuResearch/QViC-MF/.

## Key concepts

- [[concepts/embodied-navigation|Embodied Navigation]]
- [[concepts/token-compression|Token Compression]]
- [[concepts/video-diffusion-models|Video Diffusion Models]]
- [[concepts/video-understanding|Video Understanding]]

## Source note

- [[sources/1128 - Question-guided Visual Compression with Memory Feedback for Long-Term Video Understanding]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Yamao, Sosuke, Miyahara, Natsuki, Qi, Yuankai, Takeuchi, Shun

