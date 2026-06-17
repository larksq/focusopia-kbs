---
doc_type: source
venue: CVPR 2026
paper_index: 1460
---

# 1460. SEA: Evaluating Sketch Abstraction Efficiency via Element-level Commonsense Visual Question Answering

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Park_SEA_Evaluating_Sketch_Abstraction_Efficiency_via_Element-level_Commonsense_Visual_Question_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Park_SEA_Evaluating_Sketch_Abstraction_Efficiency_via_Element-level_Commonsense_Visual_Question_CVPR_2026_paper.pdf
- Authors: Park, Jiho, Choi, Sieun, Seo, Jaeyoon, Sohn, Minho, Kim, Yeana, Kim, Jihie
- Local PDF: not downloaded

## Linked summary

- [[summaries/1460 - SEA - Evaluating Sketch Abstraction Efficiency via Element-level Commonsense Visual Question Answering]]

## Concepts

- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/vision-language-models|Vision-Language Models]]

## Abstract

A sketch is a distilled form of visual abstraction that conveys core concepts through simplified yet
purposeful strokes while omitting extraneous detail. Despite its expressive power, quantifying the
efficiency of semantic abstraction in sketches remains challenging. Existing evaluation methods that
rely on reference images, low-level visual features, or recognition accuracy do not capture
abstraction, the defining property of sketches.To address these limitations, we introduce SEA
(Sketch Evaluation metric for Abstraction efficiency), a reference-free metric that assesses how
economically a sketch represents class-defining visual elements while preserving semantic
recognizability. These elements are derived per class from commonsense knowledge about features
typically depicted in sketches. SEA leverages a visual question answering model to determine the
presence of each element and returns a quantitative score that reflects semantic retention under
simple visual representations.To support this metric, we present CommonSketch, the first
semantically annotated sketch dataset, comprising 23,100 human-drawn sketches across 300 classes,
each paired with a caption and element-level annotations. Experiments show that SEA aligns closely
with human judgments and reliably discriminates levels of abstraction efficiency, while CommonSketch
serves as a benchmark providing systematic evaluation of element-level sketch understanding across
various vision-language models.

