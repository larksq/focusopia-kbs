---
doc_type: source
venue: CVPR 2026
paper_index: 2487
---

# 2487. CineSRD: Leveraging Visual, Acoustic, and Linguistic Cues for Open-World Visual Media Speaker Diarization

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Huang_CineSRD_Leveraging_Visual_Acoustic_and_Linguistic_Cues_for_Open-World_Visual_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Huang_CineSRD_Leveraging_Visual_Acoustic_and_Linguistic_Cues_for_Open-World_Visual_CVPR_2026_paper.pdf
- Authors: Huang, Liangbin, Liao, Xiaohua, Cui, Chaoqun, Wang, Shijing, Huang, Zhaolong, Du, Yanlong, Mao, Wenji
- Local PDF: not downloaded

## Linked summary

- [[summaries/2487 - CineSRD - Leveraging Visual, Acoustic, and Linguistic Cues for Open-World Visual Media Speaker Diarization]]

## Concepts

- [[concepts/audio-visual-understanding|Audio-Visual Understanding]]
- [[concepts/long-video-understanding|Long Video Understanding]]
- [[concepts/open-vocabulary-recognition|Open-Vocabulary Recognition]]
- [[concepts/video-understanding|Video Understanding]]

## Abstract

Traditional speaker diarization systems have primarily focused on constrained scenarios such as
meetings and interviews, where the number of speakers is limited and acoustic conditions are
relatively clean. To explore open-world speaker diarization, we extend this task to the visual media
domain, encompassing complex audiovisual programs such as films and TV series. This new setting
introduces several challenges, including long-form video understanding, a large number of speakers,
cross-modal asynchrony between audio and visual cues, and uncontrolled in-the-wild variability. To
address these challenges, we propose Cinematic Speaker Registration & Diarization (CineSRD), a
unified multimodal framework that leverages visual, acoustic, and linguistic cues from video,
speech, and subtitles for speaker annotation. CineSRD first performs visual anchor clustering to
register initial speakers and then integrates an audio language model for speaker turn detection,
refining annotations and supplementing unregistered off-screen speakers. Furthermore, we construct
and release a dedicated speaker diarization benchmark for visual media that includes Chinese and
English programs. Experimental results demonstrate that CineSRD achieves superior performance on the
proposed benchmark and competitive results on conventional datasets, validating its robustness and
generalizability in open-world visual media settings.

