---
doc_type: source
venue: CVPR 2026
paper_index: 530
---

# 0530. ActivityForensics: A Comprehensive Benchmark for Localizing Manipulated Activity in Videos

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Bao_ActivityForensics_A_Comprehensive_Benchmark_for_Localizing_Manipulated_Activity_in_Videos_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Bao_ActivityForensics_A_Comprehensive_Benchmark_for_Localizing_Manipulated_Activity_in_Videos_CVPR_2026_paper.pdf
- Authors: Bao, Peijun, Luo, Anwei, Pan, Gang, Kot, Alex C., Jiang, Xudong
- Local PDF: not downloaded

## Linked summary

- [[summaries/0530 - ActivityForensics - A Comprehensive Benchmark for Localizing Manipulated Activity in Videos]]

## Concepts

- [[concepts/video-generation|Video Generation]]

## Abstract

Temporal forgery localization aims to temporally identify manipulated segments in videos. Most
existing benchmarks focus on appearance-level forgeries, such as face swapping and object removal.
However, recent advances in video generation have driven the emergence of activity-level forgeries
that modify human actions to distort event semantics, resulting in highly deceptive forgeries that
critically undermine media authenticity and public trust. To overcome this issue, we introduce
ActivityForensics, the first large-scale benchmark for localizing manipulated activity in videos. It
contains over 6K forged video segments that are seamlessly blended into the video context, rendering
high visual consistency that makes them almost indistinguishable from authentic content to the human
eye. We further propose Temporal Artifact Diffuser (TADiff), a simple yet effective baseline that
exposes artifact cues through a diffusion-based feature regularizer. Based on ActivityForensics, we
introduce comprehensive evaluation protocols covering intra-domain, cross-domain, and open-world
settings, and benchmark a wide range of state-of-the-art forgery localizers to facilitate future
research. The dataset and code are available at https://activityforensics.github.io.

