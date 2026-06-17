---
doc_type: short
full_text: sources/0052 - MovieRecapsQA - A Multimodal Open-Ended Video Question-Answering Benchmark.md
---

# 0052. MovieRecapsQA: A Multimodal Open-Ended Video Question-Answering Benchmark

**Source type:** CVPR 2026 accepted paper
**Paper title:** MovieRecapsQA: A Multimodal Open-Ended Video Question-Answering Benchmark
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Shaar_MovieRecapsQA_A_Multimodal_Open-Ended_Video_Question-Answering_Benchmark_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Shaar_MovieRecapsQA_A_Multimodal_Open-Ended_Video_Question-Answering_Benchmark_CVPR_2026_paper.pdf

## Abstract-backed summary

Understanding real-world videos such as movies requires integrating visual and dialogue cues. Yet
existing VideoQA benchmarks struggle to capture this multimodal reasoning and, given the difficulty
of evaluating free-form answers, largely resort to simple multiple choice questions. We introduce a
novel open-ended multimodal VideoQA benchmark, MovieRecapsQA, created using movie recap videos -- a
distinctive type of YouTube content that summarizes a film via a voiceover description of key clips
from the movie (recap video). From the transcribed voiceover (recap summary) of 60 recap videos, we
generate 8.2K questions along with the necessary "facts" expected in each answer; the former
facilitates the creation of questions that require mutimodal reasoning and the latter allow the
construction of a reference-free evaluation metric that can be applied to open-ended responses. To
our knowledge, this is the first reference-free open-ended VideoQA benchmark. The benchmark allows
each question to be evaluated in different input video settings: given (a) the full-length movie,
(b) the full ( 11 min) recap video (visual only), (c) 14 min of aligned movie scenes, i.e, movie
scenes relevant to the question, and (d) 1.2 min of aligned recap video scenes. In all cases, the
text of any associated movie dialogue is provided. Each question is categorized by the modality
required to answer it---visual, dialogue, or both---enabling fine-grained evaluation of multimodal
capabilities. We benchmark (setting (d)) seven state-of-the-art MLLMs and find that (i) only our
reference-free metric produces meaningful human-aligned model separation; (ii) vision-centric
questions yield the lowest scores across all models; (iii) removing visual input often improves
model factuality; and (iv) the primary bottleneck is visual perception, not visual reasoning.

## Key concepts

- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/multimodal-large-language-models|Multimodal Large Language Models]]
- [[concepts/multimodal-reasoning|Multimodal Reasoning]]
- [[concepts/visual-reasoning|Visual Reasoning]]

## Source note

- [[sources/0052 - MovieRecapsQA - A Multimodal Open-Ended Video Question-Answering Benchmark]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Shaar, Shaden, Thymes, Bradon, Chaixanien, Sirawut, Cardie, Claire, Hariharan, Bharath

