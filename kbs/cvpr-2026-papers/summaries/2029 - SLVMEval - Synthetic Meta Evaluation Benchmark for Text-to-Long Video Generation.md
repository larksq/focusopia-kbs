---
doc_type: short
full_text: sources/2029 - SLVMEval - Synthetic Meta Evaluation Benchmark for Text-to-Long Video Generation.md
---

# 2029. SLVMEval: Synthetic Meta Evaluation Benchmark for Text-to-Long Video Generation

**Source type:** CVPR 2026 accepted paper
**Paper title:** SLVMEval: Synthetic Meta Evaluation Benchmark for Text-to-Long Video Generation
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Matsuda_SLVMEval_Synthetic_Meta_Evaluation_Benchmark_for_Text-to-Long_Video_Generation_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Matsuda_SLVMEval_Synthetic_Meta_Evaluation_Benchmark_for_Text-to-Long_Video_Generation_CVPR_2026_paper.pdf

## Abstract-backed summary

This paper proposes the synthetic long-video meta-evaluation (SLVMEval), a benchmark to perform
meta-evaluations of text-to-video (T2V) evaluation systems. The proposed SLVMEval benchmark focuses
on assessing these systems on videos of up to 10,486 s (approximately 3 h). The benchmark targets a
fundamental requirement, i.e., whether the systems can accurately assess video quality in settings
that are easy for humans to assess. We adopt a pairwise comparison-based meta-evaluation framework.
Building on dense video-captioning datasets, we synthetically degrade source videos to create
controlled "high-quality versus low-quality" pairs across 10 distinct aspects. Then, we employ
crowdsourcing to filter and retain only those pairs in which the degradation is clearly perceptible,
thereby establishing an effective final testbed. Using this testbed, we assess the reliability of
existing evaluation systems in ranking these pairs. Experimental results demonstrate that human
evaluators can identify the better long video with 84.7%--96.8% accuracy, and in nine of the 10
aspects, the accuracy of these systems falls short of the human assessment, which reveals weaknesses
in text-to-long video evaluation.

## Key concepts

- [[concepts/long-video-understanding|Long Video Understanding]]
- [[concepts/streaming-video-understanding|Streaming Video Understanding]]
- [[concepts/text-to-video-generation|Text-to-Video Generation]]
- [[concepts/video-generation|Video Generation]]

## Source note

- [[sources/2029 - SLVMEval - Synthetic Meta Evaluation Benchmark for Text-to-Long Video Generation]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Matsuda, Ryosuke, Kudo, Keito, Yoshida, Haruto, Shimizu, Nobuyuki, Suzuki, Jun

